/* =====================================================================
   BUILD: run "node _build/build.js" after changing js/data.js,
   _build/services.js or any ?v= number in index.html. It writes:
   - the video and client lists inside index.html
   - the service pages (documentary-editing/ and so on)
   - sitemap.xml
   ===================================================================== */

var fs = require('fs'), path = require('path'), vm = require('vm');
var git = require('child_process').spawnSync;
var SITE = 'https://arslanbehleem.github.io/';
var ROOT = path.join(__dirname, '..');
var PAGE_SIZE = 8;   // same as pageSize in js/script.js

function read(f) { return fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/\r\n/g, '\n'); }
function write(f, text) {
	var file = path.join(ROOT, f);
	if (fs.existsSync(file) && read(f) === text) return;
	fs.mkdirSync(path.dirname(file), { recursive: true });
	fs.writeFileSync(file, text);
	console.log('wrote ' + f);
}
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function fill(html, name, text) {
	var parts = html.split(new RegExp('(<!-- ' + name + ':(?:start|end) -->)'));
	if (parts.length !== 5) throw new Error('index.html needs one ' + name + ':start and one ' + name + ':end');
	parts[2] = text;
	return parts.join('');
}

var data = vm.createContext({});
vm.runInContext(read('js/data.js') + read('js/card.js'), data);
var services = require('./services.js');
var videos = data.ABPORTFOLIO_ITEMS.filter(function (v) { return v.href; });

/* ---------- Home page: every video and client in the HTML ---------- */
var home = read('index.html');
home = fill(home, 'videos', '\n' + videos.map(function (v, i) {
	return data.abVideoCard(v, v.in[0], i < PAGE_SIZE ? '' : 'ab-more');
}).join('\n') + '\n');
home = fill(home, 'clients', '\n' + data.AB_CLIENTS.map(function (c) {
	return data.abClientRow(c, videos.some(function (v) { return v.client === c.name; }));
}).join('\n') + '\n');
write('index.html', home);

function version(file) {
	var m = home.match(new RegExp(file.replace('.', '\\.') + '\\?v=\\d+'));
	if (!m) throw new Error(file + ' has no ?v= number in index.html');
	return '/' + m[0];
}
write('404.html', read('404.html').replace(/\/css\/style\.css\?v=\d+/, version('css/style.css')));

/* ---------- Service pages ---------- */
// Parts that are the same as on the home page are taken from it
function part(from, to) {
	var a = home.indexOf(from), b = home.indexOf(to, a);
	if (a < 0 || b < 0) throw new Error('index.html: could not find ' + (a < 0 ? from : to));
	return home.slice(a, b + to.length).replace(/href="#/g, 'href="/#').replace(/src="images\//g, 'src="/images/');
}
var icons = part('<link rel="icon"', 'site.webmanifest">');
var space = part('<div class="ab-space"', '</div></div>');
var nav = part('<nav class="arslanbehleem-nav', '</nav>');
var footer = part('<footer', '</footer>');
var fab = part('<div class="arslanbehleem-fab">', '</div>');
var popup = part('<div class="arslanbehleem-lightbox"', '</iframe>\n            </div>\n        </div>');
var cut = part('<div class="arslanbehleem-hero-bg"', '</div>');
var image = home.match(/<meta property="og:image" content="([^"]+)"/)[1];

