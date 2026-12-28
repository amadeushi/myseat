<?php
/*
 * The order page for guests: menu by category, cart, product dialog. Delivery or pickup is chosen at the top; the
 * cart lives in the browser until the guest goes to the checkout (checkout.php).
 */
require __DIR__.'/bootstrap.inc.php';
if (!$shop_staff) { shop_visit_touch(); }   // a page of the visit: the first one starts the visit time (statistic, shop_visit.class.php; nothing is stored in the browser)
$brand = !empty($settings['brandName']) ? $settings['brandName'] : 'Amadeus';
$lang = 'de';
if (!$shop_public) {
	http_response_code(503);
	header('Retry-After: 3600');
}
$menu = $shop_public ? shop_menu(true, true) : array();
// pizza configurator: its stylesheet and script only travel when a dish has it switched on
$has_conf = false; $has_sn = false;   // $has_sn: a dish with the Schnitzel configurator (3) needs schnitzel.js / .css as well
foreach ($menu as $c0) { foreach ($c0['products'] as $p0) { if (!empty($p0['configurator'])) { $has_conf = true; if ((int)$p0['configurator'] === 3) { $has_sn = true; } } } }
$notice = (string)shop_setting('notice');
$acc_on = $shop_public && shop_acc_enabled(); // guest account: sign-in, order history, favorites, stamp card (konto.js)
$card_cfg = shop_card_cfg();
$card_on = $shop_public && $card_cfg['on'] && !shop_acc_current(); // card game for guests without an account (cardgame.js); the server decides again when it is offered
?>
<!DOCTYPE html>
<html lang="de">
<head>
	<meta charset="utf-8"/>
	<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content"/>
	<meta name="color-scheme" content="dark"/>
	<meta name="theme-color" content="#0c0b0a"/>
	<meta name="robots" content="noindex,nofollow"/>
	<title>Bestellen &ndash; <?php echo shop_h($brand); ?></title>
	<link rel="stylesheet" href="../web/fonts/fonts.css?v=<?php echo @filemtime(__DIR__.'/../web/fonts/fonts.css'); ?>"/>
	<link rel="stylesheet" href="shop.css?v=<?php echo @filemtime(__DIR__.'/shop.css'); ?>"/>
	<?php if ($has_conf): ?><link rel="stylesheet" href="pizza.css?v=<?php echo @filemtime(__DIR__.'/pizza.css'); ?>"/><?php endif; ?>
	<?php if ($has_sn): ?><link rel="stylesheet" href="schnitzel.css?v=<?php echo @filemtime(__DIR__.'/schnitzel.css'); ?>"/><?php endif; ?>
	<?php if ($acc_on): ?><link rel="stylesheet" href="stempel.css?v=<?php echo @filemtime(__DIR__.'/stempel.css'); ?>"/><link rel="stylesheet" href="konto.css?v=<?php echo @filemtime(__DIR__.'/konto.css'); ?>"/><?php endif; ?>
	<?php if ($card_on): ?><link rel="stylesheet" href="cardgame.css?v=<?php echo @filemtime(__DIR__.'/cardgame.css'); ?>"/><?php endif; ?>
<link rel="stylesheet" href="shop-page.css?v=<?php echo @filemtime(__DIR__.'/shop-page.css'); ?>"/>
<link rel="icon" href="/favicon.ico" sizes="any"><link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="manifest.webmanifest">
	<script type="speculationrules">{"prerender":[{"where":{"selector_matches":"a[href='checkout.php']"},"eagerness":"moderate"}]}</script>
</head>
<body class="shop-shell" data-token="<?php echo shop_h($_SESSION['shop_token']); ?>" data-accepting="<?php echo $shop_accepting ? '1' : '0'; ?>" data-account="<?php echo $acc_on ? '1' : '0'; ?>" data-stamp="<?php $sc = shop_stamp_cfg(); echo ($acc_on && $sc['on']) ? (int)$sc['percent'] : 0; ?>">
<?php if (!$shop_public): ?>
	<main class="shop-soon">
		<?php echo brand_logo_html($brand, 'brand-logo'); ?>
		<h1>Bestellen kommt bald</h1>
		<p>Unser Lieferservice startet in Kürze. Bis dahin erreichst du uns telefonisch.</p>
	</main>
