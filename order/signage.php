<?php
/*
 * The delivery screen for the guests in the restaurant (digital signage, Anthias): how many delivery and pickup orders
 * are in which stage, one anonymous progress bar per delivery, and how long a delivery takes right now. Nothing else
 * leaves the server: no names, addresses, numbers, amounts or positions.
 * signage.php?k=KEY shows the screen, signage.php?k=KEY&json=1 gives the numbers. The screen is switched on in the
 * backend, which makes the link. No session: the screen sends no cookies.
 */
require_once __DIR__.'/../web/classes/mysql_compat.php';
date_default_timezone_set('Europe/Berlin');
include(__DIR__.'/../config/config.general.php');
include(__DIR__.'/../web/classes/connect.db.php');
require_once __DIR__.'/../web/classes/shop.class.php';
require_once __DIR__.'/../web/classes/brand.class.php';
// the key is made in the backend (Einstellungen > Lieferservice); without it, or switched off, the address answers 404
$key = (string)shop_setting('signage_key');
if ($key === '' || !isset($_GET['k']) || !is_string($_GET['k']) || !hash_equals($key, $_GET['k'])) {
	http_response_code(404);
	exit;
}
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex, nofollow');

// orders that concern the kitchen now: pre-orders count from 75 minutes before their time, and an order that was never
// closed stops counting after four hours. A delivery's stage for its line: 1 accepted, 2 cooking, 3 ready, 4 on the road,
// 5 delivered, which stays on the screen for two minutes after it was finished
function signage_counts() {
	$n = array('fresh' => 0, 'kitchen' => 0, 'road' => 0, 'bars' => array(), 'pickup' => array('kitchen' => 0, 'ready' => 0));
	$st = fb_exec("SELECT type, status FROM ".fb_t('tp_shop_orders')."
		WHERE COALESCE(scheduled_at, eta_at, created_at) >= ? AND (
			(type IN ('delivery','pickup') AND status IN ('new','accepted','preparing','ready','delivering') AND (status = 'delivering' OR COALESCE(scheduled_at, eta_at, created_at) <= ?))
			OR (type = 'delivery' AND status = 'done' AND done_at >= ?))",
		'sss', array(date('Y-m-d H:i:s', time() - 4 * 3600), date('Y-m-d H:i:s', time() + 75 * 60), date('Y-m-d H:i:s', time() - 120)));
	$rows = $st ? mysqli_stmt_get_result($st) : false;
	if (!$rows) { return null; } // the screen then treats it like a lost connection instead of showing zeros
	$stage = array('new' => 1, 'accepted' => 1, 'preparing' => 2, 'ready' => 3, 'delivering' => 4, 'done' => 5);
	while ($r = mysqli_fetch_assoc($rows)) {
		if (!isset($stage[$r['status']])) { continue; }
		$s = $stage[$r['status']];
		if ($r['type'] === 'pickup') { $n['pickup'][$s >= 3 ? 'ready' : 'kitchen']++; continue; }
		$n[$s === 1 ? 'fresh' : ($s < 4 ? 'kitchen' : 'road')]++;
		$n['bars'][] = $s;
	}
	rsort($n['bars']); // sorted by stage, so that a bar says nothing about which order it is
	return $n;
}

if (isset($_GET['json'])) {
	header('Content-Type: application/json; charset=utf-8');
	$state = shop_state('delivery');
	$open = !empty($state['open']) && empty($state['paused']) && shop_flag('accepting');
	$n = signage_counts();
	if ($n === null) { http_response_code(503); echo json_encode(array('ok' => false)); exit; }
	echo json_encode($n + array('ok' => true, 'eta' => $open ? (int)$state['lead'] : 0));
	exit;
}
$brand = !empty($settings['brandName']) ? $settings['brandName'] : 'Amadeus';
function signage_v($f) { return $f.'?v='.(int)@filemtime(__DIR__.'/'.$f); }
?>
<!DOCTYPE html>
<html lang="de">
<head>
	<meta charset="utf-8">
	<title><?php echo htmlspecialchars($brand, ENT_QUOTES, 'UTF-8'); ?> Lieferdienst</title>
	<meta name="robots" content="noindex,nofollow">
	<meta name="referrer" content="no-referrer">
	<link rel="stylesheet" href="../web/fonts/fonts.css?v=<?php echo (int)@filemtime(__DIR__.'/../web/fonts/fonts.css'); ?>">
	<link rel="stylesheet" href="<?php echo signage_v('signage.css'); ?>">
</head>
<body>
<div id="stage">
	<header>
		<div class="logo"><?php echo brand_logo_html($brand, 'brand-logo'); ?></div>
		<div id="clock"></div>
	</header>

	<div id="boards" class="boards gone">
		<main class="board">
			<h1>Lieferbestellungen</h1>
			<div id="bars-n" class="stations"><span><b></b>In der Küche</span><span><b></b>Bereit</span><span><b></b>Unterwegs</span><span><b></b>Geliefert</span></div>
			<div id="bars" class="bars"></div>
			<p id="more" class="more"></p>
		</main>
		<section class="board pickup">
			<h1>Abholungen</h1>
			<div id="pbars-n" class="stations"><span><b></b>In der Küche</span><span><b></b>Liegt bereit</span></div>
			<div id="pbars" class="bars"></div>
			<p id="pmore" class="more"></p>
		</section>
	</div>

	<main id="invite" class="invite">
		<img src="zeus_portrait.png" alt="">
		<div>
			<h1>Zeus bringt’s auch<br>nach Hause.</h1>
			<p>Für den Abend, an dem du nicht mehr raus magst.</p>
		</div>
	</main>

	<div id="time" class="time gone">
		<p>Zu dir nach Hause dauert es zurzeit</p>
		<p class="v">ca. <span id="eta"></span> <small>Minuten</small></p>
	</div>

	<aside>
		<h2>Nächstes Mal<br>auf dem Sofa?</h2>
		<img src="<?php echo signage_v('signage_qr.png'); ?>" alt="QR-Code zum Bestellshop">
		<p class="url">app.amds.at/order</p>
		<p class="perk lead">Unser Schnitzel gibt’s auch nach Hause.</p>
	</aside>
</div>
<script src="<?php echo signage_v('signage.js'); ?>"></script>
</body>
</html>
