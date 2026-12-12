/* 🍂 THE SEASON IN THE AIR — what the valley's calendar (engine/valley-calendar.js seasonDrift) sets drifting round
   the camera on an outdoor map, on the graphics card like the snow (render/living.js):
   · leaves through the autumn moons, tumbling as they fall and blowing downwind (red as blood from Gaze 6);
   · petals in the Blossom Moon, by day, pale and slow;
   · fireflies on summer nights, hanging low over the grass and blinking (embers from Gaze 8).
   Rain, sleet and snow wash them out. Only the look: nothing here changes a rule or what anyone can see. */
import * as THREE from 'three';
import { planSnow } from './barovia-living-state.js';
import { gfx } from './gfx.js';
import { scene, renderer } from './scene.js';
import { wind } from './wind.js';

const BOX = 30, SKY = 11;
const COUNT = { leaves:{ low:60, medium:140, high:240 }, petals:{ low:50, medium:120, high:200 }, fireflies:{ low:30, medium:60, high:100 } };
const PALETTE = {
  leaves:['#b8641c', '#d08a2a', '#8a3a14', '#c8a030', '#7a4a1c', '#a8501a'],
  leavesRed:['#8a1010', '#b01c14', '#6a0808', '#c42a1a', '#5a0a0c'],
  petals:['#f4e0e6', '#ead0dc', '#fff4f4', '#e0c4d4'],
  fireflies:['#d8f070', '#c8f080', '#f0f490'],
  firefliesRed:['#ff5a20', '#ff7a30', '#e84018'],
};
const KIND_ID = { leaves:0, petals:1, fireflies:2 };

const V = `
  attribute float aSpeed; attribute float aSize; attribute float aPhase; attribute vec3 aColor;
  uniform float uTime; uniform float uDrift; uniform float uPointScale; uniform float uKind;
  varying float vOpacity; varying float vRot; varying vec3 vColor;
  #include <fog_pars_vertex>
  void main(){
    vec3 p = position;
    if ( uKind < 1.5 ){
      // leaves and petals: a slow fall, a wide sway, blown downwind
      float fall = aSpeed * ( uKind < .5 ? .42 : .26 );
      p.y = mod( p.y - uTime * fall + ${SKY.toFixed(1)} * 2048., ${SKY.toFixed(1)} );
      p.x = mod( p.x + ${(BOX / 2).toFixed(1)} + uTime * uDrift * ( .5 + aSpeed * .5 ) + ${BOX.toFixed(1)} * 2048., ${BOX.toFixed(1)} ) - ${(BOX / 2).toFixed(1)};
      p.x += sin( uTime * ( .6 + aSpeed * .3 ) + aPhase * 2.1 ) * .55;
      p.z += cos( uTime * .45 + aPhase ) * .4;
      vRot = uTime * ( .8 + aSpeed ) * ( mod( aPhase, 2. ) < 1. ? 1. : -1. ) + aPhase;
      vOpacity = .9;
    } else {
      // fireflies: low over the grass, wandering, blinking
      p.y = .35 + mod( p.y, 2.4 ) + sin( uTime * .7 + aPhase ) * .35;
      p.x += sin( uTime * .23 * aSpeed + aPhase * 1.3 ) * 1.6;
      p.z += cos( uTime * .19 * aSpeed + aPhase * 2.2 ) * 1.6;
      vRot = 0.;
      vOpacity = pow( max( 0., sin( uTime * ( .9 + aSpeed * .7 ) + aPhase * 3. ) ), 5. );
    }
    vColor = aColor;
    vec4 mvPosition = modelViewMatrix * vec4( p, 1. );
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = clamp( uPointScale * aSize / max( 1., -mvPosition.z ), 1., 28. );
    #include <fog_vertex>
  }`;
