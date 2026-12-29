// Équipement des apparences du catalogue (lib/heroLooks.js, champ `gear`) pour les silhouettes communes (humain, ange, démon,
// néphilim) : arme dans la main du bras x+ (arms[1]), bouclier / arc / orbe dans l'autre. Repère d'une pièce : la main, y vers le haut.
// `accent` = couleur secondaire de la tenue (face du bouclier, cristal, orbe). Le Spectre réutilise lantern() (three/spectre.js).
import * as THREE from 'three'; import { GEAR2 } from './gear2.js';
const M = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.75, metalness: 0, ...o });
const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; return o; };
const glow = (c, i = 3) => M(c, { emissive: c, emissiveIntensity: i });
const steel = () => M(0xc8ccd6, { roughness: 0.3, metalness: 0.8 }), wood = () => M(0x5a3a22, { roughness: 0.85 }), gold = () => M(0xe0b54a, { roughness: 0.3, metalness: 0.8 });
const rod = (len, mat, y0, r = 0.016) => mesh(new THREE.CylinderGeometry(r, r, len, 8), mat, 0, y0 + len / 2, 0);
const HAND = new THREE.Vector3(0, -0.36, 0.02);

export function sword(k = 1, blade = steel()) {
  const s = new THREE.Group();
  s.add(rod(0.1, M(0x3a2418), -0.05, 0.018), mesh(new THREE.SphereGeometry(0.025, 8, 6), gold(), 0, -0.07, 0), mesh(new THREE.BoxGeometry(0.15, 0.025, 0.035), gold(), 0, 0.06, 0));
  s.add(mesh(new THREE.BoxGeometry(0.038, 0.48, 0.01), blade, 0, 0.31, 0));
  const tip = mesh(new THREE.ConeGeometry(0.027, 0.07, 4), blade, 0, 0.585, 0); tip.rotation.y = Math.PI / 4; tip.scale.z = 0.3; s.add(tip);
  s.scale.setScalar(k); return s;
}
function shield(accent) {
  const s = new THREE.Group(), face = mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.03, 22), M(accent, { roughness: 0.5, metalness: 0.3 }));
  face.rotation.x = Math.PI / 2; s.add(face, mesh(new THREE.TorusGeometry(0.17, 0.016, 6, 28), gold()), mesh(new THREE.SphereGeometry(0.045, 10, 8), gold(), 0, 0, 0.02));
  s.add(mesh(new THREE.BoxGeometry(0.035, 0.26, 0.01), M(0xf4efe4), 0, 0, 0.018), mesh(new THREE.BoxGeometry(0.26, 0.035, 0.01), M(0xf4efe4), 0, 0.03, 0.018));
  return s;
}
function bow() {
  const b = new THREE.Group(), limb = mesh(new THREE.TorusGeometry(0.34, 0.018, 6, 24, Math.PI * 0.75), wood());
  limb.rotation.z = Math.PI * 0.625; limb.position.x = 0.34; b.add(limb, mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.628, 4), M(0xeeeeee), 0.21, 0, 0));
  b.rotation.y = Math.PI / 2; return b;
}
function quiver() {
  const q = new THREE.Group(); q.add(rod(0.32, M(0x6a4428), -0.16, 0.05));
  for (let j = 0; j < 3; j++) q.add(mesh(new THREE.ConeGeometry(0.018, 0.06, 4), M(j === 1 ? 0xc83a2a : 0xf4f0e8), (j - 1) * 0.025, 0.2, 0));
  q.position.set(-0.08, 0.74, -0.2); q.rotation.z = -0.45; return q;
}
function polearm(len, top) { const p = new THREE.Group(); p.add(rod(len, wood(), -0.3, 0.014), ...top(len - 0.3)); p.rotation.x = 0.12; return p; }
const spear = () => polearm(1.3, y => { const b = mesh(new THREE.ConeGeometry(0.038, 0.22, 4), steel(), 0, y + 0.11, 0); b.scale.z = 0.35; return [b, mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.04, 8), gold(), 0, y, 0)]; });
const trident = accent => polearm(1.25, y => [mesh(new THREE.BoxGeometry(0.17, 0.02, 0.02), steel(), 0, y + 0.01, 0),
  ...[-1, 0, 1].map(i => mesh(new THREE.ConeGeometry(0.016, i ? 0.15 : 0.2, 6), glow(accent, 0.8), i * 0.075, y + (i ? 0.085 : 0.11), 0))]);
