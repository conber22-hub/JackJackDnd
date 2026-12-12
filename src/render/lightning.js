/* ⚡ LIGHTNING — the storm's bolts and flashes on an outdoor map (engine/lightning.js has the timing and the shape).
   A bolt forks down beyond the trees in front of the camera, and the whole map flashes for a beat: a cold light
   from above and a lift in the ambient light, both back to nothing between strikes. Only the look. */
import * as THREE from 'three';
import { scene, camera } from './scene.js';
import { nextStrike, flashAt, flashColour, boltPoints, FLASH_LONG } from '../engine/lightning.js';

let sun = null, glow = null, bolt = null, next = 0, struck = -99, lastSpec = null;
const soft = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { return false; } };
const rng = Math.random;

function lights(){
  if (sun) return;
  sun = new THREE.DirectionalLight('#d6e4ff', 0); sun.position.set(-8, 30, -12); scene.add(sun); scene.add(sun.target);
  glow = new THREE.AmbientLight('#d6e4ff', 0); scene.add(glow);
}
function dropBolt(){ if (!bolt) return; scene.remove(bolt); bolt.traverse(o => { o.geometry?.dispose(); o.material?.dispose(); }); bolt = null; }
function tube(pts, r, mat){
  const path = new THREE.CurvePath();
  for (let i = 1; i < pts.length; i++) path.add(new THREE.LineCurve3(new THREE.Vector3(pts[i - 1].x, pts[i - 1].y, pts[i - 1].z), new THREE.Vector3(pts[i].x, pts[i].y, pts[i].z)));
  return new THREE.Mesh(new THREE.TubeGeometry(path, pts.length * 3, r, 4, false), mat);
}
function makeBolt(tgt, colour){
  dropBolt();
  const { main, branches } = boltPoints(rng);
  const g = new THREE.Group(), core = new THREE.MeshBasicMaterial({ color:'#ffffff', fog:false, transparent:true, depthWrite:false });
  const halo = new THREE.MeshBasicMaterial({ color:colour, fog:false, transparent:true, opacity:.35, depthWrite:false, blending:THREE.AdditiveBlending });
  g.add(tube(main, .12, core), tube(main, .45, halo));
  for (const b of branches){ g.add(tube(b, .07, core), tube(b, .25, halo)); }
  // beyond the trees, ahead of the camera and a little to one side
  const fwd = new THREE.Vector3().subVectors(tgt, camera.position).setY(0);
  if (fwd.lengthSq() < 1e-4) fwd.set(0, 0, -1);
  fwd.normalize();
  const side = new THREE.Vector3(-fwd.z, 0, fwd.x).multiplyScalar((rng() - .5) * 26);
  g.position.copy(tgt).addScaledVector(fwd, 26 + rng() * 10).add(side); g.position.y = tgt.y - 1;
  g.lookAt(camera.position.x, g.position.y, camera.position.z);
  g.renderOrder = 5; scene.add(g); bolt = g;
}

/* Each frame (render/ambience.js): spec = stormOf(...) or null when it isn't storming on an outdoor map. */
export function updateLightning(t, spec, gaze, tgt){
  if (!spec){ if (sun){ sun.intensity = 0; glow.intensity = 0; } dropBolt(); lastSpec = null; return; }
  lights();
  if (lastSpec !== spec.kind){ lastSpec = spec.kind; next = t + 1.5 + rng() * 3; }
  if (t >= next){
    struck = t; next = t + nextStrike(rng, spec, gaze);
    const c = flashColour(gaze); sun.color.set(c); glow.color.set(c);
    makeBolt(tgt, c);
  }
  const s = t - struck, f = flashAt(s, soft()) * spec.power;
  sun.intensity = f * 3.2; glow.intensity = f * 1.4;
  if (bolt){
    bolt.visible = f > .05;
    bolt.children.forEach((m, i) => { m.material.opacity = i % 2 ? Math.min(.45, f * .6) : Math.min(1, f * 1.4); });
    if (s > FLASH_LONG) dropBolt();
  }
}
export const lightningInfo = () => ({ bolt:!!bolt, next, flash:sun ? sun.intensity : 0 });
