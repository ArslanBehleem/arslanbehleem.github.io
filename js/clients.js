/* =====================================================================
   CLIENT SPOTLIGHT (auto slider) + QUICK BRIEF FORM
   ---------------------------------------------------------------------
   To add a client, copy one block in AB_CLIENTS and change it.
   Only "name" is required; leave any other field as '' to hide it.
   - name:     client / brand name
   - handle:   e.g. '@brandname' (shown under the name)
   - link:     their website or social page (makes the name clickable)
   - logo:     image URL of their logo; if empty, their initials are shown
   - color:    accent color for the initials badge, e.g. '#E63946'
   - type:     industry label, e.g. 'Sports club'
   - headline: big line about the work you did for them
   - about:    one or two sentences about the project
   - stats:    up to 3 small facts, { v: 'value', l: 'label' }
   - quote:    their testimonial, word for word (shown only if filled in)
   - author:   who said it, e.g. 'Marco R., Club Manager'
   ===================================================================== */

var AB_CLIENTS = [
	{
		name: 'Longobarda Futsal Club',
		handle: '',
		link: '',
		logo: '',
		color: '#E63946',
		type: 'Sports club',
		headline: 'Sponsor & ambassador announcement reels',
		about: 'A run of matching vertical reels announcing the club’s new sponsors and brand ambassador, each built around the partner’s brand.',
		stats: [ { v: '4', l: 'Reels delivered' }, { v: '9:16', l: 'Vertical format' } ],
		quote: '',
		author: ''
	},
	{
		name: 'Ushuaia Pro',
		handle: '',
		link: '',
		logo: '',
		color: '#7AB8FF',
		type: 'Sports brand',
		headline: 'Product ads for social media',
		about: 'A series of short product ads showing off the gear, made to stop the scroll and drive clicks.',
		stats: [ { v: '3', l: 'Ads delivered' }, { v: '9:16', l: 'Vertical format' } ],
		quote: '',
		author: ''
	},
	{
		name: 'Nature Gran',
		handle: '',
		link: '',
		logo: '',
		color: '#F4A261',
		type: 'Food brand',
		headline: 'Product ads for bars & cereals',
		about: 'Short product ads for their granola bars and cereal range, clean, bright and on brand.',
		stats: [ { v: '2', l: 'Ads delivered' }, { v: '9:16', l: 'Vertical format' } ],
		quote: '',
		author: ''
	}
];

var AB_WHATSAPP_NUMBER = '923003436412';
var AB_SLIDE_SECONDS = 6;

