<?php
/*
 * Orders for the staff (dashboard "Bestellungen" and the kitchen monitor): the board of open orders, the orders of a day,
 * moving an order to the next status, deleting test orders. Answers JSON. Needs a login with Reservation-Edit and the
 * token of the page (own key in the session, so it stays valid for a kitchen monitor that is open all day).
 */
session_start();
include('../../config/config.general.php');
include('../classes/mysql_compat.php');
include('../classes/connect.db.php');
include('../classes/database.class.php');
include('../classes/db_queries.db.php');
include('../classes/business.class.php');
require_once('../classes/shop.class.php');
require_once('../classes/shop_uber.class.php');
date_default_timezone_set('Europe/Berlin');

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
function so_out($data) { echo json_encode($data); exit; }

require_once('../classes/session_restore.php'); myseat_restore_session(); // a restarted browser or an expired session: back in from the "stay logged in" cookie
if (empty($_SESSION['valid_user']) || !current_user_can('Reservation-Edit')) {
	http_response_code(403);
	so_out(array('ok' => false, 'error' => 'Keine Berechtigung. Bitte melde dich neu an.'));
}
if (empty($_SESSION['shop_admin_token'])) { $_SESSION['shop_admin_token'] = myseat_admin_token(); } // after a restored session: the same token the page was opened with
shop_ensure_schema();
$op = isset($_REQUEST['op']) ? (string)$_REQUEST['op'] : '';

if ($op === 'uber_retry') {   // the open pages ask for it when a receipt failed: one read per call, so a slow answer of the reader holds up nothing else
	$last = (int)shop_setting('uber_retry_at');
	if (time() - $last < 60) { so_out(array('ok' => true, 'tried' => 0)); }
	shop_setting_set('uber_retry_at', (string)time());
	@set_time_limit(150);
	so_out(array('ok' => true, 'tried' => shop_uber_retry(1), 'uber_alert' => shop_uber_alert()));
}
if ($op === 'board') {
	shop_issue_staff_ping(); shop_issue_chat_purge();
	so_out(array('ok' => true, 'uber_alert' => shop_uber_alert(), 'issues' => shop_issue_open_list(), 'issue_chat' => shop_issue_chat_cfg()['chat'], 'out_n' => shop_out_count(), 'now' => date('H:i'), 'tours_on' => shop_tours_on(), 'orders' => shop_board(), 'drivers' => shop_dispatch_drivers(), 'pause' => shop_pause_state(), 'drive_min' => max(0, min(60, (int)shop_setting('kitchen_drive_min')))));
}
if ($op === 'kitchen') {
	so_out(array('ok' => true, 'uber_alert' => shop_uber_alert(), 'now' => date('H:i'), 'orders' => shop_kitchen_board(), 'done' => shop_kitchen_done()));
}
if ($op === 'day') {
	$date = (isset($_REQUEST['date']) && preg_match('/^\d{4}-\d{2}-\d{2}$/', $_REQUEST['date'])) ? $_REQUEST['date'] : date('Y-m-d');
	$filter = (isset($_REQUEST['filter']) && in_array($_REQUEST['filter'], array('open', 'closed'), true)) ? $_REQUEST['filter'] : 'all';
	so_out(array('ok' => true, 'date' => $date, 'uber_alert' => shop_uber_alert(), 'orders' => shop_day_orders($date, $filter), 'stats' => shop_day_stats($date), 'pause' => shop_pause_state()));
}
// the dishes that can be switched off for today (the dispatch list "Heute aus")
if ($op === 'out_list') { so_out(array('ok' => true, 'products' => shop_out_list())); }
// the driver map of the dispatch (web/fahrerkarte.php): drivers, deliveries, who to ask; the zones (rarely change); the track of one driver
if ($op === 'dispatch_map') { so_out(array_merge(array('ok' => true), shop_dispatch_map())); }
if ($op === 'zones') {
	so_out(array('ok' => true, 'zones' => array_values(array_map(function ($z) { return array('id' => $z['id'], 'name' => $z['name'], 'polygon' => $z['polygon'], 'active' => $z['active']); },
		array_filter(shop_zones_list(), function ($z) { return count($z['polygon']) >= 3; })))));
}
if ($op === 'track') {
	so_out(array('ok' => true, 'points' => shop_driver_track((int)(isset($_REQUEST['driver']) ? $_REQUEST['driver'] : 0), (int)(isset($_REQUEST['hours']) ? $_REQUEST['hours'] : 6), 700)));
}
if ($op === 'drivers_live') {
	so_out(array('ok' => true, 'origin' => shop_origin(), 'drivers' => shop_drivers_live()));
}

