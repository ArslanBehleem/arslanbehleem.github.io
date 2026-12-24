/* =====================================================================
   BACKGROUND STARS, MOUSE GLOW, SCROLL ANIMATION, SIDE DOTS
   The page works fully without this file.
   ===================================================================== */

(function () {
	var root = document.documentElement;
	var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	var mouse = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

	/* ---------- Stars: drawn once, then only faded and moved by the browser ---------- */
	var space = document.querySelector('.ab-space');
	var layers = space ? Array.prototype.slice.call(space.querySelectorAll('canvas')) : [];
	var drawnW = 0, drawnH = 0;
	function random(seed) {   // same stars on every visit
		return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
	}
	function drawStars() {
		var w = space.clientWidth, h = Math.round(window.innerHeight * 1.3);
		if (w === drawnW && Math.abs(h - drawnH) < 160) return;   // ignore the phone address bar
		drawnW = w; drawnH = h;
		var dpr = Math.min(window.devicePixelRatio || 1, 2);
		layers.forEach(function (c, i) {
			var r = random(77 + i * 991), g = c.getContext('2d');
			c.width = w * dpr; c.height = h * dpr; c.style.height = h + 'px';
			g.scale(dpr, dpr);
			for (var n = Math.round(w * h / 17000); n > 0; n--) {
				var big = r() > 0.86;
				g.globalAlpha = big ? 0.5 + r() * 0.25 : 0.2 + r() * 0.35;
				g.fillStyle = r() > 0.6 ? '#8EC2FF' : '#FFFFFF';
				g.beginPath();
				g.arc(r() * w, r() * h, big ? 1.5 : 0.6 + r() * 0.5, 0, 6.3);
				g.fill();
			}
		});
	}
	if (layers.length) { drawStars(); window.addEventListener('resize', drawStars); }

	/* ---------- Side dots ---------- */
	var rail = document.querySelector('.ab-rail');
	var dots = rail ? Array.prototype.slice.call(rail.querySelectorAll('a')) : [];
	var stops = dots.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });

	/* ---------- On scroll: move the stars a little, light the right dot ---------- */
	var queued = false;
	function onScroll() {
		queued = false;
		var y = window.scrollY, vh = window.innerHeight, max = root.scrollHeight - vh;
		if (!calm) layers.forEach(function (c, i) {
			c.style.transform = 'translate3d(0,' + (-(max > 0 ? Math.min(1, y / max) : 0) * vh * (i ? 0.28 : 0.12)).toFixed(1) + 'px,0)';
		});
		if (!dots.length) return;
		var line = vh * 0.45, end = y >= max - 2 && max > 0, now = 0;
		var tops = stops.map(function (s) { return s ? s.getBoundingClientRect().top : Infinity; });
		tops.forEach(function (t, i) { if (t <= line) now = i; });
		if (end) now = dots.length - 1;
		var box = stops[0] ? stops[0].getBoundingClientRect() : null;
		dots.forEach(function (a, i) {
			a.classList.toggle('is-past', i < now);
			if (i === now) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
			var f = i + 1 < tops.length ? (line - tops[i]) / (tops[i + 1] - tops[i]) : 0;
			if (i === 0) f = y / Math.max(1, y + tops[1] - line);   // the first stretch starts at the very top
			a.style.setProperty('--f', end ? 1 : Math.max(0, Math.min(1, f)).toFixed(3));
			// navy dots while they sit on the hero's sky part (its edge runs from 45.7% to 35.5% on the right)
			var d = a.getBoundingClientRect(), cy = d.top + d.height / 2;
			var edge = box ? box.top + box.height * (0.457 - 0.102 * ((d.left + d.width / 2) / box.width - 0.64) / 0.36) : 0;
			a.classList.toggle('on-sky', cy < edge);
		});
	}
	function queue() { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }
	window.addEventListener('scroll', queue, { passive: true });
	window.addEventListener('resize', queue);
	onScroll();

	/* ---------- Hero numbers count up (the real numbers are in the HTML) ---------- */
	if (!calm) document.querySelectorAll('[data-count]').forEach(function (el, i) {
		var full = el.textContent, target = parseInt(full, 10), rest = full.replace(/^\d+/, '');
		if (!target) return;
		el.style.minWidth = el.offsetWidth + 'px';   // keeps the row still while counting
		el.textContent = '0' + rest;
		var from = null, wait = 700 + i * 120, time = 1500;
		var tick = function (t) {
			if (from === null) from = t;
			var p = Math.max(0, Math.min(1, (t - from - wait) / time));
			el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + rest;
			if (p < 1) requestAnimationFrame(tick); else el.textContent = full;
		};
		requestAnimationFrame(tick);
	});

	/* ---------- Mouse glow ---------- */
	var glow = document.querySelector('.ab-glow');
	if (glow && mouse && !calm) {
		var tx = 0, ty = 0, x = 0, y = 0, running = false, seen = false;
		var follow = function () {
			x += (tx - x) * 0.14; y += (ty - y) * 0.14;
			glow.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)';
			running = Math.abs(tx - x) + Math.abs(ty - y) > 0.5;
			if (running) requestAnimationFrame(follow);
		};
		window.addEventListener('pointermove', function (e) {
			if (e.pointerType === 'touch') return;
			tx = e.clientX; ty = e.clientY;
			if (!seen) { seen = true; x = tx; y = ty; }
			glow.classList.add('is-on');
			if (!running) { running = true; requestAnimationFrame(follow); }
		}, { passive: true });
		root.addEventListener('mouseleave', function () { glow.classList.remove('is-on'); });
	}

	/* ---------- Sections rise in once, the first time they are reached ---------- */
	if (calm || !('IntersectionObserver' in window)) return;
	var single = '.arslanbehleem-sec h2, .arslanbehleem-sec .arslanbehleem-lead, .ab-search, .ab-types, .ab-niches, .arslanbehleem-workgrid, .arslanbehleem-clients, .ab-tools, .arslanbehleem-methods, .arslanbehleem-brief';
	var groups = '.ab-services, .arslanbehleem-tgrid, .arslanbehleem-grid-3';
	var items = Array.prototype.slice.call(document.querySelectorAll(single));
	document.querySelectorAll(groups).forEach(function (g) {
		Array.prototype.forEach.call(g.children, function (el, i) {
			el.style.setProperty('--wait', (i * 90) + 'ms');
			items.push(el);
		});
	});
	var io = new IntersectionObserver(function (entries) {
		entries.forEach(function (en) {
			// anything already scrolled past is shown too, so nothing can stay hidden
			if (!en.isIntersecting && en.boundingClientRect.top > 0) return;
			io.unobserve(en.target);
			en.target.classList.add('is-in');
			setTimeout(function () { en.target.classList.remove('ab-rise', 'is-in'); }, 1400);
		});
	}, { rootMargin: '0px 0px -8% 0px' });
	items.forEach(function (el) {
		if (el.getBoundingClientRect().top < window.innerHeight) return;   // already on screen
		el.classList.add('ab-rise');
		io.observe(el);
	});
})();
