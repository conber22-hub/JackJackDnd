/* The few small fields a card's picture is drawn from (a session number, a place id and its mood, a creature,
   what was found, the Gaze, a relic, a night scene, the rest, days off, the fortune, a clock, a face, one of the folk, one of the court, a quest's scroll, a turn of the Wanderer's road, a thing handled, a sigil, the party's holding, a hidden refuge, a signpost, a roadside horror, a side road's place, what the road shows, a word with the folk, the Whim Die, a blast, a shove, a class feature's crest, a room read aloud, something carved or written, the halls shifting, a garrison raised, the scene being set).
   The Chronicle keeps these with each card it records, so the record is illustrated, and each device paints the
   picture again from them; nothing else of the card is copied, and nothing big is kept. Pure. */
const isId = v => typeof v === 'string' && v.length <= 60 && /^[\w .'’:-]+$/.test(v);
const tiny = v => { try { const s = JSON.stringify(v); return s && s.length <= 1600; } catch { return false; } };
export const ART_KEYS = ['poster', 'place', 'mood', 'creature', 'find', 'gaze', 'relic', 'downtime', 'wagon', 'trap', 'rest', 'night', 'seed', 'fortune', 'clock', 'face', 'folk', 'nem', 'blow', 'check', 'seep', 'puzzle', 'quest', 'journey', 'obj', 'cm', 'sigil', 'estate', 'refuge', 'sign', 'horror', 'site', 'roadev', 'talk', 'whim', 'burst', 'shove', 'feat', 'room', 'read', 'shift', 'alarm', 'prep', 'plan'];
export function artFields(c){
  if (!c || typeof c !== 'object') return null;
  const out = {};
  if (Number.isInteger(c.poster) && c.poster >= 0 && c.poster < 100) out.poster = c.poster;
  if (Number.isInteger(c.gaze) && c.gaze >= 1 && c.gaze <= 10) out.gaze = c.gaze;
  if (Number.isFinite(c.seed)) out.seed = c.seed >>> 0;
  for (const k of ['place', 'mood', 'relic', 'night', 'clock', 'face', 'journey', 'cm', 'site', 'roadev']) if (isId(c[k])) out[k] = c[k];
  if (c.creature && (isId(c.creature) || (typeof c.creature === 'object' && tiny(c.creature)))) out.creature = c.creature;
  for (const k of ['find', 'fortune']) if (Array.isArray(c[k]) && c[k].length && tiny(c[k])) out[k] = c[k];
  for (const k of ['downtime', 'wagon', 'trap', 'rest', 'sigil', 'blow', 'seep', 'puzzle']) if (c[k] && typeof c[k] === 'object' && tiny(c[k])) out[k] = c[k];
  if (c.folk && typeof c.folk === 'object' && isId(c.folk.r)){   // one of the valley's folk: role, name, who
    const n = typeof c.folk.n === 'string' && c.folk.n.length <= 60 ? c.folk.n : '', s = isId(String(c.folk.s ?? '')) ? c.folk.s : '';
    out.folk = { r:c.folk.r, n, s };
  }
  if (c.nem && typeof c.nem === 'object' && isId(c.nem.k)){   // one of the Count's court: kind, rank, name, epithet, who, scars, state
    const str = v => typeof v === 'string' && v.length <= 60 ? v : '';
    out.nem = { k:c.nem.k, r:Math.max(1, Math.min(4, c.nem.r | 0)), n:str(c.nem.n), e:str(c.nem.e), s:isId(String(c.nem.s ?? '')) ? c.nem.s : '', sc:Math.max(0, Math.min(9, c.nem.sc | 0)), st:['returning', 'dead'].includes(c.nem.st) ? c.nem.st : '' };
  }
  if (c.check && typeof c.check === 'object' && isId(c.check.id)) out.check = { id:c.check.id, ok:typeof c.check.ok === 'boolean' ? c.check.ok : null };   // a roll asked of the table
  if (c.quest && typeof c.quest === 'object' && isId(c.quest.id)) out.quest = { id:c.quest.id, s:Math.max(0, Math.min(9, c.quest.s | 0)), d:c.quest.d ? 1 : 0 };   // a quest's scroll
  if (c.obj && typeof c.obj === 'object' && isId(c.obj.a)) out.obj = { a:c.obj.a, m:isId(c.obj.m) ? c.obj.m : 'wood', ok:c.obj.ok !== false, h:!!c.obj.h };   // hands on a thing
  if (isId(c.sigil)) out.sigil = c.sigil;
  if (c.sign && typeof c.sign === 'object'){   // 🪧 a signpost: its arms, or scraped bare
    const arms = (Array.isArray(c.sign.w) ? c.sign.w : []).filter(a => Array.isArray(a) && isId(a[0]) && ['nw', 'n', 'ne', 'w', 'e', 'sw', 's', 'se'].includes(a[1])).slice(0, 6).map(a => [a[0], a[1]]);
    if (arms.length || c.sign.x) out.sign = arms.length ? { w:arms } : { x:1 };
  }
  if (c.room && typeof c.room === 'object' && isId(c.room.t)) out.room = { t:c.room.t, c:(Array.isArray(c.room.c) ? c.room.c : []).slice(0, 4).map(x => /^#[0-9a-f]{6}$/i.test(x) ? x : ''), cave:!!c.room.cave, s:Math.max(0, c.room.s | 0) };   // 🕯 a room read aloud
  if (typeof c.read === 'string' && isId(c.read)) out.read = c.read;   // 🪦 something carved, pinned or written
  if (c.shift && typeof c.shift === 'object' && isId(c.shift.k)) out.shift = { k:c.shift.k, c:(Array.isArray(c.shift.c) ? c.shift.c : []).slice(0, 4).map(x => /^#[0-9a-f]{6}$/i.test(x) ? x : '') };   // ⟲ the halls shift
  if (c.alarm && typeof c.alarm === 'object'){ const k = v => Math.max(0, Math.min(9, v | 0)); out.alarm = { g:k(c.alarm.g), w:k(c.alarm.w), r:k(c.alarm.r), c:(Array.isArray(c.alarm.c) ? c.alarm.c : []).slice(0, 3).map(x => /^#[0-9a-f]{6}$/i.test(x) ? x : '') }; }   // 🔔 the site hears the fight
  if (Number.isFinite(c.prep) && c.prep > 0) out.prep = Math.min(6, Math.round(c.prep));
  if (c.plan && typeof c.plan === 'object' && Number.isInteger(c.plan.n) && c.plan.n >= 4 && c.plan.n <= 96 && typeof c.plan.b === 'string' && /^[0-9a-f]+$/.test(c.plan.b) && c.plan.b.length <= Math.ceil(c.plan.n * c.plan.n / 4)){   // 🗺 a whole floor, inked as a chart
    const xy = v => Array.isArray(v) && v.length === 2 && v.every(k => Number.isInteger(k) && k >= 0 && k < c.plan.n) ? [v[0], v[1]] : null;
    out.plan = { n:c.plan.n, b:c.plan.b, c:(Array.isArray(c.plan.c) ? c.plan.c : []).slice(0, 3).map(v => /^#[0-9a-f]{6}$/i.test(v) ? v : ''), ...(typeof c.plan.k === 'string' && /^[0-9a-f]+$/.test(c.plan.k) && c.plan.k.length <= Math.ceil(c.plan.n * c.plan.n / 4) ? { k:c.plan.k } : {}), u:xy(c.plan.u), d:xy(c.plan.d), name:String(c.plan.name || '').replace(/[<>&"]/g, '').slice(0, 28) };
  }   // 🕯 the DM setting the scene: how many heroes wait
  if (c.feat && typeof c.feat === 'object' && isId(c.feat.id)) out.feat = { id:c.feat.id, left:Math.max(0, Math.min(20, c.feat.left | 0)), max:Math.max(0, Math.min(20, c.feat.max | 0)) };   // 🛡 a class feature spent
  if (c.shove && typeof c.shove === 'object' && ['pushed', 'prone', 'resisted', 'stuck'].includes(c.shove.o)) out.shove = { o:c.shove.o };   // 🤚 a shove and how it went
  if (c.burst && typeof c.burst === 'object'){   // 💥 a blast: its damage, its reach, how many it caught, how many saved
    const ty = isId(c.burst.ty) ? c.burst.ty.toLowerCase() : '';
    out.burst = { ty, ft:Math.max(0, Math.min(999, c.burst.ft | 0)), n:Math.max(0, Math.min(99, c.burst.n | 0)), s:Math.max(0, Math.min(99, c.burst.s | 0)) };
  }
  if (c.whim && typeof c.whim === 'object' && [4, 6, 8, 10, 12].includes(c.whim.d)){   // 🦇 the Whim Die: its size, what it rolled, the row's name
    out.whim = { d:c.whim.d, r:Math.max(1, Math.min(12, c.whim.r | 0)), n:typeof c.whim.n === 'string' ? c.whim.n.slice(0, 60) : '' };
  }
  if (c.talk && typeof c.talk === 'object' && ['persuade', 'deceive', 'intimidate', 'bribe', 'perform', 'insight', 'broke'].includes(c.talk.a)){   // 🗣 a word with one of the folk: the way, how it went, who, how they feel now
    const fo = c.talk.f && typeof c.talk.f === 'object' && isId(c.talk.f.r) ? { r:c.talk.f.r, n:typeof c.talk.f.n === 'string' && c.talk.f.n.length <= 60 ? c.talk.f.n : '', s:isId(String(c.talk.f.s ?? '')) ? c.talk.f.s : '' } : null;
    out.talk = { a:c.talk.a, ok:!!c.talk.ok, f:fo, now:['friendly', 'indifferent', 'hostile', 'terrified'].includes(c.talk.now) ? c.talk.now : '' };
  }
  if (c.horror && typeof c.horror === 'object' && isId(c.horror.id)) out.horror = { id:c.horror.id, b:c.horror.b === 'reveal' ? 'reveal' : 'approach' };   // 🕯 a roadside horror's beat
  if (c.refuge && typeof c.refuge === 'object' && isId(c.refuge.k)) out.refuge = { k:c.refuge.k, s:['hidden', 'found', 'inside'].includes(c.refuge.s) ? c.refuge.s : 'hidden' };   // 🕳 a hidden refuge
  if (c.estate && typeof c.estate === 'object' && isId(c.estate.kind)){   // 🏰 the party's holding: what stands, what goes up, a raid and how it went
    const ids = a => (Array.isArray(a) ? a : []).filter(isId).slice(0, 24);
    out.estate = { kind:c.estate.kind, built:ids(c.estate.built), building:ids(c.estate.building), crew:Math.max(0, Math.min(9, c.estate.crew | 0)), wagons:Math.max(0, Math.min(4, c.estate.wagons | 0)),
      raid:!!c.estate.raid, after:['held', 'fell'].includes(c.estate.after) ? c.estate.after : '', seed:c.estate.seed >>> 0 };
  }
  return Object.keys(out).filter(k => k !== 'seed' && k !== 'mood').length ? out : null;
}