const F = `
  uniform float uKind; varying float vOpacity; varying float vRot; varying vec3 vColor;
  #include <fog_pars_fragment>
  void main(){
    vec2 q = gl_PointCoord - .5;
    float a;
    vec3 c = vColor;
    if ( uKind < 1.5 ){
      float s = sin( vRot ), k = cos( vRot );
      vec2 r = vec2( k * q.x - s * q.y, s * q.x + k * q.y );
      // a leaf: pointed at both ends, a darker vein down its middle; a petal: rounder
      vec2 e = uKind < .5 ? vec2( r.x * 2.3, r.y * 1.05 ) : vec2( r.x * 1.6, r.y * 1.2 );
      float d = length( e ) + ( uKind < .5 ? abs( r.y ) * .35 : 0. );
      a = 1. - smoothstep( .38, .47, d );
      if ( uKind < .5 ) c *= .78 + .22 * smoothstep( .0, .05, abs( r.x ) );
      c *= .85 + .3 * ( .5 - r.y );
    } else {
      float d = length( q );
      a = pow( 1. - smoothstep( .0, .5, d ), 2.2 );
      c = mix( c, vec3( 1. ), 1. - smoothstep( .0, .12, d ) );
    }
    if ( a * vOpacity < .02 ) discard;
    gl_FragColor = vec4( c, a * vOpacity );
    #include <fog_fragment>
  }`;

let fx = null;
function make(kind, red){
  const n = COUNT[kind][gfx.quality] ?? COUNT[kind].medium;
  const pts = planSnow({ width:BOX, height:BOX, seed:'barovia-' + kind, count:n, skyHeight:SKY });
  const pal = PALETTE[kind + (red ? 'Red' : '')] || PALETTE[kind], col = new THREE.Color();
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pts.flatMap(p => [p.x, p.y, p.z]), 3));
  g.setAttribute('aSpeed', new THREE.Float32BufferAttribute(pts.map(p => p.speed), 1));
  g.setAttribute('aSize', new THREE.Float32BufferAttribute(pts.map(p => p.size * (kind === 'fireflies' ? .8 : 1.6)), 1));
  g.setAttribute('aPhase', new THREE.Float32BufferAttribute(pts.map(p => p.phase), 1));
  g.setAttribute('aColor', new THREE.Float32BufferAttribute(pts.flatMap((p, i) => col.set(pal[(i * 7 + Math.floor(p.phase * 3)) % pal.length]).toArray()), 3));
  const m = new THREE.Points(g, new THREE.ShaderMaterial({
    uniforms:{ ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), uTime:wind.time, uDrift:{ value:0 }, uPointScale:{ value:40 }, uKind:{ value:KIND_ID[kind] } },
    vertexShader:V, fragmentShader:F, transparent:true, depthWrite:false, fog:true,
    blending:kind === 'fireflies' ? THREE.AdditiveBlending : THREE.NormalBlending }));
  m.frustumCulled = false; m.rotation.y = -Math.atan2(.34, .94); m.name = `Barovia · ${kind} in the air`;
  m.userData = { key:`${kind}|${red ? 1 : 0}|${n}` };
  return m;
}
const drop = () => { if (!fx) return; scene.remove(fx); fx.geometry.dispose(); fx.material.dispose(); fx = null; };

/* Each frame (render/ambience.js): drift = seasonDrift(...) or null; at = where the camera looks. */
export function updateSeasonFx(drift, at){
  if (!drift){ drop(); return null; }
  const n = COUNT[drift.kind]?.[gfx.quality] ?? COUNT[drift.kind]?.medium; if (!n){ drop(); return null; }
  const key = `${drift.kind}|${drift.red ? 1 : 0}|${n}`;
  if (fx && fx.userData.key !== key) drop();
  if (!fx){ fx = make(drift.kind, !!drift.red); scene.add(fx); }
  fx.material.uniforms.uPointScale.value = renderer.domElement.height * .5 * (drift.kind === 'fireflies' ? .12 : .2);
  fx.material.uniforms.uDrift.value = drift.kind === 'fireflies' ? 0 : .15 + wind.force.value * 1.3;
  fx.position.set(at.x, at.y - (drift.kind === 'fireflies' ? 0 : 1), at.z);
  return fx;
}
// For the console and the tests: what is drifting, and how many.
export const seasonInfo = () => fx ? { name:fx.name, n:fx.geometry.attributes.position.count } : null;