// the thread of one report (read only; marks the messages as read)
if ($op === 'issue_thread') { so_out(shop_issue_thread(isset($_GET['id']) ? (int)$_GET['id'] : 0, isset($_GET['since']) ? (int)$_GET['since'] : 0)); }

// everything below changes something: POST with the token
if ($_SERVER['REQUEST_METHOD'] !== 'POST' || !isset($_POST['token']) || empty($_SESSION['shop_admin_token']) || !hash_equals($_SESSION['shop_admin_token'], (string)$_POST['token'])) {
	so_out(array('ok' => false, 'error' => 'Die Sitzung ist abgelaufen. Bitte lade die Seite neu.'));
}
// "Alles dabei?": the reports of the guests about something missing after a delivery (web/classes/shop_issue.class.php): credit (release or other amount), redelivery with a time, take a credit back, close
if ($op === 'issue_reply' || $op === 'issue_ai') {
	$iid = isset($_POST['id']) ? (int)$_POST['id'] : 0;
	$by = isset($_SESSION['valid_user']) && is_string($_SESSION['valid_user']) ? $_SESSION['valid_user'] : 'Disposition';
	$r = $op === 'issue_reply' ? shop_issue_staff_say($iid, isset($_POST['text']) ? (string)$_POST['text'] : '', $by) : shop_issue_ai_toggle($iid, !empty($_POST['off']));
	so_out(array_merge($r, array('issues' => shop_issue_open_list())));
}
if (in_array($op, array('issue_credit', 'issue_redeliver', 'issue_revoke', 'issue_close'), true)) {
	$iid = isset($_POST['id']) ? (int)$_POST['id'] : 0;
	$by = isset($_SESSION['valid_user']) && is_string($_SESSION['valid_user']) ? $_SESSION['valid_user'] : 'Disposition';
	if ($op === 'issue_credit') {
		$cents = isset($_POST['cents']) ? (int)round((float)str_replace(',', '.', (string)$_POST['cents']) * 100) : 0;
		$r = shop_issue_credit($iid, $cents, $by);
	} elseif ($op === 'issue_redeliver') { $r = shop_issue_redeliver($iid, isset($_POST['minutes']) ? (int)$_POST['minutes'] : 20, $by); }
	elseif ($op === 'issue_revoke') { $r = shop_issue_revoke($iid, $by); }
	else { $r = shop_issue_close($iid, $by); }
	so_out(array_merge($r, array('issues' => shop_issue_open_list())));
}
if ($op === 'pause_set') {
	$kind = (isset($_POST['kind']) && $_POST['kind'] === 'pickup') ? 'pickup' : 'delivery';
	shop_pause_set($kind, !empty($_POST['on']), isset($_POST['minutes']) ? (int)$_POST['minutes'] : 0);
	so_out(array('ok' => true, 'pause' => shop_pause_state()));
}
if ($op === 'report_print') {
	// the two slips of the daily report to the receipt printer on the Raspberry Pi; without a running agent the page prints through the browser
	$date = isset($_POST['date']) ? (string)$_POST['date'] : '';
	if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $date) || !strtotime($date)) { so_out(array('ok' => false, 'error' => 'Das Datum ist ungültig.')); }
	if (!shop_print_agent_alive()) { so_out(array('ok' => true, 'queued' => false)); }
	$kind = isset($_POST['kind']) ? (string)$_POST['kind'] : 'both';
	if ($kind === 'cash' || $kind === 'both') { shop_print_enqueue_report('cash', $date); }
	if ($kind === 'online' || $kind === 'both') { shop_print_enqueue_report('online', $date); }
	so_out(array('ok' => true, 'queued' => true));
}
if ($op === 'lieferando_upload') {
	// a receipt of Lieferando (PDF) put in by hand in the dispatch: the same import as the Pi's printer and n8n (a receipt that is already in is reported, not made twice)
	if (empty($_FILES['pdf']['tmp_name']) || !is_uploaded_file($_FILES['pdf']['tmp_name'])) { so_out(array('ok' => false, 'error' => 'Es kam keine Datei an.')); }
	if ((int)$_FILES['pdf']['size'] > 5 * 1024 * 1024) { so_out(array('ok' => false, 'error' => 'Die Datei ist zu groß (höchstens 5 MB).')); }
	$bytes = file_get_contents($_FILES['pdf']['tmp_name']);
	if ($bytes === false || substr($bytes, 0, 4) !== '%PDF') { so_out(array('ok' => false, 'error' => 'Das ist keine PDF-Datei.')); }
	require_once __DIR__.'/../classes/shop_lieferando.class.php';
	so_out(lieferando_import($bytes));
}
if ($op === 'tour_create') {
	// the dispatch puts deliveries that are in the kitchen into one tour (ids: comma separated)
	$who1 = isset($_SESSION['valid_user']) && is_string($_SESSION['valid_user']) ? $_SESSION['valid_user'] : 'Disposition';
	so_out(shop_tour_create(explode(',', isset($_POST['ids']) ? (string)$_POST['ids'] : ''), $who1));
}
if ($op === 'tour_time') {
	$who1 = isset($_SESSION['valid_user']) && is_string($_SESSION['valid_user']) ? $_SESSION['valid_user'] : 'Disposition';
	so_out(shop_tour_set_time(isset($_POST['letter']) ? (string)$_POST['letter'] : '', isset($_POST['time']) ? (string)$_POST['time'] : '', !empty($_POST['force']), $who1));
}
if ($op === 'tour_ready') {
	$who1 = isset($_SESSION['valid_user']) && is_string($_SESSION['valid_user']) ? $_SESSION['valid_user'] : 'Disposition';
	so_out(shop_tour_ready_all(isset($_POST['letter']) ? (string)$_POST['letter'] : '', $who1));
}
if ($op === 'out_set') {
	$who2 = isset($_SESSION['valid_user']) && is_string($_SESSION['valid_user']) ? $_SESSION['valid_user'] : 'Disposition';
	$r = shop_out_set((int)(isset($_POST['id']) ? $_POST['id'] : 0), !empty($_POST['out']), $who2, isset($_POST['mode']) && $_POST['mode'] === 'always' ? 'always' : 'today');
	so_out($r['ok'] ? array('ok' => true, 'out' => $r['out'], 'blocked' => $r['blocked'], 'title' => $r['title'], 'out_n' => shop_out_count()) : $r);
}
if ($op === 'courier_job') {
	$who0 = isset($_SESSION['valid_user']) && is_string($_SESSION['valid_user']) ? $_SESSION['valid_user'] : 'Disposition';
	$in = array(); foreach (array('name', 'phone', 'street', 'zip', 'city', 'address_note', 'text', 'amount', 'payment') as $k) { $in[$k] = isset($_POST[$k]) ? (string)$_POST[$k] : ''; }
	so_out(shop_create_courier_job($in, $who0));
}
if ($op === 'demo') {
	$new = shop_create_demo_order(isset($_POST['type']) ? (string)$_POST['type'] : 'delivery',
		isset($_POST['street']) ? (string)$_POST['street'] : '', isset($_POST['zip']) ? (string)$_POST['zip'] : '', isset($_POST['city']) ? (string)$_POST['city'] : '');
	so_out($new ? array('ok' => true, 'id' => $new) : array('ok' => false, 'error' => 'Die Testbestellung konnte nicht angelegt werden.'));
}
$id = (int)(isset($_POST['id']) ? $_POST['id'] : 0);
$order = $id ? shop_order($id) : null;
if (!$order) { so_out(array('ok' => false, 'error' => 'Diese Bestellung gibt es nicht.')); }
$who = isset($_SESSION['valid_user']) && is_string($_SESSION['valid_user']) ? $_SESSION['valid_user'] : 'Personal';

