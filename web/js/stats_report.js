/*
 * Shared by both live evaluations (web/js/res_stats.js, web/js/shop_stats.js): the calendar periods (today, yesterday, last month,
 * a chosen month) and the PDF report, which is the browser's print dialog with the A4 print layout of web/css/shop_stats.css.
 */
window.statsReport = (function () {
	'use strict';
	var MONTHS = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
	function iso(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
	function noon(s) { return new Date(s + 'T12:00:00'); }
	function dmy(s) { return s.slice(8, 10) + '.' + s.slice(5, 7) + '.' + s.slice(0, 4); }

	// month = 'YYYY-MM' -> [first day, last day]
	function month(m) {
		var y = parseInt(m.slice(0, 4), 10), mo = parseInt(m.slice(5, 7), 10);
		return [m + '-01', iso(new Date(y, mo, 0, 12))];
	}
	// name = today | yesterday | lastmonth
	function period(name, today) {
		if (name === 'today') { return [today, today]; }
		var d = noon(today);
		if (name === 'yesterday') { d.setDate(d.getDate() - 1); return [iso(d), iso(d)]; }
		d.setDate(1); d.setMonth(d.getMonth() - 1);
		return month(iso(d).slice(0, 7));
	}
	// options from `ahead` months in the future back to three years
	function fillMonths(select, today, ahead) {
		var y = parseInt(today.slice(0, 4), 10), mo = parseInt(today.slice(5, 7), 10) - 1, html = '<option value="">wählen …</option>';
		for (var i = ahead; i > -36; i--) {
			var d = new Date(y, mo + i, 1, 12);
			html += '<option value="' + iso(d).slice(0, 7) + '">' + MONTHS[d.getMonth()] + ' ' + d.getFullYear() + '</option>';
		}
		select.innerHTML = html;
	}

	function range(from, to) { return from === to ? dmy(from) : dmy(from) + ' bis ' + dmy(to); }
	function pressedText(id) {
		var b = document.querySelector('#' + id + ' button[aria-pressed="true"]');
		return b ? b.textContent.trim() : '';
	}

	// opts: head (element of the report heading), title, lines (array of text), file (suggested file name), wait (ms), layout (called before printing)
	function print(opts) {
		var root = document.documentElement, oldTitle = document.title;
		opts.head.textContent = '';
		var h = document.createElement('h2');
		h.textContent = 'Amadeus Hildesheim · ' + opts.title;
		opts.head.appendChild(h);
		var now = new Date();
		opts.lines.concat('Erstellt am ' + dmy(iso(now)) + ' um ' + String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0') + ' Uhr').forEach(function (t) {
			var p = document.createElement('p');
			p.textContent = t;
			opts.head.appendChild(p);
		});
		root.classList.add('sd-printing');
		if (opts.layout) { opts.layout(); }
		setTimeout(function () {
			var done = function () {
				window.removeEventListener('afterprint', done);
				root.classList.remove('sd-printing');
				document.title = oldTitle;
				if (opts.layout) { opts.layout(); }
			};
			document.title = opts.file; // browsers propose the title as the file name of the PDF
			window.addEventListener('afterprint', done);
			window.print();
		}, opts.wait || 100);
	}

	return { period: period, month: month, fillMonths: fillMonths, range: range, pressedText: pressedText, print: print };
})();
