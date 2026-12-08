<?php
// Statistik > Reservierungen (p=3, the default view): live evaluation of the reservations of a chosen period, compared with the period before.
// Included by main_page.php (case '3'); the capability Page-Statistic is checked there. All numbers come from web/ajax/res_stats.php,
// all drawing is done by web/js/res_stats.js.
$rs_to = date('Y-m-d');
$rs_from = date('Y-m-d', strtotime('-29 days'));
?>
<link rel="stylesheet" href="css/shop_stats.css?v=<?php echo @filemtime(__DIR__.'/../css/shop_stats.css'); ?>"/>
<div class="content sd-page" id="rs-page" data-from="<?php echo $rs_from; ?>" data-to="<?php echo $rs_to; ?>" data-today="<?php echo $rs_to; ?>" data-outlet="<?php echo isset($_SESSION['outletID']) ? (int)$_SESSION['outletID'] : 0; ?>">
	<div class="orders-bar">
		<h3>Reservierungs-Auswertung</h3>
		<span class="orders-spacer"></span>
		<button type="button" class="orders-kitchen sd-pdf" id="rs-pdf">PDF-Bericht</button>
		<a class="orders-kitchen" href="main_page.php?p=3&amp;v=delivery">Lieferdienst-Auswertung</a>
	</div>

	<div class="sd-report-head" id="rs-report-head"></div>

	<div class="sd-controls">
		<div class="sd-row">
			<span class="sd-label">Besuche</span>
			<div class="orders-filter" id="rs-presets" role="group" aria-label="Zeitraum wählen">
				<button type="button" data-days="-14" aria-pressed="false">Nächste 14 Tage</button>
				<button type="button" data-period="today" aria-pressed="false">Heute</button>
				<button type="button" data-period="yesterday" aria-pressed="false">Gestern</button>
				<button type="button" data-days="7" aria-pressed="false">7 Tage</button>
				<button type="button" data-days="30" aria-pressed="true">30 Tage</button>
				<button type="button" data-days="90" aria-pressed="false">90 Tage</button>
				<button type="button" data-period="lastmonth" aria-pressed="false">Vormonat</button>
				<button type="button" data-year="1" aria-pressed="false">Dieses Jahr</button>
				<button type="button" data-all="1" aria-pressed="false">Alles</button>
			</div>
			<label class="sd-date">Monat <select id="rs-month"></select></label>
			<label class="sd-date">von <input type="date" id="rs-from" value="<?php echo $rs_from; ?>"/></label>
			<label class="sd-date">bis <input type="date" id="rs-to" value="<?php echo $rs_to; ?>"/></label>
			<label class="sd-date" id="rs-outlet-wrap" hidden>Restaurant <select id="rs-outlet"></select></label>
		</div>
		<div class="sd-row">
			<span class="sd-label">Buchung</span>
			<div class="orders-filter" id="rs-source" role="group" aria-label="Buchungsweg">
				<button type="button" data-v="all" aria-pressed="true">Alle</button>
				<button type="button" data-v="online" aria-pressed="false">Online</button>
				<button type="button" data-v="team" aria-pressed="false">Team</button>
				<button type="button" data-v="import" aria-pressed="false">Import</button>
			</div>
		</div>
		<p class="me-note" id="rs-note" role="status" aria-live="polite"></p>
	</div>

	<div id="rs-body" aria-busy="true">
		<div class="sd-kpis" id="rs-kpis"></div>

		<section class="sd-card">
			<h4>Was aus den Reservierungen wurde</h4>
			<p class="sd-hint" id="rs-outcome-hint"></p>
			<div id="rs-outcome"></div>
		</section>

		<section class="sd-card">
			<h4 id="rs-days-title">Verlauf</h4>
			<div id="rs-days" class="sd-scroll"></div>
		</section>

		<section class="sd-card">
			<h4>Jahresvergleich: Gäste je Monat</h4>
			<p class="sd-hint">Erwartete Gäste (ohne stornierte) im Jahr des gewählten Zeitraums und im Jahr davor, unabhängig vom Zeitraum. Der laufende Monat und kommende Monate enthalten nur, was bisher gebucht ist. Monate ohne Daten im System zeigen 0.</p>
			<div id="rs-years" class="sd-scroll"></div>
		</section>

		<div class="sd-two">
			<section class="sd-card">
				<h4>Nach Wochentag des Besuchs</h4>
				<div id="rs-weekday"></div>
			</section>
			<section class="sd-card">
				<h4>Nach Uhrzeit des Besuchs</h4>
				<div id="rs-hour"></div>
			</section>
		</div>

		<section class="sd-card">
			<h4>Wochentag und Uhrzeit</h4>
			<p class="sd-hint">Erwartete Gäste je Wochentag und Stunde (ohne stornierte). Je kräftiger das Gold eines Felds, desto mehr Gäste.</p>
			<div id="rs-matrix" class="sd-scroll"></div>
		</section>

		<div class="sd-two">
			<section class="sd-card">
				<h4>Gruppengröße</h4>
				<div id="rs-party"></div>
			</section>
			<section class="sd-card">
				<h4>Vorlauf: wie früh gebucht wird</h4>
				<p class="sd-hint">Tage zwischen Buchung und Besuch (ohne Importe).</p>
				<div id="rs-lead"></div>
			</section>
		</div>

		<div class="sd-two">
			<section class="sd-card">
				<h4>Woher die Buchungen kommen</h4>
				<div id="rs-channels"></div>
			</section>
			<section class="sd-card">
				<h4>Gäste: neu oder wiederkehrend</h4>
				<p class="sd-hint">Erkannt an einem pseudonymen Schlüssel aus E-Mail oder Telefonnummer, der 24 Monate nach dem letzten Besuch gelöscht wird. Besuche vor Einführung des Schlüssels und Reservierungen ohne Kontaktdaten zählen unter „nicht erkennbar".</p>
				<div id="rs-guests"></div>
			</section>
		</div>

		<section class="sd-card">
			<h4>Wiederkehr-Abstand</h4>
			<p class="sd-hint">Wie viele Tage zwischen dem letzten und diesem Besuch lagen, nur für wiederkehrende Gäste. Gezählt wird ab Einführung des Schlüssels; frühere Besuche fehlen.</p>
			<div id="rs-gap"></div>
		</section>

		<section class="sd-card">
			<h4>Wann gebucht wird</h4>
			<p class="sd-hint">Wochentag und Uhrzeit, zu der die Buchung eingegangen ist (ohne Importe).</p>
			<div id="rs-booked" class="sd-scroll"></div>
		</section>

		<section class="sd-card">
			<h4>Ausfälle nach Wochentag, Gruppengröße und Buchungsweg</h4>
			<p class="sd-hint">Anteil No-Shows und Stornos an allen Reservierungen mit bekanntem Ausgang. Kleine Fallzahlen schwanken stark.</p>
			<div class="sd-three">
				<div><h5>Wochentag</h5><div id="rs-loss-wd"></div></div>
				<div><h5>Gruppengröße</h5><div id="rs-loss-pax"></div></div>
				<div><h5>Buchungsweg</h5><div id="rs-loss-src"></div></div>
			</div>
		</section>
	</div>
</div>
<script src="js/stats_report.js?v=<?php echo @filemtime(__DIR__.'/../js/stats_report.js'); ?>"></script>
<script src="js/res_stats.js?v=<?php echo @filemtime(__DIR__.'/../js/res_stats.js'); ?>"></script>
