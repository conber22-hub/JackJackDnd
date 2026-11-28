import { GEAR_WORDS } from '../data/gear-words.js';
import { SRD_WEAPONS, ARMOR_ITEMS } from '../data/srd-items.js';
import { CALLINGS } from '../data/callings.js';

const catalog = [
  ...SRD_WEAPONS.map(({ n }) => ({ item: n, kind: 'weapon' })),
  ...ARMOR_ITEMS.map(({ n }) => ({ item: n, kind: 'armor' })),
];

function ownEntry(table, key) {
  if (table && typeof key === 'string' && Object.hasOwn(table, key)) return table[key];
}

function entry(itemName, callingId) {
  return ownEntry(ownEntry(GEAR_WORDS, callingId), itemName);
}

export function gearName(itemName, callingId) {
  return entry(itemName, callingId)?.n ?? itemName;
}

export function gearLine(itemName, callingId) {
  return entry(itemName, callingId)?.line ?? '';
}

export function gearFor(callingId) {
  const words = ownEntry(GEAR_WORDS, callingId);
  if (!words) return [];
  return catalog.map(({ item, kind }) => ({ item, kind, ...words[item] }));
}

export function validateGearWords() {
  const issues = [];
  const items = new Set(catalog.map(({ item }) => item));
  for (const id of Object.keys(GEAR_WORDS)) {
    if (!Object.hasOwn(CALLINGS, id)) issues.push('Unknown Calling: ' + id);
  }
  for (const id of Object.keys(CALLINGS)) {
    const words = GEAR_WORDS[id] ?? {};
    const names = new Set();
    for (const item of Object.keys(words)) {
      if (!items.has(item)) issues.push(id + ' has unknown gear: ' + item);
    }
    for (const item of items) {
      const { n, line } = words[item] ?? {};
      const name = typeof n === 'string' ? n.trim().toLowerCase() : '';
      if (!name || n.length >= 32 || name.includes(item.toLowerCase()) || names.has(name)) {
        issues.push(id + '/' + item + ' has a missing, invalid or repeated name');
      }
      names.add(name);
      if (typeof line !== 'string' || !line.trim() || line.length >= 90) {
        issues.push(id + '/' + item + ' has a missing or invalid line');
      }
    }
  }
  return issues;
}
