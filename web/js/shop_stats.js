/*
 * Statistik > Lieferdienst (web/content/statistic_delivery.page.php): draws the evaluation of web/ajax/shop_stats.php.
 * Period and status need a new request (debounced, a late answer of an older request is dropped); "Art" and "Kanal" only re-draw.
 */
(function () {
	'use strict';
	var page = document.getElementById('sd-page');
	if (!page) { return; }
	var DAYS = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
	var DAYS_LONG = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'];
	var SOURCES = { lieferando: 'Lieferando', shop: 'Eigener Shop', uber_eats: 'Uber Eats', phone: 'Telefon', chat: 'Chat', courier: 'Kurier' };
	var $ = function (id) { return document.getElementById(id); };
	var state = { data: null, type: 'all', source: 'all', seq: 0, timer: 0, mapReady: false, fitted: false };
	var eur = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' });
	var num = new Intl.NumberFormat('de-DE');
	var pct = function (a, b) { return b ? Math.round(1000 * a / b) / 10 : 0; };
	var pctText = function (a, b) { return String(pct(a, b)).replace('.', ',') + ' %'; };

	function h(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
	function srcName(s) { return SOURCES[s] || s; }
	function iso(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
	function addDays(s, n) { var d = new Date(s + 'T12:00:00'); d.setDate(d.getDate() + n); return iso(d); }
	function dmy(s) { return s.slice(8, 10) + '.' + s.slice(5, 7) + '.'; }
	function note(t) { $('sd-note').textContent = t || ''; }

	function pressed(group, value, attr) {
		Array.prototype.forEach.call(group.querySelectorAll('button'), function (b) { b.setAttribute('aria-pressed', b.getAttribute(attr) === value ? 'true' : 'false'); });
	}
	function matches(row) {
		return (state.type === 'all' || row[0] === state.type) && (state.source === 'all' || row[1] === state.source);
	}

	// ---- loading -----------------------------------------------------------------------------------------------
	function load() {
		var from = $('sd-from').value, to = $('sd-to').value;
		if (!from || !to) { return; }
		var mine = ++state.seq;
		$('sd-body').setAttribute('aria-busy', 'true');
		note('Lade ...');
		var xhr = new XMLHttpRequest();
		xhr.open('GET', 'ajax/shop_stats.php?from=' + encodeURIComponent(from) + '&to=' + encodeURIComponent(to) + '&st=' + encodeURIComponent($('sd-status').value));
		xhr.onload = function () {
			if (mine !== state.seq) { return; }
			var r = null;
			try { r = JSON.parse(xhr.responseText); } catch (e) { r = null; }
			if (!r || !r.ok) { note((r && r.error) || 'Die Auswertung konnte nicht geladen werden.'); return; }
			state.data = r; state.fitted = false;
			if (state.source !== 'all' && !sourcesOf(r).some(function (s) { return s === state.source; })) { state.source = 'all'; }
			note('');
			$('sd-body').setAttribute('aria-busy', 'false');
			render();
		};
		xhr.onerror = function () { if (mine === state.seq) { note('Keine Verbindung. Bitte versuche es noch einmal.'); } };
		xhr.send();
	}
	function sourcesOf(d) {
		var seen = {}, out = [];
		d.wh.forEach(function (r) { if (!seen[r[1]]) { seen[r[1]] = 1; out.push(r[1]); } });
		out.sort(function (a, b) { return srcName(a).localeCompare(srcName(b), 'de'); });
		return out;
	}
	function later() { clearTimeout(state.timer); state.timer = setTimeout(load, 300); }

	// ---- drawing -----------------------------------------------------------------------------------------------
	function render() {
		var d = state.data;
		if (!d) { return; }
		drawSources(d);
		var rows = d.wh.filter(matches);
		var n = 0, c = 0, byWd = [0, 0, 0, 0, 0, 0, 0], byHr = new Array(24).fill(0), mx = [], del = 0;
		for (var i = 0; i < 7; i++) { mx.push(new Array(24).fill(0)); }
		rows.forEach(function (r) { n += r[4]; c += r[5]; byWd[r[2]] += r[4]; byHr[r[3]] += r[4]; mx[r[2]][r[3]] += r[4]; if (r[0] === 'delivery') { del += r[4]; } });
		drawKpis(n, c, byWd, byHr, del);
		drawChannels(d);
		drawBars($('sd-weekday'), DAYS_LONG.map(function (l, i) { return { label: l, n: byWd[i] }; }), n);
		var hrs = [];
		for (var hr = 0; hr < 24; hr++) { if (byHr[hr] > 0) { hrs.push(hr); } }
		var h0 = hrs.length ? hrs[0] : 10, h1 = hrs.length ? hrs[hrs.length - 1] : 22, hl = [];
		for (var k = h0; k <= h1; k++) { hl.push({ label: String(k).padStart(2, '0') + ' Uhr', n: byHr[k] }); }
		drawBars($('sd-hour'), hl, n);
		drawMatrix(mx, h0, h1);
		drawDays(d);
		drawAreas(d);
		drawMap(d);
	}

	function drawSources(d) {
		var box = $('sd-source'), list = sourcesOf(d), html = '<button type="button" data-v="all" aria-pressed="' + (state.source === 'all') + '">Alle</button>';
		list.forEach(function (s) { html += '<button type="button" data-v="' + h(s) + '" aria-pressed="' + (state.source === s) + '">' + h(srcName(s)) + '</button>'; });
		box.innerHTML = html;
	}

	function drawKpis(n, c, byWd, byHr, del) {
		var el = $('sd-kpis');
		if (!n) { el.innerHTML = '<p class="orders-empty">Für diesen Zeitraum und diese Auswahl gibt es keine Bestellungen.</p>'; return; }
		var wd = byWd.indexOf(Math.max.apply(null, byWd)), hr = byHr.indexOf(Math.max.apply(null, byHr));
		var tiles = [
			['Bestellungen', num.format(n), ''],
			['Umsatz', eur.format(c / 100), 'inkl. Liefergebühr und Trinkgeld'],
			['Ø Bestellwert', eur.format(c / n / 100), ''],
			['Stärkster Wochentag', DAYS_LONG[wd], num.format(byWd[wd]) + ' Bestellungen'],
			['Stärkste Stunde', String(hr).padStart(2, '0') + '–' + String(hr + 1).padStart(2, '0') + ' Uhr', num.format(byHr[hr]) + ' Bestellungen']
		];
		if (state.type === 'all') { tiles.push(['Davon Lieferungen', pctText(del, n), num.format(del) + ' von ' + num.format(n)]); }
		el.innerHTML = tiles.map(function (t) {
			return '<div class="sd-kpi"><span class="sd-kpi-label">' + h(t[0]) + '</span><span class="sd-kpi-value">' + h(t[1]) + '</span>' + (t[2] ? '<span class="sd-kpi-sub">' + h(t[2]) + '</span>' : '') + '</div>';
		}).join('');
	}

	function drawChannels(d) {
		var agg = {}, total = 0;
		d.wh.forEach(function (r) {
			if (state.type !== 'all' && r[0] !== state.type) { return; }
			var a = agg[r[1]] || (agg[r[1]] = { n: 0, c: 0 }); a.n += r[4]; a.c += r[5]; total += r[4];
		});
		var keys = Object.keys(agg).sort(function (a, b) { return agg[b].n - agg[a].n; });
		if (!keys.length) { $('sd-channels').innerHTML = '<p class="orders-empty">Keine Bestellungen.</p>'; return; }
		var max = agg[keys[0]].n;
		$('sd-channels').innerHTML = keys.map(function (s) {
			var a = agg[s];
			return '<div class="sd-bar' + (state.source === s ? ' is-on' : '') + '"><span class="sd-bar-label">' + h(srcName(s)) + '</span>'
				+ '<span class="sd-bar-track"><span class="sd-bar-fill" style="width:' + (100 * a.n / max) + '%"></span></span>'
				+ '<span class="sd-bar-val">' + num.format(a.n) + ' · ' + pctText(a.n, total) + ' · ' + eur.format(a.c / 100) + ' · Ø ' + eur.format(a.c / a.n / 100) + '</span></div>';
		}).join('');
	}

	function drawBars(el, items, total) {
		var max = 0;
		items.forEach(function (i) { if (i.n > max) { max = i.n; } });
		if (!total) { el.innerHTML = '<p class="orders-empty">Keine Bestellungen.</p>'; return; }
		el.innerHTML = items.map(function (i) {
			return '<div class="sd-bar"><span class="sd-bar-label">' + h(i.label) + '</span>'
				+ '<span class="sd-bar-track"><span class="sd-bar-fill" style="width:' + (max ? 100 * i.n / max : 0) + '%"></span></span>'
				+ '<span class="sd-bar-val">' + num.format(i.n) + ' · ' + pctText(i.n, total) + '</span></div>';
		}).join('');
	}

	function drawMatrix(mx, h0, h1) {
		var max = 0, i, j;
		for (i = 0; i < 7; i++) { for (j = h0; j <= h1; j++) { if (mx[i][j] > max) { max = mx[i][j]; } } }
		if (!max) { $('sd-matrix').innerHTML = '<p class="orders-empty">Keine Bestellungen.</p>'; return; }
		var html = '<table class="sd-matrix"><thead><tr><th></th>';
		for (j = h0; j <= h1; j++) { html += '<th>' + String(j).padStart(2, '0') + '</th>'; }
		html += '</tr></thead><tbody>';
		for (i = 0; i < 7; i++) {
			html += '<tr><th>' + DAYS[i] + '</th>';
			for (j = h0; j <= h1; j++) {
				var v = mx[i][j], step = v ? Math.max(1, Math.ceil(5 * Math.sqrt(v / max))) : 0;
				html += '<td' + (v ? ' class="sd-h' + step + '" title="' + DAYS_LONG[i] + ', ' + String(j).padStart(2, '0') + ' Uhr: ' + v + ' Bestellungen"' : '') + '>' + (v || '') + '</td>';
			}
			html += '</tr>';
		}
		$('sd-matrix').innerHTML = html + '</tbody></table>';
	}

	function drawDays(d) {
		var per = {}, from = d.from, to = d.to;
		d.days.filter(matches).forEach(function (r) { per[r[2]] = (per[r[2]] || 0) + r[3]; });
		var span = Math.round((new Date(to + 'T12:00:00') - new Date(from + 'T12:00:00')) / 86400000) + 1;
		var weekly = span > 92, cols = [], day, dt, key;
		if (!weekly) {
			for (day = from; day <= to; day = addDays(day, 1)) { cols.push({ key: day, label: dmy(day), tip: DAYS[(new Date(day + 'T12:00:00').getDay() + 6) % 7] + ' ' + dmy(day), n: per[day] || 0 }); }
		} else {
			var wk = {}, order = [];
			for (day = from; day <= to; day = addDays(day, 1)) {
				dt = new Date(day + 'T12:00:00'); key = addDays(day, -((dt.getDay() + 6) % 7));
				if (!wk[key]) { wk[key] = { key: key, label: dmy(key), tip: 'Woche ab ' + dmy(key), n: 0 }; order.push(key); }
				wk[key].n += per[day] || 0;
			}
			cols = order.map(function (k) { return wk[k]; });
		}
		$('sd-days-title').textContent = weekly ? 'Verlauf je Woche' : 'Verlauf je Tag';
		var max = 0;
		cols.forEach(function (c) { if (c.n > max) { max = c.n; } });
		if (!max) { $('sd-days').innerHTML = '<p class="orders-empty">Keine Bestellungen.</p>'; return; }
		$('sd-days').innerHTML = '<div class="sd-cols">' + cols.map(function (c) {
			return '<div class="sd-col" title="' + h(c.tip) + ': ' + c.n + ' Bestellungen"><span class="sd-col-n">' + (c.n || '') + '</span><span class="sd-col-bar" style="height:' + (100 * c.n / max) + '%"></span><span class="sd-col-l">' + h(c.label) + '</span></div>';
		}).join('') + '</div>';
	}

	function drawAreas(d) {
		var rows = d.zn.filter(function (r) { return state.source === 'all' || r[0] === state.source; });
		var total = 0, zs = {}, ps = {}, names = {};
		d.zones.forEach(function (z) { names[z.id] = z.name || ('Zone ' + z.id); });
		if (state.type === 'pickup') { rows = []; }
		rows.forEach(function (r) {
			total += r[3];
			var z = zs[r[1]] || (zs[r[1]] = { n: 0, c: 0 }); z.n += r[3]; z.c += r[4];
			var p = ps[r[2] || '–'] || (ps[r[2] || '–'] = { n: 0, c: 0 }); p.n += r[3]; p.c += r[4];
		});
		var table = function (obj, label) {
			var keys = Object.keys(obj).sort(function (a, b) { return obj[b].n - obj[a].n; }).slice(0, 14);
			if (!keys.length) { return '<p class="orders-empty">' + (state.type === 'pickup' ? 'Abholungen haben kein Liefergebiet.' : 'Keine Lieferungen.') + '</p>'; }
			return '<table class="sd-table"><tbody>' + keys.map(function (k) {
				return '<tr><td>' + h(label(k)) + '</td><td class="r">' + num.format(obj[k].n) + '</td><td class="r">' + pctText(obj[k].n, total) + '</td><td class="r">' + eur.format(obj[k].c / 100) + '</td></tr>';
			}).join('') + '</tbody></table>';
		};
		$('sd-zones').innerHTML = table(zs, function (k) { return +k ? (names[k] || 'Zone ' + k) : 'ohne Liefergebiet'; });
		$('sd-zips').innerHTML = table(ps, function (k) { return k; });
	}

	// ---- map ---------------------------------------------------------------------------------------------------
	var map = null, cellLayer = null, zoneLayer = null;
	// gold steps, "more" is brighter on the night map and darker on the light map of the paper report
	var RAMP_NIGHT = ['#6e5226', '#97732f', '#c9a259', '#e2c07f', '#fff0cc'];
	var RAMP_PAPER = ['#d9bd7c', '#b8913f', '#96702a', '#6d4d16', '#43300c'];
	function initMap() {
		if (state.mapReady || typeof L === 'undefined') { return state.mapReady; }
		map = L.map('sd-map', { scrollWheelZoom: false });
		L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; OpenStreetMap' }).addTo(map);
		cellLayer = L.layerGroup().addTo(map); zoneLayer = L.layerGroup().addTo(map);
		map.setView([52.15, 9.95], 12);
		state.mapReady = true;
		return true;
	}
	function drawMap(d) {
		if (!initMap()) { return; }
		cellLayer.clearLayers(); zoneLayer.clearLayers();
		var paper = document.documentElement.classList.contains('sd-printing'), ramp = paper ? RAMP_PAPER : RAMP_NIGHT;
		d.zones.forEach(function (z) { if (z.polygon.length) { L.polygon(z.polygon, { color: paper ? '#444' : '#a89e8c', weight: 1.5, fill: false, dashArray: '4 4' }).addTo(zoneLayer); } });
		var cells = {}, max = 0, total = 0, pts = [];
		if (state.type !== 'pickup') {
			d.grid.forEach(function (g) {
				if (state.source !== 'all' && g[0] !== state.source) { return; }
				var k = g[1] + '|' + g[2], c = cells[k] || (cells[k] = { b: g.slice(1, 5), n: 0 });
				c.n += g[5]; total += g[5];
			});
		}
		Object.keys(cells).forEach(function (k) { if (cells[k].n > max) { max = cells[k].n; } });
		Object.keys(cells).forEach(function (k) {
			var c = cells[k], t = Math.sqrt(c.n / max), i = Math.min(4, Math.floor(t * 5));
			L.rectangle([[c.b[0], c.b[1]], [c.b[2], c.b[3]]], { stroke: false, fillColor: ramp[i], fillOpacity: 0.55 + 0.4 * t }).addTo(cellLayer).bindTooltip(c.n + (c.n === 1 ? ' Lieferung' : ' Lieferungen'), { sticky: true });
			pts.push([c.b[0], c.b[1]], [c.b[2], c.b[3]]);
		});
		$('sd-map-hint').textContent = total
			? 'Karte der Lieferadressen in Feldern von 250 m, stärkstes Feld: ' + max + (max === 1 ? ' Lieferung' : ' Lieferungen') + ' (' + num.format(total) + ' Lieferungen mit Adresspunkt). Gestrichelt: die Liefergebiete.'
			: (state.type === 'pickup' ? 'Abholungen haben keine Lieferadresse.' : 'Keine Lieferungen mit Adresspunkt in dieser Auswahl.');
		setTimeout(function () {
			map.invalidateSize();
			if (pts.length) { map.fitBounds(L.latLngBounds(pts).pad(0.1)); state.fitted = true; }
		}, 50);
	}

	// ---- controls ----------------------------------------------------------------------------------------------
	$('sd-presets').addEventListener('click', function (e) {
		var b = e.target.closest('button');
		if (!b) { return; }
		var today = iso(new Date()), from, to = today, per = b.getAttribute('data-period');
		if (per) { var pr = statsReport.period(per, today); from = pr[0]; to = pr[1]; }
		else if (b.getAttribute('data-days')) { from = addDays(today, -(parseInt(b.getAttribute('data-days'), 10) - 1)); }
		else if (b.getAttribute('data-year')) { from = today.slice(0, 4) + '-01-01'; }
		else { from = addDays(today, -1094); }
		$('sd-from').value = from; $('sd-to').value = to;
		$('sd-month').value = per === 'lastmonth' ? from.slice(0, 7) : '';
		Array.prototype.forEach.call($('sd-presets').querySelectorAll('button'), function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
		load();
	});
	['sd-from', 'sd-to'].forEach(function (id) {
		$(id).addEventListener('change', function () {
			if ($('sd-from').value > $('sd-to').value) { if (id === 'sd-from') { $('sd-to').value = $('sd-from').value; } else { $('sd-from').value = $('sd-to').value; } }
			Array.prototype.forEach.call($('sd-presets').querySelectorAll('button'), function (x) { x.setAttribute('aria-pressed', 'false'); });
			$('sd-month').value = '';
			later();
		});
	});
	statsReport.fillMonths($('sd-month'), iso(new Date()), 0);
	$('sd-month').addEventListener('change', function () {
		if (!this.value) { return; }
		var m = statsReport.month(this.value), today = iso(new Date());
		$('sd-from').value = m[0]; $('sd-to').value = m[1] > today ? today : m[1];
		Array.prototype.forEach.call($('sd-presets').querySelectorAll('button'), function (x) { x.setAttribute('aria-pressed', 'false'); });
		load();
	});
	$('sd-pdf').addEventListener('click', function () {
		var d = state.data;
		if (!d || $('sd-body').getAttribute('aria-busy') === 'true') { return; }
		var st = $('sd-status');
		statsReport.print({
			head: $('sd-report-head'), title: 'Lieferdienstbericht', file: 'Amadeus-Lieferdienst_' + d.from + '_' + d.to, wait: 1500,
			lines: ['Bestelleingang ' + statsReport.range(d.from, d.to), 'Bestellungen: ' + st.options[st.selectedIndex].text + ' · Art: ' + statsReport.pressedText('sd-type') + ' · Kanal: ' + statsReport.pressedText('sd-source')],
			layout: function () { drawMap(d); } // the map has another size on paper and needs a new fit and new tiles
		});
	});
	$('sd-status').addEventListener('change', load);
	$('sd-type').addEventListener('click', function (e) {
		var b = e.target.closest('button');
		if (!b) { return; }
		state.type = b.getAttribute('data-v'); pressed($('sd-type'), state.type, 'data-v'); render();
	});
	$('sd-source').addEventListener('click', function (e) {
		var b = e.target.closest('button');
		if (!b) { return; }
		state.source = b.getAttribute('data-v'); render();
	});
	load();
})();
