import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { beaconMessage, beaconSVG, BEACON_VIEWS } from '../src/engine/beacon-art.js';

test('three views, anything else is the dark beacon', () => {
  assert.deepEqual(BEACON_VIEWS, ['dark', 'lit', 'afar']);
  assert.deepEqual(beaconMessage('lit', 4), { t:'beacon', view:'lit', gaze:4 });
  assert.equal(beaconMessage('bogus').view, 'dark');
  assert.equal(beaconMessage('dark', 99).gaze, 10);
});

test('dark: an empty cage; lit: the fire, the beam and sparks in the snow', () => {
  const dark = beaconSVG(beaconMessage('dark')), lit = beaconSVG(beaconMessage('lit'));
  assert.match(dark, /THE BEACON IS DARK/);
  assert.doesNotMatch(dark, /url\(#bcCore\)/);
  assert.doesNotMatch(dark, /url\(#bcBeam\)/);
  assert.match(lit, /THE BEACON BURNS/);
  assert.match(lit, /url\(#bcCore\)/);
  assert.match(lit, /url\(#bcBeam\)/);
  assert.match(lit, /#ffd880/);   // a spark
  assert.equal(beaconSVG(beaconMessage('lit')), lit, 'the same painting every time');
});

test('afar: across the lake, the castle\'s eye open only from Gaze 6', () => {
  const calm = beaconSVG(beaconMessage('afar', 3)), red = beaconSVG(beaconMessage('afar', 6));
  assert.match(calm, /Lake Zarovich/);
  assert.doesNotMatch(calm, /#e02010/);
  assert.match(red, /#e02010/);
  assert.match(red, /#a01010/);
});

test('wired: session 16 on the Story tab, the TV case, the DM action', () => {
  const panels = readFileSync(new URL('../src/ui/panels.js', import.meta.url), 'utf8');
  assert.match(panels, /if \(n !== 16\) return ''/);
  for (const v of BEACON_VIEWS) assert.match(panels, new RegExp(`data-act="ntBeacon" data-k="${v}"`));
  assert.match(readFileSync(new URL('../src/ui/screen.js', import.meta.url), 'utf8'), /case 'beacon'/);
  assert.match(readFileSync(new URL('../src/ui/events.js', import.meta.url), 'utf8'), /case 'ntBeacon': showBeacon/);
});
