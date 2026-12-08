<?php
/*
 * What the guest hears after ordering: the time, a moved time, a cancellation.
 * Order mail: for "as soon as possible" (online, chat) it waits until the staff accept, so it names the final time. Is nobody accepting within
 * SHOP_MAIL_WAIT minutes, the guest gets the receipt without a time (a receipt is owed at once, section 312i BGB) and the mail with the time
 * follows on accepting. A wish time is final already: that mail goes at once.
 * Time: 'confirm' (pickup accepted) = an SMS with the time; 'change' (moved in the dispatch) = SMS and mail with new and old time. A delivery
 * only from SHOP_DELIVERY_NOTICE minutes difference (small steps are planning, not news).
 * Cancellation (online, chat): mail and SMS, with what happens to money already paid. Food orders are NOT refunded automatically (a gift
 * voucher is), so the restaurant gets a mail to pay it back at Mollie.
 * Only for our own guests; a test order gets no SMS.
 */
require_once __DIR__.'/booking_mail.class.php';
require_once __DIR__.'/shop_mail.class.php';

const SHOP_MAIL_WAIT = 5;       // minutes
const SHOP_DELIVERY_NOTICE = 5; // minutes

// right after the order: true = the guest mail waits (marked on the order)
function shop_mail_hold($o) {
	if ($o['status'] !== 'new' || $o['scheduled_at'] || (string)$o['email'] === '' || !in_array($o['source'], array('shop', 'chat'), true)) { return false; }
	return (bool)fb_exec("UPDATE ".fb_t('tp_shop_orders')." SET mail_wait = 1, mail_wait_at = ? WHERE id = ?", 'si', array(date('Y-m-d H:i:s'), (int)$o['id']));
}

// the order moved on: send the mail that waits, with the time as it is now. Only the request whose UPDATE took the flag sends (no double mails).
function shop_mail_release($orderId, $status) {
	try {
		$upd = fb_exec("UPDATE ".fb_t('tp_shop_orders')." SET mail_wait = 0 WHERE id = ? AND mail_wait > 0", 'i', array((int)$orderId));
		if (!$upd || mysqli_stmt_affected_rows($upd) < 1 || $status === 'cancelled' || $status === 'failed') { return; }
		$o = shop_order((int)$orderId);
		if ($o) { shop_notify_order($o, true, false); }
	} catch (Throwable $e) {
		error_log('mySeat order mail: '.$e->getMessage());
	}
}

// asked by the dispatch screen and by the guest's status page: whoever waited too long gets the receipt without a time
function shop_mail_tick() {
	try {
		foreach (fb_rows("SELECT id FROM ".fb_t('tp_shop_orders')." WHERE mail_wait = 1 AND status = 'new' AND mail_wait_at < ?", 's', array(date('Y-m-d H:i:s', time() - SHOP_MAIL_WAIT * 60))) as $r) {
			$upd = fb_exec("UPDATE ".fb_t('tp_shop_orders')." SET mail_wait = 2 WHERE id = ? AND mail_wait = 1", 'i', array((int)$r['id']));
			if (!$upd || mysqli_stmt_affected_rows($upd) < 1) { continue; }
			$o = shop_order((int)$r['id']);
			if ($o) { $o['eta_at'] = null; shop_notify_order($o, true, false); }
		}
	} catch (Throwable $e) {
		error_log('mySeat order mail tick: '.$e->getMessage());
	}
}

function shop_time_guest($o) {
	return $o && in_array($o['source'], array('shop', 'chat', 'phone'), true);
}

// money the guest paid online and that nobody gives back by itself
function shop_refund_due($o) {
	return ($o && $o['payment_method'] === 'mollie' && $o['payment_status'] === 'paid') ? (int)$o['total_cents'] : 0;
}

// 'um 18:30 Uhr', or 'am 09.12. um 18:30 Uhr' for another day
function shop_when_clock($ts) {
	return (date('Y-m-d', $ts) === date('Y-m-d') ? '' : 'am '.date('d.m.', $ts).' ').'um '.date('H:i', $ts).' Uhr';
}

