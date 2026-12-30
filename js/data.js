/* =====================================================================
   SITE CONTENT: edit this file to add videos and clients.
   (js/script.js and js/clients.js only contain the logic.)
   ===================================================================== */

/* ---------------------------------------------------------------------
   VIDEOS
   One line per video. "All" shows them in this order.
   - title:       short card title
   - href:        YouTube link: /shorts/ID, watch?v=ID or youtu.be/ID.
                  Leave '' until the video is uploaded: it stays hidden.
   - orientation: 'vertical' for Shorts/Reels, 'horizontal' for 16:9
   - cover:       optional own cover: file name in images/covers, without .webp.
                  Without it the card shows the YouTube thumbnail.
   - in:          where people find it, as 'Type > Niche'. Same names as the
                  folders in E:\Claude\Work\Portfolio. A video can be in more
                  than one. New niches appear on the page by themselves.
   - client:      client name as written in AB_CLIENTS, or ''
   - words:       extra words people may search for
   --------------------------------------------------------------------- */
var ABPORTFOLIO_ITEMS = [
	{ title:'The Ponzi Coupon', href:'https://www.youtube.com/watch?v=xjMIAKCRpVw', orientation:'horizontal', cover:'the-ponzi-coupon', in:['Long Form > History Documentary'], client:'', words:'faceless youtube documentary history true crime archive maps finance' },
	{ title:'Token Fabric Launch Promo', href:'https://www.youtube.com/watch?v=wMyaErob5z8', orientation:'horizontal', cover:'token-fabric', in:['Motion Design > SaaS And Product Launch'], client:'Token Fabric', words:'crypto nft web3 software app animation startup' },
	{ title:'Nature Gran Cereals', href:'https://www.youtube.com/shorts/2Y9zhGOU8_U', orientation:'vertical', cover:'nature-gran-cereals', in:['Ads > Food And Drink','Ads > Product'], client:'Nature Gran', words:'snack breakfast packaging ecommerce' },
	{ title:'Stanley Meyer Story', href:'https://www.youtube.com/shorts/wJQNGpn_87E', orientation:'vertical', in:['Short Form > Documentary Shorts'], client:'', words:'history mystery inventor faceless explainer story car' },
	{ title:'Almost 30 Podcast', href:'https://www.youtube.com/watch?v=Upi7iUfl3R8', orientation:'horizontal', in:['Long Form > Podcast'], client:'Almost 30', words:'interview full episode youtube wellness health' },
	{ title:'ReelRise App Showcase', href:'https://www.youtube.com/shorts/c2bVSSn38AU', orientation:'vertical', in:['Ads > Apps And Services','Motion Design > App Demo'], client:'ReelRise', words:'mobile software ai ugc promo' },
	{ title:'Baxtel Data Center Podcast', href:'https://www.youtube.com/watch?v=D1j5mM9kSPs', orientation:'horizontal', in:['Long Form > Podcast'], client:'Baxtel', words:'interview episode youtube tech data center business' },
	{ title:'Senda Athletics', href:'https://www.youtube.com/shorts/y4I0nt2Xzk4', orientation:'vertical', cover:'senda-athletics', in:['Ads > Sports','Ads > Product'], client:'Senda Athletics', words:'football soccer futsal ball shoes ecommerce' },
	{ title:'Funnel Breakdown', href:'https://www.youtube.com/shorts/zT6SRGPZ8A4', orientation:'vertical', cover:'ideal-clients', in:['Short Form > Talking Head'], client:'', words:'business marketing sales coach reel captions' },
	{ title:'Nosh App Tutorial', href:'https://www.youtube.com/watch?v=mzoV1G636Pw', orientation:'horizontal', cover:'nosh-app', in:['Motion Design > App Demo','Motion Design > Explainer'], client:'NoshForGood', words:'software how to walkthrough animation food' },
	{ title:'Ushuaia Pro 01', href:'https://www.youtube.com/shorts/_6oWPU3cExA', orientation:'vertical', cover:'ushuaia-pro-01', in:['Ads > Sports','Ads > Product'], client:'Senda Athletics', words:'football soccer futsal shoes sneakers ecommerce' },
	{ title:'Anxiety Attacks', href:'https://www.youtube.com/shorts/uPZapV5z8H4', orientation:'vertical', in:['Short Form > Talking Head'], client:'', words:'health mental education faith captions reel' },
	{ title:'Spotify Growth 01', href:'https://www.youtube.com/shorts/2xK8lbvzpFg', orientation:'vertical', in:['Ads > Apps And Services'], client:'Pitch-us', words:'music artist marketing ugc talking head' },
	{ title:'Content Strategy', href:'https://www.youtube.com/shorts/IZEB2PcZ2b0', orientation:'vertical', cover:'content-strategy', in:['Short Form > Motion Shorts'], client:'', words:'animation motion graphics social media marketing campaign' },
	{ title:'Nature Gran Bars', href:'https://www.youtube.com/shorts/Sc2ZdJJU1fk', orientation:'vertical', cover:'nature-gran-bars', in:['Ads > Food And Drink','Ads > Product'], client:'Nature Gran', words:'snack granola packaging ecommerce' },
	{ title:'Lucas Talking Head', href:'https://www.youtube.com/shorts/RzDe6kE7W88', orientation:'vertical', cover:'lucas', in:['Short Form > Talking Head','Ads > Real Estate'], client:'', words:'realtor property agent homes captions' },
	{ title:'La Delizia Sponsor', href:'https://www.youtube.com/shorts/tjMK_xqF28g', orientation:'vertical', in:['Ads > Sports'], client:'Longobarda Futsal Club', words:'club football restaurant food partner' },
	{ title:'AI Avatar Explainer', href:'https://www.youtube.com/shorts/13jM3seq_kA', orientation:'vertical', cover:'ai-avatar', in:['Short Form > Talking Head'], client:'', words:'ai ugc business customers captions' },
	{ title:'Ushuaia Pro 02', href:'https://www.youtube.com/shorts/UbQEUCvTZ8Y', orientation:'vertical', cover:'ushuaia-pro-02', in:['Ads > Sports','Ads > Product'], client:'Senda Athletics', words:'football soccer futsal shoes unboxing ecommerce' },
	{ title:'Dream Life', href:'https://www.youtube.com/shorts/_BwV7NuIXRQ', orientation:'vertical', in:['Short Form > Talking Head'], client:'', words:'money personal brand motivation creator captions' },
	{ title:'Modern Entertainment', href:'https://www.youtube.com/shorts/rPvHG42F9d8', orientation:'vertical', in:['Ads > Product'], client:'Modern Entertainments', words:'electronics home cinema tv audio' },
	{ title:'Spotify Growth 02', href:'https://www.youtube.com/shorts/EdTlscQshlo', orientation:'vertical', in:['Ads > Apps And Services'], client:'Pitch-us', words:'music artist marketing ugc talking head' },
	{ title:'Shaz Ramlee Ambassador', href:'https://www.youtube.com/shorts/jV3AEdgwRso', orientation:'vertical', cover:'shaz-ramlee-ambassador', in:['Ads > Sports'], client:'Senda Athletics', words:'player football futsal athlete' },
	{ title:'Imaginary Number', href:'https://www.youtube.com/shorts/Kmb2sLc60n8', orientation:'vertical', in:['Short Form > Talking Head'], client:'', words:'education personal brand creator captions' },
	{ title:'UCI Sponsor', href:'https://www.youtube.com/shorts/BAwgV7QQq4M', orientation:'vertical', in:['Ads > Sports'], client:'Longobarda Futsal Club', words:'club football furniture partner' },
	{ title:'Fake Courage', href:'https://www.youtube.com/shorts/74URqlLzjNo', orientation:'vertical', in:['Short Form > Talking Head'], client:'', words:'motivation personal brand creator captions' },
	{ title:'Etna & Senda Sponsor', href:'https://www.youtube.com/shorts/IrObJBmdwxg', orientation:'vertical', cover:'etna-senda-sponsor', in:['Ads > Sports'], client:'Longobarda Futsal Club', words:'club football shoes partner' },
	{ title:'Spotify Growth 03', href:'https://www.youtube.com/shorts/h5RNyXS0Co8', orientation:'vertical', cover:'spotify-growth', in:['Ads > Apps And Services'], client:'Pitch-us', words:'music artist marketing ugc talking head' },
	{ title:'Burnt Out', href:'https://www.youtube.com/shorts/GDAYxyMicEY', orientation:'vertical', in:['Short Form > Talking Head'], client:'', words:'productivity time personal brand creator captions' },
	{ title:'Ushuaia Pro 03', href:'https://www.youtube.com/shorts/Yr35QW_fFTE', orientation:'vertical', cover:'ushuaia-pro-03', in:['Ads > Sports','Ads > Product'], client:'Senda Athletics', words:'football soccer futsal shoes ecommerce' },
	{ title:'Spotify Growth 04', href:'https://www.youtube.com/shorts/d2vdGKjyYKs', orientation:'vertical', in:['Ads > Apps And Services'], client:'Pitch-us', words:'music artist marketing ugc talking head' },
	/* Ready, waiting for an unlisted YouTube link: paste it in href and the video appears. */
	{ title:'McDonald’s x Qasim Shopping', href:'https://www.youtube.com/watch?v=TUxCbxEuSyg', orientation:'horizontal', cover:'mcdonalds-x-qasim-shopping', in:['Motion Design > Logo And Titles'], client:'McDonald’s', words:'logo animation intro coming soon food promo' },
	{ title:'Codexa Category', href:'https://www.youtube.com/shorts/8iI3W70SPik', orientation:'vertical', cover:'codexa-category', in:['Short Form > Talking Head'], client:'Codexa', words:'business founder software tech captions motion graphics reel' },
	{ title:'Codexa Linkedin', href:'https://www.youtube.com/shorts/8Fh8hBRG6fg', orientation:'vertical', cover:'codexa-linkedin', in:['Short Form > Talking Head'], client:'Codexa', words:'business founder software tech social captions motion graphics reel' },
	{ title:'Codexa Losing Money', href:'https://www.youtube.com/shorts/0RCXZnekMUI', orientation:'vertical', cover:'codexa-losing-money', in:['Short Form > Talking Head'], client:'Codexa', words:'business founder software tech captions motion graphics reel' },
	{ title:'Codexa Scale', href:'https://www.youtube.com/shorts/ccXLL8YG9XU', orientation:'vertical', cover:'codexa-scale', in:['Short Form > Talking Head'], client:'Codexa', words:'business founder software tech captions motion graphics reel' },
	{ title:'Cire Homes Turnaround', href:'https://www.youtube.com/shorts/G-aqOMDtfYQ', orientation:'vertical', cover:'cire-homes-turnaround', in:['Ads > Real Estate'], client:'Cire Homes', words:'rental property airbnb remodeling homes agent' },
	{ title:'Cire Homes Remodeling', href:'https://www.youtube.com/shorts/ZrVqR2Hqfdo', orientation:'vertical', cover:'cire-homes-remodeling', in:['Ads > Real Estate'], client:'Cire Homes', words:'rental property airbnb value add remodel homes agent' },
	{ title:'TenderIQ Launch Reel', href:'https://www.youtube.com/shorts/xCal5ajoXnc', orientation:'vertical', cover:'tenderiq', in:['Motion Design > SaaS And Product Launch'], client:'TenderIQ', words:'software ai app startup animation tender bid' },
	{ title:'Mental Health Podcast Reel', href:'https://www.youtube.com/shorts/sUHfn02gXzQ', orientation:'vertical', cover:'mental-health-podcast', in:['Short Form > Podcast Clips'], client:'', words:'podcast clip interview captions men trauma' },
	{ title:'Nutrition Talking Head', href:'', orientation:'horizontal', cover:'autumn-bates', in:['Long Form > Talking Head'], client:'', words:'health education food youtube expert graphics' }
];

