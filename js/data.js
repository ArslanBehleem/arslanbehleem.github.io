/* =====================================================================
   SITE CONTENT: edit this file to add videos and clients.
   (js/script.js and js/clients.js only contain the logic.)
   ===================================================================== */

/* ---------------------------------------------------------------------
   PORTFOLIO VIDEOS
   One line per video, shown in the Portfolio tabs in this order.
   - tag:         'Short-form', 'Ads', 'Motion' or 'YouTube' (which tab)
   - title:       short card title
   - href:        YouTube link: /shorts/ID, watch?v=ID or youtu.be/ID
   - orientation: 'vertical' for Shorts/Reels, 'horizontal' for 16:9
   --------------------------------------------------------------------- */
var ABPORTFOLIO_ITEMS = [
	{ tag:'Short-form', title:'Funnel Breakdown', href:'https://www.youtube.com/shorts/zT6SRGPZ8A4', orientation:'vertical' },
	{ tag:'Short-form', title:'Anxiety Attacks', href:'https://www.youtube.com/shorts/uPZapV5z8H4', orientation:'vertical' },
	{ tag:'Short-form', title:'Spotify Growth 01', href:'https://www.youtube.com/shorts/2xK8lbvzpFg', orientation:'vertical' },
	{ tag:'Short-form', title:'Spotify Growth 02', href:'https://www.youtube.com/shorts/EdTlscQshlo', orientation:'vertical' },
	{ tag:'Short-form', title:'Spotify Growth 03', href:'https://www.youtube.com/shorts/h5RNyXS0Co8', orientation:'vertical' },
	{ tag:'Short-form', title:'Spotify Growth 04', href:'https://www.youtube.com/shorts/d2vdGKjyYKs', orientation:'vertical' },
	{ tag:'Short-form', title:'AI Avatar Explainer', href:'https://www.youtube.com/shorts/13jM3seq_kA', orientation:'vertical' },
	{ tag:'Short-form', title:'Lucas Talking Head', href:'https://www.youtube.com/shorts/RzDe6kE7W88', orientation:'vertical' },
	{ tag:'Short-form', title:'Stanley Meyer Story', href:'https://www.youtube.com/shorts/wJQNGpn_87E', orientation:'vertical' },
	{ tag:'Short-form', title:'Dream Life', href:'https://www.youtube.com/shorts/_BwV7NuIXRQ', orientation:'vertical' },
	{ tag:'Short-form', title:'Imaginary Number', href:'https://www.youtube.com/shorts/Kmb2sLc60n8', orientation:'vertical' },
	{ tag:'Short-form', title:'Fake Courage', href:'https://www.youtube.com/shorts/74URqlLzjNo', orientation:'vertical' },
	{ tag:'Short-form', title:'Burnt Out', href:'https://www.youtube.com/shorts/GDAYxyMicEY', orientation:'vertical' },
	
	{ tag:'Ads', title:'ReelRise App Showcase', href:'https://www.youtube.com/shorts/c2bVSSn38AU', orientation:'vertical' },
	{ tag:'Ads', title:'Ushuaia Pro 01', href:'https://www.youtube.com/shorts/_6oWPU3cExA', orientation:'vertical' },
	{ tag:'Ads', title:'Senda Athletics', href:'https://www.youtube.com/shorts/y4I0nt2Xzk4', orientation:'vertical' },
	{ tag:'Ads', title:'Ushuaia Pro 02', href:'https://www.youtube.com/shorts/UbQEUCvTZ8Y', orientation:'vertical' },
	{ tag:'Ads', title:'Ushuaia Pro 03', href:'https://www.youtube.com/shorts/Yr35QW_fFTE', orientation:'vertical' },
	{ tag:'Ads', title:'Modern Entertainment', href:'https://www.youtube.com/shorts/rPvHG42F9d8', orientation:'vertical' },
	{ tag:'Ads', title:'Shaz Ramlee Ambassador', href:'https://www.youtube.com/shorts/jV3AEdgwRso', orientation:'vertical' },
	{ tag:'Ads', title:'La Delizia Sponsor', href:'https://www.youtube.com/shorts/tjMK_xqF28g', orientation:'vertical' },
	{ tag:'Ads', title:'UCI Sponsor', href:'https://www.youtube.com/shorts/BAwgV7QQq4M', orientation:'vertical' },
	{ tag:'Ads', title:'Etna & Senda Sponsor', href:'https://www.youtube.com/shorts/IrObJBmdwxg', orientation:'vertical' },
	{ tag:'Ads', title:'Nature Gran Bars', href:'https://www.youtube.com/shorts/Sc2ZdJJU1fk', orientation:'vertical' },
	{ tag:'Ads', title:'Nature Gran Cereals', href:'https://www.youtube.com/shorts/2Y9zhGOU8_U', orientation:'vertical' },
	
	{ tag:'Motion', title:'Content Strategy', href:'https://www.youtube.com/shorts/IZEB2PcZ2b0', orientation:'vertical' },
	{ tag:'Motion', title:'Token Fabric Launch Promo', href:'https://www.youtube.com/watch?v=wMyaErob5z8', orientation:'horizontal' },
	{ tag:'Motion', title:'Nosh App Tutorial', href:'https://www.youtube.com/watch?v=mzoV1G636Pw', orientation:'horizontal' },
	
	{ tag:'YouTube', title:'Almost 30 Podcast', href:'https://www.youtube.com/watch?v=Upi7iUfl3R8', orientation:'horizontal' }
];

/* ---------------------------------------------------------------------
   CLIENT SPOTLIGHT
   To add a client, copy one block in AB_CLIENTS and change it.
   Only "name" is required; leave any other field as '' to hide it.
   - name:     client / brand name
   - type:     what kind of business, e.g. 'Futsal club'
   - location: city / country, e.g. 'Italy'
   - link:     their website or social page (adds a "Visit" link)
   - logo:     image URL of their logo; if empty, their initials are shown
   - color:    brand color for the initials and panel, e.g. '#E63946'
   - about:    one or two sentences about the client (who they are)
   - quote:    their testimonial, word for word (shown only if filled in)
   - author:   who said it, e.g. 'Marco R., Club Manager'
   --------------------------------------------------------------------- */
var AB_CLIENTS = [
	{
		name: 'Longobarda Futsal Club',
		type: 'Futsal club',
		location: 'Italy',
		link: '',
		logo: '',
		color: '#E63946',
		about: 'An Italian futsal club backed by local businesses, sponsors and brand ambassadors who support the team on and off the court.',
		quote: '',
		author: ''
	},
	{
		name: 'Ushuaia Pro',
		type: 'Sports brand',
		location: '',
		link: '',
		logo: '',
		color: '#7AB8FF',
		about: 'A sports brand selling performance footwear and gear to active, everyday athletes.',
		quote: '',
		author: ''
	},
	{
		name: 'Nature Gran',
		type: 'Food brand',
		location: '',
		link: '',
		logo: '',
		color: '#F4A261',
		about: 'A healthy snack brand making granola bars and cereals from oats, seeds and nuts.',
		quote: '',
		author: ''
	}
];
