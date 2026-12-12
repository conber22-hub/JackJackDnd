/* THE X-CARD AND LINES AND VEILS — the table's safety tools, on the phones and on paper. Curse of Strahd is meant to
   be uncomfortable, not cruel (Session 0 says so, data/campaign.js), so:
   - any player can tap the X-card on their phone. The DM alone hears of it, and never who tapped it: no name goes
     with the message, nothing reaches the TV or the other phones. The DM skips or changes what was happening, and
     nobody asks why. A tap is honoured once every so often from one phone, so a stuck finger can't flood the DM.
   - the same card printed, to set in the middle of a real table, and a sheet of lines (not in this game at all) and
     veils (it happens, off screen), with the valley's own hard subjects already listed and room to add more.
   Pure: strings and numbers only. */

const esc = s => String(s ?? '').replace(/[<>&"]/g, c => ({ '<':'&lt;', '>':'&gt;', '&':'&amp;', '"':'&quot;' }[c]));

export const XCARD_GAP_MS = 20000;
// Honour a tap from this phone? (the last one honoured at `last`, ms; none yet: null)
export const xcardAllowed = (last, now) => !Number.isFinite(last) || now - last >= XCARD_GAP_MS;

// The card the DM sees. No name in it, no hero, no time: only what to do.
export function xcardCard(){
  return { title:'🤚 The X-card', sub:'Someone at the table tapped it.', kind:'xcard', xcard:1, stay:true,
    flair:'Skip or change what was just happening, and carry on. No one needs to say why, and no one asks.' };
}
export const XCARD_LOG = '🤚 The X-card was tapped. Skip or change the moment; no one asks why.';

// The subjects the valley is most likely to bring, for the sheet (Session 0 names the first four).
export const VALLEY_SUBJECTS = [
  'Body horror: the Bloom growing in and on people',
  'Infection and sickness',
  'Harm to children',
  'Being charmed or controlled: choices taken away',
  'Spiders, rats and swarms',
  'Drowning, being buried, tight dark places',
  'Torture and cruelty drawn out',
  'Harm to animals and pets',
  'Wounds and gore told up close',
  'Endings with no hope in them',
  'Romance with the Count or his court',
];

// The X-card itself, drawn as a card on a dark wooden table by candle: an ink X on cream, a thin gold border.
// print: just the card on white, cut-out border, no table.
export function xcardSVG({ w = 960, print = false } = {}){
  const W = print ? 500 : 960, H = print ? 700 : 540;
  const cw = print ? 460 : 300, ch = print ? 660 : 420, cx = (W - cw) / 2, cy = (H - ch) / 2;
  const mx = W / 2, my = cy + ch * .44, s = cw * .32;
  // the X: two brush strokes, each a filled band that swells and thins
  const stroke = (x1, y1, x2, y2, k) => {
    const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L, t = s * .13 * k;
    const p = (u, o) => `${(x1 + dx * u + nx * o).toFixed(1)},${(y1 + dy * u + ny * o).toFixed(1)}`;
    return `M${p(0, -t * .35)} Q${p(.5, -t * 1.1)} ${p(1, -t * .25)} L${p(1.02, t * .2)} Q${p(.5, t)} ${p(-.02, t * .4)}Z`;
  };
  const X = `<path d="${stroke(mx - s, my - s, mx + s, my + s, 1)}" fill="#7a1418"/><path d="${stroke(mx + s, my - s, mx - s, my + s, .92)}" fill="#7a1418"/>`
    + `<path d="${stroke(mx - s * .96, my - s * .9, mx + s * .9, my + s * .96, .35)}" fill="#a83030" opacity=".45"/>`;
  const words = print
    ? `<text x="${mx}" y="${cy + ch * .8}" text-anchor="middle" font-family="Georgia,serif" font-size="30" fill="#3a2414">Touch this card</text>
       <text x="${mx}" y="${cy + ch * .8 + 34}" text-anchor="middle" font-family="Georgia,serif" font-size="22" font-style="italic" fill="#5a3a24">and we skip it. No one asks why.</text>`
    : `<text x="${mx}" y="${cy + ch * .84}" text-anchor="middle" font-family="Georgia,serif" font-size="22" fill="#3a2414">Skip it. No one asks why.</text>`;
  const card = `<rect x="${cx + 6}" y="${cy + 8}" width="${cw}" height="${ch}" rx="14" fill="#000" opacity="${print ? 0 : .45}"/>
    <rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" rx="14" fill="#f2e6cc" stroke="${print ? '#888' : '#5a4020'}" stroke-width="${print ? 1.5 : 2}" ${print ? 'stroke-dasharray="8 6"' : ''}/>
    <rect x="${cx + 12}" y="${cy + 12}" width="${cw - 24}" height="${ch - 24}" rx="9" fill="none" stroke="#b08a3a" stroke-width="2"/>
    <rect x="${cx + 18}" y="${cy + 18}" width="${cw - 36}" height="${ch - 36}" rx="6" fill="none" stroke="#b08a3a" stroke-width=".8" opacity=".7"/>
    ${X}${words}`;
  if (print) return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${card}</svg>`;
  // the table: dark boards, a candle to one side, its warm pool of light
  const boards = Array.from({ length: 7 }, (_, i) => `<rect x="0" y="${i * 80 - 20}" width="${W}" height="78" fill="${i % 2 ? '#2a1a10' : '#24160e'}"/><path d="M0 ${i * 80 + 58} H${W}" stroke="#120a06" stroke-width="2"/>`).join('');
  const candle = `<g transform="translate(${cx + cw + 150} ${H - 120})"><ellipse cx="0" cy="40" rx="46" ry="12" fill="#1a0e08"/><rect x="-18" y="-60" width="36" height="100" rx="5" fill="#e8dcc0"/>
    <path d="M-18 -60 q8 14 4 30 q-2 10 3 18" fill="none" stroke="#cfc0a0" stroke-width="5"/><path d="M0 -62 v-10" stroke="#222" stroke-width="2.5"/>
    <path d="M0 -112 q14 20 0 40 q-14 -20 0 -40z" fill="#ffcf6a"/><path d="M0 -98 q6 10 0 22 q-6 -10 0 -22z" fill="#fff6d0"/></g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${w}" height="${Math.round(w * H / W)}">
    <defs><radialGradient id="xcGlow" gradientUnits="userSpaceOnUse" cx="${cx + cw + 150}" cy="${H - 220}" r="520"><stop offset="0" stop-color="#ffb850" stop-opacity=".42"/><stop offset=".55" stop-color="#a05a18" stop-opacity=".14"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>
    ${boards}<rect width="${W}" height="${H}" fill="url(#xcGlow)"/>${card}${candle}
    <rect width="${W}" height="${H}" fill="none" stroke="#000" stroke-width="40" opacity=".35"/></svg>`;
}

export const SAFETY_CSS = `@page{size:letter;margin:.45in}*{box-sizing:border-box}body{margin:0;font-family:Georgia,'Times New Roman',serif;color:#2a1a10}
.intro{font:14px system-ui,sans-serif;background:#f4ecd8;border:1px solid #c8b080;padding:10px 14px;margin:10px}
@media print{.intro{display:none}}
.pg{page-break-after:always;break-after:page}.pg:last-child{page-break-after:auto;break-after:auto}
.cards{width:100%;border-collapse:collapse}.cards td{vertical-align:top;text-align:center;padding:4px}
.cards svg{width:3.3in;height:auto}
h1{font-size:26px;margin:0 0 4px;text-align:center;letter-spacing:.04em}h2{font-size:17px;margin:14px 0 4px;border-bottom:1.5px solid #8a6a3a}
.lede{text-align:center;font-style:italic;color:#5a3a24;margin:0 0 10px}
p.how{font-size:13px;line-height:1.4;margin:4px 0}
table.lv{width:100%;border-collapse:collapse;font-size:13px}table.lv th{font-size:12px;text-align:center;border-bottom:1.5px solid #8a6a3a;padding:3px}
table.lv th.s{text-align:left}table.lv td{border-bottom:1px solid #cdb890;padding:5px 4px;height:26px}
table.lv td.b{width:.6in;text-align:center}.box{display:inline-block;width:13px;height:13px;border:1.4px solid #5a3a24;border-radius:2px}
.ruled{border-bottom:1px solid #b8a070;height:24px}
.foot{font-size:11px;color:#6a5040;text-align:center;margin-top:8px}`;

// Two pages: two X-cards to cut out, and the lines and veils sheet.
export function safetyPage({ campaign = 'Curse of Strahd', blanks = 6 } = {}){
  const card = xcardSVG({ print:true });
  const rows = VALLEY_SUBJECTS.map(s => `<tr><td>${esc(s)}</td><td class="b"><span class="box"></span></td><td class="b"><span class="box"></span></td><td class="b"><span class="box"></span></td></tr>`).join('')
    + Array.from({ length: blanks }, () => `<tr><td></td><td class="b"><span class="box"></span></td><td class="b"><span class="box"></span></td><td class="b"><span class="box"></span></td></tr>`).join('');
  return `<div class="intro">Two pages. Cut out an X-card and set it in the middle of the table, where anyone can reach it. Go through the second page together at Session 0, and keep it behind your screen.</div>
  <div class="pg"><h1>The X-card</h1><p class="lede">One for the table, one spare.</p>
    <table class="cards"><tr><td>${card}</td><td>${card}</td></tr></table>
    <p class="how">If anything in the game is too much for you, touch the card, or tap the X-card on your phone. We skip it or change it and carry on. You never have to explain, and no one will ask. The phone tells only the DM, and not who tapped it.</p></div>
  <div class="pg"><h1>Lines and veils</h1><p class="lede">${esc(campaign)}: uncomfortable, not cruel.</p>
    <p class="how"><b>A line</b> is something that won't happen in this game at all. <b>A veil</b> can happen, but off screen: the scene fades out and we pick up after. Anyone can add to this sheet at any time, privately to the DM if they would rather.</p>
    <table class="lv"><tr><th class="s">Subject</th><th>Fine</th><th>Veil</th><th>Line</th></tr>${rows}</table>
    <h2>Anything else</h2>${'<div class="ruled"></div>'.repeat(4)}
    <div class="foot">Check in again after a hard session. What was fine on day one may not be later, and that's fine too.</div></div>`;
}
