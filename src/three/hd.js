// Remplacement progressif d'un modèle léger par son modèle HD (lib/graphics.js). Les géométries et matériaux HD sont partagés entre
// toutes les copies et gardés en mémoire : `userData.shared` les protège de la libération faite par la scène (freeTree).
import * as THREE from 'three'; import { hdFile } from '../lib/graphics.js';
const ready = new Map(), pending = new Map(); let done = 0, total = 0, tools = null;
const progress = () => globalThis.dispatchEvent?.(new CustomEvent('ange:hd', { detail: { done, total } }));
/** Avancement des téléchargements : { done, total }. */
export const hdProgress = () => ({ done, total });
/** Charge un modèle une seule fois ; échec (réseau) = rejet, et l'appel suivant réessaie. */
export function loadHD(url) {
  if (!pending.has(url)) { total++; progress();
    pending.set(url, import('./hdLoader.js').then(m => { tools = m; return m.loadGLB(url); }).then(s => {
      s.traverse(o => { if (!o.isMesh) return; o.userData.shared = true; const glow = o.material.emissiveIntensity > 1 || o.material.name.startsWith('lumiere'); o.castShadow = !glow && !o.material.transparent; o.receiveShadow = !glow; if (o.isSkinnedMesh) o.frustumCulled = false; });
      ready.set(url, s); done++; progress(); return s; }, e => { pending.delete(url); total--; progress(); throw e; })); }
  return pending.get(url);
}
// Pièces animées d'un modèle : le début du nom de l'objet (Blender) dit le mouvement ; réglages dans ses propriétés (extras glTF).
const ANIM = {
  drapeau: (o, i) => t => { o.rotation.y = Math.sin(t * 2.4 + i) * 0.3; },
  flamme: (o, i) => t => { o.scale.y = 0.9 + Math.sin(t * 9 + i * 2) * 0.15; },
  tourne: (o, i, u) => { const a = u.axe ?? 'y', r0 = o.rotation[a]; return t => { o.rotation[a] = r0 + t * (u.v ?? 0.8); }; },
  flotte: (o, i, u) => { const y0 = o.position.y; return t => { o.position.y = y0 + Math.sin(t * 1.6 + i) * (u.amp ?? 0.05); o.rotation.y = t * (u.v ?? 0.5); }; },
  orbite: (o, i, u) => { const y0 = o.position.y, r = Math.hypot(o.position.x, o.position.z), a0 = Math.atan2(o.position.z, o.position.x); return t => { const a = a0 + t * (u.v ?? 0.6); o.position.set(Math.cos(a) * r, y0 + Math.sin(t * 1.3 + i) * 0.08, Math.sin(a) * r); o.rotation.y = -a; }; },
  voile: o => { const m = o.material = o.material.clone(), a = m.opacity; return t => { m.opacity = a * (0.75 + Math.sin(t * 2.2) * 0.25); }; },
  balance: (o, i, u) => { const a = u.axe ?? 'z', r0 = o.rotation[a]; return t => { o.rotation[a] = r0 + Math.sin(t * (u.v ?? 1.5)) * (u.amp ?? 0.2); }; },
};
// Êtres vivants (modeles/vivant.py) : les mouvements sont des données du squelette. `mouv` = [os, axe, base, amplitude, vitesse, phase]
// au repos ; `marche` = [os, axe, amplitude, phase, décalage] ajouté selon la vitesse de déplacement ; `assis` = [os, axe, angle] (cavalier).
const data = s => { try { return JSON.parse(s ?? '[]'); } catch { return []; } }, WP = new THREE.Vector3();
function alive(g, sq) {
  const bones = {}; sq.traverse(o => { if (o.isBone) bones[o.name] = { o, p: o.position.clone(), r: [0, 0, 0] }; });
  const known = l => l.filter(m => bones[m[0]]), mouv = known(data(sq.userData.mouv)), marche = known(data(sq.userData.marche)), assis = known(data(sq.userData.assis)), I = { x: 0, y: 1, z: 2 }, list = Object.values(bones);
  let last = null, t0 = 0, pas = 0, k = 0;
  return t => {
    g.getWorldPosition(WP); const dt = Math.min(0.1, Math.max(0, t - t0)), d = last ? Math.hypot(WP.x - last.x, WP.z - last.z) : 0; (last ??= new THREE.Vector3()).copy(WP); t0 = t;
    const riding = g.userData.monte ?? g.parent?.userData.monte; if (dt > 0) { k += ((!riding && d / dt > 0.15 && d < 2 ? 1 : 0) - k) * Math.min(1, dt * 8); pas += Math.min(d * 7, dt * 14); }
    for (const b of list) { b.r[0] = b.r[1] = b.r[2] = 0; b.y = 0; }
    for (const [n, a, base, amp, v, ph] of mouv) { const b = bones[n]; if (a === 'tour') b.r[1] += base + t * v; else { const x = base + Math.sin(t * v + ph) * amp; if (a === 'py') b.y += x; else if (a[0] === 's') b.o.scale[a[1]] = x; else b.r[I[a]] += x; } }
    if (k > 0.01) for (const [n, a, amp, ph, off] of marche) { const b = bones[n], x = (Math.sin(pas + ph) + off) * amp * k; if (a === 'py') b.y += Math.abs(x); else b.r[I[a]] += x; }
    if (riding) for (const [n, a, x] of assis) bones[n].r[I[a]] += x;
    for (const b of list) { b.o.rotation.set(b.r[0], b.r[1], b.r[2]); b.o.position.y = b.p.y + b.y; }
  };
}
/** Copie animée d'un modèle chargé (matériaux partagés, sauf les voiles d'énergie, pulsés). `saddle` = assise d'un cavalier. */
export function animated(src) {
  const g = tools.clone(src), fns = [], u = g.userData; let i = 0;
  const sq = g.getObjectByName('squelette');
  if (sq) { const s = data(sq.userData.selle); if (s.length === 3) u.saddle = new THREE.Vector3(...s); u.long = sq.userData.long;
    if (sq.userData.fantome) g.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); Object.assign(o.material, { transparent: true, opacity: 0.62 }); if (!o.material.name.startsWith('lumiere')) { o.material.emissive.set(0x5a8ad0); o.material.emissiveIntensity = 0.35; } } });
    fns.push(alive(g, sq)); }
  else g.traverse(o => { const f = ANIM[/^[a-z]*/.exec(o.name)[0]]; if (f) fns.push(f(o, i++, o.userData)); });
  u.tick = t => fns.forEach(f => f(t)); u.box = src.userData.box ??= new THREE.Box3().setFromObject(src); u.height = u.box.max.y; return g;
}
/** Libère un modèle retiré de la scène (sauf ce qui est partagé) ; `dead` : un modèle HD encore en téléchargement ne s'y posera pas. */
export const freeTree = g => g.traverse(o => { o.userData.dead = true; o.skeleton?.dispose(); if (o.userData.shared) return;   // squelette : propre à chaque copie, sa texture d'os s'accumulait
  o.geometry?.dispose(); for (const m of [].concat(o.material ?? [])) { m.map?.dispose(); m.dispose(); } });
