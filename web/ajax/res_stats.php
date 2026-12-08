<?php
/*
 * Live evaluation of the reservations (Statistik > Reservierungen, web/content/statistic_res.page.php).
 * One read-only GET answers JSON with one anonymous line per reservation of the period and of the period before it of the same length
 * (the page compares both). Names, e-mails and phone numbers never leave this file: the e-mail (or, without one, the phone number) is only
 * used here to number the visits of a guest ("visit" 1 = first, 2 = second, 3 = third or more).
 * Needs a login with Page-Statistic.
 *
 * Parameters: from, to (YYYY-MM-DD, the day OF THE VISIT, both included; may lie in the future), o = outlet id (0 = all, default the selected outlet).
 *
 * A line: [date, minutes since midnight, pax, class, source, referer class, lead days, weekday booked (0 = Mon), hour booked, visit no., outlet id, days since the guest's previous visit (-1 = none/unknown)]
 *   class:   done (DEP, STD) | open (NYA: not arrived yet or never marked) | noshow (NSW) | cancel (hidden) | wait (waiting list)
 *   source:  online (booking form) | team (entered by the staff) | import (Resmio import: the booking time is the import time, so lead/booked are -1)
 *   referer: web (own website) | google | direct (any other) | unknown (wiped by the retention job); only for online bookings, '' otherwise
 */
session_start();
include('../../config/config.general.php');
include('../classes/mysql_compat.php');
include('../classes/connect.db.php');
include('../classes/database.class.php');
include('../classes/db_queries.db.php');
include('../classes/business.class.php');
require_once('../classes/guest_stats.class.php');
date_default_timezone_set('Europe/Berlin');

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
function rs_out($data) { echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_PARTIAL_OUTPUT_ON_ERROR); exit; }

if (empty($_SESSION['valid_user']) || !current_user_can('Page-Statistic')) {
	http_response_code(403);
	rs_out(array('ok' => false, 'error' => 'Keine Berechtigung. Bitte melde dich neu an.'));
}

$from = isset($_GET['from']) ? (string)$_GET['from'] : '';
$to = isset($_GET['to']) ? (string)$_GET['to'] : '';
if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $from) || !preg_match('/^\d{4}-\d{2}-\d{2}$/', $to) || strtotime($from) === false || strtotime($to) === false) {
	rs_out(array('ok' => false, 'error' => 'Bitte wähle einen gültigen Zeitraum.'));
}
if ($from > $to) { $t = $from; $from = $to; $to = $t; }
$span = (int)round((strtotime($to) - strtotime($from)) / 86400) + 1;
if ($span > 3 * 366) { rs_out(array('ok' => false, 'error' => 'Der Zeitraum darf höchstens drei Jahre umfassen.')); }
$pto = date('Y-m-d', strtotime($from.' -1 day'));
$pfrom = date('Y-m-d', strtotime($from.' -'.$span.' days'));
// a whole calendar month is compared with the whole month before, whatever their lengths
if (substr($from, 8) === '01' && $to === date('Y-m-t', strtotime($from))) { $pfrom = date('Y-m-01', strtotime($pto)); }

global $dbTables;
$db = $GLOBALS['__mysql_compat_link'];
$T = $dbTables->reservations;
$outlets = array();
$res = mysqli_query($db, "SELECT outlet_id, outlet_name, outlet_max_capacity FROM `".$dbTables->outlets."` ORDER BY outlet_id");
while ($res && ($x = mysqli_fetch_assoc($res))) { $outlets[] = array('id' => (int)$x['outlet_id'], 'name' => html_entity_decode((string)$x['outlet_name'], ENT_QUOTES, 'UTF-8'), 'cap' => (int)$x['outlet_max_capacity']); }
$o = isset($_GET['o']) ? (int)$_GET['o'] : (isset($_SESSION['outletID']) ? (int)$_SESSION['outletID'] : 0);
if ($o < 0) { $o = 0; }

// every reservation up to the end of the period, oldest first: needed to number the visits of a guest over the whole history
$sql = "SELECT reservation_outlet_id AS oid, reservation_date AS d, reservation_time AS t, reservation_pax AS pax, reservation_status AS st, reservation_hidden AS hid, reservation_wait AS wt,
	reservation_booker_name AS bk, reservation_referer AS ref, reservation_timestamp AS ts, reservation_guest_email AS em, reservation_guest_phone AS ph,
	reservation_visit_no AS vno, reservation_ref_class AS rcl, reservation_gap_days AS gap
	FROM `$T` WHERE reservation_date IS NOT NULL AND reservation_date <= ?".($o > 0 ? " AND reservation_outlet_id = ".$o : '')." ORDER BY reservation_date, reservation_time, reservation_id";
