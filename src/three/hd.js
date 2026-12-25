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
  balance: (o, i, u) => { const a = u.axe ?? 'z', r0 = o.rotation[a]; return t => { o.rotation[a] = r0 + Math.sin(t * (u.v ?? 1.5)) * (u.amp ?? 0.2); }; },
};
/** Copie animée d'un modèle chargé (matériaux partagés, sauf les voiles d'énergie, pulsés). */
export function animated(src) {
  const g = tools.clone(src), fns = []; let i = 0;
  g.traverse(o => { const f = ANIM[o.name.split(/[^a-z]/)[0]]; if (f) fns.push(f(o, i++, o.userData)); });
  g.userData.tick = t => fns.forEach(f => f(t)); g.userData.height = new THREE.Box3().setFromObject(g).max.y; return g;
}
/** Libère un modèle retiré de la scène (sauf ce qui est partagé) ; `dead` : un modèle HD encore en téléchargement ne s'y posera pas. */
export const freeTree = g => g.traverse(o => { o.userData.dead = true; if (o.userData.shared) return; o.geometry?.dispose(); for (const m of [].concat(o.material ?? [])) { m.map?.dispose(); m.dispose(); } });
/** Renvoie le modèle léger `makeLight()`, remplacé par le modèle HD `key` dès qu'il est là (tout de suite s'il est déjà en mémoire).
 *  `build(src)` : prépare la copie HD (défaut : `animated`). `userData.onSwap` est appelé après le remplacement. */
export function withHD(key, makeLight, build = animated) {
  const url = hdFile(key); if (!url) return makeLight();
  if (ready.has(url)) return build(ready.get(url));
  const host = new THREE.Group(); let cur = makeLight(); host.add(cur); const u = host.userData = { ...cur.userData, tick: t => cur.userData.tick?.(t) };
  loadHD(url).then(src => { if (u.dead) return; const hd = build(src); host.remove(cur); freeTree(cur); cur = hd; host.add(hd); Object.assign(u, hd.userData, { tick: u.tick, onSwap: u.onSwap }); u.onSwap?.(); }).catch(() => { /* réseau : le modèle léger reste */ });
  return host;
}
