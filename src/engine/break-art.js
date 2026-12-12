/* A BREAK AT THE TABLE — the TV while everyone stretches, refills, steps out: a corner of the Blue Water Inn, the
   party's things left on the table (tankards, a heel of bread, the dice in a cup), and one tall candle that burns
   down as the minutes go. "Back at 8:42" so remote players know when to be back at their screens. When it is out, a
   curl of smoke and "Back to the table". From Gaze 6 a pair of red eyes waits in the dark window behind.
   Pure: strings only. The TV re-draws it every few seconds from its own clock (ui/screen.js). */

const esc = s => String(s ?? '').replace(/[<>&"]/g, c => ({ '<':'&lt;', '>':'&gt;', '&':'&amp;', '"':'&quot;' }[c]));
export const BREAK_MINUTES = [5, 10, 15];

// What goes to the screens: only how long, so each screen counts from when it heard (their clocks may not agree).
export const breakMessage = (mins, gaze = 1) => ({ t:'break', secs:Math.max(60, Math.min(60 * 60, Math.round(+mins * 60) || 600)), gaze:Math.max(1, Math.min(10, gaze | 0 || 1)) });

// left: seconds still to go; secs: the whole break; at: "8:42 PM", the time it ends, written by the screen.
export function breakSVG({ left = 600, secs = 600, gaze = 1, at = '' } = {}, { w = 1600 } = {}){
  const W = 1600, H = 900, k = Math.max(0, Math.min(1, left / secs)), out = left <= 0, red = gaze >= 6;
  const mins = Math.ceil(left / 60);
  // the candle: 420 tall when lit, its top falling toward the dish
  const cx = 800, base = 700, full = 360, top = base - 30 - full * k, wax = '#efe4c8';
  const drips = [[-34, .25], [28, .55], [-12, .8], [36, .15]].map(([dx, f]) => {
    const y = top + 6, len = Math.max(4, Math.min(30 + 90 * f * (1 - k * .4), base - top - 14));
    return `<path d="M${cx + dx - 6} ${y} q6 ${len * .6} 2 ${len} q6 10 10 0 q-2 ${-len * .4} 2 ${-len}z" fill="${wax}" stroke="#d8c8a0" stroke-width="1"/>`;
  }).join('');
  const flame = out
    ? `<path d="M${cx} ${top - 6} c-14 -30 18 -50 0 -90 c-10 -26 14 -40 6 -70" stroke="#c8c8c8" stroke-width="5" fill="none" opacity=".5" stroke-linecap="round"/>`
    : `<g><ellipse cx="${cx}" cy="${top - 40}" rx="110" ry="130" fill="url(#bkF)"/><path d="M${cx} ${top - 4} v-14" stroke="#222" stroke-width="3"/>
       <path d="M${cx} ${top - 88} q22 34 10 62 q-10 14 -20 0 q-12 -28 10 -62z" fill="#ffc44a"/><path d="M${cx} ${top - 62} q10 18 4 32 q-4 6 -8 0 q-6 -14 4 -32z" fill="#fff6d8"/></g>`;
  const tankard = (x, y, s, f) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="96" rx="58" ry="12" fill="#000" opacity=".4"/>
    <path d="M-44 0 h88 l-4 92 h-80z" fill="#6a4a2a"/><path d="M-44 0 h88" stroke="#3a2a18" stroke-width="6"/>${[18, 50, 80].map(yy => `<path d="M-43 ${yy} h86" stroke="#8a8a8a" stroke-width="6"/>`).join('')}
    <path d="M44 18 q44 4 40 34 q-4 28 -42 28" fill="none" stroke="#5a3a20" stroke-width="12"/>${f ? `<ellipse cx="0" cy="2" rx="42" ry="9" fill="#f4e8c8"/><path d="M-40 2 q10 -16 22 -6 q12 -14 24 -2 q12 -10 20 6" fill="#f8f0d8"/>` : ''}</g>`;
  const bread = `<g transform="translate(470 650)"><ellipse cx="0" cy="44" rx="110" ry="16" fill="#000" opacity=".35"/><path d="M-96 30 q0 -66 96 -66 q96 0 96 66 z" fill="#a8662a"/>
    <path d="M-60 -10 q20 -14 30 6 M-6 -22 q20 -14 30 6 M44 -8 q16 -10 24 8" stroke="#7a4418" stroke-width="5" fill="none"/><path d="M96 30 q8 -30 -14 -44 l-30 74z" fill="#f0d8a8"/></g>`;
  const dice = `<g transform="translate(1110 610)"><ellipse cx="0" cy="92" rx="70" ry="14" fill="#000" opacity=".4"/><path d="M-52 0 h104 l-10 90 h-84z" fill="#3a2418"/><ellipse cx="0" cy="0" rx="52" ry="12" fill="#1a0e08"/>
    <path d="M-20 -6 l16 -26 l18 22 z" fill="#c03030"/><path d="M6 -4 l24 -20 l10 22 z" fill="#e8d8b0"/><path d="M-40 -2 l12 -18 l14 16 z" fill="#3060a0"/></g>
    <g transform="translate(1230 700) rotate(20)"><path d="M0 -26 l24 14 v24 l-24 14 l-24 -14 v-24z" fill="#7a1418"/><path d="M0 -26 l24 14 l-24 14 l-24 -14z" fill="#a02a2a"/><text x="0" y="-4" text-anchor="middle" font-family="Georgia,serif" font-size="16" fill="#f4e4c0">20</text></g>`;
  const windowEyes = red ? `<g opacity=".95"><ellipse cx="1300" cy="250" rx="13" ry="7" fill="#e02020"/><ellipse cx="1350" cy="250" rx="13" ry="7" fill="#e02020"/><circle cx="1300" cy="250" r="3" fill="#200"/><circle cx="1350" cy="250" r="3" fill="#200"/></g>` : '';
  const head = out ? 'Back to the table' : 'A short rest';
  const sub = out ? 'The candle is out. Take your seats.' : `Back in ${mins} minute${mins === 1 ? '' : 's'}${at ? `, at ${esc(at)}` : ''}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${w}" height="${Math.round(w * H / W)}">
    <defs><radialGradient id="bkF" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${top - 40}" r="130"><stop offset="0" stop-color="#ffd890" stop-opacity=".7"/><stop offset="1" stop-color="#ff9a30" stop-opacity="0"/></radialGradient>
      <radialGradient id="bkL" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${top}" r="${300 + 700 * (out ? 0 : .4 + .6 * k)}"><stop offset="0" stop-color="#ffb050" stop-opacity="${out ? 0 : .38}"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>
    <rect width="${W}" height="${H}" fill="#140c08"/>
    ${Array.from({ length: 9 }, (_, i) => `<rect x="${i * 180}" y="0" width="176" height="560" fill="${i % 2 ? '#241812' : '#20150f'}"/>`).join('')}
    <path d="M1200 140 h240 v240 h-240z" fill="#06070c" stroke="#3a2818" stroke-width="16"/><path d="M1320 140 v240 M1200 260 h240" stroke="#3a2818" stroke-width="10"/>
    <path d="M1206 300 q60 -40 120 -10 q50 20 110 -16 v100 h-230z" fill="#1a2028" opacity=".7"/>${windowEyes}
    <path d="M0 560 H${W} V${H} H0z" fill="#3a2414"/>${Array.from({ length: 5 }, (_, i) => `<path d="M0 ${600 + i * 66} H${W}" stroke="#2a180c" stroke-width="3"/>`).join('')}
    <rect width="${W}" height="${H}" fill="url(#bkL)"/>
    ${bread}${tankard(300, 560, 1.1, true)}${tankard(1380, 600, .9, false)}${dice}
    <g><ellipse cx="${cx}" cy="${base + 26}" rx="120" ry="24" fill="#000" opacity=".45"/><ellipse cx="${cx}" cy="${base + 10}" rx="110" ry="24" fill="#8a6a3a"/><ellipse cx="${cx}" cy="${base + 4}" rx="94" ry="18" fill="#b08a4a"/>
      <path d="M${cx + 104} ${base + 6} q46 -4 40 26 q-6 22 -36 10" fill="none" stroke="#8a6a3a" stroke-width="9"/>
      <rect x="${cx - 40}" y="${top}" width="80" height="${base - top}" fill="${wax}"/><rect x="${cx - 40}" y="${top}" width="18" height="${base - top}" fill="#fff" opacity=".25"/><rect x="${cx + 22}" y="${top}" width="18" height="${base - top}" fill="#000" opacity=".08"/>
      <ellipse cx="${cx}" cy="${top}" rx="40" ry="9" fill="#e4d6b4"/>${drips}<path d="M${cx - 60} ${base} q30 -16 60 -6 q30 -12 64 6" fill="${wax}"/></g>
    ${flame}
    <text x="${cx}" y="110" text-anchor="middle" font-family="Georgia,serif" font-size="70" fill="#f0e0c0" letter-spacing="3">${head}</text>
    <text x="${cx}" y="170" text-anchor="middle" font-family="Georgia,serif" font-size="36" font-style="italic" fill="#d8b880">${sub}</text>
    <rect width="${W}" height="${H}" fill="none" stroke="#000" stroke-width="60" opacity=".4"/></svg>`;
}
