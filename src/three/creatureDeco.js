// Parures des créatures du lot 2 (`p.deco`) : pièces posées sur les points d'ancrage du dos ou des épaules, communs à la version légère et au
// modèle HD (modeles/creatures2.py, mêmes formules). Point = { p: position, n: direction, k: taille }.
import * as THREE from 'three'; import { mat, mk, cone, taper, curve } from './creatures.js';
const TAU = Math.PI * 2;
/** Points d'ancrage d'un design, repère du modèle avant mise à l'échelle. */
export function anchors({ plan, p }) {
  const A = (x, y, z, n = [0, 1, 0], k = 1) => ({ p: [x, y, z], n, k }), S = p.size ?? 1;
  if (plan === 'quad') { const L = p.len ?? 1.1, G = p.girth ?? 1, K = 0.75 + 0.25 * L, r = 0.215 * G * K, y = (p.leg ?? 0.45) + 0.2 * G * K; return [0.26, 0.1, -0.06, -0.22].flatMap((z, i) => [-1, 1].map(s => A(s * r * 0.5, y + r * 0.82, z * L, [s * 0.5, 1, -0.3], (i % 2 ? 1 : 0.75) * G))); }
  if (plan === 'biped') { const H = p.h ?? 1, B = (p.bulk ?? 1), y = H * 0.8; return [-1, 1].flatMap(s => [A(s * 0.19 * B, y, -0.03, [s * 0.7, 1, -0.2], B), A(s * 0.1 * B, y - 0.02 * H, -0.12 * B, [s * 0.3, 0.9, -0.8], B), A(s * 0.07 * B, y - 0.14 * H, -0.14 * B, [s * 0.3, 0.3, -1], B * 0.8)]); }
  if (plan === 'bird') { const y = 0.5 * S; return [-1, 1].flatMap(s => [A(s * 0.05 * S, y + 0.13 * S, 0.06 * S, [s * 0.4, 1, -0.4], S * 0.6), A(s * 0.04 * S, y + 0.1 * S, -0.1 * S, [s * 0.4, 1, -0.6], S * 0.55)]); }
  if (plan === 'serpent') { const r = p.r ?? 0.1, y = (p.float ? 0.9 : r) + r * 0.9, L = p.len ?? 2.4; return [1, 2, 3, 4, 5].map(i => A(0, y, 0.1 - i * L / 13, [0, 1, -0.4], r * 5)); }
  if (plan === 'bug') { const y = (p.crab ? 0.24 : 0.27) * S; return p.crab ? [0, 1, 2, 3, 4, 5].map(i => A(Math.sin(i * TAU / 6) * 0.15 * S, y + 0.11 * S, -0.04 * S + Math.cos(i * TAU / 6) * 0.1 * S, [Math.sin(i * TAU / 6) * 0.5, 1, 0], S * 0.8)) : [0, 1, 2, 3, 4, 5].map(i => A((i % 2 ? 1 : -1) * 0.07 * S, y + (p.spider ? 0.22 : p.shell ? 0.17 : 0.1) * S, (-0.16 - i * 0.05) * S, [(i % 2 ? 1 : -1) * 0.5, 1, -0.3], S * 0.7)); }
  if (plan === 'turtle') { const y = (p.flippers ? 0.33 : 0.28) * S + (p.flippers ? 0.16 : 0.22) * S; return [0, 1, 2, 3, 4, 5, 6].map(i => { const a = i * TAU / 6; return i === 6 ? A(0, y, 0, [0, 1, 0], S) : A(Math.sin(a) * 0.17 * S, y - 0.045 * S, Math.cos(a) * 0.2 * S, [Math.sin(a) * 0.5, 1, Math.cos(a) * 0.5], S * 0.8); }); }
  if (plan === 'fish') { const L = p.len ?? 1.2; return [0.2, 0.02, -0.16].flatMap((z, i) => [-1, 1].map(s => A(s * 0.07 * L, 0.38 + (0.105 - i * 0.012) * L, z * L, [s * 0.6, 1, -0.5], L * 0.55))); }
  if (plan === 'cephalo') { const y = 0.5 * S; return [0, 1, 2, 3, 4].map(i => A(Math.sin(i * 2.4) * 0.11 * S, y + 0.42 * S, -0.17 * S + Math.cos(i * 2.4) * 0.07 * S, [Math.sin(i * 2.4) * 0.5, 1, -0.4], S * 0.7)); }
  if (plan === 'ray') return [-1, 1].flatMap(s => [A(s * 0.1 * S, 0.47, 0.05 * S, [s * 0.4, 1, 0], S * 0.6), A(s * 0.28 * S, 0.45, -0.05 * S, [s * 0.4, 1, 0], S * 0.5)]);
  if (plan === 'seahorse') return [0.5, 0.66, 0.82].map(y => A(0, y * S, -0.07 * S, [0, 0.4, -1], S * 0.7));
  if (plan === 'elemental') return [-1, 1].flatMap(s => [A(s * 0.34 * S, 1.02 * S, 0, [s * 0.5, 1, 0], S), A(s * 0.1 * S, 1.02 * S, -0.06 * S, [s * 0.2, 1, -0.3], S)]);
  if (plan === 'slime') return [0, 1, 2, 3, 4].map(i => { const a = i * TAU / 5 + 0.6; return A(Math.sin(a) * 0.17 * S, 0.62 * S, -0.05 * S + Math.cos(a) * 0.15 * S, [Math.sin(a) * 0.5, 1, Math.cos(a) * 0.5], S * 0.8); });
  if (plan === 'eye') return [0, 1, 2, 3, 4].map(i => { const a = (i - 2) * 0.62; return A(Math.sin(a) * 0.24 * S, 0.95 * S + Math.cos(a) * 0.23 * S, -0.1 * S, [Math.sin(a), Math.cos(a), -0.5], S * 0.8); });
  if (plan === 'mimic') return [-1, 1].flatMap(s => [A(s * 0.26 * S, 0.72 * S, -0.3 * S, [s * 0.4, 1, -0.5], S * 0.8), A(s * 0.4 * S, 0.34 * S, 0.1 * S, [s, 0.5, 0], S * 0.7)]);
  if (plan === 'snail') return [0, 1, 2, 3, 4].map(i => { const a = 0.5 + i * 0.55; return A((i % 2 ? 1 : -1) * 0.07 * S, (0.52 + Math.sin(a) * 0.5) * S, (-0.1 + Math.cos(a) * 0.5) * S, [(i % 2 ? 1 : -1) * 0.3, Math.sin(a), Math.cos(a)], S * 0.8); });
  return [A(0, 1, 0)];
}
const group = (a, ...o) => { const g = new THREE.Group(); g.add(...o); g.position.set(...a.p); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(...a.n).normalize()); g.scale.setScalar(a.k); return g; };
const leafy = c => mat(c, { roughness: 0.9, flatShading: true });
const DECO = {
  cristaux: (a, i, D, M) => group(a, ...[0, 1, 2].map(j => { const o = mk(new THREE.OctahedronGeometry(0.035), j ? mat(D.c[1], { roughness: 0.15, emissive: D.c[2], emissiveIntensity: 0.4 }) : M.glow, Math.cos(j * 2.1 + i) * 0.04, 0.07, Math.sin(j * 2.1 + i) * 0.04); o.scale.y = 3.2 - j * 0.7; o.rotation.set(j * 0.2, 0, (j - 1) * 0.35); return o; })),
  champignons: (a, i) => group(a, ...[0, 1].flatMap(j => [mk(new THREE.CylinderGeometry(0.014, 0.018, 0.09 - j * 0.03, 7), mat(0xe8dcc0), j * 0.06, 0.04, j * 0.03), mk(new THREE.SphereGeometry(0.05 - j * 0.014, 12, 6, 0, TAU, 0, Math.PI / 2), mat(i % 2 ? 0xc83a20 : 0xd89a30), j * 0.06, 0.08 - j * 0.03, j * 0.03)])),
  flammes: (a, i, D, M) => { const g = group(a, cone(0.05, 0.24, M.glow, 0, 0.11, 0), cone(0.032, 0.15, M.glow, 0.04, 0.07, 0.01, 0, -0.3), cone(0.032, 0.15, M.glow, -0.04, 0.07, 0.01, 0, 0.3)); g.userData.pulse = t => { g.scale.y = a.k * (1 + Math.sin(t * 8 + i * 2) * 0.18); }; return g; },
  fleurs: (a, i, D) => group(a, ...[0, 1, 2, 3, 4].map(j => mk(new THREE.SphereGeometry(0.026, 9, 6).scale(1, 0.4, 1), mat([D.c[2], 0xffffff, 0xffd060][i % 3]), Math.cos(j * 1.257) * 0.034, 0.03, Math.sin(j * 1.257) * 0.034)), mk(new THREE.SphereGeometry(0.018, 8, 6), mat(0xffc830), 0, 0.036, 0), mk(new THREE.SphereGeometry(0.05, 7, 5).scale(1, 0.3, 1), leafy(0x4a8a3a), 0, 0.005, 0)),
  os: (a, i, D) => group(a, taper(curve([[0, -0.02, 0], [0, 0.09, 0.01], [0, 0.17, 0.05]]), 0.02, 0.003, mat(0xe8dcc0, { roughness: 0.5 }), 8, 7)),
  eclairs: (a, i, D, M) => { const g = group(a, taper(new THREE.CatmullRomCurve3([[0, 0, 0], [0.04, 0.08, 0], [-0.03, 0.13, 0.02], [0.03, 0.24, 0]].map(q => new THREE.Vector3(...q)), false, 'catmullrom', 0), 0.014, 0.003, M.glow, 14, 5)); g.userData.pulse = t => { g.visible = Math.sin(t * 5 + i * 1.9) > -0.35; }; return g; },
  lames: (a, i, D, M) => group(a, mk(new THREE.ConeGeometry(0.06, 0.24, 4).scale(1, 1, 0.3), M.metal, 0, 0.1, 0)),
  corail: (a, i, D) => { const m = mat([0xff6a7a, 0xffa060, 0xf0e0d0][i % 3], { roughness: 0.8 }); return group(a, taper(curve([[0, 0, 0], [0.01, 0.1, 0], [0.04, 0.19, 0]]), 0.02, 0.012, m, 7, 6), taper(curve([[0.005, 0.07, 0], [-0.05, 0.12, 0.01], [-0.055, 0.17, 0.01]]), 0.015, 0.01, m, 6, 6), taper(curve([[0.015, 0.11, 0], [0.03, 0.14, 0.05]]), 0.012, 0.008, m, 4, 6)); },
  algues: (a, i) => { const o = taper(curve([[0, 0, 0], [0.03, 0.09, 0], [-0.03, 0.18, -0.02], [0.02, 0.27, -0.05]]), 0.016, 0.004, mat(i % 2 ? 0x2a8a5a : 0x3aa08a), 12, 5), g = group(a, o); g.userData.pulse = t => { o.rotation.z = Math.sin(t * 1.6 + i) * 0.25; }; return g; },
  runes: (a, i, D, M) => group(a, mk(new THREE.TorusGeometry(0.035, 0.006, 5, 16).rotateX(Math.PI / 2), M.glow, 0, 0.006, 0), mk(new THREE.OctahedronGeometry(0.012), M.glow, 0, 0.006, 0)),
};
const ONCE = {
  halo: (D, M, g, top) => { const r = 0.14 * (D.p.size ?? D.p.h ?? 1), o = mk(new THREE.TorusGeometry(r, r * 0.09, 8, 32).rotateX(Math.PI / 2), M.glow, top.x, top.y, top.z); o.castShadow = false; o.userData.pulse = t => { o.position.y = top.y + Math.sin(t * 1.5) * 0.02; }; return o; },
  arbre: (D, M, g, top) => { const S = D.p.size ?? 1, o = new THREE.Group(); o.position.copy(top); o.scale.setScalar(S); o.add(taper(curve([[0, -0.05, 0], [0.03, 0.14, 0], [-0.01, 0.3, 0.02]]), 0.045, 0.022, mat(0x6a4a2c), 8, 7), mk(new THREE.SphereGeometry(0.19, 16, 8, 0, TAU, 0, Math.PI / 2).scale(1.1, 0.25, 1.2), leafy(0x5a9a3a), 0, -0.05, 0)); for (let i = 0; i < 7; i++) o.add(mk(new THREE.IcosahedronGeometry(0.1, 1), leafy(i % 2 ? 0x3f8a34 : 0x6ab04a), Math.cos(i * 0.9) * (i ? 0.1 : 0), 0.34 + (i % 3) * 0.05, Math.sin(i * 0.9) * (i ? 0.1 : 0))); return o; },
  queues: (D, M) => { const { p, c } = D, L = p.len ?? 1, K = 0.75 + 0.25 * L, o = new THREE.Group(); o.position.set(0, (p.leg ?? 0.45) + 0.24 * K, -L * 0.4); for (let i = 0; i < 8; i++) { const a = (i - 3.5) * 0.3, t = new THREE.Group(); t.rotation.z = -a; t.add(taper(curve([[0, 0, 0], [0, 0.14, -0.16], [0, 0.34, -0.24], [0, 0.56, -0.2]]), 0.03, 0.07, mat(c[0], { roughness: 0.95 }), 12, 8), mk(new THREE.SphereGeometry(0.075, 10, 8).scale(1, 1.9, 1), mat(c[1], { roughness: 0.95 }), 0, 0.64, -0.17)); t.userData.a = -a; o.add(t); } o.userData.pulse = t => o.children.forEach((q, i) => { q.rotation.z = q.userData.a + Math.sin(t * 1.4 + i * 0.6) * 0.06; }); return o; },
};
/** Ajoute les parures d'un design à son modèle léger et les anime avec lui. */
export function addDeco(g, D, M, top) {
  const A = anchors(D), fns = []; for (const k of D.p.deco) { const L = ONCE[k] ? [ONCE[k](D, M, g, top)] : A.map((a, i) => DECO[k](a, i, D, M)); for (const o of L) { g.add(o); if (o.userData.pulse) fns.push(o.userData.pulse); } }
  const tick = g.userData.tick; g.userData.tick = t => { tick?.(t); for (const f of fns) f(t); };
}