// $oldTs: for 'change' the time before this move. Returns null when there is nothing to tell, else array('sms' => bool, 'mail' => bool): what went out.
function shop_tell_time($orderId, $kind, $oldTs) {
	$out = null;
	try {
		$o = shop_order((int)$orderId);
		if (!shop_time_guest($o) || ($kind === 'confirm' && $o['type'] !== 'pickup')) { return null; }
		$due = $o['scheduled_at'] ?: $o['eta_at'];
		if (!$due) { return null; }
		$ts = strtotime($due);
		$log = fb_rows("SELECT event, detail FROM ".fb_t('tp_shop_order_log')." WHERE order_id = ? AND event IN ('due', 'told') ORDER BY id", 'i', array((int)$orderId));
		$moves = 0; $first = ''; $told = '';
		foreach ($log as $l) {
			if ($l['event'] === 'due') { $moves++; if ($first === '') { $first = substr($l['detail'], 0, 5); } }
			else { $told = substr($l['detail'], 0, 5); }
		}
		$changed = false;
		if ($kind === 'change') {
			// a delivery: measured against what the guest last heard, so that several small steps add up
			if ($o['type'] === 'delivery') {
				$known = $told !== '' ? $told : $first;
				if ($known !== '') { $oldTs = strtotime(date('Y-m-d', $ts).' '.$known.':00'); }
				if (abs($ts - $oldTs) < SHOP_DELIVERY_NOTICE * 60) { return null; }
			}
			if (!$oldTs || date('H:i', $ts) === date('H:i', $oldTs)) { return null; }
			$changed = true;
		}
		$out = array('sms' => false, 'mail' => false);
		// a wish time moved by hand before it was accepted: the guest already has that time as SMS
		if (!($kind === 'confirm' && $moves > 0)) { $out['sms'] = shop_time_sms($o, $changed, $ts, $oldTs, $changed ? 'order_time_'.$moves : 'order_ok_'.date('Hi', $ts)); }
		if ($changed) { $out['mail'] = shop_time_mail($o, $ts, $oldTs); }
		if ($out['sms'] || $out['mail']) { shop_log((int)$orderId, 'told', date('H:i', $ts).' ('.trim(($out['sms'] ? 'SMS ' : '').($out['mail'] ? 'Mail' : '')).')'); }
	} catch (Throwable $e) {
		error_log('mySeat order time: '.$e->getMessage());
	}
	return $out;
}

// one SMS to the guest of an order; $more is appended only when it still fits
function shop_guest_sms($o, $text, $more, $event) {
	if ((int)$o['is_test'] || !shop_flag('sms_orders') || !sms_enabled()) { return false; }
	$mobile = sms_normalize_phone((string)$o['phone']);
	if ($mobile === null) { return false; }
	global $settings;
	$brand = html_entity_decode(!empty($settings['brandName']) ? (string)$settings['brandName'] : 'Amadeus', ENT_QUOTES, 'UTF-8');
	if ($more !== '' && sms_gsm_len(sms_gsm_clean($brand.$text.$more)) <= SMS_MAX_CHARS) { $text .= $more; }
	$res = sms_enqueue(1000000000 + (int)$o['id'], $mobile, $event, sms_fit('', $brand, $text));
	return $res === 'accepted' || $res === 'queued';
}

function shop_time_sms($o, $changed, $ts, $oldTs, $event) {
	$link = shop_site_url().'/order/status.php?t='.$o['token'];
	if (sms_link_ready()) { $r = sms_yourls_shorten($link, 24 * 60, 'mySeat Bestellung'); if (!empty($r['ok']) && !empty($r['short'])) { $link = $r['short']; } }
	if (!$changed) { $text = ': Bestellung '.$o['number'].' ist bestätigt. Abholung '.shop_when_clock($ts).'.'; }
	elseif ($o['type'] === 'delivery') { $text = ': Neue Lieferzeit! Wir sind '.str_replace('um ', 'gegen ', shop_when_clock($ts)).' bei dir (statt '.date('H:i', $oldTs).'). Bestellung '.$o['number']; }
	else { $text = ': Neue Abholzeit! Bitte komm '.shop_when_clock($ts).' (statt '.date('H:i', $oldTs).'). Bestellung '.$o['number']; }
	return shop_guest_sms($o, $text, ' '.$link, $event);
}

/*
 * The mail behind a moved time or a cancellation: headline, a few sentences, the box with the one value that matters, Zeus at the sign-off,
 * the provider lines below. $m: subject, headline, lead, label, value, unit, notes (array of sentences), help, sign, link
 */
