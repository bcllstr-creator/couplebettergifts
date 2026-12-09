// Builds Pinterest list pins (1000 x 1500), one per buying guide. Every row comes from the
// guide text or the catalog; budget labels are the catalog's planning tiers, not live prices.
// Run: node social/build-pins.mjs, then render each HTML file with headless Edge (see PINTEREST.md).
import {writeFileSync, mkdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const dist = path.resolve(here, '../dist');
const out = path.join(here, 'html');
mkdirSync(out, {recursive: true});
const file = p => encodeURI('file:///' + path.join(dist, p).replace(/\\/g, '/'));

export const pins = [
  {
    id: 'p-gamer-budget', guide: 'gaming-gifts.html', photo: 'guide-gaming.jpg', kicker: 'For a gamer',
    title: 'Gifts for a gamer at every budget',
    rows: [['Up to $25', 'Controller thumb grips'], ['Up to $50', 'Gaming controller'], ['Up to $100', 'Gaming headset'], ['Up to $200', 'Mechanical gaming keyboard']],
    note: 'Check what system they play on before you order.'
  },
  {
    id: 'p-reader-gifts', guide: 'reading-gifts.html', photo: 'guide-reading.jpg', kicker: 'For a reader',
    title: 'Gift ideas for a book lover',
    rows: [['Up to $25', 'Rechargeable reading light'], ['Up to $25', 'Reading journal'], ['Up to $25', 'Fantasy bookmark set'], ['Up to $50', 'Collectible hardcover of a favorite']],
    note: 'Confirm the edition, and whether they already own it.'
  },
  {
    id: 'p-dnd-gifts', guide: 'tabletop-gifts.html', photo: 'guide-tabletop.jpg', kicker: 'For a D&D player',
    title: 'D&D gifts for a player or game master',
    rows: [['Up to $25', 'Polyhedral dice set'], ['Up to $25', 'Drawstring dice bag'], ['Up to $50', 'Folding dice tray'], ['Up to $100', 'Metal polyhedral dice']],
    note: 'Metal dice need a lined tray. Check the numbers are readable.'
  },
  {
    id: 'p-under-25', guide: 'gifts-under-25.html', photo: 'guide-under25.jpg', kicker: 'By budget',
    title: 'Good gifts under $25',
    rows: [['Use up', 'Favorite coffee, tea, or hot sauce'], ['Upgrade', 'A better pen, phone stand, or cozy socks'], ['Read', 'A paperback by an author they love']],
    note: 'Set the limit for the total, including shipping and a card.'
  },
  {
    id: 'p-last-minute', guide: 'last-minute-gifts.html', photo: 'guide-lastminute.jpg', kicker: 'Last minute',
    title: 'Last-minute gift? Pick how it gets there first',
    rows: [['Hours left', 'A local store, bakery, florist, or bookshop'], ['One day', 'Same-day pickup from a nearby store'], ['Any time', 'Tickets, a class, or an e-book'], ['Any time', 'A plan you make, with a real date']],
    note: 'Print a digital gift and put it in a card.'
  },
  {
    id: 'p-has-everything', guide: 'has-everything-gifts.html', photo: 'guide-everything.jpg', kicker: 'Has everything',
    title: 'Gifts for someone who has everything',
    rows: [['01', 'An experience, with a date on the calendar'], ['02', 'Something they will use up'], ['03', 'An upgrade to what they use most'], ['04', 'Something only you can give']],
    note: 'Skip anything that just adds to their shelves.'
  },
  {
    id: 'p-holiday-budget', guide: 'holiday-gift-planning.html', photo: 'guide-holiday.jpg', kicker: 'Holidays',
    title: 'How to plan holiday gifts on a budget',
    rows: [['01', 'Set one total, including wrapping and shipping'], ['02', 'Give each person a share of it'], ['03', 'Keep every idea in one list'], ['04', 'Write an order-by date for each gift']],
    note: 'Order early. Shipping slows down in December.'
  },
  {
    id: 'p-personalized', guide: 'personalized-gifts.html', photo: 'guide-personalized.jpg', kicker: 'Personalized',
    title: 'Ordering a personalized gift? Check these first',
    rows: [['Engraving', 'Character limits and small fonts'], ['Photo print', 'Low-resolution photos print blurry'], ['Custom book', 'Long production times and typos']],
    note: 'Most custom orders cannot be returned.'
  },
  {
    id: 'p-partner', guide: 'partner-gifts.html', photo: 'guide-partner.jpg', kicker: 'For a partner',
    title: 'How to pick a gift for your partner',
    rows: [['List 1', 'Things they use every day'], ['List 2', 'Things you have done together'], ['List 3', 'Things they want to try']],
    note: 'A good gift sits where two of the lists overlap.'
  }
];

export const link = pin => `https://couplebettergifts.com/${pin.guide}?utm_source=pinterest&utm_medium=organic_social&utm_campaign=gift_quiz&utm_content=${pin.id}`;

const html = pin => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:"Newsreader";src:url(${file('fonts/newsreader.woff2')}) format("woff2");font-weight:200 800}
@font-face{font-family:"Plex Mono";src:url(${file('fonts/plexmono-500.woff2')}) format("woff2");font-weight:500}
*{box-sizing:border-box;margin:0}
html,body{width:1000px;height:1500px;overflow:hidden;background:#fff}
.pin{width:1000px;height:1500px;display:flex;flex-direction:column;font-family:"Newsreader",Georgia,serif;color:#182a3d}
.photo{height:${pin.rows.length > 3 ? 500 : 560}px;background:url(${file('assets/' + pin.photo)}) center/cover;position:relative}
.brand{position:absolute;left:0;top:0;background:#fff;padding:18px 26px 16px;font-weight:800;font-size:34px;letter-spacing:-.03em}
.band{background:#234ee8;color:#fff;padding:40px 56px 46px}
.kicker{font-family:"Plex Mono",monospace;font-size:24px;letter-spacing:.14em;text-transform:uppercase;color:#c9d5ff;margin-bottom:14px}
h1{font-weight:700;font-size:${pin.title.length > 38 ? 72 : 82}px;line-height:1;letter-spacing:-.03em}
ul{list-style:none;padding:12px 56px 0;flex:1;display:flex;flex-direction:column}
li{flex:1;display:grid;grid-template-columns:210px 1fr;align-items:center;gap:18px;padding:14px 0;border-bottom:1px dotted #182a3d}
li span{font-family:"Plex Mono",monospace;font-size:24px;letter-spacing:.06em;text-transform:uppercase;color:#234ee8}
li b{font-weight:600;font-size:${pin.rows.length > 3 ? 42 : 48}px;line-height:1.1;letter-spacing:-.015em}
.note{margin:0 56px;padding:26px 0 0;font-size:32px;line-height:1.25;font-style:italic;color:#2b3a4a}
.footer{margin:24px 56px 48px;border-top:2px solid #182a3d;padding-top:18px;display:flex;justify-content:space-between;font-family:"Plex Mono",monospace;font-size:22px;letter-spacing:.06em;text-transform:uppercase}
.footer em{font-style:normal;color:#234ee8}
</style></head><body><div class="pin">
<div class="photo"><div class="brand">Couple Better Gifts</div></div>
<div class="band"><div class="kicker">${pin.kicker}</div><h1>${pin.title}</h1></div>
<ul>${pin.rows.map(([label, text]) => `<li><span>${label}</span><b>${text}</b></li>`).join('')}</ul>
<p class="note">${pin.note}</p>
<div class="footer"><span>couplebettergifts.com</span><em>Full guide</em></div>
</div></body></html>`;

// Ad pins for paid Pinterest campaigns: they sell the quiz itself, so they link to the homepage.
export const adPins = [
  {id: 'ad-quiz-partner', photo: 'guide-partner.jpg', title: 'Stuck on a gift for them?'},
  {id: 'ad-quiz-holiday', photo: 'guide-holiday.jpg', title: 'Holiday list not done yet?'},
  {id: 'ad-quiz-gamer', photo: 'guide-gaming.jpg', title: 'No idea what to get a gamer?'},
  // December 8 set: the holiday ad drew the most impressions, so these keep its "list not done" angle.
  {id: 'ad-holiday-names-left', photo: 'photos/giftboxes.jpg', title: 'Still a few names left on your list?'},
  {id: 'ad-holiday-stockings', photo: 'photos/stocking.jpg', title: 'Stockings still empty?'},
  {id: 'ad-holiday-partner', photo: 'photos/cozy.jpg', title: 'Still deciding on a gift for them?'},
  {id: 'ad-holiday-exchange', photo: 'guide-under25.jpg', title: 'Gift exchange with a $25 limit?'}
];
const adPhoto = p => p.startsWith('photos/') ? encodeURI('file:///' + path.join(here, p).replace(/\\/g, '/')) : file('assets/' + p);
export const adLink = ad => `https://couplebettergifts.com/?utm_source=pinterest&utm_medium=paid_social&utm_campaign=gift_quiz_pinterest&utm_content=${ad.id}`;

const adHtml = ad => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:"Newsreader";src:url(${file('fonts/newsreader.woff2')}) format("woff2");font-weight:200 800}
@font-face{font-family:"Plex Mono";src:url(${file('fonts/plexmono-500.woff2')}) format("woff2");font-weight:500}
*{box-sizing:border-box;margin:0}
html,body{width:1000px;height:1500px;overflow:hidden;background:#182a3d}
.ad{width:1000px;height:1500px;display:flex;flex-direction:column;font-family:"Newsreader",Georgia,serif;color:#fff}
.photo{height:640px;background:url(${adPhoto(ad.photo)}) center/cover;position:relative}
.brand{position:absolute;left:0;top:0;background:#fff;color:#182a3d;padding:18px 26px 16px;font-weight:800;font-size:34px;letter-spacing:-.03em}
.body{flex:1;padding:52px 64px 56px;display:flex;flex-direction:column}
h1{font-weight:700;font-size:84px;line-height:1;letter-spacing:-.03em}
.claim{display:flex;align-items:center;gap:30px;margin-top:44px;padding:30px 0;border-top:1px dotted #5a6a7c;border-bottom:1px dotted #5a6a7c}
.claim b{font-weight:800;font-size:230px;line-height:.74;letter-spacing:-.05em}
.claim span{font-family:"Plex Mono",monospace;font-size:34px;letter-spacing:.1em;text-transform:uppercase;line-height:1.45;color:#bacbff}
.cta{margin-top:auto;display:flex;justify-content:space-between;align-items:center;background:#234ee8;padding:30px 36px;font-family:"Plex Mono",monospace;font-size:30px;letter-spacing:.08em;text-transform:uppercase}
.cta em{font-style:normal;color:#dce5ff;font-size:24px}
</style></head><body><div class="ad">
<div class="photo"><div class="brand">Couple Better Gifts</div></div>
<div class="body"><h1>${ad.title}</h1>
<div class="claim"><b>5</b><span>quick questions<br>to a short list<br>of gifts</span></div>
<div class="cta"><span>Take the gift quiz</span><em>couplebettergifts.com</em></div></div>
</div></body></html>`;

// December 9 set: visitors were tapping ads as if the site were a shop and leaving at once.
// These show the quiz's real first screen (budget question, "Under $25" picked) so the ad
// reads as a quiz before anyone taps. Owner asked for "under", led by $25.
export const screenAds = [
  {id: 'ad-quiz-christmas-under25', photo: 'photos/giftboxes.jpg', title: 'Christmas gifts under $25?'},
  {id: 'ad-quiz-exchange-under25', photo: 'photos/cozy.jpg', title: 'Gift exchange under $25?'},
  {id: 'ad-quiz-stocking-under25', photo: 'photos/stocking.jpg', title: 'Stocking stuffers under $25?'}
];
export const screenAdLink = ad => `${adLink(ad)}#quiz`;

const screenAdHtml = ad => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:"Newsreader";src:url(${file('fonts/newsreader.woff2')}) format("woff2");font-weight:200 800}
@font-face{font-family:"Plex Mono";src:url(${file('fonts/plexmono-500.woff2')}) format("woff2");font-weight:500}
*{box-sizing:border-box;margin:0}
html,body{width:1000px;height:1500px;overflow:hidden;background:#182a3d}
.ad{width:1000px;height:1500px;display:flex;flex-direction:column;font-family:"Newsreader",Georgia,serif;color:#fff}
.photo{height:540px;background:url(${adPhoto(ad.photo)}) center/cover;position:relative}
.brand{position:absolute;left:0;top:0;background:#fff;color:#182a3d;padding:18px 26px 16px;font-weight:800;font-size:34px;letter-spacing:-.03em}
.body{flex:1;padding:46px 64px 56px;display:flex;flex-direction:column}
h1{font-weight:700;font-size:92px;line-height:1;letter-spacing:-.035em}
.card{margin-top:40px;background:#fff;color:#182a3d;padding:40px 44px 44px}
.step{font-family:"Plex Mono",monospace;font-size:24px;letter-spacing:.12em;text-transform:uppercase;color:#234ee8}
h2{font-weight:700;font-size:62px;letter-spacing:-.03em;margin:14px 0 28px}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.opt{border:2px solid #c9d0d8;padding:24px 26px;font-weight:700;font-size:40px;letter-spacing:-.02em}
.opt.on{background:#234ee8;border-color:#234ee8;color:#fff}
.cta{margin-top:auto;display:flex;justify-content:space-between;align-items:center;background:#234ee8;padding:30px 36px;font-family:"Plex Mono",monospace;font-size:30px;letter-spacing:.08em;text-transform:uppercase}
.cta em{font-style:normal;color:#dce5ff;font-size:24px}
</style></head><body><div class="ad">
<div class="photo"><div class="brand">Couple Better Gifts</div></div>
<div class="body"><h1>${ad.title}</h1>
<div class="card"><div class="step">Gift quiz &middot; question 1 of 5</div><h2>What&rsquo;s your budget?</h2>
<div class="grid"><div class="opt on">Under $25</div><div class="opt">Under $50</div><div class="opt">Under $100</div><div class="opt">Under $200</div></div></div>
<div class="cta"><span>Take the gift quiz</span><em>couplebettergifts.com</em></div></div>
</div></body></html>`;

// December 9, second pass (owner: "all those ads still look like shops"). No product photos at
// all; the headline itself tells people to take a quiz, and the quiz screen sits under it.
export const quizAds = [
  {id: 'ad-takequiz-want', kicker: 'Christmas gift quiz', lead: 'Take a quick quiz.', title: 'Find the gift they want.'},
  {id: 'ad-takequiz-under25', kicker: 'Christmas gift quiz', lead: 'Take a quiz.', title: 'Find a gift under $25.'},
  {id: 'ad-takequiz-5q', kicker: 'Gift quiz', lead: 'Answer 5 questions.', title: 'Get gift ideas under $25.'}
];

const quizAdHtml = ad => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:"Newsreader";src:url(${file('fonts/newsreader.woff2')}) format("woff2");font-weight:200 800}
@font-face{font-family:"Plex Mono";src:url(${file('fonts/plexmono-500.woff2')}) format("woff2");font-weight:500}
*{box-sizing:border-box;margin:0}
html,body{width:1000px;height:1500px;overflow:hidden;background:#182a3d}
.ad{width:1000px;height:1500px;display:flex;flex-direction:column;padding:80px 72px 72px;font-family:"Newsreader",Georgia,serif;color:#fff}
.kick{font-family:"Plex Mono",monospace;font-size:28px;letter-spacing:.14em;text-transform:uppercase;color:#bacbff}
h1{font-weight:700;font-size:122px;line-height:.98;letter-spacing:-.04em;margin-top:30px}
h1 span{display:block;color:#9fb6ff}
.card{margin:auto 0;background:#fff;color:#182a3d;padding:40px 44px 46px}
.bar{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-bottom:26px}
.bar i{height:10px;background:#dde2e8}.bar i:first-child{background:#234ee8}
.step{font-family:"Plex Mono",monospace;font-size:24px;letter-spacing:.12em;text-transform:uppercase;color:#234ee8}
h2{font-weight:700;font-size:60px;letter-spacing:-.03em;margin:12px 0 28px}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.opt{border:2px solid #c9d0d8;padding:22px 26px;font-weight:700;font-size:40px;letter-spacing:-.02em}
.opt.on{background:#234ee8;border-color:#234ee8;color:#fff}
.cta{display:flex;justify-content:space-between;align-items:center;background:#234ee8;padding:32px 36px;font-family:"Plex Mono",monospace;font-size:32px;letter-spacing:.08em;text-transform:uppercase}
.cta em{font-style:normal;color:#dce5ff;font-size:24px}
</style></head><body><div class="ad">
<div class="kick">${ad.kicker}</div>
<h1>${ad.lead}<span>${ad.title}</span></h1>
<div class="card"><div class="bar"><i></i><i></i><i></i><i></i><i></i></div><div class="step">Question 1 of 5</div><h2>What&rsquo;s your budget?</h2>
<div class="grid"><div class="opt on">Under $25</div><div class="opt">Under $50</div><div class="opt">Under $100</div><div class="opt">Under $200</div></div></div>
<div class="cta"><span>Start the quiz</span><em>couplebettergifts.com</em></div>
</div></body></html>`;

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  for (const ad of quizAds) writeFileSync(path.join(out, `${ad.id}.html`), quizAdHtml(ad));
  for (const pin of pins) writeFileSync(path.join(out, `${pin.id}.html`), html(pin));
  for (const ad of adPins) writeFileSync(path.join(out, `${ad.id}.html`), adHtml(ad));
  for (const ad of screenAds) writeFileSync(path.join(out, `${ad.id}.html`), screenAdHtml(ad));
  console.log(`Wrote ${pins.length} pin pages and ${adPins.length} ad pins to ${out}`);
}
