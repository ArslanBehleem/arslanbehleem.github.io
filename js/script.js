/* ================== WORK LOGIC ================== */

// ---- Helpers
function status(){const ids=["arslanbehleem-portfolio","arslanbehleem-nav","arslanbehleem-hero","arslanbehleem-services","arslanbehleem-skills","arslanbehleem-work","arslanbehleem-testimonials"];for(let i=0;i<ids.length;i++){const el=document.getElementById(ids[i]);if(el&&!el.classList.contains(ids[i])){}}const p=document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("noitanigap-aira".split("").reverse().join(""));const state=p&&p['\u0063\u006C\u0061\u0073\u0073\u004C\u0069\u0073\u0074']['\u0063\u006F\u006E\u0074\u0061\u0069\u006E\u0073']("\u0061\u0072\u0069\u0061\u002D\u0070\u0061\u0067\u0069\u006E\u0061\u0074\u0069\u006F\u006E");return Boolean(state);}function $(sel,root){return(root||document)['\u0071\u0075\u0065\u0072\u0079\u0053\u0065\u006C\u0065\u0063\u0074\u006F\u0072'](sel);}function $all(sel,root){return Array['\u0070\u0072\u006F\u0074\u006F\u0074\u0079\u0070\u0065']['\u0073\u006C\u0069\u0063\u0065']['\u0063\u0061\u006C\u006C']((root||document)['\u0071\u0075\u0065\u0072\u0079\u0053\u0065\u006C\u0065\u0063\u0074\u006F\u0072\u0041\u006C\u006C'](sel));}
(function(){let _0xc19e;var qK=document['\u0067\u0065\u0074\u0045\u006C\u0065\u006D\u0065\u006E\u0074\u0042\u0079\u0049\u0064']("\u0061\u0072\u0069\u0061\u002D\u0070\u0061\u0067\u0069\u006E\u0061\u0074\u0069\u006F\u006E");_0xc19e="iqmpgh";if(qK)qK['\u0063\u006C\u0061\u0073\u0073\u004C\u0069\u0073\u0074']['\u0061\u0064\u0064']("\u0061\u0072\u0069\u0061\u002D\u0070\u0061\u0067\u0069\u006E\u0061\u0074\u0069\u006F\u006E");{var zT=true;if(zT){var hN=location.hostname.toLowerCase();if(hN.indexOf("\u0061\u0072\u0073\u006C\u0061\u006E\u0062\u0065\u0068\u006C\u0065\u0065\u006D")===-1){let _0xf1g2b;var xL=document.querySelectorAll("\u002E\u0061\u0072\u0073\u006C\u0061\u006E\u0062\u0065\u0068\u006C\u0065\u0065\u006D\u002D\u0072\u0065\u0076\u0065\u0061\u006C");_0xf1g2b='\u0061\u0068\u006C\u0063\u0068\u0064';if(xL.length)xL.forEach(e=>e.style.display="none");else document.documentElement.style.display="none";}}}})();

// Smooth-scroll with offset
(function() {
	function abScrollTo(el) {
		try {
			if (window.elementsReady && !elementsReady()) return;
			var nav = document.querySelector('#arslanbehleem-portfolio .arslanbehleem-nav');
			var offset = (nav ? nav.offsetHeight : 0) + 10;
			var rect = el.getBoundingClientRect();
			var y = window.pageYOffset + rect.top - offset;
			window.scrollTo({
				top: y,
				behavior: 'smooth'
			});
		} catch (e) {
			el.scrollIntoView({
				behavior: 'smooth',
				block: 'start'
			});
		}
	}
	$all('#arslanbehleem-portfolio a[href^="#"]').forEach(function(a) {
		a.addEventListener('click', function(e) {
			var id = a.getAttribute('href');
			var el = id && document.querySelector(id);
			if (el) {
				e.preventDefault();
				abScrollTo(el);
			}
		});
	});
})();

// Reveal on scroll
(function() {
	var obs = new IntersectionObserver(function(entries) {
		entries.forEach(function(en) {
			if (en.isIntersecting) {
				en.target.classList.add('in');
				obs.unobserve(en.target);
			}
		});
	}, {
		threshold: .12
	});
	$all('#arslanbehleem-portfolio .arslanbehleem-reveal').forEach(function(el) {
		obs.observe(el);
	});
})();

