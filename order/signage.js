/* Delivery screen (signage.php): fetches the numbers every 15 seconds. Without an answer for 90 seconds the numbers
   go away and only the invitation stays, so that nothing old is shown as current. */
(function () {
	'use strict';
	var STALE = 90000, lastOk = 0;
	var key = (location.search.match(/[?&]k=([^&]+)/) || [])[1] || '';
	function el(id) { return document.getElementById(id); }

	// one line per order; the elements stay, so that a marker moves instead of jumping. "at" is the station reached (0 is
	// the first), "last" the number of the final one
	function track(boxId, moreId, at, last, zeusFrom, none) {
		var box = el(boxId), rows = Math.min(at.length, 5), half = 50 / (last + 1), i, row;
		// finished lines stand on top: when they go, take them from there, so that the other markers do not slide backwards
		var full = at.filter(function (a) { return a === last; }).length;
		for (i = box.full - full; i > 0 && box.firstChild; i--) { box.removeChild(box.firstChild); }
		box.full = full;
		while (box.children.length > rows) { box.removeChild(box.lastChild); }
		while (box.children.length < rows) {
			row = document.createElement('div');
			row.innerHTML = '<i></i><i class="done"></i><span><b></b></span>';
			box.appendChild(row);
		}
		for (i = 0; i < rows; i++) {
			row = box.children[i];
			row.offsetWidth; // a new marker starts at the first station and moves on
			row.className = at[i] >= zeusFrom ? 'zeus' : '';
			row.children[1].style.transform = 'scaleX(' + (at[i] / last) + ')';
			row.children[2].style.transform = 'translateX(' + (half + 2 * half * at[i]) + '%)';
		}
		var head = el(boxId + '-n').children, n, j;
		for (i = 0; i <= last; i++) { // the number over a station counts all orders there, also those without a line
			for (n = 0, j = 0; j < at.length; j++) { if (at[j] === i) { n++; } }
			head[i].className = n ? '' : 'zero';
			head[i].getElementsByTagName('b')[0].textContent = n;
		}
		el(moreId).textContent = !at.length ? none : (at.length > 5 ? 'und ' + (at.length - 5) + ' weitere' : '');
	}
	var STATION = { 1: 0, 2: 0, 3: 0, 4: 1, 5: 2 }; // accepted is in the kitchen already

	function show(d) {
		var busy = !!d && d.fresh + d.kitchen + d.road + d.pickup.kitchen + d.pickup.ready > 0, eta = d ? d.eta : 0;
		el('boards').classList.toggle('gone', !busy);
		el('invite').classList.toggle('gone', busy);
		el('invite').classList.toggle('short', eta > 0);
		el('time').classList.toggle('gone', !eta);
		el('eta').textContent = eta || '';
		if (!busy) { return; }
		track('bars', 'more', d.bars.map(function (s) { return STATION[s]; }), 2, 1, 'Gerade ist keine Lieferung in Arbeit.');
		var pickups = [], i;
		for (i = 0; i < d.pickup.ready; i++) { pickups.push(1); }
		for (i = 0; i < d.pickup.kitchen; i++) { pickups.push(0); }
		track('pbars', 'pmore', pickups, 1, 9, 'Gerade nichts zum Abholen.');
	}

	function load() {
		var x = new XMLHttpRequest();
		x.open('GET', 'signage.php?k=' + key + '&json=1&_=' + Date.now());
		x.timeout = 10000;
		x.onload = function () {
			var d = null;
			try { d = JSON.parse(x.responseText); } catch (e) { d = null; }
			if (x.status === 200 && d && d.ok) { lastOk = Date.now(); show(d); } else { failed(); }
		};
		x.onerror = x.ontimeout = failed;
		x.send();
	}
	function failed() { if (Date.now() - lastOk > STALE) { show(null); } }

	function tick() { var t = new Date(); el('clock').textContent = ('0' + t.getHours()).slice(-2) + ':' + ('0' + t.getMinutes()).slice(-2); }
	function fit() {
		var s = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
		el('stage').style.transform = 'translate(' + ((window.innerWidth - 1920 * s) / 2) + 'px,' + ((window.innerHeight - 1080 * s) / 2) + 'px) scale(' + s + ')';
	}
	window.addEventListener('resize', fit);
	fit(); tick(); load();
	setInterval(tick, 5000);
	setInterval(load, 15000);
})();
