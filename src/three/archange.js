// « L'Ange de la Mort » (lib/heroLooks2.js, spectre_archange) : version légère — capuche, ailes de plumes bleu nuit, robe croisée, bras d'os, grande faux —
// et brume au sol, commune à la version HD (modeles/heros_lot6.py).
import * as THREE from 'three';
const TAU = Math.PI * 2, M = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.8, ...o });
const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; return o; };
const rot = (o, x = 0, y = 0, z = 0) => { o.rotation.set(x, y, z); return o; };
/** Brume bleutée qui rampe autour de la robe ; renvoie son animation. */
export function mist(g) {
  const m = new THREE.MeshBasicMaterial({ color: 0x7ab4d0, transparent: true, opacity: 0.1, depthWrite: false }); m.name = 'brume';
  const P = Array.from({ length: 12 }, (_, i) => { const o = mesh(new THREE.SphereGeometry(0.13 + (i % 4) * 0.035, 10, 8).scale(1.35, 0.55, 1.1), m); o.castShadow = o.receiveShadow = false; g.add(o); return o; });
  const tick = t => P.forEach((o, i) => { const a = (i / 12) * TAU + t * (i % 2 ? 0.18 : -0.13), r = 0.24 + (i % 3) * 0.07; o.position.set(Math.cos(a) * r, 0.08 + (i % 4) * 0.045 + Math.sin(t * 0.9 + i) * 0.03, Math.sin(a) * r); }); tick(0); return tick;
}
export function archangel(L, me, rk, metalOf) {
  const g = new THREE.Group(), body = new THREE.Group(), robe = M(L.cloth, { side: THREE.DoubleSide }), pale = M(L.cloth2, { side: THREE.DoubleSide }), bone = M(L.skin, { roughness: 0.5 }), steel = M(0xa8bccb, { metalness: 0.7, roughness: 0.3 }), white = M(0xe8f8ff, { emissive: 0xe8f8ff, emissiveIntensity: 4 }), edge = M(0x9adcff, { emissive: 0x9adcff, emissiveIntensity: 2 });
  const [mc, mi] = metalOf ?? []; g.add(body);
  body.add(mesh(new THREE.CylinderGeometry(0.15, 0.33, 0.56, 22, 1, true), robe, 0, 0.3), mesh(new THREE.CylinderGeometry(0.17, 0.14, 0.34, 18), robe, 0, 0.73), mesh(new THREE.ConeGeometry(0.27, 0.16, 20, 1, true), robe, 0, 0.9));
  for (let j = 0; j < 4; j++) body.add(rot(mesh(new THREE.TorusGeometry(0.155, 0.02, 6, 24), j % 2 ? robe : pale, 0, 0.52 + j * 0.028), Math.PI / 2 + (j % 2 ? 0.08 : -0.08)));
  for (const s of [-1, 1]) body.add(rot(mesh(new THREE.BoxGeometry(0.075, 0.36, 0.02), pale, s * 0.015, 0.74, 0.155), -0.12, 0, s * 0.62));
  body.add(mesh(new THREE.SphereGeometry(0.03, 10, 8), pale, 0.03, 0.55, 0.17), rot(mesh(new THREE.BoxGeometry(0.035, 0.32, 0.01), pale, 0.04, 0.38, 0.21), -0.2));
  if (mc) body.add(mesh(new THREE.OctahedronGeometry(0.025), M(mc, { emissive: mc, emissiveIntensity: mi, metalness: 0.5, roughness: 0.35 }), 0, 0.75, 0.18));
  const head = new THREE.Group(); head.position.y = 1.06; body.add(head); head.add(mesh(new THREE.SphereGeometry(0.1, 16, 12), M(0x2a4250), 0, 0, 0.02), mesh(new THREE.BoxGeometry(0.08, 0.05, 0.06), M(0x2a4250), 0, -0.09, 0.06), mesh(new THREE.SphereGeometry(0.155, 20, 14, Math.PI * 0.82, Math.PI * 1.36, 0, Math.PI * 0.8), robe, 0, 0.01, 0), rot(mesh(new THREE.ConeGeometry(0.09, 0.22, 10), robe, 0, 0.09, -0.13), -1));
  for (const s of [-1, 1]) head.add(rot(mesh(new THREE.SphereGeometry(0.022, 8, 6).scale(1, 0.5, 0.5), white, s * 0.042, 0.01, 0.118), 0, 0, s * 0.25));
  const arms = [-1, 1].map(s => { const a = new THREE.Group(); a.position.set(s * 0.2, 0.86, 0); a.rotation.z = s * 0.2; a.add(mesh(new THREE.SphereGeometry(0.085, 12, 10).scale(1, 1.5, 1), robe, 0, -0.09), ...[-1, 1].map(k => mesh(new THREE.CylinderGeometry(0.009, 0.011, 0.19, 6), bone, k * 0.014, -0.27, 0)), mesh(new THREE.SphereGeometry(0.03, 8, 6), bone, 0, -0.38)); for (let j = -1; j <= 1; j++) a.add(rot(mesh(new THREE.ConeGeometry(0.009, 0.08, 5), bone, j * 0.018, -0.43, 0.015), Math.PI - 0.3)); body.add(a); return a; });
  const pen = [M(L.cloth, { side: THREE.DoubleSide }), pale], wings = [-1, 1].map(s => { const w = new THREE.Group(); for (let j = 0; j < 11; j++) { const u = j / 10, len = 0.34 + 0.42 * Math.sin(u * Math.PI * 0.6), x = 0.08 + u * 0.44, y = 0.36 * Math.sin(Math.min(1.25, u * 1.5) * Math.PI / 2), f = mesh(new THREE.SphereGeometry(1, 8, 6).scale(0.055, len / 2, 0.012).translate(0, -len / 2, 0), pen[j % 2]); f.position.set(s * x, y, -j * 0.004); f.rotation.z = s * (0.04 + u * 0.2); w.add(f); }
    w.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0, -0.05], [0.1, 0.14], [0.24, 0.33], [0.4, 0.37], [0.54, 0.26]].map(([x, y]) => new THREE.Vector3(s * x, y, 0.01))), 16, 0.034, 8), pale)); w.position.set(s * 0.05, 0.9, -0.15); w.scale.setScalar(0.85 + rk * 0.07); body.add(w); return w; });
  const sc = new THREE.Group(), b = mesh(new THREE.TorusGeometry(0.5, 0.06, 5, 26, Math.PI * 0.6), steel, -0.42, 1.06); b.scale.z = 0.2; b.rotation.z = 0.12; const e = mesh(new THREE.TorusGeometry(0.445, 0.008, 5, 26, Math.PI * 0.58), edge, -0.42, 1.06); e.rotation.z = 0.14; e.castShadow = false;
  sc.add(mesh(new THREE.CylinderGeometry(0.016, 0.014, 1.56, 8), M(0x3a3238), 0, 0.72), b, e, mesh(new THREE.SphereGeometry(0.035, 8, 6), bone, 0, 1.4)); sc.position.set(0.29, 0.02, 0.06); body.add(sc);
  const aura = rk >= 4 ? mesh(new THREE.RingGeometry(0.3, 0.5, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x7ac8f0, transparent: true, opacity: 0.35, depthWrite: false }), 0, 0.02) : null; if (aura) { aura.castShadow = false; g.add(aura); }
  if (me) { const r = mesh(new THREE.RingGeometry(0.34, 0.4, 36).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xf0d28a, transparent: true, opacity: 0.9 }), 0, 0.03); r.castShadow = false; g.add(r); }
  const fog = mist(g); g.scale.setScalar(1.18); g.userData.rank = rk; g.userData.wings = wings;
  g.userData.tick = t => { body.position.y = 0.06 + Math.sin(t * 1.4) * 0.035; arms.forEach((a, i) => { a.rotation.x = Math.sin(t * 1.2 + i * 3) * 0.06; }); wings.forEach((w, i) => { const s = i ? 1 : -1; w.rotation.y = s * (0.3 + Math.sin(t * 1.15) * 0.14); w.rotation.z = s * Math.sin(t * 1.15 + 0.5) * 0.05; }); fog(t); if (aura) aura.material.opacity = 0.25 + Math.sin(t * 2) * 0.1; };
  return g;
}