$stmt = mysqli_prepare($db, $sql);
mysqli_stmt_bind_param($stmt, 's', $to);
mysqli_stmt_execute($stmt);
$rs = mysqli_stmt_get_result($stmt);
$seen = array();
$lastLive = array();
$known = gs_visits_map();
$rows = array();
while ($x = mysqli_fetch_assoc($rs)) {
	$hid = (int)$x['hid']; $wt = (int)$x['wt']; $st = (string)$x['st'];
	if ($wt === 1) { $cls = 'wait'; } elseif ($hid === 1) { $cls = 'cancel'; } elseif ($st === 'NSW') { $cls = 'noshow'; } elseif ($st === 'DEP' || $st === 'STD') { $cls = 'done'; } else { $cls = 'open'; }
	// visit number: a reservation whose guest data was already wiped carries the number the purge job kept (guest_stats.class.php); a reservation that
	// still has contact data is numbered here: the visits already kept for this guest (all of them lie earlier) plus the earlier ones still in the table
	$visit = 0; $gap = -1;
	if ($x['vno'] !== null) {
		$visit = ((int)$x['vno'] > 0) ? min(3, (int)$x['vno']) : 0;
		if ($visit >= 2 && $x['gap'] !== null) { $gap = (int)$x['gap']; }
	} else {
		$key = gs_key($x['em'], $x['ph']);
		if ($key !== '') {
			$kn = isset($known[$key]) ? $known[$key] : array('v' => 0, 'last' => null);
			$prevDate = isset($lastLive[$key]) ? $lastLive[$key] : $kn['last'];
			$counts = ($cls === 'done' || $cls === 'open');
			if ($counts) { $seen[$key] = (isset($seen[$key]) ? $seen[$key] : 0) + 1; $visit = min(3, $kn['v'] + $seen[$key]); }
			else { $visit = min(3, $kn['v'] + (isset($seen[$key]) ? $seen[$key] : 0) + 1); }
			if ($visit >= 2 && $prevDate) { $gap = min(65000, gs_days_between($prevDate, $x['d'])); }
			if ($counts) { $lastLive[$key] = $x['d']; }
		}
	}
	if ($x['d'] < $pfrom) { continue; }
	$bk = (string)$x['bk'];
	$src = ($bk === 'Contact Form') ? 'online' : ((stripos($bk, 'import') !== false) ? 'import' : 'team');
	$ref = '';
	if ($src === 'online') {
		// the referer is wiped with the other guest data after the retention period (cron/purge_reservation_data.php), which keeps its class beforehand
		$ref = gs_ref_class($x['ref']);
		if ($ref === '') { $ref = ((string)$x['rcl'] !== '') ? (string)$x['rcl'] : 'unknown'; }
	}
	$lead = -1; $bwd = -1; $bhr = -1;
	if ($src !== 'import' && $x['ts']) {
		$ts = strtotime($x['ts']);
		$lead = max(0, (int)floor((strtotime($x['d']) - strtotime(date('Y-m-d', $ts))) / 86400));
		$bwd = (int)date('N', $ts) - 1; $bhr = (int)date('G', $ts);
	}
	$tm = explode(':', (string)$x['t']);
	$rows[] = array($x['d'], (int)$tm[0] * 60 + (isset($tm[1]) ? (int)$tm[1] : 0), (int)$x['pax'], $cls, $src, $ref, $lead, $bwd, $bhr, $visit, (int)$x['oid'], $gap);
}
mysqli_stmt_close($stmt);
// year comparison: expected guests (not cancelled, no waiting list) per month and booking way, for the year of "to" and the year before
$year = (int)substr($to, 0, 4);
$months = array();
$res = mysqli_query($db, "SELECT YEAR(reservation_date) AS y, MONTH(reservation_date) AS m,
	CASE WHEN reservation_booker_name = 'Contact Form' THEN 'online' WHEN reservation_booker_name LIKE '%import%' THEN 'import' ELSE 'team' END AS src, SUM(reservation_pax) AS pax
	FROM `$T` WHERE reservation_hidden = 0 AND reservation_wait = 0 AND reservation_date >= '".($year - 1)."-01-01' AND reservation_date <= '".$year."-12-31'".($o > 0 ? " AND reservation_outlet_id = ".$o : '')."
	GROUP BY y, m, src");
while ($res && ($x = mysqli_fetch_assoc($res))) { $months[] = array((int)$x['y'], (int)$x['m'], $x['src'], (int)$x['pax']); }
rs_out(array('ok' => true, 'from' => $from, 'to' => $to, 'pfrom' => $pfrom, 'pto' => $pto, 'o' => $o, 'outlets' => $outlets, 'today' => date('Y-m-d'), 'rows' => $rows, 'year' => $year, 'months' => $months));