function staff(accent) {
  const s = polearm(1.15, y => [mesh(new THREE.TorusGeometry(0.06, 0.012, 6, 18), gold(), 0, y + 0.06, 0)]), crystal = mesh(new THREE.OctahedronGeometry(0.055), glow(accent, 2.5), 0, 0.91, 0);
  crystal.castShadow = false; s.add(crystal, new THREE.PointLight(accent, 0.8, 1.6).translateY(0.91)); s.userData.tick = t => { crystal.rotation.y = t * 1.5; }; return s;
}
function axe() {
  const a = new THREE.Group(), blade = M(0x9a9aa6, { roughness: 0.3, metalness: 0.75, emissive: 0x5a0a04, emissiveIntensity: 0.35 });
  a.add(rod(0.9, wood(), -0.25, 0.018));
  const b = mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.02, 16, 1, false, 0, Math.PI), blade, 0.01, 0.55, 0); b.rotation.x = Math.PI / 2; a.add(b);   // lame en demi-lune côté x+
  const spike = mesh(new THREE.ConeGeometry(0.025, 0.1, 6), blade, -0.06, 0.55, 0); spike.rotation.z = Math.PI / 2; a.add(spike, mesh(new THREE.ConeGeometry(0.02, 0.08, 6), blade, 0, 0.69, 0));
  a.rotation.x = 0.15; return a;
}
function orb(accent) {
  const o = new THREE.Group(), core = mesh(new THREE.SphereGeometry(0.085, 16, 12), glow(accent, 3)), ring = mesh(new THREE.TorusGeometry(0.13, 0.007, 6, 32), glow(0xffffff, 2));
  core.castShadow = ring.castShadow = false; o.add(core, ring, new THREE.PointLight(accent, 1, 2)); o.position.set(0, 0.18, 0.14);
  let y0; o.userData.tick = t => { y0 ??= o.position.y; o.position.y = y0 + Math.sin(t * 2) * 0.03;   // y0 : position dans la main (posée par inHand)
    ring.rotation.set(t * 1.3, t * 0.7, 0); }; return o;
}
/** Lanterne tenue par l'anse (lumière chaude) : Spectre « Lanternier des Âmes ». */
export function lantern(c = 0xffb040) {
  const l = new THREE.Group(), iron = M(0x2a2420, { roughness: 0.5, metalness: 0.6 });
  l.add(mesh(new THREE.TorusGeometry(0.03, 0.006, 6, 16, Math.PI), iron, 0, 0, 0), mesh(new THREE.ConeGeometry(0.055, 0.04, 6), iron, 0, -0.02, 0));
  const glass = mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.09, 6), glow(c, 2.2), 0, -0.085, 0); glass.castShadow = false;
  l.add(glass, mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.02, 6), iron, 0, -0.14, 0), new THREE.PointLight(c, 1.4, 3).translateY(-0.085));
  l.userData.tick = t => { glass.material.emissiveIntensity = 2 + Math.sin(t * 7) * 0.3; }; return l;
}
const inHand = (arm, item, rx = 0.25) => { item.position.add(HAND); item.rotation.x += rx; arm.add(item); return item; };
/** gear → pose l'équipement sur le personnage ; renvoie l'animation (ou null). */
export const GEAR = {
  paladin: (arms, body, accent) => { inHand(arms[1], sword()); const s = shield(accent); s.position.set(-0.07, -0.24, 0.06); s.rotation.y = -0.5; arms[0].add(s); },
  bow: (arms, body) => { inHand(arms[0], bow(), 0); body.add(quiver()); },
  spear: arms => { inHand(arms[1], spear(), 0); },
  trident: (arms, body, accent) => { inHand(arms[1], trident(accent), 0); },
  staff: (arms, body, accent) => inHand(arms[1], staff(accent), 0).userData.tick,
  axe: arms => { inHand(arms[1], axe(), 0); },
  twinblades: (arms, body, accent) => { for (const a of arms) inHand(a, sword(0.75, glow(accent, 0.9))); },
  orb: (arms, body, accent) => inHand(arms[0], orb(accent), 0).userData.tick,
};
export function addGear(gear, arms, body, accent) { return (GEAR[gear] ?? GEAR2[gear])?.(arms, body, accent) ?? null; }