<?php else: ?>
	<a class="skip-link" href="#shop-menu">Zur Speisekarte springen</a>
	<header class="shop-top shop-top--menu">
		<div class="shop-top-in">
			<a class="shop-logo" href="./" aria-label="<?php echo shop_h($brand); ?>"><?php echo brand_logo_html($brand, 'brand-logo'); ?></a>
			<div class="shop-mode" role="group" aria-label="Lieferart">
				<button type="button" class="mode-btn" data-mode="delivery" aria-pressed="true">Lieferung</button>
				<button type="button" class="mode-btn" data-mode="pickup" aria-pressed="false">Abholung</button>
			</div>
			<p class="shop-status" id="shop-status" role="status" aria-live="polite"></p>
			<?php if ($shop_accepting): ?><button type="button" class="shop-group-btn" id="gb-top" data-gb-new hidden>Gemeinsam<span class="sx"> bestellen</span></button><?php endif; ?>
			<?php if (shop_flag('chat_on')): ?><a class="shop-chat-inline" href="chat.php"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 5.500A2.500 2.500 0 0 1 6.500 3h11A2.500 2.500 0 0 1 20 5.500v8a2.500 2.500 0 0 1-2.500 2.500H10l-4.500 4v-4H6.500A2.500 2.500 0 0 1 4 13.500z" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linejoin="round"/></svg><span>Per Chat<span class="sx"> bestellen</span></span></a><?php endif; ?>
			<?php if ($acc_on): ?><button type="button" class="acc-btn" id="acc-btn" aria-haspopup="dialog"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="8.500" r="3.800" fill="none" stroke="currentColor" stroke-width="1.700"/><path d="M4.500 20c.7-3.700 3.700-5.700 7.500-5.700s6.800 2 7.500 5.700" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round"/></svg><span id="acc-btn-label">Anmelden</span></button><?php endif; ?>
			<div class="shop-zone" id="shop-zone">
				<button type="button" class="shop-zone-toggle" id="shop-zone-toggle" aria-expanded="false" aria-controls="shop-zone-box"><span class="sx">Liefert ihr zu mir?</span><span class="sn">Liefergebiet</span></button>
				<p class="shop-zone-result" id="shop-zone-result" role="status" aria-live="polite"></p>
				<div class="shop-zone-box" id="shop-zone-box" hidden>
					<div class="co-grid">
						<label class="co-f wide"><span>Straße und Hausnummer</span><input type="text" id="sz-street" autocomplete="street-address" maxlength="120"/></label>
						<label class="co-f"><span>PLZ</span><input type="text" id="sz-zip" inputmode="numeric" autocomplete="postal-code" maxlength="10"/></label>
						<label class="co-f"><span>Ort</span><input type="text" id="sz-city" autocomplete="address-level2" maxlength="80" value="Hildesheim"/></label>
					</div>
					<div class="co-candidates" id="sz-candidates" hidden role="status" aria-live="polite"></div>
					<button type="button" class="shop-zone-w3w-toggle" id="sz-w3w-toggle" hidden>Liegt es an keiner Straße? what3words-Code eingeben</button>
					<div class="co-grid" id="sz-w3w-box" hidden>
						<label class="co-f wide"><span>what3words-Code</span><input type="text" id="sz-w3w" maxlength="40" placeholder="///beispiel.wort.code"/></label>
					</div>
				</div>
			</div>
		</div>
	</header>
	<div class="shop-zone-backdrop" id="shop-zone-backdrop" hidden></div>
	<?php if ($shop_staff && !shop_flag('public')): ?><p class="shop-notice">Vorschau für Mitarbeiter: Gäste sehen diese Seite nicht. Du siehst sie nur als Mitarbeiter.</p><?php endif; ?>
	<?php if ($notice !== ''): ?><p class="shop-notice"><?php echo shop_h($notice); ?></p><?php endif; ?>
	<?php if (!$shop_accepting): ?><p class="shop-notice">Wir nehmen gerade keine Bestellungen an. Du kannst dich schon in Ruhe umsehen.<?php echo $shop_staff ? ' (Vorschau für Mitarbeiter)' : ''; ?></p><?php endif; ?>


	<?php
		// diet filter: only the marks that at least one dish has (the owner ticks them in the menu editor)
		$diet_has = array();
		foreach ($menu as $c0) { foreach ($c0['products'] as $p0) { foreach (array_filter(explode(',', (string)$p0['diet'])) as $f0) { $diet_has[$f0] = true; } } }
		if (isset($diet_has['vegan'])) { $diet_has['veg'] = true; }
		// the marks "Neu" and "Beliebt" (of the dishes that are not sold out today) filter like the diet chips; they go into data-diet of the dish, the diet text of the dish stays as it is
		foreach ($menu as $c0) { foreach ($c0['products'] as $p0) { if (empty($p0['out'])) { if (!empty($p0['isnew'])) { $diet_has['new'] = true; } if (!empty($p0['popular'])) { $diet_has['pop'] = true; } } } }
		$diet_chips = array('new' => 'Neu', 'pop' => 'Beliebt', 'veg' => 'Vegetarisch', 'vegan' => 'Vegan');   // 'spicy' => 'Scharf' is switched off until more than a few dishes carry the mark
	?>
	<?php if ($menu): ?>
	<div class="shop-search-bar">
		<div class="shop-search-in">
			<svg class="shop-search-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M20 20l-4.8-4.8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>
			<input type="search" id="shop-search" placeholder="Gericht oder Zutat suchen" aria-label="Speisekarte durchsuchen" autocomplete="off" enterkeyhint="search"/>
			<button type="button" class="shop-search-clear" id="shop-search-clear" aria-label="Suche löschen" hidden>&times;</button>
			<?php if ($diet_has): ?>
			<button type="button" class="shop-filter-btn" id="shop-filter-btn" aria-expanded="false" aria-controls="shop-filter-panel"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16l-6 7v6l-4 2v-8z"/></svg><span>Filter</span><b id="shop-filter-count" hidden></b></button>
			<div class="shop-filter-panel" id="shop-filter-panel" role="group" aria-label="Filter" hidden><?php foreach ($diet_chips as $dk => $dl): if (isset($diet_has[$dk])): ?><button type="button" class="shop-diet-chip" data-diet="<?php echo $dk; ?>" aria-pressed="false"><?php echo $dl; ?></button><?php endif; endforeach; ?></div>
			<?php endif; ?>
		</div>
	</div>
	<?php endif; ?>

	<?php if ($acc_on): ?><section class="acc-favs" id="acc-favs" aria-label="Deine Favoriten" hidden></section><?php endif; ?>

	<div class="shop-layout">
		<nav class="shop-cats" id="shop-cats" aria-label="Kategorien">
			<?php foreach ($menu as $c): ?><a href="#cat-<?php echo (int)$c['id']; ?>" data-cat="<?php echo (int)$c['id']; ?>"<?php $cn = trim($c['name']); if (mb_strlen($cn) > 40) { echo ' title="'.shop_h($cn).'"'; } ?>><?php echo shop_h(mb_strlen($cn) > 40 ? rtrim(mb_substr($cn, 0, 39)).'…' : $cn); ?></a><?php endforeach; ?>
		</nav>

		<main class="shop-menu" id="shop-menu" tabindex="-1">
			<h1 class="sr-only">Bestellen bei <?php echo shop_h($brand); ?></h1>
			<?php if (!$menu): ?>
				<p class="shop-empty">Die Speisekarte ist noch leer.</p>
			<?php endif; ?>
			<?php foreach ($menu as $ci => $c): ?>
			<section class="shop-cat" id="cat-<?php echo (int)$c['id']; ?>" aria-labelledby="h-<?php echo (int)$c['id']; ?>">
				<h2 id="h-<?php echo (int)$c['id']; ?>"<?php echo mb_strlen(trim($c['name'])) > 48 ? ' class="is-long"' : ''; ?>><?php echo shop_h(trim($c['name'])); ?></h2>
				<?php if (trim($c['description']) !== ''): ?><p class="shop-cat-desc"><?php echo shop_h($c['description']); ?></p><?php endif; ?>
				<ul class="shop-list">
					<?php foreach ($c['products'] as $p):
						$choices = ((int)$p['nvar'] > 0 || (int)$p['nmod'] > 0);
						$from = ((int)$p['nvar'] > 0) ? min((int)$p['price_cents'], (int)$p['vmin']) : (int)$p['price_cents'];
					?>
					<li class="shop-item<?php echo !empty($p['out']) ? ' is-out' : ''; ?>" data-diet="<?php echo shop_h(trim((string)$p['diet'].(empty($p['out']) && !empty($p['isnew']) ? ',new' : '').(empty($p['out']) && !empty($p['popular']) ? ',pop' : ''), ',')); ?>" data-id="<?php echo (int)$p['id']; ?>" data-choices="<?php echo $choices ? '1' : '0'; ?>" data-title="<?php echo shop_h($p['title']); ?>" data-price="<?php echo (int)$p['price_cents']; ?>">
						<div class="shop-item-text">
							<h3><?php echo shop_h($p['title']); ?><?php if (!empty($p['out'])): ?> <span class="shop-mark is-out"><?php echo !empty($p['blocked']) ? 'nicht verfügbar' : 'heute aus'; ?></span><?php else: ?><?php if (!empty($p['isnew'])): ?> <span class="shop-mark is-new">Neu</span><?php endif; ?><?php if (!empty($p['popular'])): ?> <span class="shop-mark is-pop">Beliebt</span><?php endif; ?><?php endif; ?></h3>
							<?php if (trim($p['description']) !== ''): ?><p><?php echo shop_h($p['description']); ?></p><?php endif; ?>
							<?php $dm = array_filter(explode(',', (string)$p['diet'])); if ($dm): ?><p class="shop-diet"><?php if (in_array('vegan', $dm, true)): ?><span>vegan</span><?php elseif (in_array('veg', $dm, true)): ?><span>vegetarisch</span><?php endif; ?><?php if (in_array('spicy', $dm, true)): ?><span class="is-spicy">scharf</span><?php endif; ?></p><?php endif; ?>
						</div>
						<?php if ($p['image_url'] !== '' && shop_img_ok($p['image_url'])): ?><?php $t240 = shop_img_thumb($p['image_url'], 240); $t480 = shop_img_thumb($p['image_url'], 480); $lq = shop_img_lqip($p['image_url']); ?><img class="shop-item-img"<?php if ($lq !== ''): ?> style="background-image:url(<?php echo shop_h($lq); ?>)"<?php endif; ?> src="<?php echo shop_h($t240); ?>"<?php if ($t240 !== $p['image_url']): ?> srcset="<?php echo shop_h($t240); ?> 240w, <?php echo shop_h($t480); ?> 480w" sizes="(min-width: 1024px) 96px, 80px"<?php endif; ?> alt="" loading="lazy" decoding="async" width="80" height="80"/><?php endif; ?>
						<div class="shop-item-buy">
							<span class="shop-price"><?php echo ($choices && (int)$p['nvar'] > 0) ? 'ab ' : ''; ?><?php echo shop_money($from); ?></span>
							<?php $conf = !empty($p['configurator']); $sn = ((int)$p['configurator'] === 3); ?>
							<?php if (!empty($p['out'])): ?><span class="shop-out-note"><?php echo !empty($p['blocked']) ? 'Leider nicht verfügbar' : 'Heute leider aus'; ?></span><?php elseif ($shop_accepting): ?><button type="button" class="shop-add" aria-label="<?php echo shop_h($p['title']); ?> <?php echo $sn ? 'zusammenstellen' : ($conf ? 'selbst belegen' : ($choices ? 'auswählen' : 'hinzufügen')); ?>"><?php echo $sn ? 'Zusammenstellen' : ($conf ? 'Belegen' : ($choices ? 'Wählen' : '+')); ?></button><?php endif; ?>
						</div>
					</li>
					<?php endforeach; ?>
				</ul>
			</section>
			<?php if ($ci === 0): ?>
	<?php
		// Zeus Ride: a small invitation for every guest, in the pixel look of the game. Only while the game is switched on (same condition as the hint on the status page); it opens the game in a new tab,
		// so the basket stays here. The cross closes it for this visit (sessionStorage, no personal data); a new visit shows it again.
		$zrc = shop_ride_cfg();
		if ($zrc['on'] && $zrc['tiers']):
	?>
	<aside class="zr-banner" id="zr-banner" aria-label="Zeus Ride">
		<a class="zr-link" href="ride.php" target="_blank" rel="noopener">
			<img class="zr-scene" src="zeusride_szene.svg?v=<?php echo @filemtime(__DIR__.'/zeusride_szene.svg'); ?>" alt="" width="104" height="96"/>
			<span class="zr-body">
				<img class="zr-title" src="zeusride_titel.svg?v=<?php echo @filemtime(__DIR__.'/zeusride_titel.svg'); ?>" alt="Zeus Ride" width="171" height="27"/>
				<span class="zr-text">Fahr mit dem Lieferroller durch Hildesheim und sammle Zeus-Münzen. <b>Dafür gibt es Rabatt auf deine nächste Bestellung.</b></span>
				<span class="zr-go">Jetzt fahren</span>
			</span>
		</a>
		<button type="button" class="zr-x" id="zr-x" aria-label="Banner schließen"><svg viewBox="0 0 7 7" width="14" height="14" aria-hidden="true" shape-rendering="crispEdges"><path fill="currentColor" d="M0 0h2v1h1v1h1V1h1V0h2v2H6v1H5v1h1v1h1v2H5V6H4V5H3v1H2v1H0V5h1V4h1V3H1V2H0z"/></svg></button>
	</aside>
	<script>(function () { var b = document.getElementById('zr-banner'), x = document.getElementById('zr-x'); if (!b || !x) { return; } try { if (sessionStorage.getItem('zr_x') === '1') { b.hidden = true; return; } } catch (e) {} x.addEventListener('click', function () { b.hidden = true; try { sessionStorage.setItem('zr_x', '1'); } catch (e) {} }); })();</script>
	<?php endif; ?>
			<?php endif; ?>
			<?php endforeach; ?>
			<p class="shop-empty" id="shop-search-empty" hidden>Keine Gerichte gefunden. Versuch es mit einem anderen Begriff.</p>
			<p class="shop-legal">Alle Preise in Euro inklusive gesetzlicher Umsatzsteuer. Angaben zu Allergenen und Zusatzstoffen findest du bei jedem Gericht, bei Fragen sagen wir dir gern Bescheid.</p>
			<?php include __DIR__.'/../api/legal_footer.php'; ?>
		</main>

		<?php if ($shop_accepting): ?>
		<aside class="shop-cart" id="shop-cart" aria-label="Warenkorb">
			<div class="cart-head">
				<h2>Dein Warenkorb</h2>
				<button type="button" class="cart-close" id="cart-close" aria-label="Warenkorb schließen">&times;</button>
			</div>
			<div id="cart-body"></div>
		</aside>
		<?php endif; ?>
	</div>

	<?php if ($shop_accepting): ?>
	<button type="button" class="shop-cartbar" id="cartbar" hidden>
		<span class="cartbar-count" id="cartbar-count">0</span>
		<span class="cartbar-label">Warenkorb ansehen</span>
		<span class="cartbar-total" id="cartbar-total"></span>
	</button>
	<?php if (shop_flag('chat_on')): ?><a class="shop-chat-fab" href="chat.php"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 5.500A2.500 2.500 0 0 1 6.500 3h11A2.500 2.500 0 0 1 20 5.500v8a2.500 2.500 0 0 1-2.500 2.500H10l-4.500 4v-4H6.500A2.500 2.500 0 0 1 4 13.500z" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linejoin="round"/><path d="M8.500 8.500h7M8.500 11.500h4.500" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round"/></svg><span>Per Chat bestellen</span></a>
	<section class="shop-chat-panel" id="chat-panel" role="dialog" aria-modal="false" aria-label="Bestellen im Chat" hidden>
		<div class="scp-head"><span class="scp-title">Bestellen im Chat</span><button type="button" class="scp-close" id="chat-panel-close" aria-label="Chat schließen"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round"/></svg></button></div>
		<iframe class="scp-frame" id="chat-frame" title="Bestell-Chat" data-src="chat.php?embed=1"></iframe>
	</section><?php endif; ?>
	<dialog class="shop-dialog" id="product-dialog" aria-labelledby="pd-title"></dialog>
	<dialog class="gb-dialog" id="group-dialog" aria-label="Gemeinsam bestellen"></dialog>
	<?php if ($has_conf): ?><dialog class="pz" id="pizza-dialog" aria-labelledby="pz-title"></dialog><?php endif; ?>
	<?php endif; ?>
	<?php if ($acc_on): ?><dialog class="gb-dialog acc-dialog" id="acc-dialog" aria-labelledby="acc-title"></dialog><?php endif; ?>
	<div class="shop-toast" id="shop-toast" role="status" aria-live="polite"></div>
	<?php if ($has_conf): ?><script src="pizza.js?v=<?php echo @filemtime(__DIR__.'/pizza.js'); ?>"></script><?php endif; ?>
	<?php if ($has_sn): ?><script src="schnitzel.js?v=<?php echo @filemtime(__DIR__.'/schnitzel.js'); ?>"></script><?php endif; ?>
	<script src="dragscroll.js?v=<?php echo @filemtime(__DIR__.'/dragscroll.js'); ?>"></script>
	<script src="shop.js?v=<?php echo @filemtime(__DIR__.'/shop.js'); ?>"></script>
	<?php if ($acc_on): ?><script src="stempel.js?v=<?php echo @filemtime(__DIR__.'/stempel.js'); ?>"></script><script src="konto.js?v=<?php echo @filemtime(__DIR__.'/konto.js'); ?>"></script><?php endif; ?>
	<?php if ($card_on): ?><script src="cardgame.js?v=<?php echo @filemtime(__DIR__.'/cardgame.js'); ?>" data-after="<?php echo (int)$card_cfg['after']; ?>" data-v="<?php echo max((int)@filemtime(__DIR__.'/cardgame_cards.js'), (int)@filemtime(__DIR__.'/cardgame_wheel.js'), (int)@filemtime(__DIR__.'/cardgame_scratch.js')); ?>" defer></script><?php endif; ?>
<?php endif; ?>
</body>
</html>
