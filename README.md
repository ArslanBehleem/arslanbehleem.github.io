# Arslan Behleem – Video Editor Portfolio

Live site: https://arslanbehleem.github.io/

Portfolio of Arslan Behleem, freelance video editor and motion designer: documentaries, podcasts, ads, Shorts, Reels, TikToks and app launch promos.

## Features
- Showreel at the top; videos open in a popup
- Work finder: filter by type (Long Form, Motion Design, Ads, Short Form) and niche, or search
- Client list with a "See work" link for clients whose videos are on the site, reviews, pricing
- Quick project brief that opens WhatsApp with the message ready
- A full page for each service, linked from the home page overview
- Mobile-first layout, static files only (GitHub Pages)

## Editing content
- Videos and clients: `js/data.js` (`ABPORTFOLIO_ITEMS`, `AB_CLIENTS`)
- Page text: `index.html`
- Service pages (documentary, podcast, SaaS and app promos, video ads, short form): `_build/services.js`
- **After changing any of these, run `node _build/build.js`.** It writes the video and client lists into `index.html`, builds the service pages and updates `sitemap.xml`. Don't edit those parts by hand.
- Styles: `css/style.css`
- After changing a CSS/JS file, bump its `?v=` number in `index.html` so browsers load the new version, then run the build: it copies the number to the other pages.

## Contact
- Showreel: https://www.youtube.com/watch?v=U1FgY6qICsE
- Behance: https://www.behance.net/ArslanBehleem
- WhatsApp: https://wa.link/8ils9e