(function () {
	function esc(s) {
		return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
			return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
		});
	}
	function initials(name) {
		return String(name).split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) { return w.charAt(0); }).join('').toUpperCase();
	}

	/* ---------- Client spotlight slider ---------- */
	var root = document.getElementById('arslanbehleem-clientlist');
	if (root && AB_CLIENTS.length) {
		var slides = AB_CLIENTS.map(function (c, i) {
			var badge = c.logo ?
				'<img class="arslanbehleem-cs-logo" src="' + esc(c.logo) + '" alt="' + esc(c.name) + ' logo" loading="lazy">' :
				'<div class="arslanbehleem-cs-mono" style="--mono:' + esc(c.color || '#78F5B7') + '">' + esc(initials(c.name)) + '</div>';
			var nameHtml = c.link ?
				'<a href="' + esc(c.link) + '" target="_blank" rel="noreferrer">' + esc(c.name) + ' ↗</a>' : esc(c.name);
			var sub = [c.handle, c.type].filter(Boolean).map(esc).join(' · ');
			var stats = (c.stats || []).slice(0, 3).map(function (s) {
				return '<div class="arslanbehleem-cs-stat"><div class="v">' + esc(s.v) + '</div><div class="l">' + esc(s.l) + '</div></div>';
			}).join('');
			var quote = c.quote ?
				'<blockquote class="arslanbehleem-cs-quote"><p>“' + esc(c.quote) + '”</p>' +
				(c.author ? '<cite>— ' + esc(c.author) + '</cite>' : '') + '</blockquote>' : '';
			return '<article class="arslanbehleem-cs-slide" role="group" aria-roledescription="slide" aria-label="' + (i + 1) + ' of ' + AB_CLIENTS.length + '">' +
				'<div class="arslanbehleem-cs-brand">' + badge +
				'<div><div class="arslanbehleem-cs-name">' + nameHtml + '</div>' +
				(sub ? '<div class="arslanbehleem-cs-sub">' + sub + '</div>' : '') + '</div></div>' +
				'<div class="arslanbehleem-cs-body">' +
				(c.headline ? '<h3 class="arslanbehleem-cs-headline">' + esc(c.headline) + '</h3>' : '') +
				(c.about ? '<p class="arslanbehleem-cs-about">' + esc(c.about) + '</p>' : '') +
				quote +
				(stats ? '<div class="arslanbehleem-cs-stats">' + stats + '</div>' : '') +
				'</div></article>';
		}).join('');

		var dots = AB_CLIENTS.map(function (c, i) {
			return '<button type="button" class="arslanbehleem-cs-dot" aria-label="Show ' + esc(c.name) + '" data-i="' + i + '"><span></span></button>';
		}).join('');

		root.innerHTML =
			'<div class="arslanbehleem-cs" aria-roledescription="carousel" aria-label="Client spotlight">' +
			'<div class="arslanbehleem-cs-viewport"><div class="arslanbehleem-cs-track">' + slides + '</div></div>' +
			(AB_CLIENTS.length > 1 ?
				'<div class="arslanbehleem-cs-controls">' +
				'<button type="button" class="arslanbehleem-cs-arrow" data-dir="-1" aria-label="Previous client">←</button>' +
				'<div class="arslanbehleem-cs-dots">' + dots + '</div>' +
				'<button type="button" class="arslanbehleem-cs-arrow" data-dir="1" aria-label="Next client">→</button>' +
				'</div>' : '') +
			'</div>';

		var wrap = root.querySelector('.arslanbehleem-cs');
		var track = root.querySelector('.arslanbehleem-cs-track');
		var dotEls = Array.prototype.slice.call(root.querySelectorAll('.arslanbehleem-cs-dot'));
		var n = AB_CLIENTS.length, cur = 0, timer = null, paused = false;
		var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		wrap.style.setProperty('--cs-dur', AB_SLIDE_SECONDS + 's');

		function go(i) {
			cur = (i + n) % n;
			track.style.transform = 'translateX(' + (-100 * cur) + '%)';
			dotEls.forEach(function (d, k) {
				d.classList.remove('is-active');
				if (k === cur) { void d.offsetWidth; d.classList.add('is-active'); }
				d.setAttribute('aria-current', k === cur ? 'true' : 'false');
			});
			restart();
		}
		function restart() {
			clearTimeout(timer);
			if (n < 2 || paused || reduce) return;
			timer = setTimeout(function () { go(cur + 1); }, AB_SLIDE_SECONDS * 1000);
		}
		function setPaused(p) {
			paused = p;
			wrap.classList.toggle('is-paused', p);
			if (p) clearTimeout(timer); else go(cur);
		}

		root.addEventListener('click', function (e) {
			var dot = e.target.closest('.arslanbehleem-cs-dot');
			var arrow = e.target.closest('.arslanbehleem-cs-arrow');
			if (dot) go(+dot.getAttribute('data-i'));
			if (arrow) go(cur + (+arrow.getAttribute('data-dir')));
		});
		wrap.addEventListener('mouseenter', function () { setPaused(true); });
		wrap.addEventListener('mouseleave', function () { setPaused(false); });
		wrap.addEventListener('focusin', function () { setPaused(true); });
		wrap.addEventListener('focusout', function () { setPaused(false); });

		// swipe on touch screens
		var sx = null;
		wrap.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
		wrap.addEventListener('touchend', function (e) {
			if (sx === null) return;
			var dx = e.changedTouches[0].clientX - sx;
			if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1));
			sx = null;
		});

		// only run the timer while the slider is on screen
		if ('IntersectionObserver' in window) {
			new IntersectionObserver(function (en) {
				if (en[0].isIntersecting) { if (!timer) go(cur); }
				else { clearTimeout(timer); timer = null; }
			}, { threshold: 0.3 }).observe(wrap);
		} else { go(0); }
		go(0);
	}

	/* ---------- Quick brief form ---------- */
	var form = document.getElementById('arslanbehleem-brief');
	if (!form) return;
	var chips = Array.prototype.slice.call(form.querySelectorAll('.arslanbehleem-chip'));
	var nameEl = document.getElementById('arslanbehleem-brief-name');
	var detailsEl = document.getElementById('arslanbehleem-brief-details');
	var statusEl = document.getElementById('arslanbehleem-brief-status');
	var copyBtn = document.getElementById('arslanbehleem-brief-copy');

	function setStatus(msg) { if (statusEl) statusEl.textContent = msg; }

	chips.forEach(function (chip) {
		chip.addEventListener('click', function () {
			chip.setAttribute('aria-pressed', chip.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
		});
	});

	// "Start a project" / "Get a quote" buttons in Pricing preselect a package
	document.querySelectorAll('#arslanbehleem-pricing [data-package]').forEach(function (btn) {
		btn.addEventListener('click', function () {
			var pkg = btn.getAttribute('data-package');
			chips.forEach(function (chip) {
				chip.setAttribute('aria-pressed', chip.getAttribute('data-package') === pkg ? 'true' : 'false');
			});
		});
	});

	function buildBrief() {
		var pkgs = chips.filter(function (c) { return c.getAttribute('aria-pressed') === 'true'; })
			.map(function (c) { return c.getAttribute('data-package'); });
		var name = nameEl.value.trim();
		var details = detailsEl.value.trim();
		if (!pkgs.length && !details) return null;
		var lines = ['Hi Arslan! Here is my project brief:', ''];
		lines.push('Package: ' + (pkgs.length ? pkgs.join(', ') : 'Not sure yet'));
		if (name) lines.push('Name / channel: ' + name);
		if (details) lines.push('Details: ' + details);
		return lines.join('\n');
	}

	form.addEventListener('submit', function (e) {
		e.preventDefault();
		var brief = buildBrief();
		if (!brief) { setStatus('Pick a package or add a few project details first.'); return; }
		setStatus('Opening WhatsApp...');
		window.open('https://wa.me/' + AB_WHATSAPP_NUMBER + '?text=' + encodeURIComponent(brief), '_blank', 'noopener');
	});

	if (copyBtn) copyBtn.addEventListener('click', function () {
		var brief = buildBrief();
		if (!brief) { setStatus('Pick a package or add a few project details first.'); return; }
		var done = function () { setStatus('Brief copied. Paste it anywhere you like to reach me.'); };
		if (navigator.clipboard && navigator.clipboard.writeText) {
			navigator.clipboard.writeText(brief).then(done, function () { fallbackCopy(brief); done(); });
		} else { fallbackCopy(brief); done(); }
	});

	function fallbackCopy(text) {
		var ta = document.createElement('textarea');
		ta.value = text;
		ta.style.position = 'fixed';
		ta.style.opacity = '0';
		document.body.appendChild(ta);
		ta.select();
		try { document.execCommand('copy'); } catch (err) {}
		document.body.removeChild(ta);
	}
})();