/** Fin d'un rendu (scène fermée) : TOUT est détaché de lui, même ce qui est partagé — les modèles HD gardés en mémoire retiendraient
 *  sinon chaque ancien rendu et son canvas. Sans danger : un objet partagé est renvoyé à la carte graphique à son prochain usage. */
export const detachAll = (scene, extra = []) => { const mat = m => { for (const v of Object.values(m)) if (v?.isTexture) v.dispose(); m.dispose(); };
  scene.traverse(o => { o.userData.dead = true; o.skeleton?.dispose(); o.geometry?.dispose(); if (o.isInstancedMesh || o.isLight) o.dispose?.(); for (const m of [].concat(o.material ?? [])) mat(m); for (const k of ['customDepthMaterial', 'customDistanceMaterial']) if (o[k]) mat(o[k]); }); for (const x of extra) x.dispose(); };
/** Renvoie le modèle léger `makeLight()`, remplacé par le modèle HD `key` dès qu'il est là (tout de suite s'il est déjà en mémoire).
 *  `build(src)` : prépare la copie HD (défaut : `animated`). `userData.onSwap` est appelé après le remplacement. */
export function withHD(key, makeLight, build = animated) {
  const url = hdFile(key); if (!url) return makeLight();
  if (ready.has(url)) return build(ready.get(url));
  const host = new THREE.Group(); let cur = makeLight(); host.add(cur); const u = host.userData = { ...cur.userData, tick: t => cur.userData.tick?.(t) };
  loadHD(url).then(src => { if (u.dead) return; const hd = build(src); host.remove(cur); freeTree(cur); cur = hd; host.add(hd); Object.assign(u, hd.userData, { tick: u.tick, onSwap: u.onSwap }); u.onSwap?.(); }).catch(() => { /* réseau : le modèle léger reste */ });
  return host;
}
