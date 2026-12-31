/* =====================================================================
   SERVICE PAGES: edit the text here, then run: node _build/build.js
   - folder:  the address, arslanbehleem.github.io/<folder>/
   - name:    short name, used in links and as the last part of the path line
   - videos:  which videos from js/data.js to show: a type ('Ads') or
              'Type > Niche'. New videos appear by themselves on the next build.
   - price:   the same prices as the Pricing section in index.html
   ===================================================================== */

var LONG = { amount: '$20–80', unit: 'per 5 minutes of finished video', min: '20', max: '80' };
var CUSTOM = { amount: 'Custom', unit: 'quote after your brief' };
var SHORT = { amount: '$5–40', unit: 'per video, up to 60 seconds', min: '5', max: '40' };
var CHEAPER = 'Ordering several videos or working monthly gets a lower rate.';

module.exports = [
	{
		folder: 'documentary-editing',
		name: 'Documentary editing',
		title: 'Documentary Video Editor for YouTube | Arslan Behleem',
		description: 'Documentary editing for faceless YouTube channels: archive photos, maps, captions, music and sound design. $20 to $80 per 5 minutes, delivered in 3 to 7 days.',
		h1: 'Documentary video editor for YouTube',
		intro: 'I edit faceless documentaries: archive photos, maps, graphics and sound design, cut to your script and voiceover.',
		price: LONG,
		includes: ['Cuts and pacing that follow the story', 'Archive photos, B-roll and maps', 'Captions, dates and graphics', 'Color grading, music and sound effects', 'Delivery in 3–7 days'],
		videos: ['Long Form > History Documentary', 'Short Form > Documentary Shorts'],
		work: 'Documentary videos',
		faq: [
			['How much does documentary editing cost?', 'It’s $20 to $80 for every 5 minutes of finished video, so a 10 minute documentary is $40 to $160. Simple cuts sit at the low end, and maps, animation and detailed sound design at the high end. You get the exact price before I start.'],
			['How long does it take?', 'Most documentaries take 3 to 7 days. If you have a deadline, put it in your brief.'],
			['What do you need from me?', 'Your script or voiceover, the length you want, and a link to a video whose style you like.'],
			['Can you also cut Shorts from it?', 'Yes. Shorts are $5 to $40 each and take 24 to 48 hours.']
		]
	},
	{
		folder: 'podcast-editing',
		name: 'Podcast editing',
		title: 'Podcast Video Editor for YouTube, Episodes and Clips | Arslan Behleem',
		description: 'Podcast video editing for full YouTube episodes and short clips: clean audio, captions and graphics. $20 to $80 per 5 minutes, clips from $5.',
		h1: 'Podcast video editor for episodes and clips',
		intro: 'I edit full podcast episodes for YouTube, and the short captioned clips that bring people to them.',
		price: LONG,
		includes: ['Full edit: cuts, pacing and clean audio', 'B-roll, captions and graphics', 'Color grading, music and sound effects', 'Clips for Shorts, Reels and TikTok, priced per clip', 'Delivery in 3–7 days'],
		videos: ['Long Form > Podcast', 'Short Form > Podcast Clips'],
		work: 'Podcast videos',
		faq: [
			['How much does podcast editing cost?', 'Full episodes are $20 to $80 for every 5 minutes of finished video. Clips up to 60 seconds are $5 to $40 each. You get the exact price before I start.'],
			['How long does an episode take?', 'Episodes take 3 to 7 days, and clips take 24 to 48 hours.'],
			['What do you need from me?', 'A link to your camera and audio files, your logo if you have one, and an episode whose style you like.'],
			['Do you work on weekly shows?', 'Yes. ' + CHEAPER]
		]
	},
	{
		folder: 'saas-promo-videos',
		name: 'SaaS and app promos',
		title: 'SaaS Promo Videos, App Demos and Explainers | Arslan Behleem',
		description: 'Motion design for software: launch promos, app demos and explainer videos animated from your own screens and script. Delivered in 2 to 5 days.',
		h1: 'SaaS promo videos and app demos',
		intro: 'I make launch promos, app demos and explainers, animated from your own screens and script.',
		price: CUSTOM,
		includes: ['Scenes planned from your script or brief', 'Your app’s screens, animated', 'Animated text and graphics', 'Music and sound effects', 'Delivery in 2–5 days'],
		videos: ['Motion Design > SaaS And Product Launch', 'Motion Design > App Demo', 'Motion Design > Explainer'],
		work: 'SaaS and app videos',
		faq: [
			['How much does a SaaS promo video cost?', 'It depends on the length and how much has to be animated, so I quote after reading your brief. You get the exact price before I start.'],
			['How long does it take?', 'Most promos and demos take 2 to 5 days.'],
			['What do you need from me?', 'Screenshots or a screen recording of your product, your logo and colors, and a script or a few lines on what it does.'],
			['Can I get a vertical version?', 'Yes. Say in your brief where the video will run, and I’ll plan it for that size.']
		]
	},
	{
		folder: 'video-ads',
		name: 'Video ads',
		title: 'Video Ad Editor for Products, Food, Sports and Apps | Arslan Behleem',
		description: 'Video ad editing for products, food, sports, real estate and apps, with motion graphics, music and sound effects. Delivered in 2 to 5 days.',
		h1: 'Video ad editor for products, apps and brands',
		intro: 'I edit product, food, sports, real estate and app ads, plus sponsor videos for clubs and brands.',
		price: CUSTOM,
		includes: ['Scenes planned from your script or brief', 'Product shots, animated text and graphics', 'Captions for people watching on mute', 'Music and sound effects', 'Delivery in 2–5 days'],
		videos: ['Ads'],
		work: 'Video ads',
		faq: [
			['How much does a video ad cost?', 'It depends on the length and the graphics, so I quote after reading your brief. You get the exact price before I start.'],
			['How long does it take?', 'Most ads take 2 to 5 days.'],
			['What do you need from me?', 'Your footage or product photos, your logo and colors, and the offer you want people to remember.'],
			['Can I order several versions of one ad?', 'Yes. ' + CHEAPER]
		]
	},
	{
		folder: 'short-form-editing',
		name: 'Short form editing',
		title: 'Short Form Video Editor: Shorts, Reels, TikToks | Arslan Behleem',
		description: 'Short form editing for YouTube Shorts, Instagram Reels and TikTok: captions, zooms, B-roll and sound effects. $5 to $40 per video, ready in 24 to 48 hours.',
		h1: 'Short form video editor for Shorts, Reels and TikToks',
		intro: 'I turn talking head footage, podcasts and ideas into short videos with captions, sound effects and a strong opening.',
		price: SHORT,
		includes: ['An opening built to stop the scroll', 'Captions, zooms and B-roll', 'Motion graphics where they help', 'Music and sound effects', 'Delivery in 24–48 hours'],
		videos: ['Short Form'],
		work: 'Short form videos',
		faq: [
			['How much does short form editing cost?', 'It’s $5 to $40 per video, up to 60 seconds. Cuts and captions sit at the low end, and motion graphics at the high end. You get the exact price before I start.'],
			['How long does it take?', 'A short video takes 24 to 48 hours.'],
			['What do you need from me?', 'A link to your footage, and one or two videos whose style you like.'],
			['Can I order a batch every month?', 'Yes. ' + CHEAPER]
		]
	}
];
