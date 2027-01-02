// Spectre (race, 2026-12-10) : silhouette flottante sans jambes, robe en lambeaux, capuche au visage d'ombre et yeux lumineux.
// Trois apparences (lib/heroLooks.js, champ `gear`) : soldier = épaulières de fer et épée spectrale ; reaper = la faucheuse, grande faux ;
// death = la Mort (divine) : plus grande, couronne d'épines sur la capuche, faux à lame lumineuse, aura et âmes en orbite ;
// lantern = lanterne à la main (lumière chaude) ; king = roi fantôme : équipement du soldat, épée dorée, couronne d'or. Le rang ajoute
// ses ornements comme pour les autres races (métal des épaulières, aura dès 4).
import * as THREE from 'three'; import { lantern } from './gear.js'; import { GEAR2 } from './gear2.js'; import { addKit } from './gear3.js'; import { archangel } from './archange.js';
const M = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.75, metalness: 0, ...o });
const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; return o; };
const glow = (c, i = 3) => M(c, { emissive: c, emissiveIntensity: i });
/** Faux : manche, poignée, lame courbe (arc de tore aplati). */
function scythe(k, blade) {
  const s = new THREE.Group(), wood = M(0x2a2018, { roughness: 0.8 });
  s.add(mesh(new THREE.CylinderGeometry(0.018 * k, 0.018 * k, 1.5 * k, 8), wood, 0, 0.75 * k, 0));
  s.add(mesh(new THREE.CylinderGeometry(0.012 * k, 0.012 * k, 0.16 * k, 6).rotateZ(Math.PI / 2), wood, 0.06 * k, 0.95 * k, 0));
  const b = mesh(new THREE.TorusGeometry(0.42 * k, 0.03 * k, 6, 24, Math.PI * 0.62), blade, -0.36 * k, 1.42 * k, 0); b.rotation.z = Math.PI * 0.08; b.scale.set(1, 1, 0.35); s.add(b);
  return s;
}
export function spectreHero(L, me, rk, metalOf) {
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  if (L.gear === 'archange') return archangel(L, me, rk, metalOf);   // L'Ange de la Mort : silhouette à part
  const gear = L.gear ?? 'soldier', death = gear === 'death', k = death ? 1.18 : 1;
  const robe = M(L.cloth, { roughness: 0.9, transparent: true, opacity: 0.94, emissive: L.cloth2, emissiveIntensity: 0.08 });
  const trim = M(L.cloth2, { roughness: 0.7 }), bone = M(L.skin, { roughness: 0.5 }), shadow = M(0x030305, { roughness: 1 });
  const [mc, mi] = metalOf ?? [], metal = mc ? M(mc, { roughness: 0.35, metalness: 0.5, emissive: mc, emissiveIntensity: mi }) : null;
  const eyeC = death ? 0xc9a8ff : L.kit?.x ?? 0xbfe4ff;
  // robe : cône ouvert du cou au sol, ourlet en lambeaux (pointes alternées)
  body.add(mesh(new THREE.CylinderGeometry(0.16, 0.34, 0.95, 18, 1, true), robe, 0, 0.55, 0));
  for (let j = 0; j < 14; j++) { const a = (j / 14) * Math.PI * 2, len = 0.1 + (j % 3) * 0.05, r = 0.33;
    const t = mesh(new THREE.ConeGeometry(0.05, len, 4), robe, Math.cos(a) * r, 0.08 - len / 2 + 0.05, Math.sin(a) * r); t.rotation.x = Math.PI; body.add(t); }
  const belt = mesh(new THREE.TorusGeometry(0.19, 0.018, 6, 22), metal ?? trim, 0, 0.62, 0); belt.rotation.x = Math.PI / 2; body.add(belt);
  // bras : manches évasées, mains osseuses
  const arms = [-1, 1].map(s => { const arm = new THREE.Group(); arm.position.set(s * 0.2, 0.86, 0);
    arm.add(mesh(new THREE.CylinderGeometry(0.04, 0.08, 0.32, 10, 1, true), robe, 0, -0.16, 0), mesh(new THREE.SphereGeometry(0.038, 8, 6), bone, 0, -0.34, 0.01));
    arm.rotation.z = s * 0.18; body.add(arm); return arm; });
  // capuche : coque ouverte devant, pointe à l'arrière ; visage dans l'ombre ; deux yeux
  const head = new THREE.Group(); head.position.y = 1.06; body.add(head);
  head.add(mesh(new THREE.SphereGeometry(0.12, 18, 14), shadow));
  const hood = mesh(new THREE.SphereGeometry(0.155, 20, 14, Math.PI * 0.85, Math.PI * 1.3, 0, Math.PI * 0.78), robe, 0, 0.01, -0.005); head.add(hood);
  const tip = mesh(new THREE.ConeGeometry(0.07, 0.2, 10), robe, 0, 0.08, -0.15); tip.rotation.x = -1.1; head.add(tip);
  for (const s of [-1, 1]) head.add(mesh(new THREE.SphereGeometry(0.017, 8, 8), glow(eyeC, 4), s * 0.042, 0.005, 0.1));
  // équipement
  let weapon = null, gearTick = null;
  if (gear === 'soldier' || gear === 'king') {
    const king = gear === 'king';
    for (const s of [-1, 1]) { const pad = mesh(new THREE.SphereGeometry(0.085, 12, 8), metal ?? M(0x3a3e46, { roughness: 0.4, metalness: 0.6 }), s * 0.2, 0.9, 0); pad.scale.set(1, 0.55, 1); body.add(pad); }
    weapon = new THREE.Group(); weapon.position.set(0.22, 0.52, 0.06);
    weapon.add(mesh(new THREE.BoxGeometry(0.035, 0.55, 0.012), glow(king ? 0xffd86a : 0x9fd0ff, 1.6), 0, 0.3, 0), mesh(new THREE.BoxGeometry(0.14, 0.025, 0.03), M(0x3a3e46, { metalness: 0.6 }), 0, 0.03, 0));
    body.add(weapon);
    if (king) { const crown = new THREE.Group(), au = M(0xe0b54a, { roughness: 0.3, metalness: 0.8, emissive: 0x6a4a10, emissiveIntensity: 0.4 }); crown.position.y = 0.13; head.add(crown);
      crown.add(mesh(new THREE.CylinderGeometry(0.12, 0.115, 0.05, 20, 1, true), au));
      for (let j = 0; j < 5; j++) { const a = (j / 5) * Math.PI * 2 + Math.PI / 2; crown.add(mesh(new THREE.ConeGeometry(0.02, 0.08, 5), au, Math.cos(a) * 0.12, 0.06, Math.sin(a) * 0.12)); }
      crown.add(mesh(new THREE.SphereGeometry(0.018, 8, 6), glow(0xe83a4a, 1.5), 0, 0, 0.12)); }
  } else if (gear === 'lantern') {
    const l = lantern(); l.position.set(0, -0.42, 0.03); arms[1].add(l); gearTick = l.userData.tick;
  } else if (L.kit) gearTick = addKit(L, arms, body, head, 1.14);   // pièces de tenue (gear3.js)
  else if (GEAR2[gear]) gearTick = GEAR2[gear](arms, body, L.cloth2) ?? null;   // lot 4 : gear2.js
  else {
    weapon = scythe(k, death ? glow(0xd8c8ff, 1.8) : M(0xb8bec8, { roughness: 0.25, metalness: 0.8 })); weapon.position.set(0.26, 0.05, 0.05); weapon.rotation.z = -0.12; body.add(weapon);
  }
  let aura = null, orbs = [];
  if (death) {   // la Mort : couronne d'épines, aura violette, âmes en orbite, lumière
    for (let j = 0; j < 7; j++) { const a = (j / 7) * Math.PI * 2, sp = mesh(new THREE.ConeGeometry(0.016, 0.1, 5), M(0x1a1420, { roughness: 0.3, metalness: 0.4 }), Math.cos(a) * 0.15, 0.13, Math.sin(a) * 0.15); head.add(sp); }
    orbs = [0, 1, 2].map(() => { const o = mesh(new THREE.SphereGeometry(0.035, 10, 8), glow(0xc9a8ff, 3)); o.castShadow = false; g.add(o); return o; });
    g.add(new THREE.PointLight(0xb08aff, 1.4, 3).translateY(1.1));
  }
  if (death || rk >= 4) { aura = mesh(new THREE.RingGeometry(0.3, 0.5, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: death ? 0x7a4aff : mc ?? 0x9fb4c8, transparent: true, opacity: 0.35, depthWrite: false }), 0, 0.02, 0); aura.castShadow = false; g.add(aura); }
  if (me) { const r = mesh(new THREE.RingGeometry(0.34, 0.4, 36).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xf0d28a, transparent: true, opacity: 0.9 }), 0, 0.03, 0); r.castShadow = false; g.add(r); }
  g.scale.setScalar(k); g.userData.rank = rk; g.userData.wings = [];
  const ph = (L.cloth % 97) / 16;
  g.userData.tick = t => { body.position.y = 0.06 + Math.sin(t * 1.4 + ph) * 0.035;   // flotte
    arms.forEach((a, i) => { a.rotation.x = Math.sin(t * 1.2 + ph + i * Math.PI) * 0.08; });
    if (aura) aura.material.opacity = 0.25 + Math.sin(t * 2 + ph) * 0.1; gearTick?.(t);
    orbs.forEach((o, j) => { const a = t * 1.1 + (j * Math.PI * 2) / 3; o.position.set(Math.cos(a) * 0.5, 0.95 + Math.sin(t * 2 + j) * 0.08, Math.sin(a) * 0.5); }); };
  return g;
}
