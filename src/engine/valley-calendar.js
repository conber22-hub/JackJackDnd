/* THE VALLEY'S CALENDAR ON PAPER — the moon the party is living through, as a page to pin up behind the screen or hand
   across the table. Barovia's year here runs thirteen moons of 28 days (364 days, the weather's four seasons of 91),
   each moon with a name of our own. Every day is a box: its number, the moon's face that night, the day's sky painted
   (engine/sky-art.js from engine/weather.js at noon) with the weather's name, where the party arrived that day, and
   ruled lines to pencil in what happened. Today is ringed in red. The DM's copy also paints the next three days,
   faded and marked "likely", as the weather desk shows them; the players' copy stops at today. Days further on are
   left blank with only the moon, to fill in as they come. The full moon is marked.
   Pure: strings only, no DOM. */
import { weatherFor } from './weather.js';
import { skySVG, litMoon } from './sky-art.js';

const esc = s => String(s ?? '').replace(/[<>&"]/g, c => ({ '<':'&lt;', '>':'&gt;', '&':'&amp;', '"':'&quot;' }[c]));

export const MOON_DAYS = 28;
export const YEAR_DAYS = 364;
// Thirteen moons, starting with autumn (the weather's year starts there).
export const MOONS = [
  'the Moon of Falling Leaves', 'the Smoke Moon', 'the Moon of Long Rain', 'the First Frost Moon',
  'the Wolf Moon', 'the Moon of Deep Snow', 'the Hunger Moon', 'the Thaw Moon', 'the Mud Moon',
  'the Blossom Moon', 'the Moon of Long Light', 'the Thunder Moon', 'the Ripening Moon',
];
// A moon's season is the weather's season on its middle day (the weather's year: autumn, winter, spring, summer, 91 days each).
const SEASON = MOONS.map((_, i) => ['autumn', 'winter', 'spring', 'summer'][Math.floor((i * 28 + 13) / 91)]);

// Which moon a day falls in: { n (1-13), name, first (its first day), year (1 on), season }.
export function moonOf(day){
  const d = Math.max(1, Math.floor(+day) || 1), inYear = (d - 1) % YEAR_DAYS, n = Math.floor(inYear / MOON_DAYS) + 1;
  return { n, name:MOONS[n - 1], first:d - (inYear % MOON_DAYS), year:Math.floor((d - 1) / YEAR_DAYS) + 1, season:SEASON[n - 1] };
}
// The moon's age that night, 0 (new) up to just under 1; the first day of each moon is the new moon, the 15th full.
export const moonPhase = day => (((Math.max(1, Math.floor(+day) || 1) - 1) % MOON_DAYS) / MOON_DAYS);
export function phaseName(p){
  const i = Math.round(p * 8) % 8;
  return ['New moon', 'Waxing crescent', 'First quarter', 'Waxing gibbous', 'Full moon', 'Waning gibbous', 'Last quarter', 'Waning crescent'][i];
}

// The moon's face: a dark disc and its lit part (lit on the right as it waxes, on the left as it wanes).
export function moonSVG(p, { r = 10 } = {}){
  const s = r * 2 + 4, c = s / 2;
  return `<svg class="moon" viewBox="0 0 ${s} ${s}" width="${s}" height="${s}"><circle cx="${c}" cy="${c}" r="${r}" fill="#2a2838" stroke="#6a6070" stroke-width=".8"/>${litMoon(c, c, r, p)}</svg>`;
}
// How much of the moon is lit that night, 0 (new) to 1 (full).
export const moonLit = day => (1 - Math.cos(2 * Math.PI * moonPhase(day))) / 2;
const hx = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const blend = (a, b, t) => '#' + hx(a).map((v, i) => Math.round(v + (hx(b)[i] - v) * t).toString(16).padStart(2, '0')).join('');
/* The moon's light on an outdoor map by night (main.js): k scales the night's light (dim at the new moon, bright and
   silver at the full), color is the light's colour; from Gaze 6 a moon with any face to it bleeds red. */
export function moonlight(day, gaze = 1){
  const lit = moonLit(day), g = Math.max(1, Math.min(10, +gaze || 1));
  let color = blend('#6f7cb0', '#a8b4dc', lit);
  if (g >= 6) color = blend(color, '#b8585a', Math.min(.7, (g - 5) * .14) * lit);
  return { k:.55 + .7 * lit, color };
}
// A line for the night's moon: "Waxing gibbous, the Wolf Moon".
export const moonLine = day => `${phaseName(moonPhase(day))}, ${moonOf(day).name}`;

/* The days of the moon that holds `day`: [{ day, phase, today, past, wx (or null), likely, place }].
   where: { [day]: place name } (where the party arrived that day); here: today's place. players: no forecast. */
export function calendarDays({ day = 1, seed = 'barovia', gaze = 1, players = false, where = {}, here = '' } = {}){
  const today = Math.max(1, Math.floor(+day) || 1), { first } = moonOf(today), g = Math.max(1, Math.min(10, Math.round(+gaze) || 1));
  return Array.from({ length:MOON_DAYS }, (_, i) => {
    const d = first + i, past = d < today, likely = !players && d > today && d <= today + 3;
    const wx = d <= today || likely ? weatherFor(d, { seed:String(seed), gaze:g, hour:12 }) : null;
    return { day:d, gaze:g, phase:moonPhase(d), full:(d - 1) % MOON_DAYS === 14, today:d === today, past, wx, likely, place:d === today ? here || where[d] || '' : where[d] || '' };
  });
}

function dayBox(b){
  const sky = b.wx ? `<div class="sky${b.likely ? ' likely' : ''}">${skySVG({ kind:b.wx.kind, wind:b.wx.wind, hour:12, gaze:b.gaze, ground:b.wx.ground }, { frame:false })}</div><div class="wx">${b.likely ? 'Likely: ' : ''}${esc(b.wx.label)}</div>` : '<div class="sky none"></div><div class="wx">&nbsp;</div>';
  return `<td class="day${b.today ? ' today' : ''}${b.past ? ' past' : ''}"><div class="top"><span class="n">${b.day}</span>${b.full ? '<span class="full">Full moon</span>' : ''}${moonSVG(b.phase, { r:8 })}</div>${sky}<div class="at">${b.place ? esc(b.place) : '&nbsp;'}</div><div class="ln"></div><div class="ln"></div></td>`;
}

export const CAL_CSS = `@page{size:letter landscape;margin:.35in}
*{box-sizing:border-box}body{margin:0;font-family:Georgia,'Times New Roman',serif;color:#2a1c12;background:#fff}
.intro{font:13px system-ui,sans-serif;background:#f4eee0;border:1px solid #c8b890;padding:8px 12px;margin:8px}
@media print{.intro{display:none}}
.cal{background:#efe4c8;border:2px solid #5a3e24;padding:10px 12px;width:10.3in}
.head{width:100%;border-collapse:collapse}.head td{vertical-align:middle}
.head h1{margin:0;font-size:24px;font-variant:small-caps;letter-spacing:1px;color:#3a2412}
.head .sub{font-size:12px;font-style:italic;color:#5a4028}
.head .key{text-align:right;font-size:10.5px;color:#4a3420}.head .key svg{vertical-align:middle;margin:0 1px}
.grid{width:100%;border-collapse:separate;border-spacing:4px;table-layout:fixed;margin-top:4px}
.grid th{font-size:10px;font-variant:small-caps;letter-spacing:1px;color:#6a4a2a;font-weight:normal}
.day{height:1.52in;vertical-align:top;background:#f8f0dc;border:1px solid #9a8060;padding:3px 4px;overflow:hidden}
.day.past{background:#ece0c2}
.day.today{border:2.5px solid #9a1a1a;box-shadow:0 0 0 2px #e8b0a0}
.top{height:20px;position:relative}.top .n{font-size:15px;font-weight:bold;color:#3a2412}
.top .moon{position:absolute;right:0;top:0}
.top .full{position:absolute;right:22px;top:3px;font-size:8px;font-style:italic;color:#7a2020}
.sky{height:.5in;overflow:hidden;border:1px solid #8a7050;margin-top:1px}.sky svg{width:100%;height:auto;display:block}
.sky.likely{opacity:.5}.sky.none{border:1px dashed #b8a080;background:transparent}
.wx{font-size:9px;color:#4a3420;margin-top:1px;white-space:nowrap;overflow:hidden}
.at{font-size:9px;font-style:italic;color:#6a2a1a;white-space:nowrap;overflow:hidden}
.ln{border-bottom:1px solid #c0aa88;height:11px}
.foot{font-size:9.5px;font-style:italic;color:#5a4028;margin-top:2px;text-align:center}`;

const WEEK = ['First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth', 'Seventh'];

// One page: the moon that holds `day`, for the DM (with the next three days' likely weather) or the players.
export function calendarPage(o = {}){
  const days = calendarDays(o), m = moonOf(o.day || 1), last = days[days.length - 1].day;
  const rows = [0, 1, 2, 3].map(w => `<tr>${days.slice(w * 7, w * 7 + 7).map(dayBox).join('')}</tr>`).join('');
  const key = [0, .25, .5, .75].map(p => moonSVG(p, { r:6 }) + phaseName(p)).join(' &nbsp; ');
  return `<div class="intro">${o.players ? 'The players\' calendar: the days so far and where they were. ' : 'The DM\'s calendar: the days so far, and the next three days\' likely weather, faded. '}Print in landscape. Pencil in what happened under each day.</div>
<div class="cal"><table class="head"><tr><td><h1>${esc(m.name.replace(/^the /, 'The '))}</h1><div class="sub">Days ${m.first} to ${last} in the valley · year ${m.year}, ${m.season} · moon ${m.n} of 13</div></td><td class="key">${key}</td></tr></table>
<table class="grid"><tr>${WEEK.map(w => `<th>${w} day</th>`).join('')}</tr>${rows}</table>
<div class="foot">${o.players ? 'The sky as each day dawned. Whatever comes next, the valley has not said.' : 'Skies are the valley\'s weather at noon with the Gaze as it stands; a higher Gaze can turn the coming days to fog.'}</div></div>`;
}

/* What the season sets drifting on an outdoor map (render/seasons.js), from the valley's calendar:
   'leaves' through the autumn moons, 'petals' in the Blossom Moon by day, 'fireflies' on summer nights, else null.
   fall: what the sky is dropping ('rain' | 'drizzle' | 'sleet' | 'snow' | null) — rain, sleet and snow wash it out
   (leaves still fall in a drizzle). From Gaze 6 leaves fall red, and from Gaze 8 the fireflies are embers. */
export function seasonDrift({ day, hour = 12, fall = null, gaze = 1 } = {}){
  if (!Number.isFinite(+day) || +day < 1) return null;
  const { n, season } = moonOf(day), h = ((Math.floor(+hour) % 24) + 24) % 24, night = h >= 20 || h < 4, g = +gaze || 1;
  if (fall === 'rain' || fall === 'sleet' || fall === 'snow') return null;
  if (season === 'autumn') return { kind:'leaves', red:g >= 6 };
  if (fall) return null;
  if (n === 10 && !night) return { kind:'petals', red:false };
  if (season === 'summer' && night) return { kind:'fireflies', red:g >= 8 };
  return null;
}
