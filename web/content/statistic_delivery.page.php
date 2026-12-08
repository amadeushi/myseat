<?php
// Statistik > Lieferdienst (p=3&v=delivery): live evaluation of the orders of a chosen period (channels, weekday, time of day, day, area, heat map).
// Included by main_page.php (case '3'); the capability Page-Statistic is checked there. All numbers come from web/ajax/shop_stats.php,
// all drawing is done by web/js/shop_stats.js.
$sd_to = date('Y-m-d');
$sd_from = date('Y-m-d', strtotime('-29 days'));
?>
<link rel="stylesheet" href="js/leaflet/leaflet.css"/>
<link rel="stylesheet" href="css/shop_stats.css?v=<?php echo @filemtime(__DIR__.'/../css/shop_stats.css'); ?>"/>
<div class="content sd-page" id="sd-page" data-from="<?php echo $sd_from; ?>" data-to="<?php echo $sd_to; ?>">
	<div class="orders-bar">
		<h3>Lieferdienst-Auswertung</h3>
		<span class="orders-spacer"></span>
		<button type="button" class="orders-kitchen sd-pdf" id="sd-pdf">PDF-Bericht</button>
		<a class="orders-kitchen" href="main_page.php?p=3">Reservierungs-Auswertung</a>
	</div>

	<div class="sd-report-head" id="sd-report-head"></div>

	<div class="sd-controls">
		<div class="sd-row">
			<span class="sd-label">Zeitraum</span>
			<div class="orders-filter" id="sd-presets" role="group" aria-label="Zeitraum wählen">
				<button type="button" data-period="today" aria-pressed="false">Heute</button>
				<button type="button" data-period="yesterday" aria-pressed="false">Gestern</button>
				<button type="button" data-days="7" aria-pressed="false">7 Tage</button>
				<button type="button" data-days="30" aria-pressed="true">30 Tage</button>
				<button type="button" data-days="90" aria-pressed="false">90 Tage</button>
				<button type="button" data-period="lastmonth" aria-pressed="false">Vormonat</button>
				<button type="button" data-year="1" aria-pressed="false">Dieses Jahr</button>
				<button type="button" data-all="1" aria-pressed="false">Alles</button>
			</div>
			<label class="sd-date">Monat <select id="sd-month"></select></label>
			<label class="sd-date">von <input type="date" id="sd-from" value="<?php echo $sd_from; ?>" max="<?php echo $sd_to; ?>"/></label>
			<label class="sd-date">bis <input type="date" id="sd-to" value="<?php echo $sd_to; ?>" max="<?php echo $sd_to; ?>"/></label>
			<label class="sd-date">Bestellungen
				<select id="sd-status">
					<option value="done">abgeschlossene</option>
					<option value="valid">alle gültigen (auch offene)</option>
				</select>
			</label>
		</div>
		<div class="sd-row">
			<span class="sd-label">Art</span>
			<div class="orders-filter" id="sd-type" role="group" aria-label="Art der Bestellung">
				<button type="button" data-v="all" aria-pressed="true">Alle</button>
				<button type="button" data-v="delivery" aria-pressed="false">Lieferung</button>
				<button type="button" data-v="pickup" aria-pressed="false">Abholung</button>
			</div>
			<span class="sd-label">Kanal</span>
			<div class="orders-filter" id="sd-source" role="group" aria-label="Kanal der Bestellung"></div>
		</div>
		<p class="me-note" id="sd-note" role="status" aria-live="polite"></p>
	</div>

	<div id="sd-body" aria-busy="true">
		<div class="sd-kpis" id="sd-kpis"></div>

		<section class="sd-card">
			<h4>Kanäle</h4>
			<div id="sd-channels"></div>
		</section>

		<div class="sd-two">
			<section class="sd-card">
				<h4>Nach Wochentag</h4>
				<div id="sd-weekday"></div>
			</section>
			<section class="sd-card">
				<h4>Nach Tageszeit</h4>
				<div id="sd-hour"></div>
			</section>
		</div>

		<section class="sd-card">
			<h4>Wochentag und Uhrzeit</h4>
			<p class="sd-hint">Je kräftiger das Gold eines Felds, desto mehr Bestellungen. Maßgeblich ist der Zeitpunkt des Bestelleingangs.</p>
			<div id="sd-matrix" class="sd-scroll"></div>
		</section>

		<section class="sd-card">
			<h4 id="sd-days-title">Verlauf</h4>
			<div id="sd-days" class="sd-scroll"></div>
		</section>

		<section class="sd-card">
			<h4>Woher bestellt wird</h4>
			<p class="sd-hint" id="sd-map-hint">Karte der Lieferadressen in Feldern von 250 m. Gestrichelt: die Liefergebiete.</p>
			<div class="sd-maprow">
				<div class="sd-map" id="sd-map"></div>
				<div class="sd-areas">
					<h5>Nach Liefergebiet</h5>
					<div id="sd-zones"></div>
					<h5>Nach Postleitzahl</h5>
					<div id="sd-zips"></div>
				</div>
			</div>
		</section>
	</div>
</div>
<script src="js/leaflet/leaflet.js"></script>
<script src="js/stats_report.js?v=<?php echo @filemtime(__DIR__.'/../js/stats_report.js'); ?>"></script>
<script src="js/shop_stats.js?v=<?php echo @filemtime(__DIR__.'/../js/shop_stats.js'); ?>"></script>