function shop_guest_notice_mail($o, $m) {
	global $settings;
	$from = shop_mail_from();
	if ($from === '' || (string)$o['email'] === '') { return false; }
	$brand = !empty($settings['brandName']) ? $settings['brandName'] : 'Amadeus';
	$h = function ($s) { return htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8'); };
	$font = 'font-family:Arial,Helvetica,sans-serif;';
	$text = $font.'font-size:15px;color:#555;line-height:1.6;';
	$box = $m['value'] === '' ? '' : '<tr><td style="padding:14px 32px 4px;"><div style="background:#f8f2e4;border:1px solid #e6d9b8;border-radius:10px;padding:14px 18px;"><div style="'.$font.'font-size:13px;color:#7a6a45;">'.$h($m['label']).'</div>'
		.'<div style="font-family:Georgia,\'Times New Roman\',serif;font-size:40px;line-height:1.1;color:#6b5330;">'.$h($m['value']).' <span style="'.$font.'font-size:15px;color:#7a6a45;">'.$h($m['unit']).'</span></div></div></td></tr>';
	$notes = '';
	foreach ($m['notes'] as $n) { $notes .= '<tr><td style="'.$text.'padding:10px 32px 0;">'.$h($n).'</td></tr>'; }
	$button = $m['link'] === '' ? '' : '<tr><td style="padding:16px 32px 6px;"><a href="'.$h($m['link']).'" style="'.$font.'display:inline-block;padding:13px 24px;background:#8a6d3b;border-radius:6px;font-size:15px;font-weight:bold;color:#ffffff;text-decoration:none;">Bestellung ansehen</a></td></tr>';
	$legal = bm_legal_lines(array());
	$footer = $legal ? '<tr><td style="'.$font.'padding:16px 32px 24px;border-top:1px solid #e6e0d2;font-size:12px;line-height:1.6;color:#6e685c;"><strong>Angaben zum Anbieter</strong><br>'.implode('<br>', array_map($h, $legal)).'</td></tr>' : '';
	$html = '<!DOCTYPE html><html lang="de"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'.$h($m['subject']).'</title></head><body style="margin:0;padding:0;background-color:#f4f1ea;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f1ea;"><tr><td align="center" style="padding:24px 12px;">'
		.'<table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;background-color:#ffffff;border:1px solid #e6e0d2;">'
		.bm_mail_logo_row($brand)
		.'<tr><td style="padding:22px 32px 0;"><div style="font-family:Georgia,\'Times New Roman\',serif;font-size:26px;color:#1c1a18;">'.$h($m['headline']).'</div>'
		.'<div style="'.$text.'padding-top:8px;">'.$h($m['lead']).'</div></td></tr>'
		.$box.$notes.$button
		.'<tr><td style="padding:14px 32px 30px;">'.bm_mail_with_zeus('<div style="'.$font.'font-size:14px;color:#555;line-height:1.6;">'.$h($m['help']).'<br>'.$h($m['sign']).'</div>').'</td></tr>'
		.$footer
		.'</table></td></tr></table></body></html>';
	$plain = $m['headline']."\r\n\r\n".$m['lead']."\r\n\r\n".($m['value'] === '' ? '' : $m['label'].': '.$m['value'].' '.$m['unit']."\r\n\r\n").($m['notes'] ? implode("\r\n", $m['notes'])."\r\n\r\n" : '').$m['help']."\r\n".$m['sign']."\r\n".($m['link'] === '' ? '' : "\r\n".$m['link']."\r\n");
	return (bool)bm_send_guest_mail($o['email'], array('subject' => $m['subject'], 'plain' => $plain, 'html' => $html, 'ics' => '', 'ics_filename' => '', 'purpose' => 'order'), $brand, $from);
}

function shop_guest_first($o, $with, $without) {
	$first = trim((string)strtok((string)$o['customer_name'], ' '));
	return $first !== '' ? $first.', '.$with : $without;
}

function shop_guest_call($lead) {
	global $settings;
	$phone = !empty($settings['mailPhone']) ? trim($settings['mailPhone']) : '';
	return $lead.($phone !== '' ? ': '.$phone : '').'.';
}

function shop_time_mail($o, $ts, $oldTs) {
	$delivery = $o['type'] === 'delivery';
	$word = $delivery ? 'Lieferzeit' : 'Abholzeit';
	$clock = date('H:i', $ts);
	$day = date('Y-m-d', $ts) === date('Y-m-d') ? '' : ' am '.date('d.m.', $ts);
	if ($ts > $oldTs) {
		$lead = $delivery
			? 'Bei uns ist gerade viel los. Dein Essen braucht etwas länger, als wir dir gesagt haben.'
			: 'In der Küche ist gerade viel los. Damit du nicht am Tresen warten musst: Komm bitte etwas später.';
	} else {
		$lead = $delivery ? 'Dein Essen ist früher bei dir, als wir dir gesagt haben.' : 'Dein Essen ist früher so weit, als wir dir gesagt haben.';
	}
	return shop_guest_notice_mail($o, array(
		'subject' => 'Neue '.$word.': '.$clock.' Uhr ('.$o['number'].')',
		'headline' => shop_guest_first($o, 'kurz zur '.$word, 'Kurz zur '.$word),
		'lead' => $lead,
		'label' => ($delivery ? 'Neu: bei dir gegen' : 'Neu: abholen um').$day.' (statt '.date('H:i', $oldTs).' Uhr)',
		'value' => $clock, 'unit' => 'Uhr',
		'notes' => array(),
		'help' => shop_guest_call('Passt dir das nicht? Ruf uns kurz an'),
		'sign' => 'Hamun und Zeus',
		'link' => shop_site_url().'/order/status.php?t='.$o['token'],
	));
}

// an order was cancelled; $was is the status it had. Money paid online: the restaurant is reminded to pay it back, whoever the guest is.
function shop_tell_cancel($orderId, $was) {
	try {
		$o = shop_order((int)$orderId);
		if (!$o) { return; }
		$refund = shop_refund_due($o);
		if ($refund > 0 && !(int)$o['is_test']) { shop_refund_reminder($o, $refund); }
		// never paid (still pending): nothing was promised. Phone orders are cancelled while talking to the caller.
		if (!in_array($o['source'], array('shop', 'chat'), true) || !in_array($was, array('new', 'accepted', 'preparing', 'ready', 'delivering'), true)) { return; }
		$delivery = $o['type'] === 'delivery';
		$dont = $delivery ? 'Es kommt nichts bei dir an, bitte warte nicht darauf.' : 'Bitte mach dich nicht auf den Weg, es liegt nichts für dich bereit.';
		$voucher = (int)(isset($o['voucher_cents']) ? $o['voucher_cents'] : 0);
		$notes = array();
		if ($refund > 0) { $notes[] = 'Du hattest online bezahlt. Das Geld erstatten wir dir selbst, auf demselben Weg, auf dem du bezahlt hast. Siehst du es nach ein paar Werktagen nicht, ruf uns an.'; }
		if ($voucher > 0) { $notes[] = 'Die '.shop_money($voucher).' von deinem Geschenkgutschein liegen wieder darauf.'; }
		if ($refund === 0 && $voucher === 0) { $notes[] = 'Du musst nichts bezahlen.'; }
		if ((string)$o['coupon_code'] !== '') { $notes[] = 'Dein Code '.$o['coupon_code'].' gilt wieder.'; }
		$mail = shop_guest_notice_mail($o, array(
			'subject' => 'Deine Bestellung '.$o['number'].' fällt leider aus',
			'headline' => shop_guest_first($o, 'daraus wird leider nichts', 'Daraus wird leider nichts'),
			'lead' => 'Wir mussten deine Bestellung '.$o['number'].' absagen. '.$dont,
			'label' => 'Deine Erstattung', 'value' => $refund > 0 ? shop_money($refund) : '', 'unit' => '',
			'notes' => $notes,
			'help' => shop_guest_call('Du hast Fragen oder willst neu bestellen? Ruf uns kurz an'),
			'sign' => 'Tut uns leid. Hamun und Zeus',
			'link' => '',
		));
		global $settings;
		$phone = !empty($settings['mailPhone']) ? trim($settings['mailPhone']) : '';
		$sms = shop_guest_sms($o, ': Bestellung '.$o['number'].' müssen wir leider absagen, bitte '.($delivery ? 'warte nicht darauf' : 'komm nicht vorbei').'.'.($refund > 0 ? ' Dein Geld erstatten wir.' : ''), $phone !== '' ? ' Fragen: '.$phone : '', 'order_cancel');
		if ($mail || $sms) { shop_log((int)$orderId, 'told', 'Absage ('.trim(($sms ? 'SMS ' : '').($mail ? 'Mail' : '')).')'); }
	} catch (Throwable $e) {
		error_log('mySeat order cancel: '.$e->getMessage());
	}
}

function shop_refund_reminder($o, $cents) {
	global $settings;
	$from = shop_mail_from();
	if ($from === '') { return; }
	$brand = !empty($settings['brandName']) ? $settings['brandName'] : 'Amadeus';
	$subject = 'Bitte erstatten: '.shop_money($cents).' für Bestellung '.$o['number'];
	$plain = 'Bestellung '.$o['number'].' ('.$o['customer_name'].') wurde storniert und war online bezahlt.'."\r\n\r\n"
		.'Bitte '.shop_money($cents).' bei Mollie zurückzahlen. Das passiert nicht von selbst.'.($o['mollie_id'] ? "\r\n".'Zahlung bei Mollie: '.$o['mollie_id'] : '')."\r\n";
	$html = '<!DOCTYPE html><html lang="de"><head><meta charset="UTF-8"></head><body style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;">'.nl2br(htmlspecialchars($plain, ENT_QUOTES, 'UTF-8')).'</body></html>';
	bm_send_guest_mail($from, array('subject' => $subject, 'plain' => $plain, 'html' => $html, 'ics' => '', 'ics_filename' => '', 'purpose' => 'order'), $brand, $from);
}