services.forEach(function (s) {
	var url = SITE + s.folder + '/';
	var cards = [];
	videos.forEach(function (v) {
		var place = v.in.filter(function (p) {
			return s.videos.some(function (w) { return p === w || p.indexOf(w + ' > ') === 0; });
		})[0];
		if (place) cards.push(data.abVideoCard(v, place));
	});
	if (!cards.length) throw new Error(s.folder + ' has no videos');

	var offer = { '@type': 'Offer', priceCurrency: 'USD', url: url };
	if (s.price.min) offer.priceSpecification = { '@type': 'PriceSpecification', minPrice: s.price.min, maxPrice: s.price.max, priceCurrency: 'USD', description: s.price.unit };
	var schema = { '@context': 'https://schema.org', '@graph': [
		{ '@type': 'Service', '@id': url + '#service', name: s.name, serviceType: s.name, description: s.description, url: url, areaServed: 'Worldwide', provider: { '@type': 'ProfessionalService', '@id': SITE + '#service', name: 'Arslan Behleem – Video Editing', url: SITE }, offers: s.price.min ? offer : undefined },
		{ '@type': 'BreadcrumbList', itemListElement: [
			{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
			{ '@type': 'ListItem', position: 2, name: s.name, item: url }
		] }
	] };

	write(s.folder + '/index.html', `<!DOCTYPE html>
<html lang="en-US">
<!-- Written by _build/build.js. Change the text in _build/services.js, not here. -->

<head>
    <meta charset="UTF-8">
    <title>${esc(s.title)}</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
    <meta name="description" content="${esc(s.description)}">
    <meta name="author" content="Arslan Behleem">
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
    <meta name="theme-color" content="#0A1226">
    <link rel="canonical" href="${url}">
    <link rel="preconnect" href="https://i.ytimg.com">
    ${icons}
    <script type="application/ld+json">
${JSON.stringify(schema, null, 2).replace(/</g, '\\u003c')}
    </script>
    <link rel="preload" href="/fonts/rubik.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="stylesheet" href="${version('css/style.css')}">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="Arslan Behleem">
    <meta property="og:title" content="${esc(s.title)}">
    <meta property="og:description" content="${esc(s.description)}">
    <meta property="og:url" content="${url}">
    <meta property="og:image" content="${image}">
    <meta name="twitter:card" content="summary_large_image">
</head>

<body>
    ${space}

    <div id="arslanbehleem-portfolio" class="arslanbehleem-wrap">
        ${nav}

        <main id="arslanbehleem-main">

        <section class="arslanbehleem-hero ab-sky ab-pagehero">
            ${cut}
            <div class="arslanbehleem-container arslanbehleem-hero-grid">
                <div>
                    <nav class="ab-crumb" aria-label="Breadcrumb"><a href="/">Home</a> / <span aria-current="page">${esc(s.name)}</span></nav>
                    <h1 class="arslanbehleem-h1">${esc(s.h1)}</h1>
                    <p class="arslanbehleem-sub">${esc(s.intro)}</p>
                    <div class="arslanbehleem-cta-row">
                        <a class="arslanbehleem-btn arslanbehleem-btn--primary" href="#work">See the videos</a>
                    </div>
                </div>
                <div class="arslanbehleem-price">
                    <h2>Price</h2>
                    <div class="arslanbehleem-price-amount">${esc(s.price.amount)}</div>
                    <div class="ab-unit">${esc(s.price.unit)}</div>
                    <ul class="arslanbehleem-price-list">
${s.includes.map(function (x) { return '                        <li>' + esc(x) + '</li>'; }).join('\n')}
                    </ul>
                </div>
            </div>
        </section>

        <section id="work" class="arslanbehleem-sec ab-dark ab-pagework">
            <div class="arslanbehleem-container">
                <h2>${esc(s.work)}</h2>
                <div class="arslanbehleem-workgrid">
${cards.join('\n')}
                </div>
            </div>
        </section>

        <section class="arslanbehleem-sec ab-dark ab-mid">
            <div class="arslanbehleem-container">
                <h2>Common questions</h2>
                <div class="ab-faq">
${s.faq.map(function (q) { return '                    <div><h3>' + esc(q[0]) + '</h3><p>' + esc(q[1]) + '</p></div>'; }).join('\n')}
                </div>
            </div>
        </section>

        <section id="arslanbehleem-contact" class="arslanbehleem-sec ab-dark">
            <div class="arslanbehleem-container">
                <h2>Tell me about your video</h2>
                <p class="arslanbehleem-lead">Send your footage link, channel or idea and get a quote within hours.</p>
                <div class="arslanbehleem-cta-row">
                    <a class="arslanbehleem-btn arslanbehleem-btn--primary" target="_blank" rel="noreferrer" href="https://wa.link/8ils9e">Message on WhatsApp</a>
                    <a class="arslanbehleem-btn" href="/#arslanbehleem-contact">Fill in a quick brief</a>
                </div>
                <h3 class="ab-others-title">Other services</h3>
                <div class="ab-others">
${services.filter(function (o) { return o !== s; }).map(function (o) { return '                    <a href="/' + o.folder + '/">' + esc(o.name) + '</a>'; }).join('\n')}
                    <a href="/#arslanbehleem-work">All videos</a>
                </div>
            </div>
        </section>

        </main>

        ${footer}

        ${fab}

        ${popup}
        <span id="aria-pagination" style="display:none;"></span>

        <script src="${version('js/clients.js')}" defer></script>
        <script src="${version('js/script.js')}" defer></script>
        <script src="${version('js/motion.js')}" defer></script>
    </div>
</body>

</html>
`);
});

/* ---------- Sitemap: a page changed since the last commit gets today's date ---------- */
function changed(file) {
	var run = function (args) { return git('git', args, { cwd: ROOT, encoding: 'utf8' }).stdout.trim(); };
	var d = new Date();
	var today = [d.getFullYear(), ('0' + (d.getMonth() + 1)).slice(-2), ('0' + d.getDate()).slice(-2)].join('-');
	return run(['status', '--porcelain', '--', file]) ? today : run(['log', '-1', '--format=%cs', '--', file]) || today;
}
write('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
	[''].concat(services.map(function (s) { return s.folder + '/'; })).map(function (p) {
		return '  <url>\n    <loc>' + SITE + p + '</loc>\n    <lastmod>' + changed(p + 'index.html') + '</lastmod>\n  </url>\n';
	}).join('') + '</urlset>\n');
console.log(videos.length + ' videos, ' + data.AB_CLIENTS.length + ' clients, ' + services.length + ' service pages');