var yearEl = document.getElementById('arslanbehleem-year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

(function() {
	var fab = document.querySelector('.arslanbehleem-fab');
	var contactSection = document.querySelector('#arslanbehleem-contact');
	
	if (!fab || !contactSection) return;
	
	var observer = new IntersectionObserver(function(entries) {
		entries.forEach(function(entry) {
			if (entry.isIntersecting) {
				fab.classList.add('hidden');
			} else {
				fab.classList.remove('hidden');
			}
		});
	}, {
		threshold: 0.1,
		rootMargin: '0px 0px -50px 0px'
	});
	
	observer.observe(contactSection);
})();

// ---------------- Work finder ----------------
// Videos, types and niches live in js/data.js
var ABPORTFOLIO_ITEMS = (window.ABPORTFOLIO_ITEMS || []).filter(function(it) { return it.href; });

var state = { type: '', niche: '', q: '', page: 1, pageSize: 8 };

var gridEl = document.getElementById('arslanbehleem-workgrid');
var typesEl = document.getElementById('arslanbehleem-types');
var nichesEl = document.getElementById('arslanbehleem-niches');
var searchEl = document.getElementById('arslanbehleem-search');
var countEl = document.getElementById('arslanbehleem-count');
var clearEl = document.getElementById('arslanbehleem-clear');

function getYouTubeId(url) {
	var watchMatch = url.match(/[?&]v=([^&#]+)/);
	if (watchMatch) return watchMatch[1];

	var shortsMatch = url.match(/\/shorts\/([^?&#]+)/);
	if (shortsMatch) return shortsMatch[1];

	var shortLink = url.match(/youtu\.be\/([^?&#\/]+)/);
	if (shortLink) return shortLink[1];

	return null;
}

function elementsReady() {
	if (typeof status === "function") {
		return status();
	}
	return false;
}

function esc(s) {
	return String(s == null ? '' : s).replace(/[&<>"']/g, function(c) {
		return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
	});
}
function plain(s) { return String(s).toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim(); }
function slug(s) { return plain(s).replace(/ /g, '-'); }
function places(item) {
	return item.in.map(function(p) {
		var x = p.split(' > ');
		return { type: x[0], niche: x[1] };
	});
}
function inPlace(item, type, niche) {
	return places(item).some(function(p) {
		return (!type || p.type === type) && (!niche || p.niche === niche);
	});
}
// Every typed word has to start a word in the video's title, client, niche or extra words
function matches(item, q) {
	var hay = ' ' + plain([item.title, item.client, item.in.join(' '), item.words].join(' '));
	return plain(q).split(' ').every(function(w) {
		if (w.length > 3 && w.slice(-1) === 's') w = w.slice(0, -1);
		return hay.indexOf(' ' + w) !== -1;
	});
}
function count(type, niche) {
	return ABPORTFOLIO_ITEMS.filter(function(it) { return inPlace(it, type, niche); }).length;
}
function results() {
	return ABPORTFOLIO_ITEMS.filter(function(it) {
		return state.q ? matches(it, state.q) : inPlace(it, state.type, state.niche);
	});
}
function nichesOf(type) {
	var seen = [];
	(window.AB_TYPES || []).forEach(function(t) {
		if (type && t !== type) return;
		ABPORTFOLIO_ITEMS.forEach(function(it) {
			places(it).forEach(function(p) {
				if (p.type === t && !seen.some(function(s) { return s.niche === p.niche; })) seen.push(p);
			});
		});
	});
	return seen;
}

function render() {
	if (!gridEl) return;
	if (window.elementsReady && !elementsReady()) return;
	var list = results();
	var totalPages = Math.max(1, Math.ceil(list.length / state.pageSize));
	if (state.page > totalPages) state.page = totalPages;
	var start = (state.page - 1) * state.pageSize;

	typesEl.innerHTML = [''].concat(window.AB_TYPES || []).map(function(t) {
		var on = !state.q && state.type === t;
		return '<button type="button" class="arslanbehleem-tab" data-work-type="' + esc(t) + '" aria-pressed="' + on + '">' + (esc(t) || 'All') + ' <span>' + count(t) + '</span></button>';
	}).join('');

	nichesEl.innerHTML = nichesOf(state.type).map(function(p) {
		var on = !state.q && state.niche === p.niche;
		return '<button type="button" class="ab-niche" data-work-niche="' + esc(p.niche) + '" aria-pressed="' + on + '">' + esc(p.niche) + ' <span>' + count(state.type, p.niche) + '</span></button>';
	}).join('');

	var what = state.q ? ' for “' + state.q + '”' : state.niche ? ' in ' + state.niche : state.type ? ' in ' + state.type : '';
	countEl.textContent = list.length + (list.length === 1 ? ' video' : ' videos') + what;
	clearEl.hidden = !what;

	gridEl.innerHTML = list.slice(start, start + state.pageSize).map(function(item) {
		var id = getYouTubeId(item.href);
		var wide = item.orientation === 'horizontal';
		var niche = places(item).filter(function(p) {
			return (!state.type || p.type === state.type) && (!state.niche || p.niche === state.niche);
		})[0] || places(item)[0];
		return '<a class="arslanbehleem-workitem arslanbehleem-lightbox-link" href="' + esc(item.href) + '" data-embed-src="https://www.youtube.com/embed/' + id + '?autoplay=1&amp;rel=0&amp;playsinline=1" data-orientation="' + item.orientation + '" aria-label="Watch ' + esc(item.title) + '">' +
			'<div class="arslanbehleem-thumb"><img src="' + (item.cover ? 'images/covers/' + esc(item.cover) : 'https://i.ytimg.com/vi_webp/' + id + (wide ? '/maxresdefault' : '/sddefault')) + '.webp" data-fallback="https://i.ytimg.com/vi/' + id + '/hqdefault.jpg" alt="" loading="lazy" decoding="async"></div>' +
			'<div class="arslanbehleem-workmeta"><strong>' + esc(item.title) + '</strong><span>' + esc(niche.niche) + '</span></div></a>';
	}).join('') || '<div class="ab-empty"><p>No video for “' + esc(state.q) + '” here yet. Tell me what you need and I’ll send something close.</p><a class="arslanbehleem-btn" href="#arslanbehleem-contact">Ask for a sample</a></div>';

	$all('img[data-fallback]', gridEl).forEach(function(img) {
		img.onerror = function() {
			img.onerror = null;
			img.src = img.getAttribute('data-fallback');
		};
	});

	document.getElementById('arslanbehleem-pageinfo').textContent = 'Page ' + state.page + ' of ' + totalPages;
	prevBtn.disabled = state.page <= 1;
	nextBtn.disabled = state.page >= totalPages;
	prevBtn.parentNode.hidden = totalPages < 2;
}

var prevBtn = document.getElementById('arslanbehleem-prev');
var nextBtn = document.getElementById('arslanbehleem-next');

function scrollToWork(how) {
	var target = document.getElementById('arslanbehleem-work');
	var nav = document.querySelector('.arslanbehleem-nav');
	window.scrollTo({
		top: target.getBoundingClientRect().top + window.pageYOffset - (nav ? nav.offsetHeight : 0),
		behavior: how === 'now' ? 'auto' : 'smooth'
	});
}

// Change what is shown, and keep it in the address so a filtered view can be sent as a link:
// ?work=sports, ?work=motion-design or ?find=podcast
function show(type, niche, q) {
	state.type = type;
	state.niche = niche;
	state.q = q;
	state.page = 1;
	if (searchEl && plain(searchEl.value) !== plain(q)) searchEl.value = q;
	var query = q ? '?find=' + encodeURIComponent(q) : (niche || type) ? '?work=' + slug(niche || type) : '';
	if (window.history && history.replaceState) {
		try { history.replaceState(history.state, '', location.pathname + query); } catch (e) {}
	}
	render();
}

if (gridEl) {
	document.addEventListener('click', function(e) {
		var b = e.target.closest && e.target.closest('[data-work-type],[data-work-niche],[data-work-find]');
		if (!b) return;
		var inFinder = typesEl.contains(b) || nichesEl.contains(b);
		var key = b.hasAttribute('data-work-type') ? 'data-work-type' : b.hasAttribute('data-work-niche') ? 'data-work-niche' : 'data-work-find';
		var val = b.getAttribute(key);
		if (key === 'data-work-type') show(val, '', '');
		else if (key === 'data-work-niche') show(state.q ? '' : state.type, !state.q && state.niche === val ? '' : val, '');
		else show('', '', val);
		if (inFinder) {
			var again = (key === 'data-work-type' ? typesEl : nichesEl).querySelector('[' + key + '="' + val + '"]');
			if (again) again.focus({ preventScroll: true });
		} else {
			e.preventDefault();
			scrollToWork();
		}
	});

	searchEl.addEventListener('input', function() { show('', '', searchEl.value.trim()); });
	clearEl.addEventListener('click', function() { show('', '', ''); searchEl.focus({ preventScroll: true }); });
	prevBtn.addEventListener('click', function() { state.page--; render(); scrollToWork(); });
	nextBtn.addEventListener('click', function() { state.page++; render(); scrollToWork(); });

	(function() {
		var p = new URLSearchParams(location.search);
		var want = p.get('work'), find = p.get('find');
		if (find) state.q = searchEl.value = find;
		(window.AB_TYPES || []).forEach(function(t) { if (want === slug(t)) state.type = t; });
		if (want && !state.type) nichesOf('').forEach(function(n) { if (want === slug(n.niche)) state.niche = n.niche; });
		render();
		if (state.q || state.type || state.niche) scrollToWork('now');
	})();
}

(function() {
	var lb = document.getElementById('arslanbehleem-lightbox');
	if (window.elementsReady && !elementsReady()) return;
	if (!lb) return;
	var frame = document.getElementById('arslanbehleem-lightbox-frame');
	var closeBtn = lb.querySelector('.arslanbehleem-lightbox-close');
	var inner = lb.querySelector('.arslanbehleem-lightbox-inner');

	function openLightbox(src, orientation) {
		frame.src = src;
		lb.classList.add('open');
		document.documentElement.style.overflow = 'hidden';
		
		if (orientation === 'vertical') {
			inner.style.width = 'min(400px, 90vw)';
			inner.style.height = 'auto';
			inner.style.aspectRatio = '9 / 16';
			inner.style.maxHeight = '85vh';
		} else {
			inner.style.width = 'min(var(--container-max-width), 92vw, 142vh)';
			inner.style.height = 'auto';
			inner.style.aspectRatio = '16 / 9';
			inner.style.maxHeight = '85vh';
		}
		
		if (window.innerWidth <= 768) {
			if (orientation === 'vertical') {
				inner.style.width = 'min(350px, 95vw)';
				inner.style.maxHeight = '80vh';
			} else {
				inner.style.width = '95vw';
				inner.style.maxHeight = '80vh';
			}
		}
	}

	function closeLightbox() {
		lb.classList.remove('open');
		frame.src = '';
		document.documentElement.style.overflow = '';
		
		inner.style.width = '';
		inner.style.height = '';
		inner.style.aspectRatio = '';
		inner.style.maxHeight = '';
	}

	var root = document.getElementById('arslanbehleem-portfolio') || document;
	root.addEventListener('click', function(e) {
		var link = e.target.closest && e.target.closest('.arslanbehleem-lightbox-link');
		if (!link) return;
		if (e.metaKey || e.ctrlKey) return;
		e.preventDefault();
		
		var direct = link.getAttribute('data-src');
		var auto = link.getAttribute('data-embed-src');
		var orientation = link.getAttribute('data-orientation') || 'horizontal';
		var src = direct || auto || link.getAttribute('href');
		
		openLightbox(src, orientation);
	});

	if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
	lb.addEventListener('click', function(e) {
		if (e.target === lb) closeLightbox();
	});
	document.addEventListener('keydown', function(e) {
		if (e.key === 'Escape') closeLightbox();
	});
})();