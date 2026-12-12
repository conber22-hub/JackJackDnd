/* THE VALLEY CRIER — a one-page broadsheet to hand the players, as if bought for a copper in the market: what the
   valley is saying this week, set in the town where the party last stopped. The masthead and date line (the day and
   moon, today's sky), a headline that follows the Count's Gaze (a quiet week at 1, red skies at 6, his eye open at
   10), a woodcut of the town (its painting, pressed to sepia), "Overheard" with the rumours the story has reached,
   the town's public notices (who the watch wants, and for what), market prices as the Gaze has pushed them, and the
   crier's own advice. Only what the players may know: no forecast, no secrets. Pure: strings only. */
import { placePoster } from './poster.js';

const esc = s => String(s ?? '').replace(/[<>&"]/g, c => ({ '<':'&lt;', '>':'&gt;', '&':'&amp;', '"':'&quot;' }[c]));

// The front page's story, by the Gaze: the town's mood in its own words.
export const HEADLINES = [
  { at:1, head:'A Quiet Week on the Roads', body:'Carters coming in from the passes report the mist thin and the wolves keeping their distance. The old folk say to enjoy it while it lasts, and to say nothing that might be overheard.' },
  { at:3, head:'Wolves Heard Below the Walls', body:'The watch doubled the night guard after howling was heard close under the walls three nights running. Shepherds are asked to bring the flocks in before the bell, and to count them twice.' },
  { at:4, head:'Strangers Asking Questions', body:'Outlanders have been seen in the square and on the roads, asking after the castle and the dead. The watch asks that they be shown every courtesy, and watched.' },
  { at:5, head:'Burgomaster Calls for Calm', body:'After a week of black dogs at the crossroads and milk gone sour in the pail, the burgomaster has asked that no one speak of the castle in the street. Fines are set for loose talk.' },
  { at:6, head:'Red Sky Over the Castle', body:'The sky over the spires has burned red at dusk for four nights. The priests say to pray, and the wise say to lock the shutters as well. No one has seen the sun for long enough to argue.' },
  { at:8, head:'No One Out After Dark', body:'By order, no lamp is to be carried in the street after the bell, and no door opened to a knock. Three households did not heed it this week. Their doors stand open still.' },
  { at:10, head:'His Eye Is Open', body:'There is no other news.' },
];
export const headlineFor = gaze => [...HEADLINES].reverse().find(h => (+gaze || 1) >= h.at) || HEADLINES[0];

// The back rows: small things lost and found, and letters sent in to the Crier. Grimmer as the Gaze climbs.
export const LOST_FOUND = [
  { at:1, lines:['Found by the well: one child\'s mitten, red. Ask at the bakery.', 'Lost: a grey goat answering to Bors. Reward in cheese.'] },
  { at:4, lines:['Found on the north road: a good boot, laced, no owner. Ask at the watch house.', 'Lost: a silver locket with a lock of hair. Do not open it.'] },
  { at:7, lines:['Found at the church door: a doll in a wet dress. The priest asks that no one claim it.', 'Lost: the sound of the bells on Thursday. If found, return to the tower.'] },
];
export const LETTERS = [
  { at:1, from:'A widow on Mill Lane', text:'Sir, the new lamplighter whistles. I ask that he stop. Things answer.' },
  { at:5, from:'A worried father', text:'My boy swears a lady in a fine coach waved to him from the road. There is no road there.' },
  { at:8, from:'Unsigned', text:'Leave the door open tonight. You will want to have been polite.' },
];
const byGaze = (list, gaze) => [...list].reverse().find(x => gaze >= x.at) || list[0];

export const ADVICE = [
  'Salt on the sill. Salt in the pocket. Salt in the stew, if you can get it.',
  'A friend who comes back from the woods alone should be fed and watched.',
  'Do not answer to your name after dark unless you can see the one calling it.',
];

export const CRIER_CSS = `@page{size:letter;margin:.45in}*{box-sizing:border-box}body{margin:0;font-family:Georgia,'Times New Roman',serif;color:#1e140c;background:#f3e9d2}
.intro{font:14px system-ui,sans-serif;background:#f4ecd8;border:1px solid #c8b080;padding:10px 14px;margin:10px}
@media print{.intro{display:none}}
.sheet{background:#f3e9d2;padding:.05in}
.mast{text-align:center;border-bottom:3px double #1e140c;padding-bottom:4px}
.mast h1{font-size:58px;margin:0;letter-spacing:.06em;font-variant:small-caps}
.mast .bat{font-size:13px;letter-spacing:.3em}
.strip{width:100%;border-collapse:collapse;font-size:12.5px;border-bottom:1px solid #1e140c;margin-bottom:6px}.strip td{padding:3px 0}
.strip td.r{text-align:right}.strip td.c{text-align:center}
table.cols{width:100%;border-collapse:collapse}table.cols td{vertical-align:top;padding:0 8px}
table.cols>tbody>tr>td+td,table.cols>tr>td+td{border-left:1px solid #6a5040}
h2{font-size:38px;line-height:1.05;margin:2px 0 6px;font-variant:small-caps}
h3{font-size:17px;margin:0 0 6px;border-bottom:1px solid #6a5040;letter-spacing:.08em;font-variant:small-caps}
.cut svg{width:100%;height:auto;display:block;border:1px solid #1e140c}
.cap{font-size:11px;font-style:italic;text-align:center;margin:2px 0 6px}
p{font-size:14.5px;line-height:1.45;margin:0 0 9px;text-align:justify}
span.dc{font-size:48px;float:left;line-height:.8;margin:4px 5px 0 0;font-weight:bold}
ul{margin:0;padding:0;list-style:none}li{font-size:14px;line-height:1.45;margin:0 0 10px;padding-left:10px;text-indent:-10px}
li:before{content:'\\2767  ';font-size:10px}
.row2{margin-top:14px;border-top:3px double #1e140c;padding-top:6px}
table.px{width:100%;border-collapse:collapse;font-size:14px}table.px td{padding:2px 0}table.px td.p{text-align:right;white-space:nowrap}
.fine{font-size:11px;color:#5a3020}
.foot{font-size:10px;text-align:center;margin-top:6px;border-top:1px solid #6a5040;padding-top:3px;font-style:italic}`;

// A town's painting pressed to an old woodcut: the colour drained to sepia and the contrast pushed.
export function woodcut(place, { w = 1200, h = 640 } = {}){
  if (!place) return '';
  const svg = placePoster(place, { w, h, kicker:'', sub:'' });
  return svg.replace(/^<svg([^>]*)>/, `<svg$1><defs><filter id="crSep" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.45 0.85 0.2 0 -0.08  0.38 0.76 0.17 0 -0.08  0.28 0.56 0.13 0 -0.06  0 0 0 1 0"/><feComponentTransfer><feFuncR type="linear" slope="1.35" intercept="-0.12"/><feFuncG type="linear" slope="1.35" intercept="-0.12"/><feFuncB type="linear" slope="1.35" intercept="-0.12"/></feComponentTransfer></filter></defs><g filter="url(#crSep)">`).replace(/<\/svg>\s*$/, '</g></svg>');
}

/* o: { day, moon ("waxing gibbous, the Wolf Moon"), sky ("fog, cold"), gaze, town ({ name }), place (for the woodcut),
   rumours: [text], notices: [{ name, offences:[{ label, fine }], fine }], prices: [{ n, price }] } */
export function crierPage(o = {}){
  const gaze = Math.max(1, Math.min(10, +o.gaze || 1)), H = headlineFor(gaze);
  const town = String(o.town?.name || o.place?.name || 'the valley').replace(/^The /, '');
  const rumours = (o.rumours || []).map(String).filter(Boolean).slice(0, 6);
  const notices = (o.notices || []).slice(0, 4), prices = (o.prices || []).filter(p => p && p.n).slice(0, 9);
  const date = o.day ? `Day ${+o.day | 0}${o.moon ? `, ${esc(o.moon)}` : ''}` : 'This week';
  return `<div class="intro">One page for the players, as if bought in the market at ${esc(town)}. Only what the valley says out loud: no forecast and no secrets.</div>
  <div class="sheet"><div class="mast"><div class="bat">✦ PRINTED AT ${esc(town.toUpperCase())} ✦ ONE COPPER ✦</div><h1>The Valley Crier</h1></div>
  <table class="strip"><tr><td>${date}</td><td class="c">${o.sky ? `Today: ${esc(o.sky)}` : ''}</td><td class="r">“Read it before dark.”</td></tr></table>
  <table class="cols"><tr><td style="width:64%">
    <h2>${esc(H.head)}</h2>
    ${o.place ? `<div class="cut">${woodcut(o.place)}</div><div class="cap">${esc(town)}, as our engraver saw it</div>` : ''}
    <p class="drop"><span class="dc">${esc(H.body.charAt(0))}</span>${esc(H.body.slice(1))}</p>
  </td><td>
    <h3>Overheard</h3>
    ${rumours.length ? `<ul>${rumours.map(r => `<li>${esc(r)}</li>`).join('')}</ul>` : '<p><i>The taverns are quiet. Ask again tomorrow.</i></p>'}
  </td></tr></table>
  <table class="cols row2"><tr><td style="width:34%">
    <h3>Notices</h3>
    ${notices.length ? notices.map(n => `<p><b>Wanted: ${esc(n.name)}.</b> ${esc((n.offences || []).map(x => x.label).filter(Boolean).join('; '))}${n.fine ? ` <span class="fine">Fine ${n.fine | 0} gp.</span>` : ''}</p>`).join('') : '<p><i>No one is wanted this week. The watch is watching anyway.</i></p>'}
  </td><td style="width:33%">
    <h3>At Market</h3>
    ${prices.length ? `<table class="px">${prices.map(p => `<tr><td>${esc(p.n)}</td><td class="p">${esc(p.price)}</td></tr>`).join('')}</table>` : '<p><i>The stalls are bare.</i></p>'}
    ${gaze >= 3 ? `<p class="fine">Prices up this week, on account of the roads.</p>` : ''}
  </td><td>
    <h3>The Crier Advises</h3>
    ${ADVICE.map(a => `<p>${esc(a)}</p>`).join('')}
  </td></tr></table>
  <table class="cols row2"><tr><td style="width:50%">
    <h3>Lost and Found</h3>
    ${byGaze(LOST_FOUND, gaze).lines.map(l => `<p>${esc(l)}</p>`).join('')}
  </td><td>
    <h3>Letters to the Crier</h3>
    ${LETTERS.filter(l => gaze >= l.at).slice(-2).map(l => `<p><i>“${esc(l.text)}”</i> <span class="fine">${esc(l.from)}</span></p>`).join('')}
  </td></tr></table>
  <div class="foot">The Crier is not responsible for what follows readers home.</div></div>`;
}
