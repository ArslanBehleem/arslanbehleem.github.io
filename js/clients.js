/* =====================================================================
   CLIENT SPOTLIGHT SLIDER, MENU, SHOWREEL, QUICK BRIEF FORM (logic only)
   Client and video data live in js/data.js
   ===================================================================== */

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
	function pad(n) { return (n < 10 ? '0' : '') + n; }

	/* ---------- Client spotlight slider ---------- */
	var root = document.getElementById('arslanbehleem-clientlist');
	if (root && AB_CLIENTS.length) {
		var n = AB_CLIENTS.length;
		var slides = AB_CLIENTS.map(function (c, i) {
			var color = esc(c.color || '#78F5B7');
			var badge = c.logo ?
				'<img class="arslanbehleem-cs-logo" src="' + esc(c.logo) + '" alt="' + esc(c.name) + ' logo" loading="lazy">' :
				'<div class="arslanbehleem-cs-mono" aria-hidden="true">' + esc(initials(c.name)) + '</div>';
			var meta = [c.type, c.location].filter(Boolean).map(esc).join(' · ');
			var quote = c.quote ?
				'<blockquote class="arslanbehleem-cs-quote"><p>“' + esc(c.quote) + '”</p>' +
				(c.author ? '<cite>— ' + esc(c.author) + '</cite>' : '') + '</blockquote>' : '';
			var visit = c.link ?
				'<a class="arslanbehleem-cs-visit" href="' + esc(c.link) + '" target="_blank" rel="noreferrer">Visit ' + esc(c.name) + ' ↗</a>' : '';
			return '<article class="arslanbehleem-cs-slide" style="--mono:' + color + '" role="group" aria-roledescription="slide" aria-label="' + (i + 1) + ' of ' + n + ': ' + esc(c.name) + '">' +
				'<div class="arslanbehleem-cs-brand">' + badge +
				'<div class="arslanbehleem-cs-id"><div class="arslanbehleem-cs-name">' + esc(c.name) + '</div>' +
				(meta ? '<div class="arslanbehleem-cs-sub">' + meta + '</div>' : '') + '</div></div>' +
				'<div class="arslanbehleem-cs-body">' +
				'<div class="arslanbehleem-cs-eyebrow">About the client</div>' +
				(c.about ? '<p class="arslanbehleem-cs-about">' + esc(c.about) + '</p>' : '') +
				quote + visit +
				'</div></article>';
		}).join('');

		var dots = AB_CLIENTS.map(function (c, i) {
			return '<button type="button" class="arslanbehleem-cs-dot" aria-label="Show ' + esc(c.name) + '" data-i="' + i + '"><span></span></button>';
		}).join('');

		root.innerHTML =
			'<div class="arslanbehleem-cs" aria-roledescription="carousel" aria-label="Client spotlight">' +
			'<div class="arslanbehleem-cs-viewport"><div class="arslanbehleem-cs-track">' + slides + '</div></div>' +
			'</div>' +
			(n > 1 ?
				'<div class="arslanbehleem-cs-controls">' +
				'<div class="arslanbehleem-cs-arrows">' +
				'<button type="button" class="arslanbehleem-cs-arrow" data-dir="-1" aria-label="Previous client"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
				'<button type="button" class="arslanbehleem-cs-arrow" data-dir="1" aria-label="Next client"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
				'</div>' +
				'<div class="arslanbehleem-cs-count"><strong>01</strong> / ' + pad(n) + '</div>' +
				'<div class="arslanbehleem-cs-dots">' + dots + '</div>' +
				'</div>' : '');

		var wrap = root.querySelector('.arslanbehleem-cs');
		var track = root.querySelector('.arslanbehleem-cs-track');
		var countEl = root.querySelector('.arslanbehleem-cs-count strong');
		var dotEls = Array.prototype.slice.call(root.querySelectorAll('.arslanbehleem-cs-dot'));
		var cur = 0, timer = null, visible = true;
		var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		root.style.setProperty('--cs-dur', AB_SLIDE_SECONDS + 's');

		// Show client i and restart its timer (used by auto-advance, arrows and dots)
		function go(i) {
			cur = (i + n) % n;
			track.style.transform = 'translateX(' + (-100 * cur) + '%)';
			if (countEl) countEl.textContent = pad(cur + 1);
			dotEls.forEach(function (d, k) {
				d.classList.remove('is-active');
				if (k === cur) { void d.offsetWidth; d.classList.add('is-active'); }
				d.setAttribute('aria-current', k === cur ? 'true' : 'false');
			});
			clearTimeout(timer);
			timer = null;
			if (n > 1 && visible && !reduce) {
				timer = setTimeout(function () { go(cur + 1); }, AB_SLIDE_SECONDS * 1000);
			}
		}

		root.addEventListener('click', function (e) {
			var dot = e.target.closest('.arslanbehleem-cs-dot');
			var arrow = e.target.closest('.arslanbehleem-cs-arrow');
			if (dot) go(+dot.getAttribute('data-i'));
			else if (arrow) go(cur + (+arrow.getAttribute('data-dir')));
		});

		// swipe on touch screens
		var sx = null;
		wrap.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
		wrap.addEventListener('touchend', function (e) {
			if (sx === null) return;
			var dx = e.changedTouches[0].clientX - sx;
			if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1));
			sx = null;
		});

		// start the timer when the slider scrolls into view (so nobody misses the first client)
		if ('IntersectionObserver' in window) {
			visible = false;
			new IntersectionObserver(function (en) {
				visible = en[0].isIntersecting;
				if (visible && !timer) go(cur);
			}, { threshold: 0.3 }).observe(wrap);
		}
		go(0);
	}

	/* ---------- Hero showreel: cover YouTube's start-up UI with a poster ---------- */
	var reel = document.querySelector('.arslanbehleem-reel');
	if (reel && document.getElementById('arslanbehleem-reel-frame')) {
		var reelReady = false, reelTimer = null;
		var showPoster = function () { clearTimeout(reelTimer); reel.classList.remove('is-playing'); };
		var hidePosterSoon = function () {
			clearTimeout(reelTimer);
			reelTimer = setTimeout(function () { reel.classList.add('is-playing'); }, 2600);
		};
		var prevReady = window.onYouTubeIframeAPIReady;
		window.onYouTubeIframeAPIReady = function () {
			if (typeof prevReady === 'function') prevReady();
			new YT.Player('arslanbehleem-reel-frame', {
				events: {
					onReady: function (e) { reelReady = true; e.target.mute(); e.target.playVideo(); },
					onStateChange: function (e) {
						if (e.data === 1) hidePosterSoon();      // playing
						else if (e.data === 0) showPoster();     // ended (before the loop restarts)
					}
				}
			});
		};
		// start YouTube's player only after the page itself has loaded (the poster shows meanwhile)
		var startReel = function () {
			var frame = document.getElementById('arslanbehleem-reel-frame');
			if (frame.getAttribute('data-src') && !frame.getAttribute('src')) frame.setAttribute('src', frame.getAttribute('data-src'));
			var api = document.createElement('script');
			api.src = 'https://www.youtube.com/iframe_api';
			api.async = true;
			document.head.appendChild(api);
			// if the YouTube API cannot load at all, don't hide the video behind the poster forever
			setTimeout(function () { if (!reelReady) reel.classList.add('is-playing'); }, 8000);
		};
		if (document.readyState === 'complete') setTimeout(startReel, 300);
		else window.addEventListener('load', function () { setTimeout(startReel, 300); });
	}

	/* ---------- Nav: highlight the section on screen ---------- */
	var navLinks = Array.prototype.slice.call(document.querySelectorAll('.arslanbehleem-nav-links a[href^="#"]'));
	if (navLinks.length && 'IntersectionObserver' in window) {
		var byId = {};
		navLinks.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
		var spy = new IntersectionObserver(function (entries) {
			entries.forEach(function (en) {
				if (!en.isIntersecting) return;
				navLinks.forEach(function (a) { a.classList.remove('is-current'); a.removeAttribute('aria-current'); });
				var link = byId[en.target.id];
				if (link) { link.classList.add('is-current'); link.setAttribute('aria-current', 'true'); }
			});
		}, { rootMargin: '-45% 0px -50% 0px' });
		Object.keys(byId).forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });
		var hero = document.querySelector('.arslanbehleem-hero');
		if (hero) new IntersectionObserver(function (en) {
			if (en[0].isIntersecting) navLinks.forEach(function (a) { a.classList.remove('is-current'); a.removeAttribute('aria-current'); });
		}, { rootMargin: '-45% 0px -50% 0px' }).observe(hero);
	}

	/* ---------- Mobile menu ---------- */
	var nav = document.querySelector('.arslanbehleem-nav');
	var menuBtn = document.querySelector('.arslanbehleem-menu-btn');
	if (nav && menuBtn) {
		var setMenu = function (open) {
			nav.classList.toggle('is-open', open);
			menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
			menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
		};
		menuBtn.addEventListener('click', function () { setMenu(!nav.classList.contains('is-open')); });
		nav.querySelectorAll('.arslanbehleem-nav-links a').forEach(function (a) {
			a.addEventListener('click', function () { setMenu(false); });
		});
		document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
		document.addEventListener('click', function (e) { if (!nav.contains(e.target)) setMenu(false); });
	}

	/* ---------- Hide the floating "Hire me" over the footer ---------- */
	var fab = document.querySelector('.arslanbehleem-fab');
	var footer = document.querySelector('.arslanbehleem-footer');
	if (fab && footer && 'IntersectionObserver' in window) {
		new IntersectionObserver(function (en) {
			fab.classList.toggle('arslanbehleem-fab--off', en[0].isIntersecting);
		}).observe(footer);
	}

	/* ---------- Quick brief form ---------- */
	var form = document.getElementById('arslanbehleem-brief');
	if (!form) return;
	var nameEl = document.getElementById('arslanbehleem-brief-name');
	var detailsEl = document.getElementById('arslanbehleem-brief-details');
	var statusEl = document.getElementById('arslanbehleem-brief-status');
	var copyBtn = document.getElementById('arslanbehleem-brief-copy');

	function setStatus(msg) { if (statusEl) statusEl.textContent = msg; }

	// "Start a project" / "Get a quote" buttons in Pricing start the brief with that package
	document.querySelectorAll('#arslanbehleem-pricing [data-package]').forEach(function (btn) {
		btn.addEventListener('click', function () {
			var line = 'Package: ' + btn.getAttribute('data-package');
			var cur = detailsEl.value.replace(/^Package: .*\n?/, '');
			detailsEl.value = line + '\n' + cur;
			setTimeout(function () { detailsEl.focus({ preventScroll: true }); }, 400);
		});
	});

	function buildBrief() {
		var name = nameEl.value.trim();
		var details = detailsEl.value.trim();
		if (!details) return null;
		var lines = ['Hi Arslan! Here is my project brief:', ''];
		if (name) lines.push('Name / channel: ' + name);
		lines.push(details);
		return lines.join('\n');
	}

	form.addEventListener('submit', function (e) {
		e.preventDefault();
		var brief = buildBrief();
		if (!brief) { setStatus('Add a few project details first.'); detailsEl.focus(); return; }
		setStatus('Opening WhatsApp...');
		window.open('https://wa.me/' + AB_WHATSAPP_NUMBER + '?text=' + encodeURIComponent(brief), '_blank', 'noopener');
	});

	function copyText(text, done) {
		if (navigator.clipboard && navigator.clipboard.writeText) {
			navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text); done(); });
		} else { fallbackCopy(text); done(); }
	}

	if (copyBtn) copyBtn.addEventListener('click', function () {
		var brief = buildBrief();
		if (!brief) { setStatus('Add a few project details first.'); detailsEl.focus(); return; }
		copyText(brief, function () { setStatus('Brief copied. Paste it anywhere you like to reach me.'); });
	});

	// "Copy" buttons next to contact methods
	document.querySelectorAll('.arslanbehleem-method-copy[data-copy]').forEach(function (b) {
		b.addEventListener('click', function () {
			copyText(b.getAttribute('data-copy'), function () {
				b.textContent = 'Copied';
				setTimeout(function () { b.textContent = 'Copy'; }, 1500);
			});
		});
	});

	// Phone back button closes an open video instead of leaving the page
	var lb = document.getElementById('arslanbehleem-lightbox');
	// Load popup videos without adding entries to the browser history
	var lbFrame = document.getElementById('arslanbehleem-lightbox-frame');
	var srcProp = window.HTMLIFrameElement && Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype, 'src');
	if (lbFrame && srcProp && srcProp.set) {
		Object.defineProperty(lbFrame, 'src', {
			configurable: true,
			get: function () { return srcProp.get.call(lbFrame); },
			set: function (v) {
				var parent = lbFrame.parentNode, next = lbFrame.nextSibling;
				if (parent) parent.removeChild(lbFrame);
				srcProp.set.call(lbFrame, v);
				if (parent) parent.insertBefore(lbFrame, next);
			}
		});
	}
	if (lb && window.history && history.pushState && 'MutationObserver' in window) {
		var lbOpen = false;
		new MutationObserver(function () {
			var now = lb.classList.contains('open');
			if (now === lbOpen) return;
			lbOpen = now;
			if (now) history.pushState({ abVideo: 1 }, '');
			else if (history.state && history.state.abVideo) history.back();
		}).observe(lb, { attributes: true, attributeFilter: ['class'] });
		window.addEventListener('popstate', function () {
			if (!lbOpen) return;
			var x = lb.querySelector('.arslanbehleem-lightbox-close');
			if (x) x.click();
		});
	}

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
