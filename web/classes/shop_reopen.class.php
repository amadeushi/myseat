<?php
/*
 * "Zurueckholen" in the kitchen monitor's Erledigt list: an order the kitchen reported finished by mistake goes back to the board (status accepted).
 * Only while it is still "ready" and nobody has taken it on: not for a delivery that has a driver, not once it is on the way or done.
 * It does NOT go through shop_set_status on purpose: that would tell the guest "angenommen" a second time and run the mail/stamp effects again.
 * What the guest already received ("abholbereit") cannot be taken back; the kitchen is told so in the answer.
 */
function shop_kitchen_reopen($orderId, $by) {
	$o = shop_order((int)$orderId);
	if (!$o) { return array('ok' => false, 'error' => 'Diese Bestellung gibt es nicht.'); }
	if ($o['status'] === 'accepted' || $o['status'] === 'preparing') { return array('ok' => true, 'already' => true); } // double tap or another screen was faster
	if ($o['status'] !== 'ready') {
		return array('ok' => false, 'error' => in_array($o['status'], array('delivering', 'done'), true) ? 'Die Bestellung ist schon unterwegs oder abgeschlossen und kann nicht zurückgeholt werden.' : 'Diese Bestellung kann nicht zurückgeholt werden.');
	}
	if (!empty($o['driver_id'])) { return array('ok' => false, 'error' => 'Ein Fahrer hat die Lieferung schon übernommen. Bitte in der Disposition zurückgeben.'); }
	// the guard in the WHERE keeps two taps (or two screens) from racing the driver who takes it at the same moment
	fb_exec("UPDATE ".fb_t('tp_shop_orders')." SET status = 'accepted', ready_at = NULL, updated_at = ?, tour = NULL, tour_out_at = NULL, tour_wait = 0 WHERE id = ? AND status = 'ready' AND driver_id IS NULL", 'si', array(date('Y-m-d H:i:s'), (int)$orderId));
	$n = shop_order((int)$orderId);
	if (!$n || $n['status'] !== 'accepted') { return array('ok' => false, 'error' => 'Die Bestellung wurde inzwischen übernommen und kann nicht mehr zurückgeholt werden.'); }
	shop_log((int)$orderId, 'status', 'accepted (zurückgeholt von '.($by !== '' ? $by : 'Küche').')');
	return array('ok' => true, 'told' => $o['type'] === 'pickup' ? 'Der Gast hat „abholbereit“ schon bekommen.' : '');
}
