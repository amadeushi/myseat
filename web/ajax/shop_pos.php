<?php
/*
 * Backend of the POS page (web/content/orders_pos.page.php): the full menu to pick from, a live zone/fee check
 * while typing an address, a caller's order history by phone, the incoming-call banner, and creating the order
 * itself. Needs a login with Reservation-Edit, same as the rest of the "Bestellungen" dashboard.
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
function pos_out($data) { echo json_encode($data); exit; }

if (empty($_SESSION['valid_user']) || !current_user_can('Reservation-Edit')) {
	http_response_code(403);
	pos_out(array('ok' => false, 'error' => 'Keine Berechtigung. Bitte melde dich neu an.'));
}
shop_ensure_schema();

$body = array();
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
	$raw = file_get_contents('php://input');
	$body = json_decode((string)$raw, true);
	if (!is_array($body)) { $body = $_POST; }
}
$op = isset($_GET['op']) ? (string)$_GET['op'] : (isset($body['op']) ? (string)$body['op'] : '');

if ($op === 'menu') {
	pos_out(array('ok' => true, 'categories' => shop_pos_catalog()));
}
if ($op === 'zone') {
	$street = mb_substr((string)(isset($_GET['street']) ? $_GET['street'] : ''), 0, 160);
	$zip = mb_substr((string)(isset($_GET['zip']) ? $_GET['zip'] : ''), 0, 10);
	$city = mb_substr((string)(isset($_GET['city']) ? $_GET['city'] : ''), 0, 80);
	$r = shop_find_zone($street, $zip, $city);
	if (!$r['ok']) { pos_out(array('ok' => false, 'error' => $r['error'], 'reason' => isset($r['reason']) ? $r['reason'] : '', 'candidates' => isset($r['candidates']) ? $r['candidates'] : array())); }
	pos_out(array('ok' => true, 'zone' => array('id' => $r['zone']['id'], 'name' => $r['zone']['name'], 'fee' => $r['zone']['fee_cents'], 'min' => $r['zone']['min_order_cents']),
		'postcode' => isset($r['postcode']) ? $r['postcode'] : '', 'lat' => $r['lat'], 'lng' => $r['lng']));
}
// street suggestions while the staff types (Google Places through the server, see shop_places_suggest); a login is the limit, plus a cap per minute against runaway scripts
if ($op === 'address_suggest' || $op === 'address_pick') {
	if (!shop_places_on()) { pos_out(array('ok' => true, 'items' => array(), 'off' => true)); }
	$w = isset($_SESSION['pos_places']) && is_array($_SESSION['pos_places']) ? $_SESSION['pos_places'] : array('t' => 0, 'n' => 0);
	if (time() - $w['t'] > 60) { $w = array('t' => time(), 'n' => 0); }
	$w['n']++; $_SESSION['pos_places'] = $w;
	if ($w['n'] > 90) { pos_out(array('ok' => true, 'items' => array(), 'throttled' => true)); }
	$st = isset($_GET['st']) ? (string)$_GET['st'] : '';
	if ($op === 'address_suggest') { pos_out(shop_places_suggest(isset($_GET['q']) ? (string)$_GET['q'] : '', $st)); }
	pos_out(shop_places_pick(isset($_GET['id']) ? (string)$_GET['id'] : '', $st));
}
// district and driving way of a confirmed address: slower (two outside services), so asked for after the zone answered
if ($op === 'zone_info') {
	pos_out(array_merge(array('ok' => true), shop_pos_zone_info((float)(isset($_GET['lat']) ? $_GET['lat'] : 0), (float)(isset($_GET['lng']) ? $_GET['lng'] : 0),
		mb_substr((string)(isset($_GET['street']) ? $_GET['street'] : ''), 0, 160), mb_substr((string)(isset($_GET['zip']) ? $_GET['zip'] : ''), 0, 10))));
}
// what the caller can be told (time, hours, pause), the caller himself, the dishes ordered most, the last orders of the till
if ($op === 'quote') { pos_out(array_merge(array('ok' => true), shop_pos_quote(isset($_GET['type']) ? (string)$_GET['type'] : 'delivery'))); }
if ($op === 'customer') { pos_out(array_merge(array('ok' => true), shop_pos_customer(isset($_GET['phone']) ? (string)$_GET['phone'] : ''))); }
// guests by name, while the staff types it
if ($op === 'guest_search') {
	require_once('../classes/shop_customers.class.php');
	pos_out(array('ok' => true, 'guests' => shop_pos_guest_search(mb_substr((string)(isset($_GET['q']) ? $_GET['q'] : ''), 0, 80))));
}
if ($op === 'popular') { pos_out(array('ok' => true, 'ids' => shop_pos_popular())); }
if ($op === 'recent') { pos_out(array('ok' => true, 'orders' => shop_pos_recent())); }
if ($op === 'guest_history') {
	$phone = isset($_GET['phone']) ? (string)$_GET['phone'] : '';
	pos_out(array('ok' => true, 'orders' => shop_guest_history($phone)));
}
if ($op === 'last_call') {
	pos_out(array('ok' => true, 'call' => shop_last_call()));
}

// everything below changes something: POST with the admin token
if ($_SERVER['REQUEST_METHOD'] !== 'POST' || !isset($body['token']) || empty($_SESSION['shop_admin_token']) || !hash_equals($_SESSION['shop_admin_token'], (string)$body['token'])) {
	pos_out(array('ok' => false, 'error' => 'Die Sitzung ist abgelaufen. Bitte lade die Seite neu.'));
}
// a gift voucher read out by the caller: number + security code -> balance (wrong pairs are counted, see gv_lookup_guest)
if ($op === 'gvcheck') {
	if (!shop_flag('gv_pay_on')) { pos_out(array('ok' => false, 'error' => 'Geschenkgutscheine lassen sich gerade nicht einlösen (Backend > Gutscheine > Einstellungen).')); }
	$err = '';
	$v = gv_pay_check(mb_substr((string)(isset($body['number']) ? $body['number'] : ''), 0, 30), (string)(isset($body['code']) ? $body['code'] : ''), $err);
	pos_out($v ? array('ok' => true, 'number' => $v['number'], 'balance' => (int)$v['balance_cents'], 'until' => $v['valid_until'] ? date('d.m.Y', strtotime($v['valid_until'])) : '') : array('ok' => false, 'error' => $err));
}
// automatic stamps for orders on the phone: off or on again for this number
if ($op === 'stamp_optout') {
	require_once('../classes/shop_customers.class.php');
	pos_out(shop_cust_stamp_optout(isset($body['phone']) ? (string)$body['phone'] : '', !empty($body['off']), isset($_SESSION['valid_user']) && is_string($_SESSION['valid_user']) ? $_SESSION['valid_user'] : 'Personal'));
}
if ($op === 'create') {
	pos_out(shop_create_manual_order($body));
}
if ($op === 'cancel') {
	pos_out(shop_pos_cancel((int)(isset($body['id']) ? $body['id'] : 0), isset($_SESSION['valid_user']) && is_string($_SESSION['valid_user']) ? $_SESSION['valid_user'] : 'Personal'));
}
pos_out(array('ok' => false, 'error' => 'Unbekannte Aktion.'));
