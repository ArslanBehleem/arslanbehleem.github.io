/* =====================================================================
   CLIENT LIST, MENU, SHOWREEL, QUICK BRIEF FORM (logic only)
   Client and video data live in js/data.js
   ===================================================================== */

var AB_WHATSAPP_NUMBER = '923003436412';

(function () {
	function esc(s) {
		return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
			return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
		});
	}

	/* ---------- Client list, in the order of js/data.js ---------- */
	var root = document.getElementById('arslanbehleem-clientlist');
	if (root) {
		root.innerHTML = AB_CLIENTS.map(function (c) {
			var has = ABPORTFOLIO_ITEMS.some(function (v) { return v.href && v.client === c.name; });
			return '<li class="ab-client"><div><strong>' + esc(c.name) + '</strong><span>' + esc(c.type) + '</span></div>' +
				(has ? '<a href="?find=' + encodeURIComponent(c.name) + '" data-work-find="' + esc(c.name) + '" aria-label="See work for ' + esc(c.name) + '">See work</a>' : '') + '</li>';
		}).join('');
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
	var typeEl = document.getElementById('arslanbehleem-brief-type');
	var lengthEl = document.getElementById('arslanbehleem-brief-length');
	var detailsEl = document.getElementById('arslanbehleem-brief-details');
	var statusEl = document.getElementById('arslanbehleem-brief-status');
	var copyBtn = document.getElementById('arslanbehleem-brief-copy');

	function setStatus(msg) { if (statusEl) statusEl.textContent = msg; }

	// The buttons in Pricing open the brief with that type already chosen
	document.querySelectorAll('#arslanbehleem-pricing [data-package]').forEach(function (btn) {
		btn.addEventListener('click', function () {
			typeEl.value = btn.getAttribute('data-package');
			setTimeout(function () { detailsEl.focus({ preventScroll: true }); }, 400);
		});
	});

	function buildBrief() {
		var details = detailsEl.value.trim();
		if (!details) return null;
		var lines = ['Hi Arslan! Here is my project brief:', ''];
		if (nameEl.value.trim()) lines.push('Name / channel: ' + nameEl.value.trim());
		if (typeEl.value) lines.push('Type: ' + typeEl.value);
		if (lengthEl.value.trim()) lines.push('Length: ' + lengthEl.value.trim());
		lines.push('Details: ' + details);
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