/* The four types, in the order the page shows them. */
var AB_TYPES = ['Long Form', 'Motion Design', 'Ads', 'Short Form'];

/* ---------------------------------------------------------------------
   CLIENTS, best known first. The page keeps this order.
   - name: client / brand name
   - type: what they are, a few words
   Clients with videos above get a "See work" link by themselves.
   --------------------------------------------------------------------- */
var AB_CLIENTS = [
	{ name:'McDonald’s', type:'Promo with Qasim Shopping & Food Arena' },
	{ name:'Almost 30', type:'Wellness podcast' },
	{ name:'Jeanniey Walden', type:'TV host and marketing executive' },
	{ name:'Senda Athletics', type:'Football and futsal brand' },
	{ name:'ReelRise', type:'AI app for video creators' },
	{ name:'Nature Gran', type:'Granola and cereal brand' },
	{ name:'Longobarda Futsal Club', type:'Futsal club, Italy' },
	{ name:'Token Fabric', type:'No-code NFT launchpad' },
	{ name:'TenderIQ', type:'AI tool for bid teams' },
	{ name:'Codexa', type:'Technology company, Canada' },
	{ name:'Cire Homes', type:'Short-term rental management, Atlanta' },
	{ name:'Baxtel', type:'Data center platform and podcast' },
	{ name:'NoshForGood', type:'Food app' },
	{ name:'Pitch-us', type:'Spotify marketing for artists' },
	{ name:'Modern Entertainments', type:'Entertainment brand' },
	{ name:'Quality First Turf', type:'Turf company' },
	{ name:'omarqudmanii', type:'Creator' },
	{ name:'AB Auto Repair', type:'Auto repair shop' },
	{ name:'Dania Gardania’s Flower Market', type:'Flower market' }
];