if ($op === 'print_job') {
	// the kitchen printer on the Raspberry Pi takes the slip when its agent is alive; otherwise the monitor prints through the browser as before
	if (!shop_print_agent_alive()) { so_out(array('ok' => true, 'queued' => false)); }
	shop_print_enqueue($id, !empty($_POST['full']));
	so_out(array('ok' => true, 'queued' => true));
}
if ($op === 'status') {
	$to = isset($_POST['status']) ? (string)$_POST['status'] : '';
	$allowed = array('new', 'accepted', 'preparing', 'ready', 'delivering', 'done', 'cancelled');
	if (!in_array($to, $allowed, true)) { so_out(array('ok' => false, 'error' => 'Unbekannter Status.')); }
	if ($order['status'] === 'pending') { so_out(array('ok' => false, 'error' => 'Diese Bestellung wartet noch auf die Zahlung.')); }
	// a bon of a tour that the kitchen reports finished waits for the others (the dispatch can send the whole tour on: op tour_ready)
	if ($to === 'ready' && empty($_POST['force']) && shop_tours_on() && !empty($order['tour']) && in_array($order['status'], array('accepted', 'preparing'), true)) {
		$tr = shop_tour_member_done($id); so_out(array('ok' => true, 'waiting' => $tr['waiting']));
	}
	// cash and card orders count as paid when the order is finished
	if ($to === 'done' && $order['payment_method'] !== 'mollie' && $order['payment_status'] !== 'paid') {
		fb_exec("UPDATE ".fb_t('tp_shop_orders')." SET payment_status = 'paid' WHERE id = ?", 'i', array($id));
	}
	shop_set_status($id, $to, $who, (int)(isset($_POST['eta']) ? $_POST['eta'] : 0));
	// cancelling an order paid online: the money does not go back by itself, the dispatch is told
	$refund = ($to === 'cancelled' && $order['payment_method'] === 'mollie' && $order['payment_status'] === 'paid') ? shop_money((int)$order['total_cents']) : '';
	so_out(array('ok' => true, 'refund' => $refund));
}
if ($op === 'reopen') {   // the kitchen monitor's Erledigt list: an order reported finished by mistake goes back to the board
	require_once('../classes/shop_reopen.class.php');
	so_out(shop_kitchen_reopen($id, $who));
}
if ($op === 'tour_remove') {
	so_out(shop_tour_remove($id, $who));
}
if ($op === 'drive') {
	so_out(shop_dispatch_set_drive($id, isset($_POST['min']) ? (string)$_POST['min'] : '', $who));
}
if ($op === 'due') {
	so_out(shop_dispatch_set_due($id, isset($_POST['time']) ? (string)$_POST['time'] : '', $who));
}
if ($op === 'address') {
	so_out(shop_dispatch_edit_address($id, array('street' => isset($_POST['street']) ? $_POST['street'] : '', 'zip' => isset($_POST['zip']) ? $_POST['zip'] : '', 'city' => isset($_POST['city']) ? $_POST['city'] : '', 'note' => isset($_POST['note']) ? $_POST['note'] : '', 'pick_lat' => isset($_POST['pick_lat']) ? $_POST['pick_lat'] : '', 'pick_lng' => isset($_POST['pick_lng']) ? $_POST['pick_lng'] : ''), $who));
}
if ($op === 'to_delivery') {
	so_out(shop_order_to_delivery($id, array('street' => isset($_POST['street']) ? $_POST['street'] : '', 'zip' => isset($_POST['zip']) ? $_POST['zip'] : '', 'city' => isset($_POST['city']) ? $_POST['city'] : '', 'note' => isset($_POST['note']) ? $_POST['note'] : '',
		'pick_lat' => isset($_POST['pick_lat']) ? $_POST['pick_lat'] : '', 'pick_lng' => isset($_POST['pick_lng']) ? $_POST['pick_lng'] : ''), $who));
}
if ($op === 'retry') {
	so_out(shop_dispatch_retry_order($id, array('street' => isset($_POST['street']) ? $_POST['street'] : '', 'zip' => isset($_POST['zip']) ? $_POST['zip'] : '', 'city' => isset($_POST['city']) ? $_POST['city'] : '',
		'note' => isset($_POST['note']) ? $_POST['note'] : '', 'phone' => isset($_POST['phone']) ? $_POST['phone'] : '', 'pick_lat' => isset($_POST['pick_lat']) ? $_POST['pick_lat'] : '', 'pick_lng' => isset($_POST['pick_lng']) ? $_POST['pick_lng'] : ''), $who));
}
if ($op === 'assign') {
	so_out(shop_dispatch_assign_order($id, (int)(isset($_POST['driver']) ? $_POST['driver'] : 0), $who));
}
if ($op === 'release_to_pool') {
	so_out(shop_dispatch_release_order($id, $who));
}
if ($op === 'delete_test') {
	so_out(shop_delete_test_order($id) ? array('ok' => true) : array('ok' => false, 'error' => 'Nur Testbestellungen können gelöscht werden.'));
}
so_out(array('ok' => false, 'error' => 'Unbekannte Aktion.'));
