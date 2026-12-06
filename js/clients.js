/* =====================================================================
   CLIENT SPOTLIGHT + QUICK BRIEF FORM
   ---------------------------------------------------------------------
   To add a client, copy one block in AB_CLIENTS and change it.
   - name:     client / brand name
   - type:     short label under the name (industry, what you made)
   - about:    one sentence about the work
   - videos:   list of { title, id, orientation }
               id = the YouTube video id (the part after /shorts/ or ?v=)
               orientation = 'vertical' for Shorts/Reels, 'horizontal' for 16:9
   ===================================================================== */

var AB_CLIENTS = [
	{
		name: 'Longobarda Futsal Club',
		type: 'Sports club · Sponsor reels',
		about: 'Sponsor and ambassador announcement reels for the club’s partners.',
		videos: [
			{ title: 'Shaz Ramlee Ambassador', id: 'jV3AEdgwRso', orientation: 'vertical' },
			{ title: 'La Delizia Sponsor', id: 'tjMK_xqF28g', orientation: 'vertical' },
			{ title: 'UCI Sponsor', id: 'BAwgV7QQq4M', orientation: 'vertical' },
			{ title: 'Etna & Senda Sponsor', id: 'IrObJBmdwxg', orientation: 'vertical' }
		]
	},
	{
		name: 'Ushuaia Pro',
		type: 'Brand · Product ads',
		about: 'A series of short product ads made for social media.',
		videos: [
			{ title: 'Ushuaia Pro 01', id: '_6oWPU3cExA', orientation: 'vertical' },
			{ title: 'Ushuaia Pro 02', id: 'UbQEUCvTZ8Y', orientation: 'vertical' },
			{ title: 'Ushuaia Pro 03', id: 'Yr35QW_fFTE', orientation: 'vertical' }
		]
	},
	{
		name: 'Nature Gran',
		type: 'Food brand · Product ads',
		about: 'Product ads for their granola bars and cereals.',
		videos: [
			{ title: 'Nature Gran Bars', id: 'Sc2ZdJJU1fk', orientation: 'vertical' },
			{ title: 'Nature Gran Cereals', id: '2Y9zhGOU8_U', orientation: 'vertical' }
		]
	}
];

var AB_WHATSAPP_NUMBER = '923003436412';

(function () {
	function esc(s) {
		return String(s).replace(/[&<>"']/g, function (c) {
			return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
		});
	}

	/* ---------- Client spotlight ---------- */
	var list = document.getElementById('arslanbehleem-clientlist');
	if (list) {
		list.innerHTML = AB_CLIENTS.map(function (c) {
			var vids = c.videos.map(function (v) {
				var id = encodeURIComponent(v.id);
				var o = v.orientation === 'horizontal' ? 'horizontal' : 'vertical';
				return '<a class="arslanbehleem-cvid arslanbehleem-cvid--' + o + ' arslanbehleem-lightbox-link"' +
					' href="https://www.youtube.com/' + (o === 'vertical' ? 'shorts/' + id : 'watch?v=' + id) + '"' +
					' data-embed="youtube" data-src="https://www.youtube.com/embed/' + id + '?autoplay=1&rel=0&playsinline=1"' +
					' data-orientation="' + o + '" aria-label="Play ' + esc(v.title) + '">' +
					'<span class="arslanbehleem-cvid-img" style="background-image:url(https://i.ytimg.com/vi/' + id + '/hqdefault.jpg)"></span>' +
					'<span class="arslanbehleem-cvid-play" aria-hidden="true">▶</span>' +
					'</a>';
			}).join('');
			var count = c.videos.length + (c.videos.length === 1 ? ' video' : ' videos');
			return '<article class="arslanbehleem-client">' +
				'<div class="arslanbehleem-client-head">' +
				'<div><h3>' + esc(c.name) + '</h3><div class="arslanbehleem-hint">' + esc(c.type) + '</div></div>' +
				'<span class="arslanbehleem-badge">' + count + '</span>' +
				'</div>' +
				'<p class="arslanbehleem-client-about">' + esc(c.about) + '</p>' +
				'<div class="arslanbehleem-client-videos">' + vids + '</div>' +
				'</article>';
		}).join('');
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
