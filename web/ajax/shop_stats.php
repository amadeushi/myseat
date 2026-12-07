<?php
/*
 * Live evaluation of the delivery service (Statistik > Lieferdienst, web/content/statistic_delivery.page.php).
 * One read-only GET answers JSON for a period: counts and sums by channel, weekday x hour, day, delivery zone, postcode,
 * and the order places as 250 m grid cells (heat map). No names, phones, e-mails or street addresses leave this file.
 * The filters "Art" and "Kanal" are applied in the browser (web/js/shop_stats.js), so switching them needs no new request.
 * Needs a login with Page-Statistic.
 *
 * Parameters: from, to (YYYY-MM-DD, the day of created_at, both included), st = done (finished orders) | valid (everything that
 * is not cancelled, failed or still unpaid). Test orders never count.
 */
session_start();
include('../../config/config.general.php');
include('../classes/mysql_compat.php');
include('../classes/connect.db.php');
include('../classes/database.class.php');
include('../classes/db_queries.db.php');
include('../classes/business.class.php');
require_once('../classes/shop.class.php');
date_default_timezone_set('Europe/Berlin');

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
function ss_out($data) { echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_PARTIAL_OUTPUT_ON_ERROR); exit; }

if (empty($_SESSION['valid_user']) || !current_user_can('Page-Statistic')) {
	http_response_code(403);
	ss_out(array('ok' => false, 'error' => 'Keine Berechtigung. Bitte melde dich neu an.'));
}
shop_ensure_schema();

$from = isset($_GET['from']) ? (string)$_GET['from'] : '';
$to = isset($_GET['to']) ? (string)$_GET['to'] : '';
if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $from) || !preg_match('/^\d{4}-\d{2}-\d{2}$/', $to) || strtotime($from) === false || strtotime($to) === false) {
	ss_out(array('ok' => false, 'error' => 'Bitte wähle einen gültigen Zeitraum.'));
}
if ($from > $to) { $t = $from; $from = $to; $to = $t; }
if (strtotime($to) - strtotime($from) > 3 * 366 * 86400) {
	ss_out(array('ok' => false, 'error' => 'Der Zeitraum darf höchstens drei Jahre umfassen.'));
}
$st = (isset($_GET['st']) && $_GET['st'] === 'valid') ? 'valid' : 'done';
$stSql = $st === 'done' ? "o.status = 'done'" : "o.status NOT IN ('cancelled', 'failed', 'pending')";
$base = "FROM ".fb_t('tp_shop_orders')." o WHERE o.is_test = 0 AND $stSql AND o.created_at >= ? AND o.created_at < ?";
$lo = $from.' 00:00:00';
$hi = date('Y-m-d', strtotime($to.' +1 day')).' 00:00:00';
$ty = 'ss';
$pa = array($lo, $hi);
$src = "COALESCE(NULLIF(o.source, ''), 'shop')";

// weekday (0 = Monday) x hour x channel x kind: the matrix and the bar charts are sums of these rows
$wh = array();
foreach (fb_rows("SELECT o.type AS t, $src AS s, WEEKDAY(o.created_at) AS wd, HOUR(o.created_at) AS hr, COUNT(*) AS n, COALESCE(SUM(o.total_cents), 0) AS c $base GROUP BY t, s, wd, hr", $ty, $pa) as $r) {
	$wh[] = array($r['t'], $r['s'], (int)$r['wd'], (int)$r['hr'], (int)$r['n'], (int)$r['c']);
}
// per day
$days = array();
foreach (fb_rows("SELECT o.type AS t, $src AS s, DATE(o.created_at) AS d, COUNT(*) AS n, COALESCE(SUM(o.total_cents), 0) AS c $base GROUP BY t, s, d ORDER BY d", $ty, $pa) as $r) {
	$days[] = array($r['t'], $r['s'], $r['d'], (int)$r['n'], (int)$r['c']);
}
// per delivery zone and postcode (deliveries only)
$zn = array();
foreach (fb_rows("SELECT $src AS s, COALESCE(o.zone_id, 0) AS z, o.zip AS zip, COUNT(*) AS n, COALESCE(SUM(o.total_cents), 0) AS c $base AND o.type = 'delivery' GROUP BY s, z, zip", $ty, $pa) as $r) {
	$zn[] = array($r['s'], (int)$r['z'], (string)$r['zip'], (int)$r['n'], (int)$r['c']);
}
// order places as grid cells of 250 m (same grid as the heat maps of the analysis): equirectangular metres around 52.15 N / 9.95 E
$K = cos(deg2rad(52.15));
$cell = 250.0;
$cells = array();
foreach (fb_rows("SELECT $src AS s, o.lat AS la, o.lng AS ln $base AND o.type = 'delivery' AND o.lat IS NOT NULL AND o.lng IS NOT NULL AND o.lat <> 0 AND o.lng <> 0", $ty, $pa) as $r) {
	$x = ((float)$r['ln'] - 9.95) * 111320 * $K;
	$y = ((float)$r['la'] - 52.15) * 110574;
	$k = $r['s'].'|'.floor($x / $cell).'|'.floor($y / $cell);
	if (!isset($cells[$k])) { $cells[$k] = array($r['s'], (int)floor($x / $cell), (int)floor($y / $cell), 0); }
	$cells[$k][3]++;
}
$grid = array();
foreach ($cells as $c) {
	$grid[] = array($c[0],
		round(52.15 + $c[2] * $cell / 110574, 6), round(9.95 + $c[1] * $cell / (111320 * $K), 6),
		round(52.15 + ($c[2] + 1) * $cell / 110574, 6), round(9.95 + ($c[1] + 1) * $cell / (111320 * $K), 6), $c[3]);
}
// zone outlines and names for the map and the zone table
$zones = array();
foreach (fb_rows("SELECT id, name, polygon, fee_cents FROM ".fb_t('tp_shop_zones')." ORDER BY id") as $z) {
	$poly = json_decode((string)$z['polygon'], true);
	$zones[] = array('id' => (int)$z['id'], 'name' => (string)$z['name'], 'fee' => (int)$z['fee_cents'], 'polygon' => is_array($poly) ? $poly : array());
}
$withCoords = fb_row("SELECT COUNT(*) AS n $base AND o.type = 'delivery'", $ty, $pa);
ss_out(array('ok' => true, 'from' => $from, 'to' => $to, 'st' => $st, 'wh' => $wh, 'days' => $days, 'zn' => $zn, 'grid' => $grid, 'zones' => $zones,
	'deliveries' => (int)($withCoords ? $withCoords['n'] : 0), 'cell_m' => 250));
