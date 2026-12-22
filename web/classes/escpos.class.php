<?php
/*
 * The slip of an order as ESC/POS bytes for the receipt printer in the kitchen (80 mm paper, 42 columns, code page 858). The same slip as
 * web/bon.php, but as text with large and bold characters: it is printed by the print agent on the Raspberry Pi (see shop_print_*), so no
 * browser, no print dialog and no driver are involved. Without "full" it is the kitchen slip (name and postcode of the guest only), with
 * full the delivery slip (address, what to collect; no phone number).
 */

// UTF-8 text -> code page 858 (850 plus the euro sign); what the printer cannot print becomes "?"
function escpos_enc($s) {
	$s = str_replace(array('–', '—', '„', '“', '”', '‚', '‘', '’', '×', '…', "\r"), array('-', '-', '"', '"', '"', "'", "'", "'", 'x', '...', ''), (string)$s);
	$out = '';
	foreach (preg_split('//u', $s, -1, PREG_SPLIT_NO_EMPTY) as $ch) {
		if ($ch === '€') { $out .= "\xD5"; continue; }
		if (strlen($ch) === 1) { $out .= $ch; continue; }
		$c = @mb_convert_encoding($ch, 'CP850', 'UTF-8');
		$out .= ($c === false || $c === '' || $c === '?') ? '?' : $c;
	}
	return $out;
}

// where a word that does not fit is divided: behind a hyphen or a slash, else in front of a part of a German compound ("Sambalhollandaise-" / "sauce"), else hard.
// $max = characters that may stay on this line; returns the two parts, the first one with its hyphen
function escpos_split($word, $max) {
	$len = mb_strlen($word); $best = 0; $hy = false;
	for ($i = 3; $i <= min($max, $len - 2); $i++) {
		$prev = mb_substr($word, $i - 1, 1);
		if ($prev === '-' || $prev === '/') { $best = $i; $hy = false; }
		elseif ($i < $max && $i >= 4 && preg_match('/^(sauce|soße|sosse|dressing|hollandaise|brot|filet|kartoffel|creme|käse|sahne|salat|teig|pfanne|auflauf|schnitzel|fleisch|rahm)/iu', mb_substr($word, $i))) { $best = $i; $hy = true; }
	}
	if (!$best) { // hard cut; a hyphen only between two letters, an address or a number gets none
		$hy = (bool)preg_match('/^\p{L}{2}$/u', mb_substr($word, $max - 2, 2));
		$best = $hy ? $max - 1 : $max;
	}
	return array(mb_substr($word, 0, $best).($hy ? '-' : ''), mb_substr($word, $best));
}

// break a text into lines of at most $w characters, at spaces where possible. What opens a line ("+", ">>", "2x") never stands alone, neither does the closing "<<"
function escpos_wrap($s, $w) {
	$lines = array();
	foreach (explode("\n", trim((string)$s)) as $para) {
		$words = preg_split('/\s+/u', $para, -1, PREG_SPLIT_NO_EMPTY);
		$lead = array();
		while (count($words) > 1 && preg_match('/^(\+|>>|\d+x?)$/', $words[0])) { $lead[] = array_shift($words); }
		$n = count($words);
		if ($n > 1 && $words[$n - 1] === '<<') { array_pop($words); $words[$n - 2] .= ' <<'; }
		$cur = implode(' ', $lead);
		foreach ($words as $i => $word) {
			$head = ($i === 0 && $lead); // the first word stays beside what opens the line, divided if need be
			$sep = $cur === '' ? '' : ' ';
			if (mb_strlen($cur.$sep.$word) <= $w) { $cur .= $sep.$word; continue; }
			if ($cur !== '' && !$head) { $lines[] = $cur; $cur = ''; $sep = ''; }
			while (mb_strlen($cur.$sep.$word) > $w) {
				list($part, $word) = escpos_split($word, max(4, $w - mb_strlen($cur.$sep)));
				$lines[] = $cur.$sep.$part; $cur = ''; $sep = '';
			}
			$cur = $cur.$sep.$word;
		}
		$lines[] = $cur;
	}
	return $lines;
}

