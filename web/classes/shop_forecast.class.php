<?php
/*
 * The time the guest sees on the status page. The promised time (scheduled_at / eta_at) stays as it is: kitchen and
 * dispatch work with it. This file adds what really happens: the driver sets off earlier or later, or is still here
 * although the promise cannot be kept any more.
 * arrive_at = forecast of one delivery that is on the way. A driver has only one active delivery at a time, so
 * "delivering" means: driving to this guest now.
 * Uses the helpers of shop.class.php.
 */

const SHOP_ARRIVE_HANDOVER = 120;  // seconds for parking and the way to the door, added when the driver sets off
const SHOP_ARRIVE_RECHECK = 60;    // seconds: at most this often the way is calculated again from the driver's position

function shop_forecast_round($ts) { return (int)(ceil($ts / 300) * 300); } // up to the next 5 minutes

// the driver sets off: when will he be at the door? The drive time the dispatch set for this delivery counts first,
// then the route from the restaurant, then the standard drive time.
function shop_forecast_depart($orderId) {
	try {
		$o = shop_order((int)$orderId);
		if (!$o || $o['type'] !== 'delivery') { return; }
		$own = ($o['drive_min'] !== null && $o['drive_min'] !== '');
		$sec = 0;
		if (!$own) {
			$sec = !empty($o['route_s']) ? (int)$o['route_s'] : 0;
			if (!$sec && (float)$o['lat'] != 0 && ($origin = shop_origin())) { $rt = shop_route_osrm($origin[0], $origin[1], (float)$o['lat'], (float)$o['lng']); if ($rt) { $sec = $rt[1]; } }
			if ($sec) { $sec += SHOP_ARRIVE_HANDOVER; }
		}
		if (!$sec) { $sec = shop_order_drive_min($o) * 60; }
		fb_exec("UPDATE ".fb_t('tp_shop_orders')." SET arrive_at = ?, arrive_checked_at = ? WHERE id = ?", 'ssi',
			array(date('Y-m-d H:i:s', shop_forecast_round(time() + $sec)), date('Y-m-d H:i:s'), (int)$orderId));
	} catch (Throwable $e) {
		error_log('mySeat forecast: '.$e->getMessage());
	}
}

// while the guest watches: recalculate from where the driver is. Returns the order (with the new forecast if it moved).
// The number only moves when the driver will be more than a minute later, or more than six minutes earlier.
function shop_forecast_refresh($o) {
	try {
		if (!$o || $o['type'] !== 'delivery' || $o['status'] !== 'delivering' || empty($o['arrive_at']) || !empty($o['driver_here_at'])) { return $o; }
		if ($o['driver_at'] === null || $o['driver_lat'] === null || (float)$o['lat'] == 0) { return $o; }
		// only a position of the last three minutes counts; compared by the database, which also writes driver_at
		$claim = fb_exec("UPDATE ".fb_t('tp_shop_orders')." SET arrive_checked_at = ? WHERE id = ? AND status = 'delivering' AND driver_at > DATE_SUB(NOW(), INTERVAL 180 SECOND) AND (arrive_checked_at IS NULL OR arrive_checked_at < ?)", 'sis',
			array(date('Y-m-d H:i:s'), (int)$o['id'], date('Y-m-d H:i:s', time() - SHOP_ARRIVE_RECHECK)));
		if (!$claim || mysqli_stmt_affected_rows($claim) < 1) { return $o; }
		$rt = shop_route_osrm((float)$o['driver_lat'], (float)$o['driver_lng'], (float)$o['lat'], (float)$o['lng']);
		if (!$rt) { return $o; }
		$raw = time() + $rt[1] + 60;
		$have = strtotime($o['arrive_at']);
		if ($raw > $have + 60 || $raw < $have - 360) {
			$o['arrive_at'] = date('Y-m-d H:i:s', shop_forecast_round($raw));
			fb_exec("UPDATE ".fb_t('tp_shop_orders')." SET arrive_at = ? WHERE id = ?", 'si', array($o['arrive_at'], (int)$o['id']));
		}
	} catch (Throwable $e) {
		error_log('mySeat forecast: '.$e->getMessage());
	}
	return $o;
}

// what the status page shows: array(ts (0 = no time), label, late, ready). $moved = the dispatch has changed the time.
function shop_forecast_view($o, $moved) {
	$st = $o['status']; $delivery = ($o['type'] === 'delivery');
	$none = array('ts' => 0, 'label' => '', 'late' => false, 'ready' => false);
	if (in_array($st, array('pending', 'done', 'cancelled', 'failed'), true)) { return $none; }
	if (!$delivery && $st === 'ready') { return array('ts' => 0, 'label' => 'Steht bereit', 'late' => false, 'ready' => true); }
	if ($delivery && $st === 'delivering' && !empty($o['driver_here_at'])) { return $none; } // the page says "your driver is here"
	$promised = $o['scheduled_at'] ? strtotime($o['scheduled_at']) : ($o['eta_at'] ? strtotime($o['eta_at']) : 0);
	if ($delivery && $st === 'delivering' && !empty($o['arrive_at'])) {
		$ts = strtotime($o['arrive_at']);
		return array('ts' => $ts, 'label' => 'Bei dir gegen', 'late' => ($promised && $ts > $promised + 300) || time() > $ts + 300, 'ready' => false);
	}
	if (!$promised) { return $none; }
	if ($delivery && $st !== 'delivering') {
		$earliest = time() + shop_order_drive_min($o) * 60; // if the driver left this minute
		if ($earliest > $promised + 300) { return array('ts' => shop_forecast_round($earliest), 'label' => 'Voraussichtlich bei dir gegen', 'late' => true, 'ready' => false); }
	}
	$label = $delivery ? ($moved ? 'Neue Lieferzeit' : ($o['scheduled_at'] ? 'Lieferung um' : 'Voraussichtlich bei dir um'))
		: ($moved ? 'Neue Abholzeit' : ($o['scheduled_at'] ? 'Abholung um' : 'Abholbereit gegen'));
	return array('ts' => $promised, 'label' => $label, 'late' => time() > $promised + 300 && $st !== 'ready', 'ready' => false);
}
