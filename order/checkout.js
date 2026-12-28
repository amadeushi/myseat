/* Checkout: summary from the cart in the browser, address check (delivery zone), time choice, payment, order. The server
   recomputes prices, zone, times and payment options; this page only shows what the server will accept. */
(function () {
	'use strict';
	var KEY = 'amadeusCartV2', GUEST = 'amadeusGuestV1', TOKEN = document.body.dataset.token;
	var S = { mode: 'delivery', cart: [], extra: '', addon: null, addonTake: false, offers: null, info: null, zone: null, zoneKey: '', zoneAmbiguous: false, zoneWords: '', w3wKey: '', slots: null, tipPct: 0, tipCustom: '', when: 'asap', pay: '', busy: false, coupon: null, group: null, stamp: null, voucher: null, stampSig: '' };
	var GKEY = 'amadeusBasketV1';
	var form = document.getElementById('co-form');

	function $(s, r) { return (r || document).querySelector(s); }
	function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
	function fmt(c) { return (c / 100).toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '\u00a0€'; }
	function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
	function post(op, data) {
		data = data || {}; data.op = op; data.token = TOKEN;
		return fetch('api.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin', body: JSON.stringify(data) }).then(function (r) { return r.json(); });
	}
	function load() {
		try { var d = JSON.parse(localStorage.getItem(KEY) || '{}'); if (d && Array.isArray(d.cart)) { S.cart = d.cart; } if (d && (d.mode === 'pickup' || d.mode === 'delivery')) { S.mode = d.mode; } if (d && (d.extra === 'voucher' || +d.extra > 0 || /^\d+-\d+$/.test(String(d.extra)))) { S.extra = d.extra; } } catch (e) {}
	}
	// the mode (Lieferung / Abholung) of an earlier visit is not taken over: it counts only when it was chosen in this browser session (on the menu or here); else the guest chooses, the button waits
	var MKEY = 'myseat_mode_chosen';
	// what the guest chose at his last order on this device: it is taken as the start (and shown plainly, see the quick view), a guest who has never ordered here is asked
	var LKEY = 'amadeusLastV1';
	function loadChosen() {
		try { var l = JSON.parse(localStorage.getItem(LKEY) || 'null'); if (l && (l.mode === 'pickup' || l.mode === 'delivery')) { S.last = { mode: l.mode, pay: String(l.pay || '') }; } } catch (e) {}
		try { var sm = sessionStorage.getItem(MKEY); if (sm === 'pickup' || sm === 'delivery') { S.mode = sm; S.modeChosen = true; } } catch (e) {}
		if (!S.modeChosen) { if (S.last) { S.mode = S.last.mode; S.modeChosen = true; } else { S.mode = 'delivery'; S.modeChosen = false; } }
		if (S.last) { document.body.classList.add('co-quick-wait'); setTimeout(function () { if (S.quick !== true) { quickOff(); } }, 3500); }
	}
	function rememberLast() { try { localStorage.setItem(LKEY, JSON.stringify({ mode: S.mode, pay: S.pay })); } catch (e) {} }
	// ---- quick view: a guest who has ordered here before and whose details are all there sees one card (where, when, who, how to pay) and one button, "Angaben ändern" opens the full form
	function quickOff() { S.quick = false; document.body.classList.remove('co-quick-wait', 'co-quick-on'); }
	function renderQuick() {
		var f = form.elements, addr = [f.street.value.trim(), (f.zip.value.trim() + ' ' + f.city.value.trim()).trim()].filter(Boolean).join(', ');
		var rows = [[S.mode === 'delivery' ? 'Lieferung an' : 'Abholung', S.mode === 'delivery' ? addr : 'bei uns'], ['Wann', 'so schnell wie möglich'], ['Für', f.name.value.trim() + ' · ' + f.phone.value.trim()], ['Bezahlung', (S.payLabels && S.payLabels[S.pay]) || '']];
		$('#co-quick-list').innerHTML = rows.map(function (r) { return '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + (r[0] === 'Wann' ? ' <button type="button" class="co-quick-time" id="co-quick-time">Uhrzeit wählen</button>' : '') + '</dd></div>'; }).join('');
		var qn = $('#co-quick-note'); if (qn && document.activeElement !== qn) { qn.value = f.note.value; }
	}
	function quickEval() {
		if (!S.last || S.quick === false) { return; }
		if (S.group) { quickOff(); return; }
		var f = form.elements;
		var ok = S.info && S.modeChosen && S.pay && S.when === 'asap' && f.name.value.trim() && f.phone.value.trim() && !reason();
		if (ok) { if (S.quick !== true) { S.quick = true; document.body.classList.remove('co-quick-wait'); document.body.classList.add('co-quick-on'); } renderQuick(); }
	}
	function saveMode() { try { var d = JSON.parse(localStorage.getItem(KEY) || '{}'); d.mode = S.mode; localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} }

	// details the guest wants to keep on this device (never sent anywhere but with the order)
	var REMEMBER = ['name', 'phone', 'email', 'street', 'zip', 'city', 'address_note'];
	function prefill() {
		try {
			var d = JSON.parse(localStorage.getItem(GUEST) || 'null'); if (!d) { return; }
			REMEMBER.forEach(function (k) { if (d[k] && form.elements[k]) { form.elements[k].value = d[k]; } });
			form.elements.remember.checked = true;
		} catch (e) {}
	}
	function remember() {
		try {
			if (!form.elements.remember.checked) { localStorage.removeItem(GUEST); return; }
			var d = {}; REMEMBER.forEach(function (k) { d[k] = form.elements[k].value.trim(); }); localStorage.setItem(GUEST, JSON.stringify(d));
		} catch (e) {}
	}
	function clock(min) { var t = new Date(Date.now() + min * 60000); return ('0' + t.getHours()).slice(-2) + ':' + ('0' + t.getMinutes()).slice(-2); }

	function subtotal() { return S.cart.reduce(function (s, l) { return s + l.unit * l.qty; }, 0); }
	function fee() { return S.mode === 'delivery' && S.zone ? S.zone.fee : 0; }
	function min() { if (S.mode === 'delivery') { return S.zone ? S.zone.min : (S.info ? S.info.min_delivery : 0); } return S.info ? S.info.min_pickup : 0; }
	function discount() { return S.coupon ? S.coupon.discount : (S.voucher ? S.voucher.discount : 0); }
	// tip as a percentage of the subtotal (not the delivery fee); "Wunschbetrag" overrides it with a free amount
	function tipCents() {
		if (S.tipPct === 'custom') { return Math.max(0, Math.round((parseFloat(String(S.tipCustom).replace(',', '.')) || 0) * 100)); }
		return Math.round(subtotal() * ((+S.tipPct || 0) / 100));
	}
	// offers (the server works them out from the priced cart and decides again when the order is placed): the pizza + drink discount and the free extra
	function offerCents() { return (S.offers && S.offers.on) ? (S.offers.combo_cents || 0) : 0; }
	function loadOffers() {
		if (!S.cart.length) { return; }
		post('offers', { extra: S.extra, lines: S.cart.map(function (l) { return { pid: l.pid, vid: l.vid, opts: l.opts, qty: l.qty, note: l.note }; }) }).then(function (r) { S.offers = r.ok ? r : null; renderSummary(); loadAddon(); }).catch(function () { loadAddon(); });
	}
	// the add-on of the checkout ("Zugabe an der Kasse"): the one item the server offers for this cart (it decides again when the order is placed); only what the guest tapped is added.
	// It is not part of subtotal(): no coupon, no minimum order, no stamp value and no tip is worked out from it.
	function addonCents() { return (S.addonTake && S.addon) ? S.addon.price : 0; }
	function loadAddon() {
		var prev = S.addon;
		if (!S.cart.length) { S.addon = null; S.addonTake = false; renderAddon(); return; }
		post('addon', { extra: S.extra, lines: S.cart.map(function (l) { return { pid: l.pid, vid: l.vid, opts: l.opts, qty: l.qty, note: l.note }; }) }).then(function (r) {
			S.addon = (r.ok && r.item) ? r.item : null;
			if (!S.addon || (prev && prev.id !== S.addon.id)) { S.addonTake = false; }
			renderAddon(); renderSummary();
		}).catch(function () { S.addon = null; S.addonTake = false; renderAddon(); });
	}
	function renderAddon() {
		var el = $('#co-addon'); if (!el) { return; }
		var a = S.addon;
		if (!a) { el.hidden = true; el.innerHTML = ''; return; }
		var all = (a.allergens || '').trim();
		el.innerHTML = (a.image ? '<img class="co-addon-img" src="' + esc(a.image) + '" alt="" width="64" height="64" loading="lazy" decoding="async"/>' : '') +
			'<div class="co-addon-txt"><span class="co-addon-kick">Zur Bestellung dazu</span><strong>' + esc(a.title) + '</strong>' +
			(a.description ? '<small>' + esc(a.description) + '</small>' : '') + (all ? '<small>Allergene: ' + esc(all) + '</small>' : '') + '</div>' +
			'<button type="button" class="co-addon-btn" id="co-addon-btn" aria-pressed="' + (S.addonTake ? 'true' : 'false') + '">' + (S.addonTake ? 'Dabei · entfernen' : 'Für ' + fmt(a.price) + ' dazu') + '</button>';
		el.hidden = false;
	}
	function total() { return Math.max(0, subtotal() - discount() - offerCents() + addonCents() + fee() + tipCents()); }
	// gift voucher (Wertgutschein): pays up to its balance, the rest is paid the chosen way (the server checks number and code again with the order)
	function gvApply() { return S.gv ? Math.min(S.gv.balance, total()) : 0; }
	function due() { return Math.max(0, total() - gvApply()); }
	function gvCovers() { return !!S.gv && total() > 0 && due() === 0; }

	// ---- summary
	function renderSummary() {
		$('#co-lines').innerHTML = S.cart.map(function (l) {
			return '<div class="cart-line"><h3>' + l.qty + '× ' + esc(l.title) + (l.vtitle ? ' <span class="cart-opts">(' + esc(l.vtitle) + ')</span>' : '') + '</h3><span class="cart-lineprice">' + fmt(l.unit * l.qty) + '</span>' +
				(l.who ? '<p class="cart-opts">für ' + esc(l.who) + '</p>' : '') +
				(l.optText ? '<p class="cart-opts">' + esc(l.optText) + '</p>' : '') + (l.note ? '<p class="cart-opts">Hinweis: ' + esc(l.note) + '</p>' : '') + '</div>';
		}).join('');
		// the free extra: its line (price 0) and, when the guest chose a voucher instead, what comes
		var of = S.offers;
		if (of && of.on && of.reached) {
			if (of.choice && of.choice !== 'voucher') { var ex = (of.extras || []).filter(function (e) { return e.id === of.choice; })[0]; if (ex) { $('#co-lines').innerHTML += '<div class="cart-line"><h3>1× ' + esc(ex.title) + '</h3><span class="cart-lineprice">gratis</span><p class="cart-opts">dein Gratis-Extra</p></div>'; } }
			else if (of.choice === 'voucher') { $('#co-lines').innerHTML += '<div class="cart-line"><h3>Gutschein statt Extra</h3><span class="cart-lineprice">' + fmt(of.voucher_cents) + '</span><p class="cart-opts">kommt nach der Bestellung per Mail oder SMS</p></div>'; }
		}
		if (addonCents() > 0) { $('#co-lines').innerHTML += '<div class="cart-line"><h3>1× ' + esc(S.addon.title) + '</h3><span class="cart-lineprice">' + fmt(S.addon.price) + '</span><p class="cart-opts">Zugabe zur Bestellung</p></div>'; }
		var h = '<div class="cart-row"><span>Zwischensumme</span><span>' + fmt(subtotal() + addonCents()) + '</span></div>';
		if (offerCents() > 0) { h += '<div class="cart-row coupon"><span>' + esc(S.offers.combo_text) + '</span><span>&minus;' + fmt(offerCents()) + '</span></div>'; }
		if (S.coupon) { h += '<div class="cart-row coupon"><span>Gutschein ' + esc(S.coupon.code) + ' <button type="button" class="co-coupon-off" id="co-coupon-off">entfernen</button></span><span>&minus;' + fmt(S.coupon.discount) + '</span></div>'; }
		else if (S.voucher && S.voucher.discount > 0) { h += '<div class="cart-row coupon"><span>Stempelkarten-Gutschein</span><span>&minus;' + fmt(S.voucher.discount) + '</span></div>'; }
		if (S.mode === 'delivery') { h += '<div class="cart-row muted"><span>Liefergebühr</span><span>' + (S.zone ? fmt(S.zone.fee) : 'nach Adresse') + '</span></div>'; }
		if (tipCents() > 0) { h += '<div class="cart-row muted"><span>Trinkgeld</span><span>' + fmt(tipCents()) + '</span></div>'; }
		h += '<div class="cart-row total"><span>Gesamt</span><span>' + fmt(total()) + '</span></div>';
		if (S.gv && gvApply() > 0) {
			h += '<div class="cart-row coupon"><span>Geschenkgutschein ' + esc(S.gv.number) + ' <button type="button" class="co-coupon-off" id="co-gv-off">entfernen</button></span><span>&minus;' + fmt(gvApply()) + '</span></div>';
			h += '<div class="cart-row total"><span>' + (due() > 0 ? 'Noch zu zahlen' : 'Mit Gutschein bezahlt') + '</span><span>' + fmt(due()) + '</span></div>';
		}
		var m = min(); if (m > 0 && subtotal() < m) { h += '<p class="cart-min">Noch ' + fmt(m - subtotal()) + ' bis zum Mindestbestellwert von ' + fmt(m) + '.</p>'; }
		$('#co-totals').innerHTML = h;
		renderPay();
		refreshStamp();
	}

	// ---- stamp card: the guest is recognised by phone / e-mail of this order; a voucher of the card is taken off automatically
	var stampTimer;
	// the number of stamps is only shown to the signed-in guest (the server only fills it in for the owner of the typed phone / e-mail)
	var ACCOUNT = document.body.dataset.account === '1';
	function stampAuthed() { return !!(S.stamp && S.stamp.authed); }
	function drawStamp() {
		var el = $('#co-stamp'); if (!window.AmadeusStamp || !el) { return; }
		AmadeusStamp.render(el, S.stamp, { known: stampAuthed(), next: true, cart: true });
		syncNl();
		if (ACCOUNT && !stampAuthed() && el.firstChild) {
			var p = document.createElement('p'), pc = +(S.stamp && S.stamp.percent) || 0, lost = Math.round(Math.max(0, subtotal() - discount()) * pc / 100);
			p.className = 'stp-hint';
			p.innerHTML = S.signedIn ? 'Diese Nummer oder E-Mail gehört nicht zu deinem Konto, dafür gibt es keinen Stempel.'
				: (lost > 0 ? 'Ohne Kundenkonto entgehen dir bei dieser Bestellung ca. <strong>' + fmt(lost) + '</strong> Stempel-Guthaben. ' : '') + '<a href="./?konto=1">Jetzt anmelden</a>';
			el.firstChild.appendChild(p);
		}
	}
	// signed in: name, phone, e-mail and address of the last order fill the form (only fields that are still empty)
	// who is ordering: shown at the top of the checkout, signed in or not (a guest who made an account but is not signed in in THIS browser used to order without noticing)
	function hadAccount() { try { return localStorage.getItem('amadeusHadAccount') === '1'; } catch (e) { return false; } }
	function accStamp(r) { var st = r.stamp; return st && st.goal ? ' · ' + (st.count || 0) + ' von ' + st.goal + ' Stempeln' : ''; }
	function renderAcc(r) {
		var el = $('#co-acc'); if (!el) { return; }
		var next = './?konto=1&next=checkout.php';
		if (r.signed_in) {
			var nm = (r.contact && r.contact.name) ? r.contact.name : ((r.account && (r.account.mask_mail || r.account.mask_phone)) || 'deinem Konto');
			el.className = 'co-acc is-in'; el.innerHTML = '<span class="co-acc-dot" aria-hidden="true"></span><span>Angemeldet als <strong>' + esc(nm) + '</strong>' + accStamp(r) + '</span><button type="button" class="co-acc-out" id="co-acc-out">Nicht du? Abmelden</button>';
			try { localStorage.setItem('amadeusHadAccount', '1'); } catch (e) {}
		} else if (hadAccount()) {
			el.className = 'co-acc is-out is-warn'; el.innerHTML = '<span class="co-acc-dot" aria-hidden="true"></span><span><strong>Du bist gerade nicht angemeldet.</strong> Du warst hier schon einmal angemeldet. Melde dich wieder an, damit diese Bestellung für deine Stempelkarte zählt.</span><a class="co-acc-btn" href="' + next + '">Anmelden</a>';
		} else {
			el.className = 'co-acc is-out'; el.innerHTML = '<span class="co-acc-dot" aria-hidden="true"></span><span><strong>Du bestellst ohne Konto.</strong> Mit Konto sammelst du Stempel und bekommst Gutscheine.</span><a class="co-acc-btn" href="' + next + '">Anmelden</a>';
		}
		el.hidden = false;
	}
	// the mail ticks: the reminder box only for a signed-in guest (stamps belong to an account); the hint appears as soon as one box is ticked
	function syncNl() {
		var box = $('#co-nl-stamps-box'), f = form.elements;
		if (box) { box.hidden = !(S.signedIn && ACCOUNT) || !!(S.stamp && S.stamp.on === false); if (box.hidden && f.nl_stamps) { f.nl_stamps.checked = false; } }
		var h = $('#co-nl-hint'); if (h) { h.hidden = !(f.nl_news && f.nl_news.checked); }
		var hs = $('#co-nl-hint-stamps'); if (hs) { hs.hidden = !(f.nl_stamps && f.nl_stamps.checked); }
	}
	function accountPrefill() {
		if (!ACCOUNT) { return; }
		fetch('api.php?op=me&type=' + S.mode, { credentials: 'same-origin' }).then(function (r) { return r.json(); }).then(function (r) {
			if (!r.ok) { return; }
			S.accChecked = true; renderAcc(r);
			if (!r.signed_in) { return; }
			S.signedIn = true; syncNl();
			// the number or address typed to sign in comes first, then what the last order held
			var p = Object.assign({}, r.profile || {}), c = r.contact || {}, filled = false;
			if (c.phone) { p.phone = c.phone; }
			if (c.name) { p.name = c.name; }
			if (c.mail) { p.email = c.mail; }
			REMEMBER.forEach(function (k) { var el = form.elements[k]; if (p[k] && el && !el.value) { el.value = p[k]; filled = true; } });
			S.book = r.addresses || []; S.bookMax = r.address_max || 5;
			// the delivery address saved in the account replaces what the browser remembered
			var ad = r.address;
			if (ad && !S.addrApplied) {
				S.addrApplied = true;
				[['street', 'street'], ['zip', 'zip'], ['city', 'city'], ['address_note', 'note']].forEach(function (m) { var el = form.elements[m[0]]; if (el && ad[m[1]] !== undefined && ad[m[1]] !== '') { el.value = ad[m[1]]; filled = true; } });
			}
			if (filled && S.cart.length && S.mode === 'delivery') { checkZone(); }
			renderBook();
			S.stampSig = ''; refreshStamp();
		}).catch(function () {});
	}
	// signed in: the saved addresses as buttons above the fields, and the offer to keep a new one
	function sameAddr(a) {
		var n = function (s) { return String(s).toLowerCase().replace(/ß/g, 'ss').replace(/strasse/g, 'str').replace(/[\s.,\-]+/g, ''); }, f = form.elements;
		return n(a.street) === n(f.street.value) && (!a.zip || !f.zip.value.trim() || a.zip === f.zip.value.trim());
	}
	function renderBook() {
		var box = $('#co-saved'), wrap = $('#co-save-wrap'); if (!box || !S.signedIn || !S.book) { return; }
		var sig = S.book.map(function (a) { return a.id; }).join(',') + '|' + S.book.map(sameAddr).join('') + '|' + (form.elements.street.value.trim() ? 1 : 0);
		if (box.dataset.sig !== sig) {
			box.dataset.sig = sig;
			var had = box.contains(document.activeElement) ? document.activeElement.dataset.pick : null;
			box.textContent = '';
			if (S.book.length) {
				var any = false, btn = function (text, pick, on) { var b = document.createElement('button'); b.type = 'button'; b.className = 'co-saved-btn' + (on ? ' is-on' : ''); b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.textContent = text; b.dataset.pick = pick; box.appendChild(b); };
				S.book.forEach(function (a) { var on = !any && sameAddr(a); any = any || on; btn((a.label ? a.label + ': ' : '') + a.street, a.id, on); });
				btn('Andere Adresse', 'new', !any);
			}
			box.hidden = !S.book.length;
			if (had) { var again = box.querySelector('[data-pick="' + had + '"]'); if (again) { again.focus(); } }
		}
		var typed = form.elements.street.value.trim() !== '';
		wrap.hidden = !(typed && !S.zoneWords && S.book.length < S.bookMax && !S.book.some(sameAddr));
	}
	$('#co-saved').addEventListener('click', function (ev) {
		var b = ev.target.closest('[data-pick]'); if (!b) { return; }
		var a = (S.book || []).filter(function (x) { return String(x.id) === b.dataset.pick; })[0] || { street: '', zip: '', city: 'Hildesheim', note: '' };
		[['street', a.street], ['zip', a.zip], ['city', a.city], ['address_note', a.note]].forEach(function (m) { form.elements[m[0]].value = m[1]; });
		// through the same events as typing: zone, fee, summary and what the browser remembers follow
		['input', 'change'].forEach(function (t) { form.elements.street.dispatchEvent(new Event(t, { bubbles: true })); });
		if (!a.street) { if (b.dataset.pick === 'new') { form.elements.street.focus(); } }
		renderBook();
	});
	['input', 'change'].forEach(function (t) { form.addEventListener(t, function (ev) { if (ev.target && /^(street|zip|city)$/.test(ev.target.name)) { renderBook(); } }); });
	function refreshStamp() {
		clearTimeout(stampTimer);
		if (!$('#co-stamp') || !S.cart.length) { return; }
		var f = form.elements, sig = [f.phone.value.trim(), f.email.value.trim(), subtotal(), S.mode].join('|');
		if (sig === S.stampSig) { return; }
		S.stampSig = sig;
		post('stamp_state', { phone: f.phone.value, email: f.email.value, type: S.mode, lines: S.cart.map(function (l) { return { pid: l.pid, vid: l.vid, opts: l.opts, qty: l.qty, note: l.note }; }) }).then(function (r) {
			if (!r.ok) { return; }
			S.stamp = r; S.voucher = (r.voucher && r.voucher.discount > 0) ? r.voucher : null;
			drawStamp(); renderSummary();
		}).catch(function () {});
	}
	// why the button is still disabled, in words
	function reason() {
		if (!S.cart.length) { return 'Dein Warenkorb ist leer.'; }
		if (S.info && !S.info.accepting) { return 'Wir nehmen gerade keine Bestellungen an.'; }
		if (!S.modeChosen) { return 'Bitte wähle oben Lieferung oder Abholung.'; }
		var pz = S.info && S.info[S.mode];
		if (pz && pz.paused) { return (S.mode === 'delivery' ? 'Die Lieferung' : 'Die Abholung') + ' ist gerade pausiert' + (pz.paused_until ? ' bis etwa ' + pz.paused_until + ' Uhr' : '') + '.'; }
		if (subtotal() < min()) { return 'Noch ' + fmt(min() - subtotal()) + ' bis zum Mindestbestellwert von ' + fmt(min()) + '.'; }
		if (S.mode === 'delivery' && !S.zone) {
			var street = form.elements.street.value.trim(), zip = form.elements.zip.value.trim(), city = form.elements.city.value.trim();
			var w3w = $('#co-w3w'), words = w3w ? w3w.value.trim() : '';
			if (!street && !zip && !city && !words) { return 'Bitte gib deine Lieferadresse an.'; }
			if (S.zoneAmbiguous) { return 'Bitte wähle deine Adresse aus der Liste aus.'; }
			if (words && S.w3wKey === words) { return 'Wir liefern leider nicht zu dieser Adresse.'; }
			if (street && city && S.zoneKey === street + '|' + zip + '|' + city) { return 'Wir liefern leider nicht zu dieser Adresse.'; }
			return 'Wir prüfen noch, ob wir zu deiner Adresse liefern.';
		}
		var dayEl = $('select[name=day]'), timeEl = $('select[name=time]');
		if (S.when !== 'asap' && !(dayEl && timeEl && timeEl.value)) { return 'Bitte wähle eine Zeit.'; }
		if (!form.elements.name.value.trim()) { return 'Bitte gib deinen Namen an.'; }
		if (!form.elements.phone.value.trim()) { return 'Bitte gib deine Telefonnummer an.'; }
		if (!S.pay) { return 'Bitte wähle eine Zahlungsart.'; }
		return '';
	}
	// under the two big buttons: what each one means for this guest (the delivery address that is filled in, a signed-in guest's saved one included, or "to your address")
	function renderModeSubs() {
		var d = $('#co-sub-delivery'); if (!d) { return; }
		var f = form.elements, addr = [f.street.value.trim(), (f.zip.value.trim() + ' ' + f.city.value.trim()).trim()].filter(Boolean).join(', ');
		d.textContent = addr ? 'an ' + addr : 'zu dir nach Hause'; d.title = addr || '';   // a long address is shortened in the button, the whole one is its tooltip
	}
	// one plain sentence above the button: what the guest is about to order (delivery to this address / pick up with us), with a way back to the choice
	function renderModeLine() {
		var el = $('#co-modeline'); if (!el) { return; }
		if (!S.modeChosen) { el.hidden = true; return; }
		var f = form.elements, addr = [f.street.value.trim(), (f.zip.value.trim() + ' ' + f.city.value.trim()).trim()].filter(Boolean).join(', ');
		el.innerHTML = (S.mode === 'delivery' ? '<strong>Lieferung</strong> ' + (addr ? 'an ' + esc(addr) : 'an deine Adresse (noch nicht eingetragen)') : '<strong>Abholung bei uns.</strong> Du holst dein Essen selbst ab, wir liefern nicht.') + ' <a href="#" id="co-modeedit">ändern</a>';
		el.hidden = false;
	}
	function updateSubmit() {
		var why = reason(), btn = $('#co-submit');
		renderModeLine(); renderModeSubs(); quickEval();
		btn.disabled = !!why || S.busy;
		if (!S.busy) { btn.textContent = gvCovers() ? 'Verbindlich bestellen · mit Gutschein bezahlt' : 'Zahlungspflichtig bestellen · ' + fmt(due()); }
		$('#co-why').textContent = S.busy ? '' : why;
		updateProgress();
	}
	// what is still needed before the order can be placed, as a short checklist (delivery address only
	// while ordering for delivery; the time step counts as done once "as soon as possible" or a slot is picked)
	function checklist() {
		var items = [!!S.modeChosen];
		if (S.mode === 'delivery') { items.push(!!(S.zoneWords || (form.elements.street.value.trim() && form.elements.zip.value.trim() && form.elements.city.value.trim())) && !!S.zone); }
		var dayEl = $('select[name=day]'), timeEl = $('select[name=time]');
		items.push(S.when === 'asap' || !!(dayEl && timeEl && timeEl.value));
		items.push(!!(form.elements.name.value.trim() && form.elements.phone.value.trim()));
		items.push(!!S.pay);
		return items;
	}
	// what is still missing, by name (the order of the page): the list under the progress bar, so the guest does not have to guess
	function missing() {
		var m = [], f = form.elements;
		if (!S.modeChosen) { m.push('Lieferart'); }
		if (S.modeChosen && S.mode === 'delivery' && !(!!(S.zoneWords || (f.street.value.trim() && f.zip.value.trim() && f.city.value.trim())) && !!S.zone)) { m.push('Lieferadresse'); }
		var dayEl = $('select[name=day]'), timeEl = $('select[name=time]');
		if (!(S.when === 'asap' || !!(dayEl && timeEl && timeEl.value))) { m.push('Zeit'); }
		if (!f.name.value.trim()) { m.push('Name'); }
		if (!f.phone.value.trim()) { m.push('Telefon'); }
		if (!S.pay) { m.push('Zahlungsart'); }
		return m;
	}
	// the payment block stands out while nothing is chosen (like the mode choice), and says so
	function payAsk() {
		var sec = $('#co-paysec'), ask = !S.pay && $$('input[name=pay]').length > 1;
		if (sec) { sec.classList.toggle('is-ask', ask); $('#co-payhint').hidden = !ask; }
	}
	function updateProgress() {
		if (!S.cart.length) { return; }
		var items = checklist(), done = items.filter(Boolean).length, left = items.length - done;
		$('#co-progress-fill').style.transform = 'scaleX(' + (items.length ? done / items.length : 1) + ')';
		var miss = missing(), n = Math.max(left, miss.length);
		$('#co-progress-text').textContent = n <= 0 ? 'Bereit zum Bestellen!' : (n === 1 ? 'Fast geschafft – nur noch 1 Angabe' : 'Fast geschafft – noch ' + n + ' Angaben') + (miss.length ? ': ' + miss.join(', ') : '');
		payAsk();
	}

	// ---- mode, address, time, payment
	function setMode(m, byGuest) {
		S.mode = m;
		if (byGuest) { S.modeChosen = true; try { sessionStorage.setItem(MKEY, m); } catch (e) {} }
		if (S.modeChosen) { saveMode(); }
		$$('.mode-btn').forEach(function (b) { b.setAttribute('aria-pressed', S.modeChosen && b.dataset.mode === m ? 'true' : 'false'); });
		$('#sec-address').hidden = !S.modeChosen || m !== 'delivery';
		$('#co-modesec').classList.toggle('is-ask', !S.modeChosen);
		$('#co-tipbox').hidden = !(S.info && S.info.pay.tip && m === 'delivery');
		if (m !== 'delivery' && (S.tipPct || S.tipCustom)) {
			S.tipPct = 0; S.tipCustom = ''; $('#co-tip-custom').hidden = true; $('#co-tip-custom-in').value = '';
			$$('.tip-btn').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.pct === '0' ? 'true' : 'false'); });
		}
		$('#co-modehint').textContent = !S.modeChosen ? 'Bitte tippe auf Lieferung oder Abholung.' : m === 'delivery' ? 'Wir liefern innerhalb unseres Liefergebiets. Die Liefergebühr hängt von deiner Adresse ab.' : 'Du holst dein Essen bei uns ab, bezahlen kannst du online oder vor Ort.';
		loadSlots(); renderPay(); renderSummary();
	}
	// the what3words escape hatch only appears once a typed address is not found (not when it is
	// simply outside the delivery area - a code will not help there either)
	function setW3wVisible(show) {
		var t = $('#co-w3w-toggle'), b = $('#co-w3w-box');
		if (t) { t.hidden = !show; }
		if (!show && b) { b.hidden = true; }
	}
	// two or more real, deliverable streets matched the same typed text - the guest picks instead of the
	// app silently guessing between them (see shop_find_zone()'s 'ambiguous' reason)
	function renderCandidates(list) {
		var box = $('#co-candidates'); if (!box) { return; }
		if (!list || !list.length) { box.hidden = true; box.innerHTML = ''; return; }
		box.innerHTML = list.map(function (c, i) {
			return '<button type="button" class="co-candidate" data-i="' + i + '"><strong>' + esc(c.road) + '</strong><small>' + esc(c.postcode) + ' ' + esc(c.city) + '</small></button>';
		}).join('');
		box.hidden = false;
		$$('.co-candidate', box).forEach(function (btn, i) {
			btn.addEventListener('click', function () {
				var c = list[i], out = $('#co-zone');
				form.elements.street.value = c.road;   // the street of the pick too: matches that share the PLZ ("Am Ratsbauhof 7" / "7A") would be asked again when the order is sent; with the exact street the server settles it
				form.elements.zip.value = c.postcode;
				S.zoneKey = form.elements.street.value.trim() + '|' + form.elements.zip.value.trim() + '|' + form.elements.city.value.trim();
				S.zone = c.zone; S.zoneAmbiguous = false;
				out.className = 'co-zone ok'; out.textContent = 'Wir liefern zu dir. Liefergebühr ' + fmt(c.zone.fee) + ', Mindestbestellwert ' + fmt(c.zone.min) + '.';
				setW3wVisible(false); box.hidden = true; box.innerHTML = '';
				renderSummary();
			});
		});
	}
	var zoneTimer;
	function checkZone() {
		clearTimeout(zoneTimer);
		var street = form.elements.street.value.trim(), zip = form.elements.zip.value.trim(), city = form.elements.city.value.trim(), out = $('#co-zone');
		var key = street + '|' + zip + '|' + city;
		// typing a real address again means leaving what3words mode, even if it had succeeded
		S.zoneWords = ''; S.w3wKey = '';
		// a house number is required before asking at all - a street name alone ("Goschentor") is too vague a
		// query and Nominatim/Google may fuzzy-match it to a different, wrong real street while still typing
		if (!street || !city || !/\d/.test(street)) { S.zone = null; S.zoneKey = ''; S.zoneAmbiguous = false; out.textContent = ''; setW3wVisible(false); renderCandidates(null); renderSummary(); return; }
		if (key === S.zoneKey) { return; }
		out.className = 'co-zone'; out.textContent = 'Adresse wird geprüft ...';
		renderCandidates(null);
		zoneTimer = setTimeout(function () {
			post('zone', { street: street, zip: zip, city: city }).then(function (r) {
				S.zoneKey = key;
				if (r.ok) {
					// the PLZ comes straight from the same lookup that just confirmed the address - it always
					// takes over here (even a wrong one already in the field, e.g. from browser autofill),
					// since a confirmed match knows better. The street itself is never rewritten: a guest
					// should never see their own typed text silently replaced by something else
					if (r.postcode) { form.elements.zip.value = r.postcode; }
					S.zone = r.zone; S.zoneAmbiguous = false; out.className = 'co-zone ok'; out.textContent = 'Wir liefern zu dir. Liefergebühr ' + fmt(r.zone.fee) + ', Mindestbestellwert ' + fmt(r.zone.min) + '.'; setW3wVisible(false);
				} else if (r.reason === 'ambiguous') {
					S.zone = null; S.zoneAmbiguous = true; out.className = 'co-zone'; out.textContent = 'Mehrere passende Adressen - bitte auswählen:'; setW3wVisible(false); renderCandidates(r.candidates);
				} else {
					S.zone = null; S.zoneAmbiguous = false; out.className = 'co-zone bad'; out.textContent = r.error; setW3wVisible(r.reason === 'not_found' && r.w3w_available);
				}
				renderSummary();
			}).catch(function () { out.className = 'co-zone bad'; out.textContent = 'Die Adresse konnte gerade nicht geprüft werden.'; });
		}, 500);
	}
	// same idea as checkZone(), for a what3words code instead of street/zip/city
	var w3wTimer;
	function checkZoneW3W() {
		clearTimeout(w3wTimer);
		var w = $('#co-w3w'), out = $('#co-zone'); if (!w) { return; }
		var words = w.value.trim();
		if (!words) { S.zone = null; S.zoneWords = ''; S.w3wKey = ''; out.textContent = ''; renderSummary(); return; }
		if (words === S.w3wKey) { return; }
		out.className = 'co-zone'; out.textContent = 'Code wird geprüft ...';
		w3wTimer = setTimeout(function () {
			post('zone', { words: words }).then(function (r) {
				S.w3wKey = words;
				if (r.ok) { S.zone = r.zone; S.zoneWords = r.words || words; out.className = 'co-zone ok'; out.textContent = 'Wir liefern zu dir. Liefergebühr ' + fmt(r.zone.fee) + ', Mindestbestellwert ' + fmt(r.zone.min) + '.'; }
				else { S.zone = null; S.zoneWords = ''; out.className = 'co-zone bad'; out.textContent = r.error; }
				renderSummary();
			}).catch(function () { out.className = 'co-zone bad'; out.textContent = 'Der Code konnte gerade nicht geprüft werden.'; });
		}, 500);
	}
	function loadSlots() {
		var whenBox = $('#co-when');
		if (whenBox) { whenBox.setAttribute('aria-busy', 'true'); whenBox.innerHTML = '<span class="sk sk-line" aria-hidden="true"></span><span class="sk sk-line is-short" aria-hidden="true"></span>'; }
		function slotsFailed() { if (whenBox) { whenBox.removeAttribute('aria-busy'); whenBox.innerHTML = '<p class="co-zone bad">Die Zeiten konnten nicht geladen werden. Bitte lade die Seite neu.</p>'; } }
		fetch('api.php?op=slots&kind=' + S.mode, { credentials: 'same-origin' }).then(function (r) { return r.json(); }).then(function (r) {
			if (whenBox) { whenBox.removeAttribute('aria-busy'); }
			if (!r.ok) { slotsFailed(); return; }
			S.slots = r;
			if (r.asap && !S.whenTouched) { S.when = 'asap'; } else if (!r.asap) { S.when = 'slot'; }
			var h = '';
			if (r.asap) { h += '<label class="co-radio"><input type="radio" name="whenmode" value="asap"' + (S.when === 'asap' ? ' checked' : '') + '/><span>So schnell wie möglich <small>in etwa ' + r.asap_min + ' Minuten, gegen ' + clock(r.asap_min) + ' Uhr</small></span></label>'; }
			if (r.days.length) {
				h += '<label class="co-radio"><input type="radio" name="whenmode" value="slot"' + (!r.asap || S.when !== 'asap' ? ' checked' : '') + '/><span>Zu einer Wunschzeit</span></label>' +
					'<div class="co-slots"><select name="day" aria-label="Tag">' + r.days.map(function (d) { return '<option value="' + d.date + '">' + esc(d.label) + '</option>'; }).join('') + '</select>' +
					'<select name="time" aria-label="Uhrzeit"></select></div>';
			}
			if (!r.asap && !r.days.length) { h = '<p class="co-zone bad">' + (r.paused ? (S.mode === 'delivery' ? 'Die Lieferung' : 'Die Abholung') + ' ist gerade pausiert' + (r.paused_until ? ' bis etwa ' + r.paused_until + ' Uhr' : '') + '. Schau gleich noch einmal vorbei.' : 'Zurzeit kannst du leider nicht bestellen. Schau später wieder vorbei.') + '</p>'; }
			$('#co-when').innerHTML = h;
			var dayEl = $('select[name=day]'); if (dayEl && S.pickDay && r.days.some(function (d) { return d.date === S.pickDay; })) { dayEl.value = S.pickDay; }
			fillTimes();
			updateSubmit();
		}).catch(slotsFailed);
	}
	function fillTimes() {
		var day = $('select[name=day]'), time = $('select[name=time]'); if (!day || !time || !S.slots) { return; }
		var d = S.slots.days.filter(function (x) { return x.date === day.value; })[0];
		var keep = d && S.pickTime && d.slots.indexOf(S.pickTime) >= 0 ? S.pickTime : '';
		time.innerHTML = d ? '<option value="">Uhrzeit wählen</option>' + d.slots.map(function (t) { return '<option value="' + t + '"' + (t === keep ? ' selected' : '') + '>' + t + ' Uhr</option>'; }).join('') : '';
	}
	// touching a day or time means "I want this time": the radio follows, or the order would silently go out as "as soon as possible"
	function wishChosen() {
		var r = $('input[name=whenmode][value=slot]'); if (r) { r.checked = true; }
		S.when = 'slot'; S.whenTouched = true;
	}
	function renderPay() {
		if (!S.info) { updateSubmit(); return; }
		if (gvCovers()) {   // the voucher pays everything: nothing to choose
			S.pay = 'voucher'; S.payLabels = { voucher: 'Mit Gutschein bezahlt' };
			$('#co-pay').innerHTML = '<p class="co-hint">Dein Geschenkgutschein deckt die ganze Bestellung. Du musst nichts weiter bezahlen.</p>';
			updateSubmit(); return;
		}
		if (S.pay === 'voucher') { S.pay = ''; }
		var opts = [];
		var tot = fmt(due());
		if (S.info.pay.online) { opts.push(['mollie', 'Jetzt online bezahlen', 'Karte, PayPal, Apple Pay und mehr, sicher über Mollie. Du bezahlst im nächsten Schritt.']); }
		if (S.info.pay.cash) { opts.push(['cash', S.mode === 'delivery' ? 'Bar bei Lieferung' : 'Bar bei Abholung', 'Bitte halte ' + tot + ' bereit, möglichst passend.']); }
		if (S.info.pay.card_door) { opts.push(['card_door', S.mode === 'delivery' ? 'Mit Karte bei Lieferung bezahlen' : 'Mit Karte bei Abholung bezahlen', S.mode === 'delivery' ? 'Der Fahrer bringt das Kartengerät mit. ' + tot + ' zahlst du dort.' : 'Du zahlst ' + tot + ' bei der Abholung mit Karte.']); }
		S.payLabels = {}; opts.forEach(function (o) { S.payLabels[o[0]] = o[1]; });
		if (!opts.some(function (o) { return o[0] === S.pay; })) { S.pay = opts.length === 1 ? opts[0][0] : ''; }
		if (!S.pay && S.last && opts.some(function (o) { return o[0] === S.last.pay; })) { S.pay = S.last.pay; }   // the way he chose last time, shown in the quick view and above the button   // nothing is preselected when there is a choice: the guest decides, the button waits
		$('#co-pay').innerHTML = opts.map(function (o) {
			return '<label class="co-radio"><input type="radio" name="pay" value="' + o[0] + '"' + (S.pay === o[0] ? ' checked' : '') + '/><span>' + o[1] + ' <small>' + o[2] + '</small></span></label>';
		}).join('') || '<p class="co-zone bad">Zurzeit ist keine Zahlungsart verfügbar.</p>';
		updateSubmit();
	}

	// ---- coupon: a preview (the server checks the code again with the order)
	function couponMsg(t, bad) { var m = $('#co-coupon-msg'); m.textContent = t || ''; m.className = 'co-coupon-msg' + (t ? (bad ? ' bad' : ' ok') : ''); }
	function applyCoupon(code, silent) {
		code = String(code || '').trim(); if (!code) { return; }
		if (!silent) { couponMsg('Einen Moment ...', false); }
		post('coupon', { code: code, type: S.mode, phone: form.elements.phone.value, email: form.elements.email.value, lines: S.cart.map(function (l) { return { pid: l.pid, vid: l.vid, opts: l.opts, qty: l.qty, note: l.note }; }) }).then(function (r) {
			if (r.ok) { S.coupon = { code: r.code, discount: r.discount, label: r.label }; $('#co-coupon-box').hidden = true; $('#co-coupon-toggle').hidden = true; couponMsg('Gutschein ' + r.code + ' eingelöst: ' + r.label + ', du sparst ' + fmt(r.discount) + '.', false); }
			else { S.coupon = null; $('#co-coupon-toggle').hidden = false; if (!silent) { $('#co-coupon-box').hidden = false; } couponMsg(r.error, true); }
			renderSummary();
		}).catch(function () { couponMsg('Der Gutschein konnte gerade nicht geprüft werden.', true); });
	}
	// ---- gift voucher: number + security code, a preview of the balance (the server charges it with the order)
	function gvMsg(t, bad) { var m = $('#co-gv-msg'); if (!m) { return; } m.textContent = t || ''; m.className = 'co-coupon-msg' + (t ? (bad ? ' bad' : ' ok') : ''); }
	function applyGv() {
		var n = $('#co-gv-num').value.trim(), c = $('#co-gv-code').value.trim();
		if (!n || !c) { gvMsg('Bitte Nummer und Sicherheitscode eingeben.', true); return; }
		gvMsg('Einen Moment ...', false);
		post('gvcheck', { number: n, code: c }).then(function (r) {
			if (r.ok) { S.gv = { number: r.number, code: c, balance: r.balance }; $('#co-gv-box').hidden = true; $('#co-gv-toggle').hidden = true; gvMsg('Geschenkgutschein ' + r.number + ': Guthaben ' + fmt(r.balance) + (r.until ? ', gültig bis ' + r.until : '') + '. Ein Rest bleibt auf dem Gutschein.', false); }
			else { S.gv = null; gvMsg(r.error, true); }
			renderSummary();
		}).catch(function () { gvMsg('Der Gutschein konnte gerade nicht geprüft werden.', true); });
	}
	function removeGv() { S.gv = null; $('#co-gv-toggle').hidden = false; $('#co-gv-num').value = ''; $('#co-gv-code').value = ''; gvMsg('', false); renderSummary(); }
	function removeCoupon() { S.coupon = null; $('#co-coupon-toggle').hidden = false; $('#co-coupon-in').value = ''; couponMsg('', false); renderSummary(); }

	// ---- phone: the same rule as the server (sms_normalize_phone), so the guest hears early when no SMS can reach this number; the order goes through either way
	var SMS_CC = (document.body.dataset.smsCc || '').replace(/\D/g, '');
	function isMobile(v) {
		var s = String(v).replace(/\(\s*0\s*\)/g, '').trim().replace(/[\s\-\/.()]/g, '');
		if (!/^\+?\d+$/.test(s)) { return false; }
		if (s.indexOf('00') === 0) { s = '+' + s.slice(2); }
		else if (s[0] === '0') { s = '+' + SMS_CC + s.slice(1); }
		else if (s[0] !== '+') {
			if (/^1[567]\d{8,9}$/.test(s)) { s = '+49' + s; } else if (/^491[567]\d{8,9}$/.test(s)) { s = '+' + s; } else { return false; }
		}
		if (s.indexOf('+490') === 0) { s = '+49' + s.slice(4); }
		if (s.indexOf('+430') === 0) { s = '+43' + s.slice(4); }
		if (!/^\+[1-9]\d{7,14}$/.test(s)) { return false; }
		if (s.indexOf('+43') === 0 && !/^\+436\d{7,11}$/.test(s)) { return false; }
		if (s.indexOf('+49') === 0 && !/^\+491[567]\d{8,9}$/.test(s)) { return false; }
		return true;
	}
	function phoneHint(final) {
		var h = $('#co-phone-hint'), v = form.elements.phone.value.trim();
		if (!h || !SMS_CC) { return; }
		if (!v || isMobile(v)) { h.hidden = true; } else if (final) { h.hidden = false; }
	}

	// ---- events
	form.addEventListener('change', function (ev) { if (ev.target.name === 'phone') { phoneHint(true); } });
	form.addEventListener('input', function (ev) {
		if (ev.target.name === 'phone') { phoneHint(false); }
		if (/^(street|zip|city)$/.test(ev.target.name)) { checkZone(); }
		if (/^(street|zip|city|name|phone)$/.test(ev.target.name)) { updateSubmit(); }
		if (ev.target.id === 'co-w3w') { checkZoneW3W(); updateSubmit(); }
	});
	(function () { var t = $('#co-w3w-toggle'), b = $('#co-w3w-box'); if (t && b) { t.addEventListener('click', function () { b.hidden = false; $('#co-w3w').focus(); }); } })();
	form.addEventListener('change', function (ev) {
		var t = ev.target;
		if (t.name === 'whenmode') { S.when = t.value === 'asap' ? 'asap' : 'slot'; S.whenTouched = true; if (S.when === 'asap') { S.pickTime = ''; fillTimes(); } updateSubmit(); }
		if (t.name === 'day') { S.pickDay = t.value; fillTimes(); wishChosen(); updateSubmit(); }
		if (t.name === 'time') { S.pickTime = t.value; wishChosen(); updateSubmit(); }
		if (t.name === 'pay') { S.pay = t.value; updateSubmit(); }
	});
	document.addEventListener('click', function (ev) {
		if (ev.target.closest('#co-quick-time')) { quickOff(); var ws = $('#sec-when'); if (ws) { ws.scrollIntoView({ block: 'start' }); var wr = $('input[name=whenmode][value=slot]'); if (wr) { wr.focus(); } } return; }
		if (ev.target.closest('#co-quick-edit')) { quickOff(); var ms = $('#co-modesec'); if (ms) { ms.scrollIntoView({ block: 'start' }); } return; }
		if (ev.target.closest('#co-modeedit')) { ev.preventDefault(); if (S.quick === true || document.body.classList.contains('co-quick-on')) { quickOff(); } var mb = $('.mode-btn'); if (mb) { mb.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); mb.focus(); } return; }
		if (ev.target.closest('#co-coupon-toggle')) { var bx = $('#co-coupon-box'); bx.hidden = !bx.hidden; if (!bx.hidden) { $('#co-coupon-in').focus(); } $('#co-coupon-toggle').setAttribute('aria-expanded', bx.hidden ? 'false' : 'true'); return; }
		if (ev.target.closest('#co-coupon-go')) { applyCoupon($('#co-coupon-in').value, false); return; }
		if (ev.target.closest('#co-coupon-off')) { removeCoupon(); return; }
		if (ev.target.closest('#co-gv-toggle')) { var gb = $('#co-gv-box'); gb.hidden = !gb.hidden; if (!gb.hidden) { $('#co-gv-num').focus(); } $('#co-gv-toggle').setAttribute('aria-expanded', gb.hidden ? 'false' : 'true'); return; }
		if (ev.target.closest('#co-gv-go')) { applyGv(); return; }
		if (ev.target.closest('#co-gv-off')) { removeGv(); return; }
		if (ev.target.closest('#co-accwarn-skip')) { S.skipAcc = true; $('#co-accwarn').hidden = true; form.requestSubmit(); return; }
		if (ev.target.closest('#co-acc-out')) { post('logout', {}).then(function () { location.reload(); }).catch(function () { location.reload(); }); return; }
		var m = ev.target.closest('.mode-btn'); if (m) { setMode(m.dataset.mode, true); if (S.coupon) { applyCoupon(S.coupon.code, true); } return; }
		var tp = ev.target.closest('.tip-btn');
		if (tp) {
			S.tipPct = tp.dataset.pct === 'custom' ? 'custom' : +tp.dataset.pct;
			$$('.tip-btn').forEach(function (b) { b.setAttribute('aria-pressed', b === tp ? 'true' : 'false'); });
			$('#co-tip-custom').hidden = tp.dataset.pct !== 'custom';
			if (tp.dataset.pct === 'custom') { $('#co-tip-custom-in').focus(); } else { S.tipCustom = ''; }
			renderSummary();
		}
	});
	$('#co-tip-custom-in').addEventListener('input', function () { S.tipCustom = this.value; renderSummary(); });
	$('#co-coupon-in').addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); applyCoupon(this.value, false); } });
	if ($('#co-gv-code')) { $('#co-gv-code').addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); applyGv(); } }); }
	// one key per order attempt: when the answer gets lost and the guest taps again (or taps twice), the server answers with the order it already made instead of making a second one.
	// An answer of the server ("not possible") ends the attempt, the next one gets a new key.
	function newIdem() { var a = new Uint8Array(16); try { crypto.getRandomValues(a); } catch (e) { for (var i = 0; i < 16; i++) { a[i] = Math.floor(Math.random() * 256); } } return Array.prototype.map.call(a, function (b) { return ('0' + b.toString(16)).slice(-2); }).join(''); }
	S.idem = newIdem();
	// the browser may have prerendered this page while the guest was still in the cart: when the cart changed since, start over with the current one
	function cartSnapshot() { try { return (localStorage.getItem(KEY) || '') + '|' + (localStorage.getItem(GKEY) || ''); } catch (e) { return ''; } }
	var cartAtLoad = cartSnapshot();
	document.addEventListener('prerenderingchange', function () { if (cartSnapshot() !== cartAtLoad) { location.reload(); } });
	form.addEventListener('submit', function (ev) {
		ev.preventDefault();
		var err = $('#co-error'); err.textContent = '';
		if (S.busy) { return; }
		var f = form.elements, when = 'asap';
		if (S.when !== 'asap') { var dd = $('select[name=day]'), tt = $('select[name=time]'); when = dd && tt && tt.value ? dd.value + ' ' + tt.value : ''; }
		if (!when) { err.textContent = 'Bitte wähle eine Zeit.'; return; }
		if (!f.name.value.trim()) { err.textContent = 'Bitte gib deinen Namen an.'; f.name.focus(); return; }
		if (!f.phone.value.trim()) { err.textContent = 'Bitte gib deine Telefonnummer an.'; f.phone.focus(); return; }
		if ((f.nl_news.checked || f.nl_stamps.checked) && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.value.trim())) { err.textContent = 'Für die Mails von uns brauchen wir deine E-Mail-Adresse. Bitte trag sie ein oder nimm den Haken heraus.'; f.email.focus(); return; }
		// not signed in on a device that had an account: ask once before the order goes (stamps and vouchers only count for an account)
		if (ACCOUNT && S.accChecked && !S.signedIn && hadAccount() && !S.skipAcc) {
			var w = $('#co-accwarn');
			w.innerHTML = '<p><strong>Einen Moment, du bist nicht angemeldet.</strong> Diese Bestellung zählt dann nicht für deine Stempelkarte. Du kannst sie nach der Anmeldung noch nachtragen lassen.</p><div class="co-accwarn-act"><a class="cart-go" href="./?konto=1&amp;next=checkout.php">Anmelden</a><button type="button" class="co-accwarn-skip" id="co-accwarn-skip">Trotzdem ohne Konto bestellen</button></div>';
			w.hidden = false; w.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); return;
		}
		remember();
		S.busy = true; updateSubmit(); $('#co-submit').textContent = 'Einen Moment ...';
		post('create', {
			idem: S.idem,
			type: S.mode, when: when, payment: S.pay, tip: tipCents(), name: f.name.value, phone: f.phone.value, email: f.email.value, note: f.note.value, nl_news: f.nl_news.checked ? 1 : 0, nl_stamps: f.nl_stamps.checked ? 1 : 0,
			street: f.street.value, zip: f.zip.value, city: f.city.value, words: S.zoneWords, address_note: f.address_note.value, save_address: !$('#co-save-wrap').hidden && f.save_address.checked ? 1 : 0, website: f.website.value, coupon: S.coupon ? S.coupon.code : '', gv_number: S.gv ? S.gv.number : '', gv_code: S.gv ? S.gv.code : '', extra: S.extra, addon: addonCents() > 0 ? S.addon.id : 0,
			lines: S.cart.map(function (l) { return { pid: l.pid, vid: l.vid, opts: l.opts, qty: l.qty, note: l.note }; }),
			group: S.group ? S.group.token : '', me: S.group ? S.group.me : '', rev: S.group ? (S.group.rev || '') : ''
		}).then(function (r) {
			if (!r.ok) { S.idem = newIdem(); loadAddon(); var msg = r.error || 'Das hat nicht geklappt.'; err.textContent = msg; S.busy = false; updateSubmit(); $('#co-why').textContent = msg; err.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); return; }
			try {
				if (S.group) { localStorage.removeItem(GKEY); } // the shared basket is done; the own cart stays as it was
				else { var d = JSON.parse(localStorage.getItem(KEY) || '{}'); d.cart = []; localStorage.setItem(KEY, JSON.stringify(d)); }
			} catch (e) {}			try { var sp2 = JSON.parse(localStorage.getItem('amadeusPromoCode') || 'null'); if (sp2 && S.coupon && sp2.code === S.coupon.code) { localStorage.removeItem('amadeusPromoCode'); } } catch (e) {}   // the remembered code is used up with this order
			rememberLast();
			location.href = r.redirect;
		}).catch(function () { var msg = 'Das hat nicht geklappt. Bitte versuche es noch einmal.'; err.textContent = msg; S.busy = false; updateSubmit(); $('#co-why').textContent = msg; err.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); });
	});

	document.addEventListener('click', function (ev) { var b = ev.target && ev.target.closest ? ev.target.closest('#co-addon-btn') : null; if (b && S.addon) { S.addonTake = !S.addonTake; renderAddon(); renderSummary(); } });
	load(); loadChosen(); prefill(); accountPrefill(); loadOffers();
	document.addEventListener('input', function (ev) { if (ev.target && ev.target.id === 'co-quick-note') { form.elements.note.value = ev.target.value; } });
	form.addEventListener('change', function (ev) { if (ev.target && (ev.target.name === 'nl_news' || ev.target.name === 'nl_stamps')) { syncNl(); } });
	form.addEventListener('input', function (ev) { if (ev.target && (ev.target.name === 'phone' || ev.target.name === 'email')) { clearTimeout(stampTimer); stampTimer = setTimeout(refreshStamp, 600); } });
	// coming from a shared basket (checkout.php?g=...): the lines are everybody's, the organizer of that basket orders and pays
	var gTok = ''; try { gTok = new URLSearchParams(location.search).get('g') || ''; } catch (e) {}
	var gSaved = null; try { gSaved = JSON.parse(localStorage.getItem(GKEY) || 'null'); } catch (e) {}
	if (/^[a-f0-9]{24}$/.test(gTok) && gSaved && gSaved.token === gTok && /^[a-f0-9]{32}$/.test(gSaved.me)) { S.group = gSaved; S.cart = []; }
	function showEmpty() { $('#co-empty').hidden = false; $$('.co-sec').forEach(function (s) { s.hidden = true; }); }
	if (!S.cart.length && !S.group) { showEmpty(); }
	fetch('api.php?op=state', { credentials: 'same-origin' }).then(function (r) { return r.json(); }).then(function (r) {
		if (!r.ok || !r.accepting) { location.href = './'; return; }
		S.info = r;
		if (!S.group) { if (S.cart.length) { setMode(S.mode); checkZone(); } return; }
		return post('basket_view', { g: S.group.token, me: S.group.me }).then(function (v) {
			if (!v.ok || !v.joined || !v.owner || v.status === 'ordered') { location.href = './'; return; }
			S.group.rev = v.rev; // what the order is checked against: changed basket = the organizer looks again first
			v.members.forEach(function (m) { m.lines.forEach(function (l) { if (!l.unavailable) { var c = {}; Object.keys(l).forEach(function (k) { c[k] = l[k]; }); c.who = m.name; S.cart.push(c); } }); });
			if (!S.cart.length) { showEmpty(); return; }
			S.modeChosen = true; setMode(S.mode); checkZone(); renderSummary(); loadOffers();
		});
	});
	renderSummary();
	// the code of the address bar (checkout.php?code=...), else the one remembered from a printed slip or QR code (order/?code=..., kept 60 days): the remembered one is entered quietly, no message when it does not fit
	try {
		var pc = new URLSearchParams(location.search).get('code'), fromStore = false;
		if (!pc) { var sp = JSON.parse(localStorage.getItem('amadeusPromoCode') || 'null'); if (sp && sp.code && Date.now() - sp.at < 60 * 86400000) { pc = sp.code; fromStore = true; } }
		if (pc && S.cart.length) { $('#co-coupon-in').value = pc; applyCoupon(pc, fromStore); }
	} catch (e) {}
})();
