/* Dispatch screen: loads the board every few seconds, plays a sound for a new order, moves orders on with one tap.
   Landscape: three columns (new, in the kitchen, ready). Portrait (a monitor on its side): bands from top to bottom by urgency - new (decide),
   ready and waiting for a driver, on the road - with the kitchen as one line; every band pages with big buttons (a trackball is the input). */
(function () {
	'use strict';
	var TOKEN = document.body.dataset.token, seen = null, arrivedSeen = null, lastOk = Date.now();

	function $(s, r) { return (r || document).querySelector(s); }
	function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
	function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
	function money(c) { return (c / 100).toFixed(2).replace('.', ',') + ' €'; }
	function nowS() { return Date.now() / 1000; }

	// ---- layout: a big monitor on its side (from about 1000 x 1500) gets the bands (the class is set here so the style sheet and this script agree);
	// a smaller portrait screen (tablet) keeps the single scrolling column of the style sheet
	var PQ = window.matchMedia('(orientation: portrait) and (min-width: 1000px) and (min-height: 1500px)'), P = false;
	function applyLayout() {
		P = PQ.matches; document.body.classList.toggle('is-portrait', P);
		var h = $('#kc-ready'); if (h && h.firstChild) { h.firstChild.nodeValue = P ? 'Fertig, wartet auf Fahrer ' : 'Fertig '; }
	}
	applyLayout();

	// ---- state
	var acked = {}, current = [], drivers = [], pause = null, driveMin = 15;
	var MAXPAGE = { 'new': 3, ready: 4, out: 4 }, PAGE = { 'new': 3, ready: 4, out: 4 }, page = { 'new': 0, ready: 0, out: 0 }, lastAct = Date.now(), IDLE_BACK_MS = 45000;
	var workOpen = false, assignOpen = {}, assignAll = {}, retryOpen = {}, newFlash = false, addrOpen = {}, addrDraft = {}, dueOpen = {}, dueDraft = {};

	// ---- automatic slip: "Bon bei Annahme". Every order that is accepted (by the dispatcher here, or at once when it comes from the till, Lieferando or Uber Eats) prints its delivery slip through the browser, once.
	// What is on the board when the page is opened counts as printed already; the list is kept in the session, so a reload does not print again. The slips go out four seconds apart (a new print replaces the one before in the frame).
	var autoPrint = false, printed = {}, printBase = false, printQueue = [], printBusy = false;
	try { autoPrint = localStorage.getItem('dpAutoPrint') === '1'; var pj = sessionStorage.getItem('dpPrinted'); if (pj) { printed = JSON.parse(pj) || {}; printBase = true; } } catch (e) {}
	function syncAuto() { var a = $('#k-auto'); if (!a) { return; } var t = 'Bon bei Annahme drucken: ' + (autoPrint ? 'an' : 'aus'); a.setAttribute('aria-pressed', autoPrint ? 'true' : 'false'); a.setAttribute('aria-label', t); a.setAttribute('data-tip', t); }
	function pumpPrint() {
		if (printBusy || !printQueue.length) { return; }
		printBusy = true; MonitorPrint.slip(printQueue.shift(), true);
		setTimeout(function () { printBusy = false; pumpPrint(); }, 4000);
	}
	function autoPrintCheck(orders) {
		orders.forEach(function (o) {
			if (['accepted', 'preparing', 'ready', 'delivering', 'done'].indexOf(o.status) < 0 || printed[o.id]) { return; }
			printed[o.id] = 1;
			if (printBase && autoPrint) { printQueue.push(o.id); }
		});
		printBase = true;
		try { sessionStorage.setItem('dpPrinted', JSON.stringify(printed)); } catch (e) {}
		pumpPrint();
	}

	function column(o) {
		if (P) { return o.status === 'new' ? 'new' : (o.status === 'accepted' || o.status === 'preparing' ? 'work' : (o.status === 'ready' ? 'ready' : (o.status === 'delivering' ? 'out' : 'fail'))); }
		return o.status === 'new' ? 'new' : (o.status === 'accepted' || o.status === 'preparing' ? 'work' : 'ready');
	}
	function driveOf(o) { return o.type !== 'delivery' ? 0 : (o.drive_own !== null && o.drive_own !== undefined ? o.drive_own : driveMin); }   // own drive time of the order, else the standard
	function outTs(o) { return o.due_ts - driveOf(o) * 60; }
	function bandList(k) {
		var l = current.filter(function (o) { return column(o) === k; });
		if (k === 'ready') { l.sort(function (a, b) { return outTs(a) - outTs(b) || (a.ready_ts || a.created_ts) - (b.ready_ts || b.created_ts) || a.id - b.id; }); } // what is most overdue stands first
		if (k === 'out') { l.sort(function (a, b) { return a.due_ts - b.due_ts || a.id - b.id; }); }
		if (k === 'work') { l.sort(function (a, b) { return outTs(a) - outTs(b) || a.id - b.id; }); }
		return l;
	}
	function shown(k) { var l = bandList(k); return (P && PAGE[k]) ? l.slice(page[k] * PAGE[k], page[k] * PAGE[k] + PAGE[k]) : l; }
	function pagesOf(k) { return Math.max(1, Math.ceil(bandList(k).length / PAGE[k])); }

	// ---- sound: shared module (choice of sounds, volume, repeat until somebody taps the order). Only the new orders on screen keep it going.
	var sound = MonitorSound.create({ key: 'dispatch', icons: true, mount: $('#k-tools'), pending: function () { return shown('new').filter(function (o) { return !acked[o.id]; }).length; } });
	syncAuto();
	$('#k-auto').addEventListener('click', function () { autoPrint = !autoPrint; try { localStorage.setItem('dpAutoPrint', autoPrint ? '1' : '0'); } catch (e) {} syncAuto(); });
	$('#k-full').addEventListener('click', function () { var d = document.documentElement; if (document.fullscreenElement) { document.exitFullscreen(); } else if (d.requestFullscreen) { d.requestFullscreen(); } });

	// ---- clock
	function tick() { var d = new Date(); $('#k-clock').textContent = ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
	tick(); setInterval(tick, 10000);

	// ---- cards
	function failReasonText(o) { return '<p class="k-onote k-fail-reason">Fehlgeschlagen: ' + esc(o.fail_reason || 'kein Grund angegeben') + '</p>'; }
	function payText(o) {
		if (o.pay === 'lieferando') { return '<span class="k-badge paid">bei Lieferando bezahlt</span>'; }
		if (o.pay === 'uber_eats') { return '<span class="k-badge paid">bei Uber Eats bezahlt</span>'; }
		if (o.pay === 'mollie') { return '<span class="k-badge paid">online bezahlt</span>'; }
		return '<span class="k-badge cash">' + (o.pay === 'cash' ? 'bar kassieren' : 'Karte kassieren') + ' ' + money(o.total) + '</span>';
	}
	// the guest's own live-tracking link (order/status.php) - sent automatically by SMS once set up, but
	// not every guest has SMS enabled or a mobile number, so dispatch can still hand it over by hand
	function guestUrl(o) { return new URL('../order/status.php?t=' + encodeURIComponent(o.token), location.href).href; }
	// a driver claims his own delivery from his own queue (order/driver.php) now - nothing to send him
	// here, just show who has it once someone did, and whether his phone is currently reporting in
	function driverBadge(o) {
		if (!o.driver_name) { return ''; }
		var live = o.driver_age !== null && o.driver_age !== undefined ? ' · teilt Standort' : '';
		return '<span class="k-badge paid">Fahrer: ' + esc(o.driver_name) + live + '</span>';
	}
	// print slip and guest link as two drawn symbols (same stroke) instead of two text buttons on every card
	var ICON_PRINT = '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M7 9V4h10v5M7 17H5a1.5 1.5 0 0 1-1.500-1.500v-5A1.500 1.500 0 0 1 5 9h14a1.500 1.500 0 0 1 1.500 1.500v5A1.500 1.500 0 0 1 19 17h-2M7 14h10v6H7z" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"/></svg>';
	var ICON_LINK = '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"/></svg>';
	var ICON_CHECK = '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/></svg>';
	var ICON_DOC = '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9.500 8h5M9.500 12h5" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"/></svg>';
	// the original receipt of an order from Lieferando (PDF) or Uber Eats (picture) is kept: a button to print it again in the browser
	function origBtn(o) {
		if (!o.orig) { return ''; }
		var t = 'Originalbon von ' + (o.source === 'uber_eats' ? 'Uber Eats' : 'Lieferando') + ' drucken';
		return '<button type="button" class="k-icon" data-orig="' + o.id + '" aria-label="' + t + '" title="' + t + '">' + ICON_DOC + '</button>';
	}
	var ICON_PIN = '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M12 21s-6.500-5.800-6.500-11a6.500 6.500 0 0 1 13 0c0 5.200-6.500 11-6.500 11zM12 12.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"/></svg>';
	// a delivery from Lieferando or Uber Eats whose street has no house number (Lieferando does not send it; it can be read on the tablet): marked red, the address panel opens by itself
	function missingNo(o) { return o.type === 'delivery' && (o.source === 'lieferando' || o.source === 'uber_eats') && !/\d/.test(o.street || ''); }
	function addrEditable(o) { return o.type === 'delivery' && ['new', 'accepted', 'preparing', 'ready', 'delivering'].indexOf(o.status) >= 0; }
	function addrIsOpen(o) { return addrEditable(o) && (addrOpen[o.id] !== undefined ? addrOpen[o.id] : missingNo(o)); }
	function noBadge(o) { return missingNo(o) ? ' <span class="k-badge k-nonum">Hausnummer fehlt</span>' : ''; }
	// the address of an order that is under way: street with house number, postcode, town, note for the driver; saved after the same check as for "Nochmal zustellen"
	function addrPanel(o) {
		if (!addrIsOpen(o)) { return ''; }
		var d = addrDraft[o.id] || {};
		function f(name, label, val, wide, max) { return '<label class="k-retry-f' + (wide ? ' wide' : '') + '"><span>' + label + '</span><input type="text" name="' + name + '" value="' + esc(d[name] !== undefined ? d[name] : (val || '')) + '" maxlength="' + max + '" autocomplete="off"/></label>'; }
		return '<div class="k-assign k-retry k-addr-edit" data-order="' + o.id + '" role="group" aria-label="Adresse von Lieferung ' + o.day_no + '"><p class="k-assign-t">' + (missingNo(o) ? 'Hausnummer eintragen (steht auf dem Tablet)' : 'Adresse bearbeiten') + '</p>' +
			'<div class="k-retry-grid">' + f('street', 'Straße und Hausnummer', o.street, true, 160) + f('zip', 'PLZ', o.zip, false, 10) + f('city', 'Ort', o.city, false, 80) + f('note', 'Hinweis für den Fahrer', o.address_note, true, 200) + '</div>' +
			'<p class="k-retry-msg" role="status"></p><div class="k-assign-foot"><button type="button" class="k-go" data-addr-go="' + o.id + '">Adresse speichern</button><button type="button" class="k-go secondary k-icbtn" data-addr-close="' + o.id + '" aria-label="Schließen" title="Schließen">' + ICON_X + '</button></div></div>';
	}
	// the due time of an order that is not yet cooked can be moved (the food would be out too early otherwise); the kitchen monitor takes its out time from it
	var ICON_CLOCK = '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><circle cx="12" cy="12" r="8.500" fill="none" stroke="currentColor" stroke-width="1.800"/><path d="M12 7.500V12l3 2" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"/></svg>';
	var ICON_MAP = '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4L3.500 6v14L9 18l6 2 5.500-2V4L15 6 9 4zM9 4v14M15 6v14"/></svg>';
	function dueEditable(o) { return ['new', 'accepted', 'preparing'].indexOf(o.status) >= 0 && !o.tour; }
	function dueIsOpen(o) { return dueEditable(o) && !!dueOpen[o.id]; }
	function hhmm(ts) { var d = new Date(ts * 1000); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
	function dueOutText(o, time) {
		var m = /^(\d{1,2}):(\d{2})$/.exec(time || ''); if (!m) { return ''; }
		var d = new Date(o.due_ts * 1000); d.setHours(+m[1], +m[2], 0, 0);
		var out = d.getTime() / 1000 - driveOf(o) * 60;
		return (o.type === 'delivery' ? 'Die Küche gibt um ' + hhmm(out) + ' aus (Fahrzeit ' + driveOf(o) + ' Min).' : 'Fertig um ' + hhmm(out) + '.');
	}
	// the minutes to accept with. With a recommendation (delivery as soon as possible) it takes the place of the nearest standard value and is the only gold button
	function etaButtons(o) {
		var list = [20, 30, 45, 60], rec = o.rec_min || 0;
		if (rec && list.indexOf(rec) < 0) {
			var near = 0; list.forEach(function (m, i) { if (Math.abs(m - rec) < Math.abs(list[near] - rec)) { near = i; } });
			list[near] = rec;
		}
		return list.map(function (m) { return '<button type="button" class="k-go eta' + (rec ? (m === rec ? ' rec' : ' alt') : '') + '" data-act="accept" data-eta="' + m + '">' + m + ' Min' + (m === rec ? '<small>empfohlen</small>' : '') + '</button>'; }).join('');
	}
	function tellsGuest(o) { return o.source === 'shop' || o.source === 'chat' || o.source === 'phone'; }
	function duePanel(o) {
		if (!dueIsOpen(o)) { return ''; }
		var t = dueDraft[o.id] !== undefined ? dueDraft[o.id] : o.due;
		return '<div class="k-assign k-due-edit" data-order="' + o.id + '" role="group" aria-label="Zeit von Bestellung ' + o.day_no + '"><p class="k-assign-t">' + (o.type === 'delivery' ? 'Lieferzeit' : 'Abholzeit') + ' ändern (jetzt ' + esc(o.due) + ' Uhr)</p>' +
			'<div class="k-due-quick">' + [-10, -5, 5, 10, 15].map(function (d) { return '<button type="button" class="k-go secondary" data-due-add="' + d + '" data-order="' + o.id + '">' + (d > 0 ? '+' : '−') + Math.abs(d) + ' Min</button>'; }).join('') + '</div>' +
			'<label class="k-retry-f"><span>Neue Zeit</span><input type="time" name="due" value="' + esc(t) + '" step="60"/></label>' +
			'<p class="k-due-out" role="status">' + esc(dueOutText(o, t)) + '</p>' +
			(tellsGuest(o) ? '<p class="k-assign-t">Der Gast bekommt die neue Zeit per SMS und E-Mail' + (o.type === 'delivery' ? ', ab 5 Minuten Unterschied' : '') + '.</p>' : '') +
			(o.type === 'delivery' ? '<p class="k-assign-t k-drive-t">Fahrzeit zum Gast (Standard ' + driveMin + ' Min): ' + driveOf(o) + ' Min' + (o.drive_own !== null && o.drive_own !== undefined ? '' : ' (Standard)') + '</p><div class="k-due-quick">' +
				[5, 10, 15, 20, 25, 30].map(function (m) { return '<button type="button" class="k-go secondary' + (driveOf(o) === m ? ' is-current' : '') + '" data-drive-set="' + m + '" data-order="' + o.id + '">' + m + ' Min</button>'; }).join('') +
				(o.drive_own !== null && o.drive_own !== undefined ? '<button type="button" class="k-go secondary" data-drive-set="" data-order="' + o.id + '">Standard</button>' : '') + '</div>' : '') +
			'<p class="k-retry-msg" role="status"></p>' +
			'<div class="k-assign-foot"><button type="button" class="k-go" data-due-go="' + o.id + '">Zeit übernehmen</button><button type="button" class="k-go secondary k-icbtn" data-due-close="' + o.id + '" aria-label="Schließen" title="Schließen">' + ICON_X + '</button></div></div>';
	}
	// ---- "Heute aus": dishes the kitchen cannot make any more today; the guests and the chat see "heute aus", tomorrow everything is back by itself
	var outProducts = [];
	function setOutN(n) {
		var b = $('#k-out'), badge = $('#k-out-n'); if (!b || !badge) { return; }
		n = +n || 0; badge.hidden = !n; badge.textContent = n;
		b.setAttribute('aria-label', n ? 'Gerichte für heute ausverkauft melden, ' + n + (n === 1 ? ' Gericht ist aus' : ' Gerichte sind aus') : 'Gerichte für heute ausverkauft melden');
		b.classList.toggle('has-out', n > 0);
	}
	function drawOut() {
		var list = $('#k-outlist'), q = ($('#k-outq').value || '').trim().toLowerCase(); if (!list) { return; }
		var rows = outProducts.filter(function (p) { return !q || p.title.toLowerCase().indexOf(q) >= 0 || p.cat.toLowerCase().indexOf(q) >= 0; });
		var blocked = rows.filter(function (p) { return p.blocked; }), outs = rows.filter(function (p) { return p.out && !p.blocked; }), rest = rows.filter(function (p) { return !p.out; }), cat = null;
		function row(p) {
			var lock = p.blocked ? '' : '<button type="button" class="k-outlock" data-lock="' + p.id + '" aria-label="' + esc(p.title) + ' auf unbestimmte Zeit sperren" title="Auf unbestimmte Zeit sperren">Sperren</button>';
			return '<div class="k-outrow' + (p.out ? ' is-out' : '') + (p.blocked ? ' is-blocked' : '') + '"><label class="k-outlbl"><span class="k-outname">' + esc(p.title) + '</span><span class="k-pause-switch"><input type="checkbox" role="switch" data-out="' + p.id + '" aria-label="' + esc(p.title) + (p.blocked ? ' gesperrt, ausschalten gibt es wieder frei' : ' heute aus') + '"' + (p.out ? ' checked' : '') + '/><span class="k-pause-track" aria-hidden="true"></span><span class="k-outstate">' + (p.blocked ? 'gesperrt' : (p.out ? 'heute aus' : 'da')) + '</span></span></label>' + lock + '</div>';
		}
		var h = '';
		if (blocked.length) { h += '<h3 class="k-outh">Gesperrt, bis du es freigibst (' + blocked.length + ')</h3>' + blocked.map(row).join(''); }
		if (outs.length) { h += '<h3 class="k-outh">Heute aus (' + outs.length + ')</h3>' + outs.map(row).join(''); }
		rest.forEach(function (p) { if (p.cat !== cat) { cat = p.cat; h += '<h3 class="k-outh">' + esc(cat || 'Sonstiges') + '</h3>'; } h += row(p); });
		list.innerHTML = h || '<p class="k-outempty">Kein Gericht gefunden.</p>';
	}
	(function () {
		var btn = $('#k-out'), dlg = $('#k-outdlg'); if (!btn || !dlg || typeof dlg.showModal !== 'function') { return; }
		btn.addEventListener('click', function () {
			btn.disabled = true;
			fetch('ajax/shop_orders.php?op=out_list', { credentials: 'same-origin' }).then(function (r) { return r.json(); }).then(function (r) {
				btn.disabled = false;
				if (!r.ok) { notify(r.error || 'Die Liste konnte nicht geladen werden.'); return; }
				outProducts = r.products; $('#k-outq').value = ''; drawOut(); dlg.showModal(); dlg.scrollTop = 0; $('#k-outq').focus();
			}).catch(function () { btn.disabled = false; notify('Keine Verbindung.'); });
		});
		$('#k-outq').addEventListener('input', drawOut);
		$('#k-outclose').addEventListener('click', function () { dlg.close(); btn.focus(); });
		// a tap beside the window (on the dark area around it) closes it as well: on a touch screen there is no Esc key, and a window that shows no close button must not trap the screen
		dlg.addEventListener('click', function (ev) {
			if (ev.target !== dlg) { return; }   // only a click on the window itself or its dark surround (never the clicks that a label sends on to its switch)
			var r = dlg.getBoundingClientRect();
			if (ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom) { dlg.close(); btn.focus(); }
		});
		$('#k-outlist').addEventListener('change', function (ev) {
			var inp = ev.target.closest('[data-out]'); if (!inp) { return; }
			var id = +inp.dataset.out, want = inp.checked; inp.disabled = true;
			post({ op: 'out_set', id: id, out: want ? 1 : 0 }).then(function (r) {
				if (!r.ok) { inp.checked = !want; inp.disabled = false; notify(r.error || 'Das hat nicht geklappt.'); return; }
				outProducts.forEach(function (p) { if (p.id === id) { p.out = want; p.blocked = false; } });
				setOutN(r.out_n); var keep = $('#k-outlist').scrollTop; drawOut(); $('#k-outlist').scrollTop = keep;
				var again = $('#k-outlist [data-out="' + id + '"]'); if (again) { again.focus({ preventScroll: true }); }
				notify('\u201e' + r.title + '\u201c ist ' + (want ? 'heute aus' : 'wieder da') + '.', { kind: 'ok' });
			}).catch(function () { inp.checked = !want; inp.disabled = false; notify('Keine Verbindung.'); });
		});
		// "Sperren": off until somebody releases it (the switch of a blocked dish releases it)
		$('#k-outlist').addEventListener('click', function (ev) {
			var b = ev.target.closest('[data-lock]'); if (!b) { return; }
			var id = +b.dataset.lock; b.disabled = true;
			post({ op: 'out_set', id: id, out: 1, mode: 'always' }).then(function (r) {
				if (!r.ok) { b.disabled = false; notify(r.error || 'Das hat nicht geklappt.'); return; }
				outProducts.forEach(function (p) { if (p.id === id) { p.out = true; p.blocked = true; } });
				setOutN(r.out_n); var keep = $('#k-outlist').scrollTop; drawOut(); $('#k-outlist').scrollTop = keep;
				var again = $('#k-outlist [data-out="' + id + '"]'); if (again) { again.focus({ preventScroll: true }); }
				notify('\u201e' + r.title + '\u201c ist gesperrt, bis du es wieder freigibst.', { kind: 'ok' });
			}).catch(function () { b.disabled = false; notify('Keine Verbindung.'); });
		});
	})();
	// ---- a Lieferando receipt (PDF) from this computer becomes an order, like the one the Pi sends from the tablet
	(function () {
		var btn = $('#k-upload'), inp = $('#k-upfile'); if (!btn || !inp) { return; }
		btn.addEventListener('click', function () { inp.value = ''; inp.click(); });
		inp.addEventListener('change', function () {
			var files = Array.prototype.slice.call(inp.files || []); if (!files.length) { return; }
			var results = [], i = 0; btn.disabled = true; var label = btn.dataset.tip || 'Lieferando-PDF';
			function next() {
				if (i >= files.length) {
					btn.disabled = false; btn.classList.remove('is-wait'); btn.removeAttribute('aria-busy'); btn.dataset.tip = label; notify(results.join(' \u00b7 '), { kind: results.every(function (x) { return x.indexOf('Bestellung #') === 0 || x.indexOf('schon vorhanden') > 0; }) ? 'ok' : 'error' }); load(); return;
				}
				var f = files[i++]; btn.classList.add('is-wait'); btn.setAttribute('aria-busy', 'true'); btn.dataset.tip = 'Lade ' + i + ' von ' + files.length + ' ...';
				var fd = new FormData(); fd.append('op', 'lieferando_upload'); fd.append('token', TOKEN); fd.append('pdf', f);
				fetch('ajax/shop_orders.php', { method: 'POST', body: fd, credentials: 'same-origin' }).then(function (r) { return r.json(); }).then(function (r) {
					if (r.ok) { results.push(r.duplicate ? f.name + ': schon vorhanden (#' + r.day_no + ')' : 'Bestellung #' + r.day_no + ' angelegt'); } else { results.push(f.name + ': ' + (r.error || 'nicht gelesen')); }
					next();
				}).catch(function () { results.push(f.name + ': keine Verbindung'); next(); });
			}
			next();
		});
	})();

	// ---- tours (setting "Touren", test): tick the deliveries that are in the kitchen, "Als Tour bilden"; a tour has its common time (-5 / +5 / a time), a bon can leave it, the whole tour can be sent on
	var toursOn = false, tourSel = {}, tourTime = {};
	var ICON_UNLINK = '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.700 0l3-3M14 10a4 4 0 0 0-5.700 0l-3 3M4 4l16 16" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"/></svg>';
	function inKitchen(o) { return o.status === 'accepted' || o.status === 'preparing'; }
	function tourPickable(o) { return toursOn && o.type === 'delivery' && !o.tour && inKitchen(o); }
	function tourPick(o) { return tourPickable(o) ? '<label class="k-tourpick"><input type="checkbox" aria-label="Zur Tour" data-tour-pick="' + o.id + '"' + (tourSel[o.id] ? ' checked' : '') + '/> Zur Tour</label>' : ''; }
	function tourCount(o) { return o.tour ? current.filter(function (x) { return x.tour === o.tour && inKitchen(x); }).length : 0; }
	function tourSig(o) { return (tourSel[o.id] ? 'S' : '') + (o.tour ? 'T' + tourCount(o) + (tourTime[o.tour] || '') : ''); }
	function tourLine(o) {
		if (!toursOn || !o.tour || !inKitchen(o)) { return ''; }
		var L = o.tour;
		return '<div class="k-tourline tr-' + esc(L) + '" role="group" aria-label="Tour ' + esc(L) + '"><span class="k-tmark" aria-hidden="true">' + esc(L) + '</span><b>Tour ' + esc(L) + ' \u00b7 raus bis ' + esc(o.tour_out) + '</b><small>' + tourCount(o) + ' Bons' + (o.tour_wait ? ' \u00b7 K\u00fcche fertig' : '') + '</small>' +
			'<span class="k-tourbtns"><button type="button" class="k-go secondary" data-lab="1" data-tour-t="-5" data-tour-l="' + esc(L) + '" aria-label="Tour ' + esc(L) + ' 5 Minuten fr\u00fcher">\u22125 Min</button><button type="button" class="k-go secondary" data-lab="1" data-tour-t="+5" data-tour-l="' + esc(L) + '" aria-label="Tour ' + esc(L) + ' 5 Minuten sp\u00e4ter">+5 Min</button>' +
			'<input type="time" class="k-tourtime" data-tour-time="' + esc(L) + '" value="' + esc(tourTime[L] !== undefined ? tourTime[L] : o.tour_out) + '" aria-label="Uhrzeit der Tour ' + esc(L) + '"/><button type="button" class="k-icon" data-lab="1" data-tour-set="' + esc(L) + '" aria-label="Tour ' + esc(L) + ' auf diese Uhrzeit setzen" title="Auf diese Uhrzeit setzen">' + ICON_CHECK + '</button>' +
			'<button type="button" class="k-icon" data-lab="1" data-tour-out="' + o.id + '" aria-label="Bestellung ' + o.day_no + ' aus Tour ' + esc(L) + ' l\u00f6sen" title="Aus der Tour l\u00f6sen">' + ICON_UNLINK + '</button><button type="button" class="k-go" data-lab="1" data-tour-ready="' + esc(L) + '" aria-label="Tour ' + esc(L) + ' jetzt fertig melden">Tour jetzt fertig</button></span></div>';
	}
	var tourBar = document.createElement('div'); tourBar.id = 'k-tourbar'; tourBar.className = 'k-tourbar'; tourBar.hidden = true; tourBar.setAttribute('role', 'region'); tourBar.setAttribute('aria-label', 'Tour bilden');
	(function () { var top = document.querySelector('.k-top'); if (top && top.parentNode) { top.parentNode.insertBefore(tourBar, top.nextSibling); } })();
	function tourBarSync() {
		var ids = Object.keys(tourSel).filter(function (k) { var o = current.filter(function (x) { return String(x.id) === k; })[0]; return o && tourPickable(o); });
		Object.keys(tourSel).forEach(function (k) { if (ids.indexOf(k) < 0) { delete tourSel[k]; } });
		tourBar.hidden = !toursOn || !ids.length;
		if (!tourBar.hidden) { tourBar.innerHTML = '<span><b>' + ids.length + '</b> ' + (ids.length === 1 ? 'Lieferung' : 'Lieferungen') + ' gew\u00e4hlt (Tour: 2 bis 4)</span><button type="button" class="k-go" data-tour-make>Als Tour bilden</button><button type="button" class="k-icon" data-tour-clear aria-label="Auswahl aufheben" title="Auswahl aufheben">' + ICON_X + '</button><span class="k-tourmsg" role="status"></span>'; }
	}
	function tourPost(f, force) {
		return post(Object.assign({}, f, force ? { force: 1 } : {})).then(function (r) {
			if (r.ok) { load(); return r; }
			if (r.warn && !force) { notify(r.error, { action: { label: 'Trotzdem setzen', fn: function () { tourPost(f, true); } } }); return r; }
			notify(r.error || 'Das hat nicht geklappt.'); return r;
		}).catch(function () { notify('Das hat nicht geklappt. Bitte versuche es noch einmal.'); });
	}
	document.addEventListener('change', function (ev) {
		var pk = ev.target.closest && ev.target.closest('[data-tour-pick]');
		if (pk) { if (pk.checked) { tourSel[pk.dataset.tourPick] = 1; } else { delete tourSel[pk.dataset.tourPick]; } tourBarSync(); render(); return; }
		var tt = ev.target.closest && ev.target.closest('[data-tour-time]'); if (tt) { tourTime[tt.dataset.tourTime] = tt.value; }
	});
	document.addEventListener('click', function (ev) {
		var mk = ev.target.closest('[data-tour-make]'), cl = ev.target.closest('[data-tour-clear]'), tt = ev.target.closest('[data-tour-t]'), st = ev.target.closest('[data-tour-set]'), ou = ev.target.closest('[data-tour-out]'), rd = ev.target.closest('[data-tour-ready]');
		if (mk) { mk.disabled = true; post({ op: 'tour_create', ids: Object.keys(tourSel).join(',') }).then(function (r) { mk.disabled = false; if (r.ok) { tourSel = {}; load(); } else { notify(r.error || 'Das hat nicht geklappt.'); } }).catch(function () { mk.disabled = false; notify('Das hat nicht geklappt.'); }); return; }
		if (cl) { tourSel = {}; tourBarSync(); render(); return; }
		if (tt) { tourPost({ op: 'tour_time', letter: tt.dataset.tourL, time: tt.dataset.tourT }); return; }
		if (st) { var inp = document.querySelector('[data-tour-time="' + st.dataset.tourSet + '"]'); if (inp && inp.value) { delete tourTime[st.dataset.tourSet]; tourPost({ op: 'tour_time', letter: st.dataset.tourSet, time: inp.value }); } return; }
		if (ou) { post({ op: 'tour_remove', id: ou.dataset.tourOut }).then(function (r) { if (!r.ok) { notify(r.error || 'Das hat nicht geklappt.'); } load(); }).catch(function () { notify('Das hat nicht geklappt.'); }); return; }
		if (rd) { undoTap(rd, rd.dataset.idle || (rd.dataset.idle = rd.textContent), function () { post({ op: 'tour_ready', letter: rd.dataset.tourReady }).then(function (r) { if (!r.ok) { notify(r.error || 'Das hat nicht geklappt.'); } load(); }).catch(function () { notify('Das hat nicht geklappt.'); }); }); }
	});
	// one tap does it, after four seconds: the button counts down and is the way back (no question that a late second tap would answer wrongly).
	// The first 0.7 s it ignores taps, so a habitual second tap does not take it back.
	function undoTap(btn, idle, go) {
		if (btn.dataset.pend) {
			if (Date.now() - (+btn.dataset.pendAt) < 700) { return; }
			clearInterval(+btn.dataset.pend); delete btn.dataset.pend; btn.textContent = idle; return;
		}
		var n = 4; btn.dataset.pendAt = String(Date.now()); btn.textContent = 'Rückgängig (' + n + ')';
		btn.dataset.pend = String(setInterval(function () {
			n -= 1;
			if (n > 0) { btn.textContent = 'Rückgängig (' + n + ')'; return; }
			clearInterval(+btn.dataset.pend); delete btn.dataset.pend; btn.textContent = 'Wird ausgeführt …'; go();
		}, 1000));
	}

	function moreHtml(o) {
		return '<span class="k-icons">' + origBtn(o) + (dueEditable(o) ? '<button type="button" class="k-icon" data-due-open="' + o.id + '" aria-label="' + (o.type === 'delivery' ? 'Lieferzeit' : 'Abholzeit') + ' ändern" title="' + (o.type === 'delivery' ? 'Lieferzeit' : 'Abholzeit') + ' ändern">' + ICON_CLOCK + '</button>' : '') + (addrEditable(o) ? '<button type="button" class="k-icon" data-addr-open="' + o.id + '" aria-label="Adresse bearbeiten" title="Adresse bearbeiten">' + ICON_PIN + '</button>' : '') + '<button type="button" class="k-icon" data-bon="' + o.id + '" aria-label="Lieferschein drucken" title="Lieferschein drucken">' + ICON_PRINT + '</button>' +
			'<button type="button" class="k-icon" data-guestlink="' + esc(guestUrl(o)) + '" aria-label="Gast-Link kopieren" title="Gast-Link kopieren">' + ICON_LINK + '</button></span>';
	}
	function card(o) {
		var late = false, dueTxt = o.scheduled ? o.scheduled : o.due, sub = o.scheduled ? 'geplant' : (o.status === 'new' ? 'sofort' : 'bis');
		var ageMin = Math.max(0, Math.round((nowS() - o.created_ts) / 60));
		if (o.status === 'new' && ageMin >= 8) { late = true; }
		// "late" (still just waiting) and "failed" (actually broken) used to share the same danger-red ring -
		// late now escalates through amber plus this text label, never through the failure color alone
		var h = '<article class="k-card' + (o.status === 'new' ? ' is-new' : '') + (late ? ' is-late' : '') + (o.status === 'failed' ? ' is-failed' : '') + (o.arrived ? ' is-here' : '') + '" data-id="' + o.id + '"><div class="k-head"><span class="k-no">#' + o.day_no + '</span><span class="k-type ' + esc(o.type) + '">' + (o.type === 'delivery' ? 'Lieferung' : 'Abholung') + '</span>' +
			(o.source === 'lieferando' ? '<span class="k-badge lief">Lieferando</span>' : '') + (o.source === 'uber_eats' ? '<span class="k-badge uber">Uber Eats</span>' : '') + (o.source === 'chat' ? '<span class="k-badge chat">Chat</span>' : '') +
			(o.source === 'phone' ? '<span class="k-badge">Telefon</span>' : '') + (o.source === 'courier' ? '<span class="k-badge">Fahrauftrag</span>' : '') + (o.arrived ? '<span class="k-badge here">Gast ist da ' + esc(o.arrived) + '</span>' : '') +
			(o.test ? '<span class="k-badge">Test</span>' : '') + '<span class="k-due' + (late ? ' k-late' : '') + '">' + esc(dueTxt) + '<small>' + sub + (o.status === 'new' ? ' · vor ' + ageMin + ' Min' : '') + (late ? ' · VERSPÄTET' : '') + '</small></span></div>' +
			'<p class="k-who">' + esc(o.name) + (o.phone ? ' · ' + esc(o.phone) : '') + '</p>' + (o.address ? '<p class="k-addr">' + esc(o.address) + (o.address_note ? ' (' + esc(o.address_note) + ')' : '') + noBadge(o) + '</p>' : '') +
			(o.status === 'failed' ? failReasonText(o) : '') +
			'<ul class="k-items">' + o.items.map(function (it) {
				return '<li class="k-item"><span class="k-qty">' + it.qty + '×</span>' + esc(it.title) + (it.variation ? ' <span class="k-var">' + esc(it.variation) + '</span>' : '') +
					(it.options.length ? '<div class="k-opts">+ ' + it.options.map(esc).join(', ') + '</div>' : '') + (it.note ? '<span class="k-inote">' + esc(it.note) + '</span>' : '') + '</li>';
			}).join('') + '</ul>' + (o.note ? '<p class="k-onote">' + esc(o.note) + '</p>' : '') + '<div class="k-pay">' + payText(o) + moreHtml(o) + '</div>';
		var pay = h.slice(h.lastIndexOf('<div class="k-pay">')); h = h.slice(0, h.lastIndexOf('<div class="k-pay">'));
		var side = P && o.status === 'new'; // on its side the decision stands to the right of the order: payment and the buttons in one column
		h += (side ? '<div class="k-side">' : pay) + '<div class="k-actions">';
		if (o.status === 'new') {
			// a wish time stands as the guest chose it: no minutes to give, one button accepts for that time
			h += o.scheduled
				? '<span class="k-eta-l">Wunschzeit ' + esc(o.scheduled) + ' Uhr:</span><button type="button" class="k-go eta" data-act="accept">Annehmen</button><button type="button" class="k-go secondary" data-act="cancelled">Ablehnen</button>'
				: '<span class="k-eta-l">' + (o.type === 'pickup' && o.source !== 'uber_eats' && o.source !== 'lieferando' ? 'Gast erwartet ' + esc(o.due) + ' Uhr. ' : '') +  (o.type === 'delivery' ? 'Annehmen, beim Gast in:' + (o.rec_min ? ' (' + o.rec_load + ' ' + (o.rec_load === 1 ? 'Bestellung' : 'Bestellungen') + ' vorher in der Küche)' : '') : 'Annehmen, fertig in:') + '</span>' + etaButtons(o) + '<button type="button" class="k-go secondary" data-act="cancelled">Ablehnen</button>';
		} else if (o.status === 'accepted') { h += '<button type="button" class="k-go" data-act="preparing">Wird gekocht</button>' + tourPick(o); }
		else if (o.status === 'preparing') { h += '<button type="button" class="k-go" data-act="ready">Fertig</button>' + tourPick(o); }
		else if (o.status === 'ready') {
			// a driver may already have this one in his own, not-yet-started queue (order/driver.php) -
			// dispatch sees who, and can still force it along or pull it back regardless
			h += (o.driver_name ? driverBadge(o) + '<button type="button" class="k-go secondary" data-release="' + o.id + '">Zurück in den Pool</button>' : '') +
				(o.type === 'delivery' ? '<button type="button" class="k-go" data-act="delivering">Unterwegs (ohne Fahrer-App)</button>' : '<button type="button" class="k-go" data-act="done">Abgeholt</button>');
		}
		else if (o.status === 'delivering') { h += driverBadge(o) + '<button type="button" class="k-go secondary" data-release="' + o.id + '">Zurück in den Pool</button><button type="button" class="k-go" data-act="done">Geliefert</button>'; }
		else if (o.status === 'failed') { h += driverBadge(o) + '<button type="button" class="k-go" data-retry-open="' + o.id + '">Nochmal zustellen</button><button type="button" class="k-go secondary" data-act="cancelled">Stornieren</button>'; }
		return h + '</div>' + (side ? pay + '</div>' : '') + (o.status === 'failed' && retryOpen[o.id] ? retryPanel(o) : '') + tourLine(o) + duePanel(o) + addrPanel(o) + '</article>';
	}

	// ---- portrait: rows of the lower bands
	function minutesSince(ts) { return ts ? Math.max(0, Math.floor((nowS() - ts) / 60)) : 0; }
	function shortAddr(o) { return (o.address ? esc(o.address.replace(/,\s*$/, '')) : '') + noBadge(o); }
	// how a driver is doing, for the choice when handing a delivery over
	function driverInfo(d) {
		var onRoad = current.some(function (o) { return o.driver_id === d.id && o.status === 'delivering'; });
		var queued = current.filter(function (o) { return o.driver_id === d.id && o.status === 'ready'; }).length;
		var pos = d.seen_min === null ? 'kein Standort' : (d.seen_min <= 10 ? '' : 'Standort vor ' + d.seen_min + ' Min');
		return [onRoad ? 'fährt gerade' : 'frei', queued ? queued + ' vorgemerkt' : '', pos].filter(Boolean).join(' · ');
	}
	function assignPanel(o) {
		var all = !!assignAll[o.id], list = drivers.filter(function (d) { return all || (d.seen_min !== null && d.seen_min <= 10); });
		var h = '<div class="k-assign" role="group" aria-label="Fahrer für Bestellung ' + o.day_no + '"><p class="k-assign-t">Fahrer wählen</p>';
		if (!list.length) { h += '<p class="k-assign-none">Kein Fahrer mit aktuellem Standort. Die Fahrer müssen die Fahrer-App geöffnet haben.</p>'; }
		h += '<div class="k-assign-list">' + list.map(function (d) {
			return '<button type="button" class="k-go k-assign-btn' + (o.driver_id === d.id ? ' is-current' : '') + '" data-assign-driver="' + d.id + '" data-order="' + o.id + '"><b>' + esc(d.name) + '</b><small>' + esc(driverInfo(d)) + '</small></button>';
		}).join('') + '</div><div class="k-assign-foot">' + (!all && drivers.length > list.length ? '<button type="button" class="k-linkbtn" data-assign-all="' + o.id + '">Auch Fahrer ohne Standort zeigen</button>' : '') +
			'<button type="button" class="k-go secondary k-icbtn" data-assign-close="' + o.id + '" aria-label="Abbrechen" title="Abbrechen">' + ICON_X + '</button></div></div>';
		return h;
	}
	function rowReady(o) {
		var wait = minutesSince(o.ready_ts || o.created_ts), delivery = o.type === 'delivery', free = delivery && !o.driver_id;
		var lvl = free ? (wait >= 10 ? ' is-over' : (wait >= 5 ? ' is-soon' : '')) : '';
		var txt = delivery ? (o.driver_id ? 'vorgemerkt von ' + esc(o.driver_name) : 'wartet auf Fahrer seit ' + wait + ' Min') : 'abholbereit seit ' + wait + ' Min';
		if (!delivery && o.arrived) { txt = 'Gast ist da seit ' + esc(o.arrived) + ' (abholbereit seit ' + wait + ' Min)'; lvl = ' is-here'; }
		var h = '<article class="k-row k-row-ready' + lvl + '" data-id="' + o.id + '"><div class="k-row-main"><span class="k-no">#' + o.day_no + '</span><span class="k-type ' + esc(o.type) + '">' + (delivery ? 'Lieferung' : 'Abholung') + '</span>' +
			(o.test ? '<span class="k-badge">Test</span>' : '') + '<span class="k-rwho">' + esc(o.name) + '</span>' + (delivery ? '<span class="k-raddr">' + shortAddr(o) + '</span>' : '') + '</div>' +
			'<div class="k-row-wait"><b>' + txt + '</b>' + (lvl === ' is-over' ? '<span class="k-lvl">DRINGEND</span>' : (lvl === ' is-soon' ? '<span class="k-lvl">bald zu lang</span>' : '')) + '</div><div class="k-row-act">';
		if (delivery) {
			h += '<button type="button" class="k-go" data-assign-open="' + o.id + '">' + (o.driver_id ? 'Umteilen' : 'Fahrer zuteilen') + '</button>' +
				(o.driver_id ? '<button type="button" class="k-go secondary" data-release="' + o.id + '">Zurück in den Pool</button>' : '<button type="button" class="k-go secondary" data-act="delivering">Unterwegs ohne App</button>');
		} else { h += '<button type="button" class="k-go" data-act="done">Abgeholt</button>'; }
		h += moreHtml(o) + '</div>' + (assignOpen[o.id] ? assignPanel(o) : '') + addrPanel(o) + '</article>';
		return h;
	}
	function rowOut(o) {
		var m = Math.floor((o.due_ts - nowS()) / 60), lvl = m < 0 ? ' is-over' : (m <= 5 ? ' is-soon' : '');
		var since = minutesSince(o.updated_ts);
		return '<article class="k-row k-row-out' + lvl + '" data-id="' + o.id + '"><div class="k-row-main"><span class="k-no">#' + o.day_no + '</span><span class="k-rwho">' + (o.driver_name ? esc(o.driver_name) : 'ohne Fahrer-App') + '</span>' +
			(o.test ? '<span class="k-badge">Test</span>' : '') + '<span class="k-raddr">' + shortAddr(o) + '</span></div>' +
			'<div class="k-row-wait"><b>Lieferzeit ' + esc(o.due) + '</b><span class="k-lvl">' + (m < 0 ? (-m) + ' Min zu spät' : 'in ' + m + ' Min') + '</span><small>unterwegs seit ' + since + ' Min</small></div>' +
			'<div class="k-row-act"><button type="button" class="k-go" data-act="done">Geliefert</button><button type="button" class="k-go secondary" data-release="' + o.id + '">Zurück in den Pool</button>' +
			'<button type="button" class="k-go secondary k-icbtn" data-mapopen aria-label="Karte" title="Karte">' + ICON_MAP + '</button>' + moreHtml(o) + '</div>' + addrPanel(o) + '</article>';
	}
	// a failed delivery is fetched back: check and correct the address details, then it goes into the pool again
	function retryPanel(o) {
		function f(name, label, val, wide, max) { return '<label class="k-retry-f' + (wide ? ' wide' : '') + '"><span>' + label + '</span><input type="text" name="' + name + '" value="' + esc(val || '') + '" maxlength="' + max + '" autocomplete="off"/></label>'; }
		return '<div class="k-assign k-retry" role="group" aria-label="Lieferung ' + o.day_no + ' nochmal zustellen"><p class="k-assign-t">Nochmal zustellen · Grund: ' + esc(o.fail_reason || 'kein Grund angegeben') + '</p>' +
			'<div class="k-retry-grid">' + f('street', 'Straße und Hausnummer', o.street, true, 160) + f('zip', 'PLZ', o.zip, false, 10) + f('city', 'Ort', o.city, false, 80) + f('note', 'Hinweis für den Fahrer', o.address_note, true, 200) + f('phone', 'Telefon des Gastes', o.phone, true, 40) + '</div>' +
			'<p class="k-retry-msg" role="status"></p><div class="k-assign-foot"><button type="button" class="k-go" data-retry-go="' + o.id + '">Zurückholen und neu zustellen</button><button type="button" class="k-go secondary k-icbtn" data-retry-close="' + o.id + '" aria-label="Abbrechen" title="Abbrechen">' + ICON_X + '</button></div></div>';
	}
	function rowFail(o) {
		return '<article class="k-row k-row-fail is-over" data-id="' + o.id + '"><div class="k-row-main"><span class="k-no">#' + o.day_no + '</span><span class="k-rwho">' + esc(o.name) + '</span>' + (o.test ? '<span class="k-badge">Test</span>' : '') + '<span class="k-raddr">' + shortAddr(o) + '</span></div>' +
			'<div class="k-row-wait"><b>Fehlgeschlagen</b><small>' + esc(o.fail_reason || 'kein Grund angegeben') + (o.driver_name ? ' · Fahrer ' + esc(o.driver_name) : '') + '</small></div>' +
			'<div class="k-row-act"><button type="button" class="k-go" data-retry-open="' + o.id + '">Nochmal zustellen</button><button type="button" class="k-go secondary" data-act="cancelled">Stornieren</button></div>' + (retryOpen[o.id] ? retryPanel(o) : '') + '</article>';
	}
	function rowWork(o) {
		var m = Math.floor((outTs(o) - nowS()) / 60), lvl = m < 0 ? ' is-over' : (m <= 5 ? ' is-soon' : '');
		var sum = o.items.slice(0, 3).map(function (it) { return it.qty + '× ' + it.title; }).join(', ') + (o.items.length > 3 ? ' +' + (o.items.length - 3) : '');
		var d = new Date(outTs(o) * 1000), hhmm = ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2);
		return '<article class="k-row k-row-work' + lvl + '" data-id="' + o.id + '"><div class="k-row-main"><span class="k-no">#' + o.day_no + '</span><span class="k-type ' + esc(o.type) + '">' + (o.type === 'delivery' ? 'Lieferung' : 'Abholung') + '</span><span class="k-rwho">' + esc(sum) + '</span>' + (o.type === 'delivery' ? '<span class="k-raddr">' + shortAddr(o) + '</span>' : '') + '</div>' +
			'<div class="k-row-wait"><b>raus bis ' + hhmm + '</b><span class="k-lvl">' + (m < 0 ? (-m) + ' Min überfällig' : 'in ' + m + ' Min') + '</span><small>' + (o.status === 'preparing' ? 'wird gekocht' : 'angenommen') + '</small></div>' +
			'<div class="k-row-act">' + (o.status === 'accepted' ? '<button type="button" class="k-go secondary" data-act="preparing">Wird gekocht</button>' : '<button type="button" class="k-go secondary" data-act="ready">Fertig</button>') + tourPick(o) + moreHtml(o) + '</div>' + tourLine(o) + duePanel(o) + addrPanel(o) + '</article>';
	}

	// ---- diff-rendered by order id instead of a wholesale innerHTML replace every poll: a full rebuild used to wipe
	// out an in-progress "wirklich ablehnen?" confirm (its armed state lives on the button's own DOM node) and
	// reset every column's scroll position, both every 6 seconds even when nothing about that order changed
	var cardNodes = {}, cardSig = {};
	// the serialised order is computed once per load (an order object does not change after it was read): a tick box or a draft does not make every card be serialised again
	var sigCache = (typeof WeakMap === 'function') ? new WeakMap() : null;
	function orderSig(o) { if (!sigCache) { return JSON.stringify(o); } var v = sigCache.get(o); if (v === undefined) { v = JSON.stringify(o); sigCache.set(o, v); } return v; }
	// keyboard focus survives the rebuild of a card: the same control (by position and kind) gets it back
	function focusKey(node) {
		var a = document.activeElement; if (!a || !node || !node.contains(a)) { return null; }
		var all = node.querySelectorAll('button, input, select, textarea, a[href]'), i = Array.prototype.indexOf.call(all, a);
		return i < 0 ? null : { i: i, sig: a.tagName + '|' + (a.name || '') + '|' + (a.getAttribute('data-act') || a.getAttribute('aria-label') || a.textContent.trim().slice(0, 24)) };
	}
	function refocus(node, key) {
		if (!key) { return; }
		var all = Array.prototype.slice.call(node.querySelectorAll('button, input, select, textarea, a[href]')), t = all[key.i];
		var same = function (a) { return a.tagName + '|' + (a.name || '') + '|' + (a.getAttribute('data-act') || a.getAttribute('aria-label') || a.textContent.trim().slice(0, 24)) === key.sig; };
		if (!t || !same(t)) { t = all.filter(same)[0]; }
		if (t) { t.focus({ preventScroll: true }); if (t.setSelectionRange && /^(text|search|tel)$/.test(t.type || '')) { try { t.setSelectionRange(t.value.length, t.value.length); } catch (e) {} } }
	}
	// every button of a card or row says which order it belongs to (the same "Fertig" or "Adresse bearbeiten" stands on every card): "Fertig, Bestellung 12"
	function labelButtons(root) {
		var cards = root.matches && root.matches('.k-card, .k-row') ? [root] : Array.prototype.slice.call(root.querySelectorAll('.k-card, .k-row'));
		cards.forEach(function (c) {
			var no = c.querySelector('.k-no'); if (!no) { return; }
			var n = no.textContent.replace('#', '').trim();
			Array.prototype.forEach.call(c.querySelectorAll('button, .k-tourpick input'), function (b) {
				if (b.dataset.lab) { return; }
				var base = b.getAttribute('aria-label') || b.textContent.trim(); if (!base || /Bestellung \d+/.test(base) || /^Tour [AB]/.test(base)) { return; }
				b.setAttribute('aria-label', base + ', Bestellung ' + n); b.dataset.lab = '1';
			});
		});
	}
	function syncList(root, items, build, extra, emptyText, live) {
		var scrollTop = root.scrollTop;
		if (!items.length) { root.innerHTML = '<p class="k-empty">' + emptyText + '</p>'; return; }
		if (root.firstElementChild && root.firstElementChild.classList.contains('k-empty')) { root.innerHTML = ''; }
		items.forEach(function (o) {
			live[o.id] = true;
			var sig = orderSig(o) + '|' + (extra ? extra(o) : '');
			if (!cardNodes[o.id] || cardSig[o.id] !== sig) {
				var tmp = document.createElement('div'); tmp.innerHTML = build(o);
				var fresh = tmp.firstElementChild; labelButtons(fresh);
				var fk = focusKey(cardNodes[o.id]);
				if (cardNodes[o.id] && cardNodes[o.id].parentNode) { cardNodes[o.id].replaceWith(fresh); refocus(fresh, fk); }
				cardNodes[o.id] = fresh; cardSig[o.id] = sig;
			}
		});
		items.forEach(function (o, i) { var n = cardNodes[o.id]; if (root.children[i] !== n) { root.insertBefore(n, root.children[i] || null); } });
		root.scrollTop = scrollTop;
	}
	function dropStale(live) {
		Object.keys(cardNodes).forEach(function (id) {
			if (!live[id]) { if (cardNodes[id].parentNode) { cardNodes[id].remove(); } delete cardNodes[id]; delete cardSig[id]; }
		});
	}
	function resetNodes() { cardNodes = {}; cardSig = {}; ['new', 'work', 'ready', 'out', 'fail'].forEach(function (k) { var r = $('#col-' + k); if (r) { r.innerHTML = ''; } }); }

	var CHEV_L = '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
	var CHEV_R = '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
	function bandNav(k, pages) {
		var nav = $('#nav-' + k); if (!nav) { return; }
		nav.hidden = !P || pages <= 1;
		if (nav.hidden) { nav.innerHTML = ''; return; }
		var total = bandList(k).length, from = page[k] * PAGE[k] + 1, to = Math.min(total, from + PAGE[k] - 1);
		nav.className = 'k-bandnav' + (k === 'new' && newFlash ? ' is-new' : '');
		nav.innerHTML = '<button type="button" class="k-navbtn" data-bpage="' + k + '" data-dir="-1"' + (page[k] === 0 ? ' disabled' : '') + '>' + CHEV_L + '<span>Zurück</span></button>' +
			'<span class="k-navmid" aria-live="polite">' + from + ' bis ' + to + ' von ' + total + (k === 'new' && newFlash ? ' · neue Bestellung' : '') + '</span>' +
			'<button type="button" class="k-navbtn" data-bpage="' + k + '" data-dir="1"' + (page[k] >= pages - 1 ? ' disabled' : '') + '><span>Weiter</span>' + CHEV_R + '</button>';
	}

	function render() {
		var live = {}, byCol = { 'new': 0, work: 0, ready: 0, out: 0, fail: 0 };
		current.forEach(function (o) { byCol[column(o)]++; });
		if (!P) {
			['new', 'work', 'ready'].forEach(function (k) {
				var root = $('#col-' + k);
				syncList(root, bandList(k), card, function (o) { return (k === 'ready' && retryOpen[o.id] ? 'r' : '') + (addrIsOpen(o) ? 'A' : '') + (dueIsOpen(o) ? 'T' : '') + tourSig(o); }, k === 'new' ? 'Alles erledigt' : 'Nichts hier', live);
				$('#n-' + k).textContent = byCol[k];
				// a column silently overflowing below the fold (a busy night queuing orders nobody is expected to
				// scroll for) used to give zero signal - a persistent hint below the list fixes that
				var of = $('#of-' + k);
				if (of) { of.hidden = root.scrollHeight <= root.clientHeight + 1; of.textContent = 'Weitere Bestellungen unten'; }
			});
			dropStale(live);
			$('#k-counts').innerHTML = '<span class="k-count">Neu <b>' + byCol['new'] + '</b></span><span class="k-count">In der Küche <b>' + byCol.work + '</b></span><span class="k-count">Fertig <b>' + byCol.ready + '</b></span>';
		} else {
			['new', 'ready', 'out'].forEach(function (k) {
				var pages = pagesOf(k); if (page[k] > pages - 1) { page[k] = pages - 1; }
				var rb = { 'new': card, ready: rowReady, out: rowOut }[k];
				syncList($('#col-' + k), shown(k), rb, k === 'ready' ? function (o) { return (assignOpen[o.id] ? 'a' + (assignAll[o.id] ? 'x' : '') + JSON.stringify(drivers) : '') + (addrIsOpen(o) ? 'A' : Math.floor(nowS() / 60)) + tourSig(o); } : (k === 'out' ? function (o) { return addrIsOpen(o) ? 'A' : Math.floor(nowS() / 60); } : (k === 'new' ? function (o) { return (addrIsOpen(o) ? 'A' : '') + (dueIsOpen(o) ? 'T' : '') + tourSig(o); } : null)),
					k === 'new' ? 'Alles erledigt' : (k === 'ready' ? 'Nichts wartet' : 'Niemand unterwegs'), live);
				bandNav(k, pages); $('#n-' + k).textContent = byCol[k];
			});
			// the failed ones stand on top, outside the paging
			syncList($('#col-fail'), bandList('fail'), rowFail, function (o) { return retryOpen[o.id] ? 'r' : ''; }, '', live); $('#n-fail').textContent = byCol.fail;
			$('#sec-fail').hidden = !byCol.fail;
			// the kitchen is one line (the kitchen has its own monitor); one tap opens the list
			var work = bandList('work'), wroot = $('#col-work'), wsig = JSON.stringify(work) + '|' + workOpen + '|' + JSON.stringify(dueOpen) + '|' + work.map(function (o) { return addrIsOpen(o) ? o.id : ''; }).join(',') + '|' + (work.some(addrIsOpen) ? 0 : Math.floor(nowS() / 60)) + '|' + work.map(tourSig).join(',');
			if (wroot.dataset.sig !== wsig) {
				wroot.dataset.sig = wsig;
				var worst = work[0], line = 'Nichts in der Küche';
				if (worst) { var wm = Math.floor((outTs(worst) - nowS()) / 60); line = work.length + ' in der Küche · dringendste: #' + worst.day_no + ' ' + (wm < 0 ? (-wm) + ' Min überfällig' : 'raus in ' + wm + ' Min'); }
				wroot.innerHTML = '<button type="button" class="k-worksum' + (worst && Math.floor((outTs(worst) - nowS()) / 60) < 0 ? ' is-over' : '') + '" data-worktoggle aria-expanded="' + workOpen + '"' + (worst ? '' : ' disabled') + '><span>' + esc(line) + '</span><span class="k-worksum-act">' + (workOpen ? 'Liste zuklappen' : 'Liste zeigen') + '</span></button>' +
					(workOpen ? '<div class="k-worklist">' + work.map(rowWork).join('') + '</div>' : '');
			}
			labelButtons(wroot);
			$('#n-work').textContent = byCol.work;
			dropStale(live);
			fitPages();
			var wait = bandList('ready').filter(function (o) { return o.type === 'delivery' && !o.driver_id; }).length;
			$('#k-counts').innerHTML = '<span class="k-count">Neu <b>' + byCol['new'] + '</b></span><span class="k-count">Küche <b>' + byCol.work + '</b></span><span class="k-count' + (wait ? ' k-warn' : '') + '">Wartet <b>' + byCol.ready + '</b></span><span class="k-count">Unterwegs <b>' + byCol.out + '</b></span>' + (byCol.fail ? '<span class="k-count k-bad">Fehlgeschlagen <b>' + byCol.fail + '</b></span>' : '');
		}
		document.title = (byCol['new'] ? '(' + byCol['new'] + ') ' : '') + 'Disposition';
	}

	// how many orders a band shows at once depends on the height of the monitor: too many for the band -> one less, room for one more -> one more
	var fitting = false;
	function fitStep() {
		var changed = false;
		['new', 'ready', 'out'].forEach(function (k) {
			var root = $('#col-' + k), kids = root.children, total = bandList(k).length; if (!kids.length || kids[0].classList.contains('k-empty')) { return; }
			var used = 0, hMax = 0, i, old = PAGE[k];
			for (i = 0; i < kids.length; i++) { used += kids[i].offsetHeight + 8; hMax = Math.max(hMax, kids[i].offsetHeight); }
			var avail = root.clientHeight - 8;
			if (used > avail + 1 && PAGE[k] > 1) { PAGE[k]--; }
			else if (PAGE[k] < MAXPAGE[k] && total > kids.length && avail - used >= hMax + 8) { PAGE[k]++; }
			if (PAGE[k] !== old) { page[k] = Math.floor(page[k] * old / PAGE[k]); changed = true; } // the first order on screen stays on screen
		});
		return changed;
	}
	function fitPages() {
		if (fitting) { return; }
		fitting = true;
		for (var n = 0; n < 4; n++) { if (!fitStep()) { break; } render(); }
		fitting = false;
	}

	// ---- paging of a band: showing a page counts as hearing its new orders
	function goBand(k, n) {
		var pages = pagesOf(k); page[k] = Math.max(0, Math.min(pages - 1, n)); lastAct = Date.now();
		if (k === 'new') { newFlash = false; shown('new').forEach(function (o) { acked[o.id] = true; }); }
		render(); sound.ack();
	}
	['pointerdown', 'pointermove', 'keydown'].forEach(function (e) { document.addEventListener(e, function () { lastAct = Date.now(); }, { passive: true }); });
	// nobody touched anything for a while: every band back to its first page, where the oldest waits
	setInterval(function () { if (P && Date.now() - lastAct > IDLE_BACK_MS && (page['new'] || page.ready || page.out)) { page['new'] = page.ready = page.out = 0; render(); } }, 5000);
	// the minute counters ("wartet seit") move on without a new board
	setInterval(function () { if (P) { render(); } }, 30000);

	// ---- pause of the orders: a switch per kind, off = paused for the chosen time
	function drawPause() {
		if (!pause) { return; }
		['delivery', 'pickup'].forEach(function (k) {
			var row = $('.k-pause-item[data-kind="' + k + '"]'), s = pause[k]; if (!row || !s) { return; }
			row.classList.toggle('is-paused', !!s.paused);
			$('[data-pause-switch]', row).checked = !s.paused;
			$('[data-pause-note]', row).textContent = s.paused ? 'bis ' + (s.until || 'Aufhebung') : '';
			if (s.paused) { $('[data-pause-pop]', row).hidden = true; }
		});
	}
	// the duration is asked only when the switch is turned off (a small menu under it); turning it on again takes the orders at once
	var pauseBox = $('#k-pause');
	function pauseSend(row, on, minutes) {
		var sw = $('[data-pause-switch]', row), fd = new FormData();
		fd.append('op', 'pause_set'); fd.append('token', TOKEN); fd.append('kind', row.dataset.kind); fd.append('on', on ? 1 : 0); fd.append('minutes', minutes);
		sw.disabled = true;
		fetch('ajax/shop_orders.php', { method: 'POST', body: fd, credentials: 'same-origin' }).then(function (r) { return r.json(); }).then(function (r) {
			sw.disabled = false;
			if (!r.ok) { notify(r.error || 'Das hat nicht geklappt.'); drawPause(); return; }
			pause = r.pause; drawPause();
		}).catch(function () { sw.disabled = false; notify('Das hat nicht geklappt. Bitte versuche es noch einmal.'); drawPause(); });
	}
	function pauseClose() { $$('[data-pause-pop]').forEach(function (p) { p.hidden = true; }); }
	if (pauseBox) {
		pauseBox.addEventListener('change', function (ev) {
			var sw = ev.target.closest('[data-pause-switch]'); if (!sw) { return; }
			var row = sw.closest('.k-pause-item');
			if (!sw.checked) { sw.checked = true; var pop = $('[data-pause-pop]', row), wasOpen = !pop.hidden; pauseClose(); if (wasOpen) { return; } pop.hidden = false; var f = $('[data-pause-min]', pop); if (f) { f.focus(); } return; }   // pause: ask for the time first; a second tap on the switch closes the menu again
			pauseSend(row, false, 0);
		});
		pauseBox.addEventListener('click', function (ev) {
			var b = ev.target.closest('[data-pause-min]'); if (!b) { return; }
			var row = b.closest('.k-pause-item'); pauseClose(); pauseSend(row, true, b.dataset.pauseMin);
		});
		document.addEventListener('click', function (ev) { if (!ev.target.closest('.k-pause-item')) { pauseClose(); } });
		document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') { pauseClose(); } });
	}

	// a message in the red bar on top (works in full screen, unlike alert)
	// messages (results, hints, failures) in their own calm strip under the header (role status): they stay for a while, several can stand at once, an action can be offered; "Keine Verbindung" keeps its own bar
	var ICON_X = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/></svg>';
	function notify(text, opts) {
		opts = opts || {}; var box = $('#k-msgs'); if (!box) { return; }
		var row = document.createElement('div'); row.className = 'k-msg ' + (opts.kind === 'ok' ? 'is-ok' : 'is-error');
		var t = document.createElement('span'); t.className = 'k-msg-t'; t.textContent = text; row.appendChild(t);
		if (opts.action) { var ab = document.createElement('button'); ab.type = 'button'; ab.className = 'k-go secondary'; ab.textContent = opts.action.label; ab.addEventListener('click', function () { row.remove(); opts.action.fn(); }); row.appendChild(ab); }
		var x = document.createElement('button'); x.type = 'button'; x.className = 'k-icon k-msg-x'; x.setAttribute('aria-label', 'Meldung schlie\u00dfen'); x.title = 'Schlie\u00dfen'; x.innerHTML = ICON_X; x.addEventListener('click', function () { row.remove(); }); row.appendChild(x);
		row.addEventListener('click', function (ev) { if (!ev.target.closest('button')) { row.remove(); } });   // a tap on the message itself also dismisses it
		box.appendChild(row); while (box.children.length > 4) { box.firstElementChild.remove(); }
		setTimeout(function () { if (row.parentNode) { row.remove(); } }, opts.action ? 20000 : (opts.kind === 'ok' ? 9000 : 14000));
	}

	// ---- "Alles dabei?": reports of guests that something is missing after a delivery (board answer: issues). The staff decides here: credit (the amount can be changed), redelivery with minutes, take a credit back, close.
	var issueSeen = null, issueHtml = '', issueChat = false, issueUnread = {}, threads = {}, threadTimer = null;
	var QUICK = ['Entschuldige bitte, das tut uns leid.', 'Welche Soße hat gefehlt?', 'Wir bringen es dir gleich vorbei.', 'Wir schreiben dir eine Gutschrift.'];
	function msgHtml(m) {
		var who = m.side === 'guest' ? 'Gast' : (m.side === 'ai' ? 'Automatische Antwort' : (m.by || 'Disposition'));
		return '<p class="ki-msg is-' + esc(m.side) + '"><span class="ki-who">' + esc(who) + ' · ' + esc(m.at) + '</span> ' + esc(m.text) + '</p>';
	}
	function threadHtml(i) {
		var t = threads[i.id], head = '';
		if (i.needs_human) { head += '<p class="ki-human">Braucht einen Menschen: bitte übernehmen.</p>'; }
		if (!issueChat) { return head; }
		var badge = (!t || !t.open) && i.unread ? ' <span class="ki-badge" aria-label="' + i.unread + ' ungelesen">' + i.unread + '</span>' : '';
		var btn = '<button type="button" class="k-go secondary" data-ia="chat" aria-expanded="' + (t && t.open ? 'true' : 'false') + '">Chat' + badge + '</button>';
		if (!t || !t.open) { return head + '<div class="ki-chatrow">' + btn + '</div>'; }
		var aiOff = t.ai_off !== undefined ? t.ai_off : i.ai_off;
		return head + '<div class="ki-chatrow">' + btn + '</div><div class="ki-thread"><div class="ki-log" role="log" aria-live="polite" aria-label="Nachrichten">' + t.msgs.map(msgHtml).join('') + '</div>' +
			'<p class="ki-pres">' + (t.guest_here ? 'Gast ist auf der Seite.' : 'Gast ist nicht auf der Seite: du bekommst keine schnelle Antwort, er bekommt eine SMS.') + ' Automatische Antwort: ' + (aiOff ? 'aus' : 'an') +
			' <button type="button" class="k-go secondary" data-ia="ai" data-off="' + (aiOff ? 0 : 1) + '">' + (aiOff ? 'Wieder einschalten' : 'Übernehmen') + '</button></p>' +
			'<div class="ki-quick">' + QUICK.map(function (q) { return '<button type="button" class="k-chip" data-q="' + esc(q) + '">' + esc(q) + '</button>'; }).join('') + '</div>' +
			'<form class="ki-reply"><input class="ki-text" maxlength="400" autocomplete="off" aria-label="Antwort an den Gast" value="' + esc(t.draft || '') + '"/><button type="submit" class="k-go">Senden</button></form></div>';
	}
	function threadLoad(id, full) {
		var t = threads[id]; if (!t) { return Promise.resolve(); }
		return fetch('ajax/shop_orders.php?op=issue_thread&id=' + id + '&since=' + (full ? 0 : t.last), { credentials: 'same-origin', cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (r) {
			if (!r.ok || !threads[id]) { return; }
			if (full) { t.msgs = []; t.last = 0; }
			var card = document.querySelector('.ki-card[data-id="' + id + '"]'), log = card && card.querySelector('.ki-log'), changed = r.msgs.length > 0 || t.ai_off !== r.ai_off || t.guest_here !== r.guest_here;
			r.msgs.forEach(function (m) { t.msgs.push(m); t.last = Math.max(t.last, m.id); });
			t.ai_off = r.ai_off; t.guest_here = r.guest_here;
			if (r.msgs.length && r.msgs.some(function (m) { return m.side === 'guest'; }) && !full) { sound.notify(); }
			if (changed && card) {
				var active = card.contains(document.activeElement) && document.activeElement.classList.contains('ki-text'), keep = active ? document.activeElement.value : null;
				var th = card.querySelector('.ki-thread');
				if (th && log && !full) { r.msgs.forEach(function (m) { log.insertAdjacentHTML('beforeend', msgHtml(m)); }); log.scrollTop = log.scrollHeight; var pr = card.querySelector('.ki-pres'); if (pr) { pr.firstChild.textContent = t.guest_here ? 'Gast ist auf der Seite.' : 'Gast ist nicht auf der Seite: du bekommst keine schnelle Antwort, er bekommt eine SMS.'; } }
				else { drawIssues(lastIssues, true); var l2 = document.querySelector('.ki-card[data-id="' + id + '"] .ki-log'); if (l2) { l2.scrollTop = l2.scrollHeight; } }
			}
		}).catch(function () {});
	}
	function threadsPoll() {
		clearInterval(threadTimer); threadTimer = null;
		var open = Object.keys(threads).filter(function (k) { return threads[k].open; });
		if (!open.length) { return; }
		threadTimer = setInterval(function () { if (!document.hidden) { Object.keys(threads).forEach(function (k) { if (threads[k].open) { threadLoad(k, false); } }); } }, 3000);
	}
	var lastIssues = [];
	function issueCard(i) {
		var acts = '', st = i.status;
		var what = '<p class="ki-what"><strong>Fehlt:</strong> ' + i.items.map(esc).join(', ') + (i.value_text ? ' <span class="ki-val">(' + esc(i.value_text) + ')</span>' : '') + '</p>' + (i.note ? '<p class="ki-note">„' + esc(i.note) + '“</p>' : '');
		var wish = (st === 'new' || st === 'approval') ? '<p class="ki-wish">Wunsch: ' + (i.wish === 'redeliver' ? 'nachliefern' : 'Gutschrift') + (st === 'approval' ? ' · braucht Freigabe' : '') + '</p>' : '';
		if (st === 'new' || st === 'approval') {
			var amt = i.value !== null ? (i.value / 100).toFixed(2).replace('.', ',') : '';
			acts += '<label class="ki-f">Betrag € <input class="ki-amt" inputmode="decimal" value="' + amt + '" aria-label="Betrag der Gutschrift in Euro"/></label><button type="button" class="k-go secondary" data-ia="credit">' + (st === 'approval' ? 'Freigeben' : 'Gutschrift ausstellen') + '</button>';
			acts += '<label class="ki-f">in <input class="ki-min" inputmode="numeric" value="20" aria-label="Minuten bis zur Nachlieferung"/> Min</label><button type="button" class="k-go" data-ia="redeliver">Nachliefern</button>';
		} else if (st === 'credit') {
			acts += '<p class="ki-done">Gutschrift ' + esc(i.credit_text) + (i.auto ? ' (automatisch)' : '') + ', Code ' + esc(i.code) + '</p><button type="button" class="k-go secondary" data-ia="revoke">Zurücknehmen</button>';
		} else if (st === 'redelivery') {
			acts += '<p class="ki-done">Nachlieferung Nr. ' + i.redelivery_no + (i.eta ? ' gegen ' + esc(i.eta) + ' Uhr' : '') + '</p>';
		}
		if (i.phone) { acts += '<a class="k-go secondary" href="tel:' + esc(String(i.phone).replace(/[^\d+]/g, '')) + '">Gast anrufen</a>'; }
		acts += '<button type="button" class="k-go secondary" data-ia="close">Erledigt</button>';
		return '<article class="ki-card is-' + esc(st) + '" data-id="' + i.id + '"><h3>Nr. ' + i.day_no + ' ' + esc(i.name) + '</h3><p class="ki-meta">' + esc(i.at) + ' · vor ' + i.age_min + ' Min' + (i.driver ? ' · ' + esc(i.driver) : '') + '</p>' + what + wish + '<div class="ki-acts">' + acts + '</div>' + threadHtml(i) + '</article>';
	}
	function drawIssues(list, force) {
		var box = $('#k-issues'); if (!box) { return; }
		var ids = list.filter(function (i) { return i.status === 'new' || i.status === 'approval'; }).map(function (i) { return i.id; });
		if (issueSeen !== null && ids.some(function (id) { return issueSeen.indexOf(id) < 0; })) { sound.notify(); }
		issueSeen = ids; lastIssues = list;
		var more = false; list.forEach(function (i) { if ((issueUnread[i.id] === undefined ? 0 : issueUnread[i.id]) < i.unread && !(threads[i.id] && threads[i.id].open)) { more = true; } issueUnread[i.id] = i.unread; });
		if (more && issueChat) { sound.notify(); }
		var html = list.map(issueCard).join('');
		if (html === issueHtml) { return; }
		if (!force && box.contains(document.activeElement) && document.activeElement.tagName === 'INPUT') { return; }   // somebody is typing an amount: do not wipe it
		issueHtml = html; box.innerHTML = html; box.hidden = !list.length;
	}
	(function () {
		var box = $('#k-issues'); if (!box) { return; }
		box.addEventListener('click', function (ev) {
			var b = ev.target.closest('[data-ia]'); if (!b) { return; }
			var card = b.closest('.ki-card'), a = b.dataset.ia, f = { op: 'issue_' + a, id: card.dataset.id };
			if (a === 'chat') {
				var tid = card.dataset.id, t = threads[tid] || (threads[tid] = { open: false, msgs: [], last: 0, draft: '' });
				t.open = !t.open;
				if (t.open) { threadLoad(tid, true).then(function () { drawIssues(lastIssues, true); var l = document.querySelector('.ki-card[data-id="' + tid + '"] .ki-text'); if (l) { l.focus(); } }); }
				else { drawIssues(lastIssues, true); }
				threadsPoll(); return;
			}
			if (a === 'ai') { f.off = b.dataset.off; }
			if (a === 'credit') { f.cents = $('.ki-amt', card).value; if (!String(f.cents).trim()) { notify('Bitte einen Betrag eintragen.'); return; } }
			if (a === 'redeliver') { f.minutes = $('.ki-min', card).value; }
			b.disabled = true;
			post(f).then(function (r) {
				if (r.issues) { drawIssues(r.issues, true); }
				if (a === 'ai' && r.ok) { var tt = threads[card.dataset.id]; if (tt) { tt.ai_off = +b.dataset.off; } drawIssues(r.issues, true); return; }
				var ok = { credit: 'Gutschrift ausgestellt.', redeliver: 'Nachlieferung angelegt: sie erscheint in der Spalte „In der Küche“.', revoke: 'Gutschrift zurückgenommen.', close: 'Erledigt.' }[a];
				notify(r.ok ? ok : (r.error || 'Das hat nicht geklappt.'), { kind: r.ok ? 'ok' : 'error' });
				if (!r.ok) { b.disabled = false; } else if (a === 'redeliver') { load(); }
			}).catch(function () { b.disabled = false; notify('Keine Verbindung. Bitte noch einmal versuchen.'); });
		});
	}());

	(function () {
		var box = $('#k-issues'); if (!box) { return; }
		box.addEventListener('click', function (ev) {
			var q = ev.target.closest('[data-q]'); if (!q) { return; }
			var inp = q.closest('.ki-card').querySelector('.ki-text'); inp.value = q.dataset.q; inp.focus(); threads[q.closest('.ki-card').dataset.id].draft = inp.value;
		});
		box.addEventListener('input', function (ev) { if (ev.target.classList.contains('ki-text')) { var t = threads[ev.target.closest('.ki-card').dataset.id]; if (t) { t.draft = ev.target.value; } } });
		box.addEventListener('submit', function (ev) {
			ev.preventDefault();
			var card = ev.target.closest('.ki-card'), inp = card.querySelector('.ki-text'), id = card.dataset.id, text = inp.value.trim(); if (!text) { return; }
			inp.disabled = true;
			post({ op: 'issue_reply', id: id, text: text }).then(function (r) {
				if (!r.ok) { inp.disabled = false; notify(r.error || 'Das hat nicht geklappt.'); return; }
				if (threads[id]) { threads[id].draft = ''; threads[id].ai_off = 1; }
				threadLoad(id, false).then(function () { drawIssues(r.issues || lastIssues, true); var l = document.querySelector('.ki-card[data-id="' + id + '"] .ki-text'); if (l) { l.focus(); } });
			}).catch(function () { inp.disabled = false; notify('Keine Verbindung. Bitte noch einmal versuchen.'); });
		});
	}());

	// ---- board loop
	function load() {
		fetch('ajax/shop_orders.php?op=board', { credentials: 'same-origin', cache: 'no-store' }).then(function (r) {
			if (r.status === 403) { location.href = '../PLC/index.php'; throw new Error('login'); }
			return r.json();
		}).then(function (r) {
			if (!r.ok) { throw new Error('bad'); }
			$('#k-offline').hidden = true; lastOk = Date.now();
			var ids = r.orders.filter(function (o) { return o.status === 'new'; }).map(function (o) { return o.id; });
			issueChat = !!r.issue_chat; autoPrintCheck(r.orders); drawIssues(r.issues || []);
			current = r.orders; toursOn = !!r.tours_on; drivers = r.drivers || []; pause = r.pause || pause; driveMin = r.drive_min !== undefined ? r.drive_min : driveMin;
			Object.keys(acked).forEach(function (k) { if (ids.indexOf(+k) < 0) { delete acked[k]; } });
			var fresh = seen !== null && ids.some(function (id) { return seen.indexOf(id) < 0; });
			if (fresh) {
				sound.notify();
				// a new order is a decision: unless somebody is just working the screen, show the page it is on, else flash the bar
				if (P) {
					var nl = bandList('new'), idx = -1;
					nl.forEach(function (o, i) { if (seen.indexOf(o.id) < 0 && idx < 0) { idx = i; } });
					var tp = Math.floor(idx / PAGE['new']);
					if (idx >= 0 && tp !== page['new']) { if (Date.now() - lastAct > 5000) { page['new'] = tp; } else { newFlash = true; } }
				}
			}
			seen = ids;
			// a pickup guest tapped "Ich bin da": ring once for every new one (not for those that were already there when the page opened)
			var arr = r.orders.filter(function (o) { return o.type !== 'delivery' && o.arrived; }).map(function (o) { return o.id; });
			if (arrivedSeen !== null && arr.some(function (id) { return arrivedSeen.indexOf(id) < 0; })) { sound.notify(); }
			arrivedSeen = arr;
			setOutN(r.out_n); drawPause(); render(); sound.ack();
		}).catch(function (e) { if (e.message !== 'login' && Date.now() - lastOk > 20000) { $('#k-offline').hidden = false; } });
	}
	function post(fields) {
		var fd = new FormData(); fd.append('token', TOKEN); Object.keys(fields).forEach(function (k) { fd.append(k, fields[k]); });
		return fetch('ajax/shop_orders.php', { method: 'POST', body: fd, credentials: 'same-origin' }).then(function (r) { return r.json(); });
	}
	document.addEventListener('click', function (ev) {
		var cardEl = ev.target.closest('.k-card');
		if (cardEl && !acked[cardEl.dataset.id]) { acked[cardEl.dataset.id] = true; cardEl.classList.remove('is-new'); sound.ack(); }
		var bp = ev.target.closest('[data-bpage]'); if (bp) { goBand(bp.dataset.bpage, page[bp.dataset.bpage] + (+bp.dataset.dir)); return; }
		if (ev.target.closest('[data-worktoggle]')) { workOpen = !workOpen; render(); return; }
		var ao = ev.target.closest('[data-assign-open]'); if (ao) { var oid = ao.dataset.assignOpen; assignOpen[oid] = !assignOpen[oid]; render(); return; }
		var ac = ev.target.closest('[data-assign-close]'); if (ac) { assignOpen[ac.dataset.assignClose] = false; render(); return; }
		var aa = ev.target.closest('[data-assign-all]'); if (aa) { assignAll[aa.dataset.assignAll] = true; render(); return; }
		var ro = ev.target.closest('[data-retry-open]'); if (ro) { retryOpen[ro.dataset.retryOpen] = !retryOpen[ro.dataset.retryOpen]; render(); var inp = $('.k-retry input[name="street"]'); if (inp) { inp.focus(); } return; }
		var rc = ev.target.closest('[data-retry-close]'); if (rc) { retryOpen[rc.dataset.retryClose] = false; render(); return; }
		var rg = ev.target.closest('[data-retry-go]');
		if (rg) { retryGo(rg); return; }
		var ad = ev.target.closest('[data-assign-driver]');
		if (ad) {
			ad.disabled = true;
			post({ op: 'assign', id: ad.dataset.order, driver: ad.dataset.assignDriver }).then(function (r) {
				if (!r.ok) { notify(r.error || 'Das hat nicht geklappt.'); ad.disabled = false; return; }
				assignOpen[ad.dataset.order] = false; load();
			}).catch(function () { notify('Das hat nicht geklappt. Bitte versuche es noch einmal.'); ad.disabled = false; });
			return;
		}
		var mo = ev.target.closest('[data-mapopen]'); if (mo) { var host = mo.closest('[data-id]'); location.href = 'fahrerkarte.php' + (host && host.dataset.id ? '?o=' + encodeURIComponent(host.dataset.id) : ''); return; }
		var origB = ev.target.closest('[data-orig]'); if (origB) { window.open('bon_original.php?id=' + encodeURIComponent(origB.dataset.orig) + '&print=1', '_blank'); return; }
		var bonBtn = ev.target.closest('[data-bon]'); if (bonBtn) { MonitorPrint.slip(bonBtn.dataset.bon, true); return; }
		var gl = ev.target.closest('[data-guestlink]');
		if (gl) {
			var url = gl.dataset.guestlink, done = function () { gl.innerHTML = ICON_CHECK; gl.classList.add('is-done'); gl.setAttribute('aria-label', 'Link kopiert'); gl.title = 'Link kopiert'; setTimeout(function () { gl.innerHTML = ICON_LINK; gl.classList.remove('is-done'); gl.setAttribute('aria-label', 'Gast-Link kopieren'); gl.title = 'Gast-Link kopieren'; }, 2500); };
			if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(url).then(done, function () { notify(url, { kind: 'ok' }); }); } else { notify(url); }
			return;
		}
		var rel = ev.target.closest('[data-release]');
		if (rel) {
			undoTap(rel, 'Zurück in den Pool', function () {
				rel.disabled = true;
				post({ op: 'release_to_pool', id: rel.dataset.release }).then(function (r) {
					if (!r.ok) { notify(r.error || 'Das hat nicht geklappt.'); }
					load();
				}).catch(function () { notify('Das hat nicht geklappt. Bitte versuche es noch einmal.'); rel.disabled = false; rel.textContent = 'Zurück in den Pool'; });
			});
			return;
		}
		var b = ev.target.closest('.k-go[data-act]'); if (!b) { return; }
		var host = b.closest('[data-id]'), act = b.dataset.act, status = act === 'accept' ? 'accepted' : act;
		// no browser dialogs here: in full screen they stay invisible. Rejecting needs a second tap on the same button.
		if (act === 'cancelled' && !b.dataset.armed) {
			b.dataset.armed = '1'; b.textContent = 'Wirklich ablehnen?'; b.classList.add('danger');
			setTimeout(function () { b.dataset.armed = ''; b.textContent = 'Ablehnen'; b.classList.remove('danger'); }, 4000);
			return;
		}
		b.disabled = true;
		var f = { op: 'status', id: host.dataset.id, status: status }; if (b.dataset.eta) { f.eta = b.dataset.eta; }
		post(f).then(function (r) {
			if (!r.ok) { notify(r.error || 'Das hat nicht geklappt.'); }
			else if (r.refund) { notify('Storniert. Bitte ' + r.refund + ' bei Mollie erstatten, das passiert nicht von selbst.'); }
			load();
		}).catch(function () { notify('Das hat nicht geklappt. Bitte versuche es noch einmal.'); b.disabled = false; });
	});
	// several addresses match (Lieferando often sends no postcode): the candidates are shown as buttons, a tap takes the postcode over and saves again
	function showCandidates(box, msg, r, again) {
		msg.textContent = 'Mehrere Treffer, bitte wählen:';
		var wrap = document.createElement('div'); wrap.className = 'k-cands';
		r.candidates.forEach(function (c) {
			var b = document.createElement('button'); b.type = 'button'; b.className = 'k-go secondary k-cand'; b.textContent = [c.road, [c.postcode, c.city].filter(Boolean).join(' ')].filter(Boolean).join(', ');
			b.addEventListener('click', function () {
				var z = $('input[name="zip"]', box), st = $('input[name="street"]', box);
				z.value = c.postcode || z.value; st.value = c.road || st.value;   // the street as the geocoder names it (it may differ from what was typed), with its postcode
				['zip', 'street'].forEach(function (n) { $('input[name="' + n + '"]', box).dispatchEvent(new Event('input', { bubbles: true })); });
				again({ pick_lat: c.lat, pick_lng: c.lng });
			});
			wrap.appendChild(b);
		});
		msg.appendChild(wrap);
	}
	function retryGo(btn, pick) {
		var box = btn.closest('.k-retry'), msg = $('.k-retry-msg', box), id = btn.dataset.retryGo;
		var f = { op: 'retry', id: id }; ['street', 'zip', 'city', 'note', 'phone'].forEach(function (n) { f[n] = $('input[name="' + n + '"]', box).value; }); if (pick) { f.pick_lat = pick.pick_lat; f.pick_lng = pick.pick_lng; }
		btn.disabled = true; msg.textContent = 'Adresse wird geprüft ...';
		post(f).then(function (r) {
			btn.disabled = false;
			if (!r.ok) { if (r.reason === 'ambiguous' && r.candidates) { showCandidates(box, msg, r, function (pick) { retryGo(btn, pick); }); } else { msg.textContent = r.error || 'Das hat nicht geklappt.'; } return; }
			retryOpen[id] = false; load();
		}).catch(function () { btn.disabled = false; msg.textContent = 'Das hat nicht geklappt. Bitte versuche es noch einmal.'; });
	}
	document.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' && ev.target.closest && ev.target.closest('.k-retry input')) { var g = $('[data-retry-go]', ev.target.closest('.k-retry')); if (g && !g.disabled) { retryGo(g); } } });
	// address of a running delivery: open/close, keep what is typed while the lists refresh, save after the address check
	document.addEventListener('click', function (ev) {
		var op = ev.target.closest('[data-addr-open]'), cl = ev.target.closest('[data-addr-close]'), go = ev.target.closest('[data-addr-go]');
		if (op) { var oo = current.filter(function (x) { return String(x.id) === op.dataset.addrOpen; })[0]; addrOpen[op.dataset.addrOpen] = oo ? !addrIsOpen(oo) : true; render(); var inp = $('.k-addr-edit[data-order="' + op.dataset.addrOpen + '"] input[name="street"]'); if (inp && addrOpen[op.dataset.addrOpen]) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); } return; }
		if (cl) { addrOpen[cl.dataset.addrClose] = false; delete addrDraft[cl.dataset.addrClose]; render(); return; }
		if (go) { addrGo(go); }
	});
	document.addEventListener('input', function (ev) {
		var box = ev.target.closest && ev.target.closest('.k-addr-edit'); if (!box || !ev.target.name) { return; }
		var id = box.dataset.order; addrDraft[id] = addrDraft[id] || {}; addrDraft[id][ev.target.name] = ev.target.value;
	});
	document.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' && ev.target.closest && ev.target.closest('.k-addr-edit input')) { var g = $('[data-addr-go]', ev.target.closest('.k-addr-edit')); if (g && !g.disabled) { addrGo(g); } } });
	function addrGo(btn, pick) {
		var box = btn.closest('.k-addr-edit'), msg = $('.k-retry-msg', box), id = btn.dataset.addrGo;
		var f = { op: 'address', id: id }; ['street', 'zip', 'city', 'note'].forEach(function (n) { f[n] = $('input[name="' + n + '"]', box).value; }); if (pick) { f.pick_lat = pick.pick_lat; f.pick_lng = pick.pick_lng; }
		btn.disabled = true; msg.textContent = 'Adresse wird geprüft ...';
		post(f).then(function (r) {
			btn.disabled = false;
			if (!r.ok) { if (r.reason === 'ambiguous' && r.candidates) { showCandidates(box, msg, r, function (pick) { addrGo(btn, pick); }); } else { msg.textContent = r.error || 'Das hat nicht geklappt.'; } return; }
			addrOpen[id] = false; delete addrDraft[id];
			if (r.fee_note) { notify(r.fee_note, { kind: 'ok' }); }
			load();
		}).catch(function () { btn.disabled = false; msg.textContent = 'Das hat nicht geklappt. Bitte versuche es noch einmal.'; });
	}
	// due time: open/close, quick steps, save
	document.addEventListener('click', function (ev) {
		var op = ev.target.closest('[data-due-open]'), cl = ev.target.closest('[data-due-close]'), go = ev.target.closest('[data-due-go]'), ad = ev.target.closest('[data-due-add]');
		if (op) { var id = op.dataset.dueOpen; dueOpen[id] = !dueOpen[id]; delete dueDraft[id]; render(); return; }
		if (cl) { dueOpen[cl.dataset.dueClose] = false; delete dueDraft[cl.dataset.dueClose]; render(); return; }
		if (ad) {
			var box = ad.closest('.k-due-edit'), inp = $('input[name="due"]', box), o = current.filter(function (x) { return String(x.id) === ad.dataset.order; })[0];
			var m = /^(\d{1,2}):(\d{2})$/.exec(inp.value || (o ? o.due : '')); if (!m) { return; }
			var mins = (+m[1]) * 60 + (+m[2]) + (+ad.dataset.dueAdd); mins = ((mins % 1440) + 1440) % 1440;
			inp.value = ('0' + Math.floor(mins / 60)).slice(-2) + ':' + ('0' + (mins % 60)).slice(-2); dueDraft[ad.dataset.order] = inp.value;
			if (o) { $('.k-due-out', box).textContent = dueOutText(o, inp.value); }
			return;
		}
		var dr = ev.target.closest('[data-drive-set]');
		if (dr) {
			var b2 = dr.closest('.k-due-edit'), m2 = $('.k-retry-msg', b2); m2.textContent = '';
			post({ op: 'drive', id: dr.dataset.order, min: dr.dataset.driveSet }).then(function (r) {
				if (!r.ok) { m2.textContent = r.error || 'Das hat nicht geklappt.'; return; }
				notify(r.own ? 'Fahrzeit: ' + r.drive + ' Min' : 'Fahrzeit wieder wie üblich (' + r.drive + ' Min)', { kind: 'ok' }); load();
			}).catch(function () { m2.textContent = 'Das hat nicht geklappt. Bitte versuche es noch einmal.'; });
			return;
		}
		if (go) { dueGo(go); }
	});
	document.addEventListener('input', function (ev) {
		var box = ev.target.closest && ev.target.closest('.k-due-edit'); if (!box || ev.target.name !== 'due') { return; }
		var id = box.dataset.order, o = current.filter(function (x) { return String(x.id) === id; })[0]; dueDraft[id] = ev.target.value;
		if (o) { $('.k-due-out', box).textContent = dueOutText(o, ev.target.value); }
	});
	document.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' && ev.target.closest && ev.target.closest('.k-due-edit input')) { var g = $('[data-due-go]', ev.target.closest('.k-due-edit')); if (g && !g.disabled) { dueGo(g); } } });
	function dueGo(btn) {
		var box = btn.closest('.k-due-edit'), msg = $('.k-retry-msg', box), id = btn.dataset.dueGo, v = $('input[name="due"]', box).value;
		if (!v) { msg.textContent = 'Bitte eine Uhrzeit angeben.'; return; }
		btn.disabled = true; msg.textContent = '';
		post({ op: 'due', id: id, time: v }).then(function (r) {
			btn.disabled = false;
			if (!r.ok) { msg.textContent = r.error || 'Das hat nicht geklappt.'; return; }
			dueOpen[id] = false; delete dueDraft[id];
			var ways = r.told ? [r.told.sms ? 'SMS' : '', r.told.mail ? 'E-Mail' : ''].filter(Boolean).join(' und ') : '';
			// nothing went out (no mobile number, no mail address): the staff has to call
			if (r.told && !ways) { notify('Zeit geändert auf ' + r.due + ' Uhr. Gast nicht benachrichtigt, bitte anrufen.'); }
			else { notify('Zeit geändert auf ' + r.due + ' Uhr' + (ways ? ', Gast informiert per ' + ways : ''), { kind: 'ok' }); }
			load();
		}).catch(function () { btn.disabled = false; msg.textContent = 'Das hat nicht geklappt. Bitte versuche es noch einmal.'; });
	}
	var onLayout = function () { applyLayout(); resetNodes(); page['new'] = page.ready = page.out = 0; render(); };
	if (PQ.addEventListener) { PQ.addEventListener('change', onLayout); } else if (PQ.addListener) { PQ.addListener(onLayout); }
	load(); setInterval(load, 6000);
})();
