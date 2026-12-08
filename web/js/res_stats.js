/*
 * Statistik > Reservierungen (web/content/statistic_res.page.php): draws the evaluation of web/ajax/res_stats.php.
 * The answer holds one anonymous line per reservation of the period and of the period before it; everything is computed here, so the
 * booking-channel filter switches without a new request. A line: [date, minutes, pax, class, source, referer, lead, bookedWd, bookedHr, visit, outlet, gapDays].
 */
(function () {
	'use strict';
	var page = document.getElementById('rs-page');
	if (!page) { return; }
	var DAYS = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
	var DAYS_LONG = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'];
	var $ = function (id) { return document.getElementById(id); };
	var TODAY = page.getAttribute('data-today');
	var state = { data: null, source: 'all', o: parseInt(page.getAttribute('data-outlet'), 10) || 0, seq: 0, timer: 0, outletsDone: false };
	var num = new Intl.NumberFormat('de-DE');
	var dec = new Intl.NumberFormat('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
	var pct = function (a, b) { return b ? 100 * a / b : 0; };
	var pctText = function (a, b) { return b ? dec.format(pct(a, b)) + ' %' : '–'; };

	function h(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
	function iso(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
	function addDays(s, n) { var d = new Date(s + 'T12:00:00'); d.setDate(d.getDate() + n); return iso(d); }
	function dmy(s) { return s.slice(8, 10) + '.' + s.slice(5, 7) + '.'; }
	function wdOf(s) { return (new Date(s + 'T12:00:00').getDay() + 6) % 7; }
	function note(t) { $('rs-note').textContent = t || ''; }
	function hh(n) { return String(n).padStart(2, '0'); }
	function isValid(r) { return r[3] === 'done' || r[3] === 'open' || r[3] === 'noshow'; }

	// ---- loading -----------------------------------------------------------------------------------------------
	function load() {
		var from = $('rs-from').value, to = $('rs-to').value;
		if (!from || !to) { return; }
		var mine = ++state.seq;
		$('rs-body').setAttribute('aria-busy', 'true');
		note('Lade ...');
		var xhr = new XMLHttpRequest();
		xhr.open('GET', 'ajax/res_stats.php?from=' + encodeURIComponent(from) + '&to=' + encodeURIComponent(to) + '&o=' + state.o);
		xhr.onload = function () {
			if (mine !== state.seq) { return; }
			var r = null;
			try { r = JSON.parse(xhr.responseText); } catch (e) { r = null; }
			if (!r || !r.ok) { note((r && r.error) || 'Die Auswertung konnte nicht geladen werden.'); return; }
			state.data = r; note('');
			$('rs-body').setAttribute('aria-busy', 'false');
			outletSelect(r);
			render();
		};
		xhr.onerror = function () { if (mine === state.seq) { note('Keine Verbindung. Bitte versuche es noch einmal.'); } };
		xhr.send();
	}
	function later() { clearTimeout(state.timer); state.timer = setTimeout(load, 300); }
	function outletSelect(r) {
		if (state.outletsDone || r.outlets.length < 2) { return; }
		var html = '<option value="0">Alle</option>' + r.outlets.map(function (o) { return '<option value="' + o.id + '">' + h(o.name) + '</option>'; }).join('');
		$('rs-outlet').innerHTML = html; $('rs-outlet').value = String(state.o); $('rs-outlet-wrap').hidden = false; state.outletsDone = true;
	}

	// ---- figures -----------------------------------------------------------------------------------------------
	function slice(d, from, to) {
		return d.rows.filter(function (r) { return r[0] >= from && r[0] <= to && (state.source === 'all' || r[4] === state.source); });
	}
	function stats(rows) {
		var s = { n: 0, pax: 0, done: 0, noshow: 0, cancel: 0, wait: 0, open: 0, openPast: 0, openFuture: 0, lostPax: 0, online: 0, lead: 0, leadN: 0, known: 0, ret: 0, keyed: 0, gaps: [] };
		rows.forEach(function (r) {
			var c = r[3];
			if (c === 'wait') { s.wait++; return; }
			if (c === 'cancel') { s.cancel++; s.lostPax += r[2]; return; }
			s.n++; s.pax += r[2];
			if (c === 'done') { s.done++; } else if (c === 'noshow') { s.noshow++; s.lostPax += r[2]; } else { s.open++; if (r[0] < TODAY) { s.openPast++; } else { s.openFuture++; } }
			if (r[4] === 'online') { s.online++; }
			if (r[6] >= 0) { s.lead += r[6]; s.leadN++; }
			if (r[9] >= 1) { s.keyed++; if (r[9] >= 2) { s.ret++; } }
			if (r[9] >= 2 && r[11] >= 0 && c !== 'noshow') { s.gaps.push(r[11]); }
		});
		s.known = s.done + s.noshow;
		s.gaps.sort(function (a, b) { return a - b; });
		return s;
	}
	function delta(cur, prev, kind, good) {
		// kind 'rel' = percent change of a count/average, 'pts' = percentage points of a rate; good: 'up' | 'down' | ''
		if (prev === null || prev === undefined || cur === null) { return ''; }
		var diff, txt;
		if (kind === 'pts') { diff = cur - prev; txt = (diff >= 0 ? '+' : '−') + dec.format(Math.abs(diff)) + ' Pkt'; }
		else { if (!prev) { return ''; } diff = 100 * (cur - prev) / prev; txt = (diff >= 0 ? '+' : '−') + dec.format(Math.abs(diff)) + ' %'; }
		var cls = Math.abs(diff) < 0.05 ? '' : ((diff > 0) === (good === 'up') ? ' sd-good' : (good ? ' sd-bad' : ''));
		return '<span class="sd-delta' + cls + '">' + (diff > 0.05 ? '▲ ' : (diff < -0.05 ? '▼ ' : '')) + txt + ' zum Vorzeitraum</span>';
	}

	// ---- drawing -----------------------------------------------------------------------------------------------
	function render() {
		var d = state.data;
		if (!d) { return; }
		var cur = slice(d, d.from, d.to), prev = slice(d, d.pfrom, d.pto);
		var S = stats(cur), P = stats(prev), hasPrev = P.n + P.cancel > 0;
		drawKpis(S, P, hasPrev);
		drawOutcome(S);
		var valid = cur.filter(isValid);
		drawDays(d, valid);
		drawYears(d);
		drawWeekdayHour(d, valid);
		drawParty(valid);
		drawLead(valid);
		drawChannels(cur);
		drawGuests(valid);
		drawGap(valid);
		drawBooked(cur.filter(function (r) { return r[3] !== 'wait' && r[7] >= 0; }));
		drawLoss(cur.filter(function (r) { return r[3] === 'done' || r[3] === 'noshow' || r[3] === 'cancel'; }));
	}

	function drawKpis(S, P, hasPrev) {
		var el = $('rs-kpis');
		if (!S.n && !S.cancel) { el.innerHTML = '<p class="orders-empty">Für diesen Zeitraum und diese Auswahl gibt es keine Reservierungen.</p>'; return; }
		var nsr = S.known ? pct(S.noshow, S.known) : null, nsp = P.known ? pct(P.noshow, P.known) : null;
		var cr = (S.n + S.cancel) ? pct(S.cancel, S.n + S.cancel) : null, cp = (P.n + P.cancel) ? pct(P.cancel, P.n + P.cancel) : null;
		var onl = S.n ? pct(S.online, S.n) : null, onp = P.n ? pct(P.online, P.n) : null;
		var ld = S.leadN ? S.lead / S.leadN : null, ldp = P.leadN ? P.lead / P.leadN : null;
		var rt = S.keyed ? pct(S.ret, S.keyed) : null, rtp = P.keyed ? pct(P.ret, P.keyed) : null;
		var avg = S.n ? S.pax / S.n : null, avgp = P.n ? P.pax / P.n : null;
		var med = median(S.gaps), medp = median(P.gaps), within = S.gaps.length ? pct(S.gaps.filter(function (g) { return g <= 90; }).length, S.gaps.length) : null;
		var tiles = [
			['Reservierungen', num.format(S.n), S.cancel ? 'dazu ' + num.format(S.cancel) + ' storniert' : '', hasPrev ? delta(S.n, P.n, 'rel', 'up') : ''],
			['Gäste', num.format(S.pax), '', hasPrev ? delta(S.pax, P.pax, 'rel', 'up') : ''],
			['Ø Gruppengröße', avg === null ? '–' : dec.format(avg), '', hasPrev ? delta(avg, avgp, 'rel', '') : ''],
			['No-Show-Quote', nsr === null ? '–' : dec.format(nsr) + ' %', S.known ? num.format(S.noshow) + ' von ' + num.format(S.known) + ' mit bekanntem Ausgang' : 'noch kein Ausgang erfasst', hasPrev ? delta(nsr, nsp, 'pts', 'down') : ''],
			['Stornoquote', cr === null ? '–' : dec.format(cr) + ' %', num.format(S.cancel) + ' von ' + num.format(S.n + S.cancel), hasPrev ? delta(cr, cp, 'pts', 'down') : ''],
			['Ausgefallene Plätze', num.format(S.lostPax), 'Gäste durch No-Show und Storno', hasPrev ? delta(S.lostPax, P.lostPax, 'rel', 'down') : ''],
			['Online-Anteil', onl === null ? '–' : dec.format(onl) + ' %', num.format(S.online) + ' über das Buchungsformular', hasPrev ? delta(onl, onp, 'pts', '') : ''],
			['Ø Vorlauf', ld === null ? '–' : dec.format(ld) + ' Tage', 'zwischen Buchung und Besuch', hasPrev ? delta(ld, ldp, 'rel', '') : ''],
			['Wiederkehrende Gäste', rt === null ? '–' : dec.format(rt) + ' %', S.keyed ? num.format(S.ret) + ' von ' + num.format(S.keyed) + ' erkannten Gästen' : 'keine Kontaktdaten', hasPrev ? delta(rt, rtp, 'pts', 'up') : ''],
			['Wiederkehr-Abstand', med === null ? '–' : num.format(med) + ' Tage', med === null ? 'noch keine Wiederkehrer erfasst' : 'Median, ' + dec.format(within) + ' % binnen 90 Tagen (' + num.format(S.gaps.length) + ' Besuche)', hasPrev && med !== null ? delta(med, medp, 'rel', 'down') : '']
		];
		el.innerHTML = tiles.map(function (t) {
			return '<div class="sd-kpi"><span class="sd-kpi-label">' + h(t[0]) + '</span><span class="sd-kpi-value">' + h(t[1]) + '</span>' + (t[2] ? '<span class="sd-kpi-sub">' + h(t[2]) + '</span>' : '') + (t[3] || '') + '</div>';
		}).join('');
	}

	function drawBars(el, items, total, unit) {
		var max = 0;
		items.forEach(function (i) { if (i.n > max) { max = i.n; } });
		if (!total) { el.innerHTML = '<p class="orders-empty">Keine Daten.</p>'; return; }
		el.innerHTML = items.map(function (i) {
			return '<div class="sd-bar' + (i.sub ? ' sd-sub' : '') + '"><span class="sd-bar-label">' + h(i.label) + '</span>'
				+ '<span class="sd-bar-track"><span class="sd-bar-fill' + (i.cls ? ' ' + i.cls : '') + '" style="width:' + (max ? 100 * i.n / max : 0) + '%"></span></span>'
				+ '<span class="sd-bar-val">' + num.format(i.n) + (unit ? ' ' + unit : '') + ' · ' + pctText(i.n, total) + (i.extra ? ' · ' + h(i.extra) : '') + '</span></div>';
		}).join('');
	}

	function drawOutcome(S) {
		var total = S.n + S.cancel + S.wait;
		$('rs-outcome-hint').textContent = S.openPast ? S.openPast + ' vergangene Reservierung' + (S.openPast === 1 ? ' hat' : 'en haben') + ' keinen erfassten Ausgang (weder erschienen noch No-Show). Sie zählen nicht in die No-Show-Quote.' : '';
		drawBars($('rs-outcome'), [
			{ label: 'Erschienen', n: S.done },
			{ label: 'Bevorstehend', n: S.openFuture },
			{ label: 'Ohne Ausgang', n: S.openPast, cls: 'sd-muted' },
			{ label: 'No-Show', n: S.noshow, cls: 'sd-warn' },
			{ label: 'Storniert', n: S.cancel, cls: 'sd-warn' },
			{ label: 'Warteliste', n: S.wait, cls: 'sd-muted' }
		], total, '');
	}

	var MONTH_NAMES = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
	// guests per month, this year against the year before; follows the booking way filter, not the period
	function drawYears(d) {
		var cur = new Array(12).fill(0), last = new Array(12).fill(0);
		(d.months || []).forEach(function (r) {
			if (state.source !== 'all' && r[2] !== state.source) { return; }
			(r[0] === d.year ? cur : last)[r[1] - 1] += r[3];
		});
		var sum = function (a) { return a.reduce(function (x, y) { return x + y; }, 0); };
		var change = function (a, b) { return a && b ? (a >= b ? '+' : '−') + dec.format(Math.abs(100 * a / b - 100)) + ' %' : '–'; };
		var row = function (label, a, b, tag) {
			return '<tr><' + tag + '>' + label + '</' + tag + '><' + tag + ' class="r">' + num.format(a) + '</' + tag + '><' + tag + ' class="r">' + num.format(b) + '</' + tag + '><' + tag + ' class="r">' + change(a, b) + '</' + tag + '></tr>';
		};
		$('rs-years').innerHTML = '<table class="sd-table sd-years"><thead><tr><th>Monat</th><th class="r">' + d.year + '</th><th class="r">' + (d.year - 1) + '</th><th class="r">Veränderung</th></tr></thead><tbody>'
			+ MONTH_NAMES.map(function (m, i) { return row(m, cur[i], last[i], 'td'); }).join('')
			+ '</tbody><tfoot>' + row('Gesamt', sum(cur), sum(last), 'th') + '</tfoot></table>';
	}

	function drawDays(d, valid) {
		var per = {}, guests = {};
		valid.forEach(function (r) { per[r[0]] = (per[r[0]] || 0) + 1; guests[r[0]] = (guests[r[0]] || 0) + r[2]; });
		var from = d.from, to = d.to, span = Math.round((new Date(to + 'T12:00:00') - new Date(from + 'T12:00:00')) / 86400000) + 1;
		var weekly = span > 92, cols = [], day, key;
		if (!weekly) {
			for (day = from; day <= to; day = addDays(day, 1)) { cols.push({ label: dmy(day), tip: DAYS[wdOf(day)] + ' ' + dmy(day), n: guests[day] || 0, r: per[day] || 0, future: day >= TODAY }); }
		} else {
			var wk = {}, order = [];
			for (day = from; day <= to; day = addDays(day, 1)) {
				key = addDays(day, -wdOf(day));
				if (!wk[key]) { wk[key] = { label: dmy(key), tip: 'Woche ab ' + dmy(key), n: 0, r: 0, future: key >= TODAY }; order.push(key); }
				wk[key].n += guests[day] || 0; wk[key].r += per[day] || 0;
			}
			cols = order.map(function (k) { return wk[k]; });
		}
		$('rs-days-title').textContent = weekly ? 'Gäste je Woche' : 'Gäste je Tag';
		var max = 0;
		cols.forEach(function (c) { if (c.n > max) { max = c.n; } });
		if (!max) { $('rs-days').innerHTML = '<p class="orders-empty">Keine Reservierungen.</p>'; return; }
		$('rs-days').innerHTML = '<div class="sd-cols">' + cols.map(function (c) {
			return '<div class="sd-col" title="' + h(c.tip) + ': ' + c.n + ' Gäste, ' + c.r + ' Reservierungen' + (c.future ? ' (bevorstehend)' : '') + '"><span class="sd-col-n">' + (c.n || '') + '</span><span class="sd-col-bar' + (c.future ? ' sd-future' : '') + '" style="height:' + (100 * c.n / max) + '%"></span><span class="sd-col-l">' + h(c.label) + '</span></div>';
		}).join('') + '</div>';
	}

	function drawWeekdayHour(d, valid) {
		var wdG = [0, 0, 0, 0, 0, 0, 0], hrG = new Array(24).fill(0), mx = [], i, total = 0;
		for (i = 0; i < 7; i++) { mx.push(new Array(24).fill(0)); }
		valid.forEach(function (r) { var w = wdOf(r[0]), hr = Math.floor(r[1] / 60); wdG[w] += r[2]; hrG[hr] += r[2]; mx[w][hr] += r[2]; total += r[2]; });
		var occ = [0, 0, 0, 0, 0, 0, 0], day;
		for (day = d.from; day <= d.to; day = addDays(day, 1)) { occ[wdOf(day)]++; }
		drawBars($('rs-weekday'), DAYS_LONG.map(function (l, k) { return { label: l, n: wdG[k], extra: occ[k] ? 'Ø ' + dec.format(wdG[k] / occ[k]) + ' je ' + DAYS[k] : '' }; }), total, 'Gäste');
		var hrs = [];
		for (var hr = 0; hr < 24; hr++) { if (hrG[hr] > 0) { hrs.push(hr); } }
		var h0 = hrs.length ? hrs[0] : 11, h1 = hrs.length ? hrs[hrs.length - 1] : 21, hl = [];
		for (var k = h0; k <= h1; k++) { hl.push({ label: hh(k) + ' Uhr', n: hrG[k] }); }
		drawBars($('rs-hour'), hl, total, 'Gäste');
		matrix($('rs-matrix'), mx, h0, h1, 'Gäste');
	}

	function matrix(el, mx, h0, h1, what) {
		var max = 0, i, j;
		for (i = 0; i < 7; i++) { for (j = h0; j <= h1; j++) { if (mx[i][j] > max) { max = mx[i][j]; } } }
		if (!max) { el.innerHTML = '<p class="orders-empty">Keine Daten.</p>'; return; }
		var html = '<table class="sd-matrix"><thead><tr><th></th>';
		for (j = h0; j <= h1; j++) { html += '<th>' + hh(j) + '</th>'; }
		html += '</tr></thead><tbody>';
		for (i = 0; i < 7; i++) {
			html += '<tr><th>' + DAYS[i] + '</th>';
			for (j = h0; j <= h1; j++) {
				var v = mx[i][j], step = v ? Math.max(1, Math.ceil(5 * Math.sqrt(v / max))) : 0;
				html += '<td' + (v ? ' class="sd-h' + step + '" title="' + DAYS_LONG[i] + ', ' + hh(j) + ' Uhr: ' + v + ' ' + what + '"' : '') + '>' + (v || '') + '</td>';
			}
			html += '</tr>';
		}
		el.innerHTML = html + '</tbody></table>';
	}

	function bucket(v, defs) { for (var i = 0; i < defs.length; i++) { if (v <= defs[i][0]) { return i; } } return defs.length - 1; }
	var PARTY = [[1, '1 Person'], [2, '2 Personen'], [4, '3–4 Personen'], [6, '5–6 Personen'], [9, '7–9 Personen'], [14, '10–14 Personen'], [9999, '15 und mehr']];
	function drawParty(valid) {
		var n = new Array(PARTY.length).fill(0), g = new Array(PARTY.length).fill(0);
		valid.forEach(function (r) { var b = bucket(r[2], PARTY); n[b]++; g[b] += r[2]; });
		drawBars($('rs-party'), PARTY.map(function (p, i) { return { label: p[1], n: n[i], extra: num.format(g[i]) + ' Gäste' }; }), valid.length, 'Res.');
	}

	var LEAD = [[0, 'Am selben Tag'], [2, '1–2 Tage'], [7, '3–7 Tage'], [14, '8–14 Tage'], [30, '15–30 Tage'], [99999, 'Mehr als 30 Tage']];
	function drawLead(valid) {
		var rows = valid.filter(function (r) { return r[6] >= 0; }), n = new Array(LEAD.length).fill(0);
		rows.forEach(function (r) { n[bucket(r[6], LEAD)]++; });
		drawBars($('rs-lead'), LEAD.map(function (p, i) { return { label: p[1], n: n[i] }; }), rows.length, 'Res.');
	}

	var TAG_LABEL = { gbp: 'Google-Unternehmensprofil', google: 'Google-Unternehmensprofil', qr: 'QR-Code', flyer: 'Flyer', insta: 'Instagram', instagram: 'Instagram', fb: 'Facebook', facebook: 'Facebook', wa: 'WhatsApp', whatsapp: 'WhatsApp', mail: 'E-Mail', newsletter: 'Newsletter' };
	function tagLabel(tag) { return TAG_LABEL[tag] || ('Quelle: ' + tag); }
	function drawChannels(cur) {
		var rows = cur.filter(function (r) { return r[3] !== 'wait'; }), src = { online: 0, team: 0, import: 0 }, ref = { web: 0, google: 0, direct: 0, unknown: 0 }, tags = {};
		rows.forEach(function (r) {
			src[r[4]]++;
			if (r[4] !== 'online') { return; }
			if (r[5].indexOf('q:') === 0) { tags[r[5].slice(2)] = (tags[r[5].slice(2)] || 0) + 1; } else if (ref[r[5]] !== undefined) { ref[r[5]]++; }
		});
		var list = [
			{ label: 'Online-Formular', n: src.online },
			{ label: 'Eigene Website', n: ref.web, sub: true },
			{ label: 'Google', n: ref.google, sub: true }
		];
		Object.keys(tags).sort(function (a, b) { return tags[b] - tags[a]; }).forEach(function (t) { list.push({ label: tagLabel(t), n: tags[t], sub: true }); });
		list.push({ label: 'Direktlink / sonstige', n: ref.direct, sub: true }, { label: 'Nicht mehr bekannt', n: ref.unknown, sub: true, cls: 'sd-muted' },
			{ label: 'Team', n: src.team }, { label: 'Import', n: src.import, cls: 'sd-muted' });
		drawBars($('rs-channels'), list, rows.length, 'Res.');
	}

	function drawGuests(valid) {
		var c = [0, 0, 0, 0];
		valid.forEach(function (r) { c[r[9]]++; });
		drawBars($('rs-guests'), [
			{ label: 'Erster Besuch', n: c[1] },
			{ label: 'Zweiter Besuch', n: c[2] },
			{ label: 'Dritter Besuch und mehr', n: c[3] },
			{ label: 'Nicht erkennbar', n: c[0], cls: 'sd-muted' }
		], valid.length, 'Res.');
	}

	function median(sorted) {
		if (!sorted.length) { return null; }
		var m = Math.floor(sorted.length / 2);
		return sorted.length % 2 ? sorted[m] : Math.round((sorted[m - 1] + sorted[m]) / 2);
	}
	var GAP = [[7, 'Innerhalb einer Woche'], [30, '8–30 Tage'], [90, '31–90 Tage'], [180, '91–180 Tage'], [365, '181–365 Tage'], [99999, 'Mehr als ein Jahr']];
	function drawGap(valid) {
		var rows = valid.filter(function (r) { return r[9] >= 2 && r[11] >= 0 && r[3] !== 'noshow'; }), n = new Array(GAP.length).fill(0);
		rows.forEach(function (r) { n[bucket(r[11], GAP)]++; });
		drawBars($('rs-gap'), GAP.map(function (p, i) { return { label: p[1], n: n[i] }; }), rows.length, 'Besuche');
	}

	function drawBooked(rows) {
		var mx = [], i, hrs = [];
		for (i = 0; i < 7; i++) { mx.push(new Array(24).fill(0)); }
		rows.forEach(function (r) { mx[r[7]][r[8]]++; });
		for (var hr = 0; hr < 24; hr++) { for (i = 0; i < 7; i++) { if (mx[i][hr]) { hrs.push(hr); break; } } }
		matrix($('rs-booked'), mx, hrs.length ? hrs[0] : 8, hrs.length ? hrs[hrs.length - 1] : 22, 'Buchungen');
	}

	function drawLoss(rows) {
		function table(el, keyFn, labels) {
			var agg = labels.map(function () { return { n: 0, ns: 0, cx: 0 }; });
			rows.forEach(function (r) { var k = keyFn(r); if (k < 0) { return; } agg[k].n++; if (r[3] === 'noshow') { agg[k].ns++; } else if (r[3] === 'cancel') { agg[k].cx++; } });
			var html = '<table class="sd-table"><thead><tr><th></th><th class="r">Res.</th><th class="r">No-Show</th><th class="r">Storno</th></tr></thead><tbody>';
			agg.forEach(function (a, i) {
				if (!a.n) { return; }
				var hot = function (x) { return a.n >= 8 && pct(x, a.n) >= 15 ? ' class="r sd-hot"' : ' class="r"'; };
				html += '<tr><td>' + h(labels[i]) + '</td><td class="r">' + a.n + '</td><td' + hot(a.ns) + '>' + pctText(a.ns, a.n) + '</td><td' + hot(a.cx) + '>' + pctText(a.cx, a.n) + '</td></tr>';
			});
			el.innerHTML = rows.length ? html + '</tbody></table>' : '<p class="orders-empty">Keine Daten.</p>';
		}
		table($('rs-loss-wd'), function (r) { return wdOf(r[0]); }, DAYS_LONG);
		table($('rs-loss-pax'), function (r) { return bucket(r[2], PARTY); }, PARTY.map(function (p) { return p[1]; }));
		var SRC = ['online', 'team', 'import'];
		table($('rs-loss-src'), function (r) { return SRC.indexOf(r[4]); }, ['Online-Formular', 'Team', 'Import']);
	}

	// ---- controls ----------------------------------------------------------------------------------------------
	$('rs-presets').addEventListener('click', function (e) {
		var b = e.target.closest('button');
		if (!b) { return; }
		var from, to = TODAY, dd = b.getAttribute('data-days'), per = b.getAttribute('data-period');
		if (per) { var pr = statsReport.period(per, TODAY); from = pr[0]; to = pr[1]; }
		else if (dd !== null) { var n = parseInt(dd, 10); if (n < 0) { from = TODAY; to = addDays(TODAY, -n - 1); } else { from = addDays(TODAY, -(n - 1)); } }
		else if (b.getAttribute('data-year')) { from = TODAY.slice(0, 4) + '-01-01'; }
		else { from = addDays(TODAY, -1094); }
		$('rs-from').value = from; $('rs-to').value = to;
		$('rs-month').value = per === 'lastmonth' ? from.slice(0, 7) : '';
		Array.prototype.forEach.call($('rs-presets').querySelectorAll('button'), function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
		load();
	});
	['rs-from', 'rs-to'].forEach(function (id) {
		$(id).addEventListener('change', function () {
			if ($('rs-from').value > $('rs-to').value) { if (id === 'rs-from') { $('rs-to').value = $('rs-from').value; } else { $('rs-from').value = $('rs-to').value; } }
			Array.prototype.forEach.call($('rs-presets').querySelectorAll('button'), function (x) { x.setAttribute('aria-pressed', 'false'); });
			$('rs-month').value = '';
			later();
		});
	});
	statsReport.fillMonths($('rs-month'), TODAY, 3);
	$('rs-month').addEventListener('change', function () {
		if (!this.value) { return; }
		var m = statsReport.month(this.value);
		$('rs-from').value = m[0]; $('rs-to').value = m[1];
		Array.prototype.forEach.call($('rs-presets').querySelectorAll('button'), function (x) { x.setAttribute('aria-pressed', 'false'); });
		load();
	});
	$('rs-pdf').addEventListener('click', function () {
		var d = state.data;
		if (!d || $('rs-body').getAttribute('aria-busy') === 'true') { return; }
		var lines = ['Besuche ' + statsReport.range(d.from, d.to) + ' · Vergleich mit ' + statsReport.range(d.pfrom, d.pto), 'Buchungsweg: ' + statsReport.pressedText('rs-source')];
		var o = $('rs-outlet');
		if (!$('rs-outlet-wrap').hidden && o.selectedIndex >= 0) { lines.push('Restaurant: ' + o.options[o.selectedIndex].text); }
		statsReport.print({ head: $('rs-report-head'), title: 'Reservierungsbericht', lines: lines, file: 'Amadeus-Reservierungen_' + d.from + '_' + d.to });
	});
	$('rs-outlet').addEventListener('change', function () { state.o = parseInt($('rs-outlet').value, 10) || 0; load(); });
	$('rs-source').addEventListener('click', function (e) {
		var b = e.target.closest('button');
		if (!b) { return; }
		state.source = b.getAttribute('data-v');
		Array.prototype.forEach.call($('rs-source').querySelectorAll('button'), function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
		render();
	});
	load();
})();
