/* =====================================================================
   ONE VIDEO CARD AND ONE CLIENT ROW
   Used by the page (js/script.js, js/clients.js) and by _build/build.js, so what is
   drawn in the browser and what is written into the HTML are the same.
   ===================================================================== */

(function (root) {
	function esc(s) {
		return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
			return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
		});
	}

	function youTubeId(url) {
		var m = url.match(/(?:[?&]v=|\/shorts\/|youtu\.be\/)([^?&#\/]+)/);
		return m ? m[1] : null;
	}

	// 'Ads > Food And Drink' -> 'food and drink ad', 'Short Form > Talking Head' -> 'talking head video'
	function kind(place) {
		var x = place.split(' > ');
		var niche = x[1].split(' ').map(function (w) { return w === 'SaaS' ? w : w.toLowerCase(); }).join(' ');
		if (x[0] === 'Ads') return niche + ' ad';
		if (/(shorts|clips)$/.test(niche)) return niche.slice(0, -1);
		return niche + ' video';
	}

	// place: the 'Type > Niche' to name under the title; more: extra class
	root.abVideoCard = function (item, place, more) {
		var id = youTubeId(item.href);
		var file = item.orientation === 'horizontal' ? '/maxresdefault' : '/sddefault';
		return '<a class="arslanbehleem-workitem arslanbehleem-lightbox-link' + (more ? ' ' + more : '') + '" href="' + esc(item.href) + '" data-embed-src="https://www.youtube.com/embed/' + id + '?autoplay=1&amp;rel=0&amp;playsinline=1" data-orientation="' + item.orientation + '" aria-label="Watch ' + esc(item.title) + '">' +
			'<div class="arslanbehleem-thumb"><img src="https://i.ytimg.com/vi_webp/' + id + file + '.webp" onerror="this.onerror=null;this.src=\'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg\'" alt="' + esc(item.title + ', ' + kind(place)) + '" loading="lazy" decoding="async"></div>' +
			'<div class="arslanbehleem-workmeta"><strong>' + esc(item.title) + '</strong><span>' + esc(place.split(' > ')[1]) + '</span></div></a>';
	};

	root.abClientRow = function (c, hasWork) {
		return '<li class="ab-client"><div><strong>' + esc(c.name) + '</strong><span>' + esc(c.type) + '</span></div>' +
			(hasWork ? '<a href="?find=' + encodeURIComponent(c.name) + '" data-work-find="' + esc(c.name) + '" aria-label="See work for ' + esc(c.name) + '">See work</a>' : '') + '</li>';
	};
})(typeof window === 'undefined' ? globalThis : window);