function shop_slip_escpos($o, $items, $full) {
	$W = 42;
	$b = "\x1b@\x1bt\x13"; // reset, code page 858
	// size: 0 normal, 1 double height, 2 double width and height
	$put = function ($text, $size = 0, $bold = false, $align = 0) use (&$b, $W) {
		$mult = $size === 2 ? 2 : 1;
		$gs = $size === 2 ? "\x11" : ($size === 1 ? "\x01" : "\x00");
		$b .= "\x1ba".chr($align)."\x1d!".$gs."\x1bE".chr($bold ? 1 : 0);
		foreach (escpos_wrap($text, (int)floor($W / $mult)) as $l) { $b .= escpos_enc($l)."\n"; }
		$b .= "\x1d!\x00\x1bE\x00\x1ba\x00";
	};
	$rule = function () use (&$b, $W) { $b .= str_repeat('-', $W)."\n"; };
	// what belongs to the dish above stands indented (double size, 21 characters a line); a second line is indented further
	$sub = function ($text) use (&$b) {
		$lines = mb_strlen($text) <= 20 ? array($text) : escpos_wrap($text, 18);
		$b .= "\x1d!\x11\x1bE\x01";
		foreach ($lines as $i => $l) { $b .= ($i ? '   ' : ' ').escpos_enc($l)."\n"; }
		$b .= "\x1d!\x00\x1bE\x00";
	};
	// a wish of the guest: white on black, so it is not read as one more extra
	$wish = function ($text) use (&$b) {
		foreach (escpos_wrap($text, 18) as $l) { $b .= "\x1d!\x11\x1bE\x01 \x1dB\x01 ".escpos_enc($l)." \x1dB\x00\n"; }
		$b .= "\x1d!\x00\x1bE\x00";
	};
	$delivery = ($o['type'] === 'delivery');
	$due = $o['scheduled_at'] ?: ($o['eta_at'] ?: $o['created_at']);

	// an order from Lieferando: a white-on-black bar on top (reverse print), so it is not mixed up with the own deliveries
	if (isset($o['source']) && $o['source'] === 'lieferando') { $b .= "\x1ba\x01\x1dB\x01\x1d!\x11\x1bE\x01 LIEFERANDO \n\x1dB\x00\x1d!\x00\x1bE\x00\x1ba\x00\n"; }
	if (isset($o['source']) && $o['source'] === 'uber_eats') { $b .= "\x1ba\x01\x1dB\x01\x1d!\x11\x1bE\x01 UBER EATS \n\x1dB\x00\x1d!\x00\x1bE\x00\x1ba\x00\n"; }
	// a tour (test setting): a white-on-black bar with the letter and the common time the food has to leave the kitchen, big, above everything
	if (function_exists('shop_tours_on') && shop_tours_on() && !empty($o['tour']) && !empty($o['tour_out_at'])) {
		$b .= "\x1ba\x01\x1dB\x01\x1d!\x11\x1bE\x01 TOUR ".$o['tour']." \n\x1dB\x00\x1d!\x00\x1bE\x00\x1ba\x00";
		$put('raus bis '.substr($o['tour_out_at'], 11, 5), 2, true, 1);
	}
	$put('#'.(int)$o['day_no'], 2, true);
	$put($delivery ? 'LIEFERUNG' : 'ABHOLUNG', 2, true);
	$platform = isset($o['source']) && in_array($o['source'], array('lieferando', 'uber_eats'), true);
	if (!$delivery && !$platform) {
		// a pickup: the time is always the big line, it is what the guest was told
		$put('um '.substr($due, 11, 5), 2, true);
		$put($o['scheduled_at'] ? 'Wunschzeit' : 'so schnell wie möglich', 0, true);
	} elseif (!$o['scheduled_at'] && !$platform) {
		// a delivery as soon as possible: nothing to wait for, so the word is the big line and the time only a small one
		$put('SOFORT', 2, true);
		$put('Lieferung ca. '.substr($due, 11, 5), 2, true);
	} else {
		$put(($o['scheduled_at'] ? 'geplant ' : '').substr($due, 11, 5), 2, true);
	}
	$put($o['number'].($o['is_test'] ? '  TEST' : ''), 0);
	$rule();
	if (!$full) {
		$who = trim((string)$o['customer_name']).(($delivery && trim((string)$o['zip']) !== '') ? ' - '.$o['zip'] : '');
		if ($who !== '') { $put($who, 2, true); $rule(); }
	} else {
		$put(trim((string)$o['customer_name']), 2, true);
		if ($delivery) {
			$put(trim((string)$o['street']), 2, true);
			$put(trim($o['zip'].' '.$o['city']), 2, true);
			if (trim((string)$o['address_note']) !== '') { $put('Hinweis: '.$o['address_note'], 1, true); }
		}
		$rule();
	}
	$cnt = shop_slip_counts($items); $pos = 0;
	require_once __DIR__.'/kitchen_names.php';
	foreach (kitchen_items($items) as $it) {
		$pos++; $put('Pos '.$pos.' von '.$cnt['pos'], 0, true); // small line above the dish: a position that is missing shows as a jump in the numbers
		$put((int)$it['qty'].'x '.$it['title'], 2, true);
		if ($it['mark'] !== '') { $b .= "\x1d!\x11\x1bE\x01   \x1dB\x01 ".escpos_enc($it['mark'])." \x1dB\x00\n\x1d!\x00\x1bE\x00"; }
		if ($it['variation'] !== '') { $sub($it['variation']); }
		foreach ($it['options'] as $op) { $sub('+ '.($op['qty'] > 1 ? (int)$op['qty'].'x ' : '').$op['title']); }
		if ($it['note'] !== '') { $wish($it['note']); }
		$b .= str_repeat('.', $W)."\n"; // a dotted line between the dishes
	}
	if ($o['note'] !== '') { $wish($o['note']); }
	// all sauces of the order together, to tick off while packing
	$sauces = kitchen_sauces(kitchen_items($items));
	if ($sauces) {
		$b .= "\x1ba\x01\x1dB\x01\x1d!\x11\x1bE\x01 SOSSEN: ".array_sum($sauces)." \n\x1dB\x00\x1d!\x00\x1bE\x00\x1ba\x00";
		foreach ($sauces as $name => $n) { $put($n.'x '.$name, 2, true); }
	}
	if ($pos !== $cnt['pos']) { error_log('slip: '.$pos.' positions printed, '.$cnt['pos'].' counted'); } // cannot happen: both come from the same list
	$rule();
	$put(shop_slip_control_text($cnt), 1, true);
	$rule();
	if ($full) {
		if (!empty($o['adjust_note'])) { foreach (explode('; ', $o['adjust_note']) as $adj) { $put($adj, 0, true); } }
		if (!empty($o['offer_note'])) { $put($o['offer_note'], 0, true); }
		$put((isset($o['source']) && $o['source'] === 'courier' && (int)$o['total_cents'] === 0) ? 'nichts zu kassieren' : (in_array($o['payment_method'], array('mollie', 'lieferando', 'uber_eats', 'voucher'), true) ? ($o['payment_method'] === 'voucher' ? 'mit Geschenkgutschein bezahlt' : ($o['payment_method'] === 'lieferando' ? 'bei Lieferando bezahlt' : ($o['payment_method'] === 'uber_eats' ? 'bei Uber Eats bezahlt' : 'online bezahlt'))) : ($o['payment_method'] === 'cash' ? 'BAR kassieren: ' : 'KARTE kassieren: ').shop_money($o['total_cents'])), 1, true);
		if (!empty($o['voucher_cents'])) { $put('Geschenkgutschein '.shop_money((int)$o['voucher_cents']).' abgezogen', 0, true); }
		if (!empty($o['pay_with_cents']) && $o['payment_method'] === 'cash') { $put('Gast zahlt mit '.shop_money((int)$o['pay_with_cents']).', Rueckgeld '.shop_money((int)$o['pay_with_cents'] - (int)$o['total_cents']), 0, true); }
		$rule();
	}
	$put('gedruckt '.date('H:i').' Uhr', 0);
	$put('--- ENDE ---', 0, true, 1); // the last thing on the slip: if it is missing, the slip did not arrive completely
	return $b."\n\n\n\x1dV\x42\x00";
}
