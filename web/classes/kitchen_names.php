<?php
// short names for the kitchen: one spelling per sauce and extra, without filler words. Display only (kitchen ticket, kitchen monitor, bon.php):
// the menu, the guest's order and his own notes stay as they are. Used by escpos.class.php, bon.php and shop_kitchen_board() / shop_kitchen_done()

// pattern => replacement, applied in this order. A new short name is one line here; it must never make two different things look alike
function kitchen_name_rules() {
	return array(
		'/\s*\((?:gratis|Portion)\)/iu' => '',
		'/,\s*frisch\b/iu' => '',
		'/\bSambal[\s\-]*Hollandaise(?:[\s\-]*(?:sauce|soße|sosse))?/iu' => 'Sambal-Hollandaise', // "Sambalschnitzel" is not touched
		'/\bSauce Hollandaise\b/iu' => 'Hollandaise',
		'/\bChampignon[\s\-]?rahm[\s\-]?(?:sauce|soße)/iu' => 'Jägersoße', // the menu's name of the sauce of the Jägerschnitzel
		'/\bKnoblauch[\s\-]?sauce\b/iu' => 'Knoblauchsoße',
		'/\b(Joghurt|French|Balsamico)[\s\-]?dressing\b/iu' => '$1-Dressing',
		'/\bPommes Frites\b/iu' => 'Pommes',
		'/\bHähnchenbrustfilet\b/iu' => 'Hähnchenbrust',
		'/\bHausgemachtes Brot\b/iu' => 'Brot',
	);
}

// $isExtra: a chosen extra stands behind a "+", so its leading "mit" says nothing
function kitchen_name($s, $isExtra = false) {
	$s = trim(preg_replace('/\s+/u', ' ', (string)$s));
	foreach (kitchen_name_rules() as $from => $to) { $s = preg_replace($from, $to, $s); }
	if ($isExtra) { $s = preg_replace('/^((?:\d+[x×] )?)mit /iu', '$1', $s); }
	return $s;
}

// a dish that brings its sauce with it, without naming it: found in the dish title and in a chosen sort ("Schnitzel nach Wunsch" + "Sambalschnitzel").
// Only sauces the restaurant has confirmed; a new one is one line here
function kitchen_included_sauces() {
	return array('/\bSambalschnitzel\b/iu' => 'Sambal-Hollandaise', '/\bJägerschnitzel\b/iu' => 'Jägersoße',
		'/\bFolienkartoffel\b|\bAmadeus[\s\-]?Salat\b/iu' => 'Kräuterquark'); // packed separately (the pesto of the "Toskana" is on the schnitzel, so it is not listed)
}

// what has to go out with an order as sauce, dip or dressing: array(name => count). Takes the items as kitchen_items() returns them.
// Sauces that are cooked in (tomato sauce, Hollandaise on a pizza, cream sauce of a pasta) are not listed: nobody can leave them behind
function kitchen_sauces($items) {
	$sum = array();
	$add = function ($name, $n) use (&$sum) { $sum[$name] = (isset($sum[$name]) ? $sum[$name] : 0) + $n; };
	$named = '/Sambal-Hollandaise|Hollandaise|\p{L}*(?:soße|sauce)\b|\p{L}*-?Dressing|Kräuterquark|Ketchup|Mayonnaise|Pesto|Balsamicoessig/iu';
	foreach ($items as $it) {
		$q = max(1, (int)$it['qty']);
		$pizza = (bool)preg_match('/pizza(?!brot)|calzone/iu', $it['title']);
		$parts = array(array($it['title'], $q));
		if ((string)$it['variation'] !== '') { $parts[] = array($it['variation'], $q); }
		foreach ($it['options'] as $op) {
			if (is_array($op)) { $t = $op['title']; $n = max(1, (int)(isset($op['qty']) ? $op['qty'] : 1)); }
			else { $t = $op; $n = 1; if (preg_match('/^(\d+)[x×] (.*)$/u', $op, $m)) { $n = (int)$m[1]; $t = $m[2]; } }
			$parts[] = array($t, $q * $n);
		}
		foreach ($parts as $i => $p) {
			list($text, $n) = $p;
			foreach (kitchen_included_sauces() as $re => $sauce) { if (preg_match($re, $text)) { $add($sauce, $n); } }
			// a named sauce; in the dish title only behind "mit" or "+" ("Pommes mit Sambal-Hollandaise", not "Spaghetti in Schinken-Sahne-Soße")
			if ($i === 0) { if (!preg_match('/(?:\bmit|\+)\s+(.*)$/iu', $text, $m)) { continue; } $text = $m[1]; }
			if ($pizza && preg_match('/Hollandaise|Tomaten|auf Pizza/iu', $text)) { continue; }
			if (preg_match_all($named, $text, $m)) {
				foreach ($m[0] as $s) {
					if (preg_match('/^(?:Tomaten|Rinderhack|Sahne)|^(?:Soße|Sauce)$/iu', $s)) { continue; }
					$add(mb_strtoupper(mb_substr($s, 0, 1)).mb_substr($s, 1), $n);
				}
			}
		}
	}
	arsort($sum);
	return $sum;
}

// dishes that are mixed up in the kitchen: what tells them apart is printed as a white-on-black word of its own (item['mark']).
// Only the salmon with broccoli or spinach for now: the more is marked, the less a mark is seen
function kitchen_mark(&$it) {
	$it['mark'] = '';
	if (!preg_match('/\blachs/iu', $it['title'])) { return; }
	$words = array('BROKKOLI' => 'bro(?:kk|cc)oli', 'SPINAT' => '(?:blatt)?spinat');
	$found = array();
	foreach ($words as $mark => $re) {
		if (preg_match('/\b'.$re.'\b/iu', $it['title'])) { $found[$mark] = true; }
		// an extra or variation that is nothing but this word becomes the mark and is not listed a second time; a longer one stays
		if (preg_match('/^(?:mit )?'.$re.'$/iu', $it['variation'])) { $found[$mark] = true; $it['variation'] = ''; }
		elseif (preg_match('/^(?!ohne\b).*\b'.$re.'\b/iu', $it['variation'])) { $found[$mark] = true; }
		foreach ($it['options'] as $k => $op) {
			$t = is_array($op) ? $op['title'] : $op;
			if (preg_match('/^(?:mit )?'.$re.'$/iu', $t) && (!is_array($op) || empty($op['qty']) || (int)$op['qty'] === 1)) { $found[$mark] = true; unset($it['options'][$k]); }
			elseif (preg_match('/^(?!ohne\b).*\b'.$re.'\b/iu', $t)) { $found[$mark] = true; }
		}
	}
	$it['options'] = array_values($it['options']);
	$it['mark'] = implode(' + ', array_keys($found));
}

// the items of an order as the kitchen reads them. Extras are either arrays with 'title' (order rows) or finished strings (monitor)
function kitchen_items($items) {
	foreach ($items as &$it) {
		$it['title'] = kitchen_name($it['title']);
		$it['variation'] = kitchen_name($it['variation']);
		foreach ($it['options'] as &$op) {
			if (is_array($op)) { $op['title'] = kitchen_name($op['title'], true); } else { $op = kitchen_name($op, true); }
		}
		unset($op);
		kitchen_mark($it);
	}
	unset($it);
	return $items;
}
