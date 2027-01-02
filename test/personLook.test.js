import { test, expect } from 'vitest';
import { person, rankOf } from '../src/three/entities.js';
import { setGfx } from '../src/lib/graphics.js'; setGfx('light');   // ces tests décrivent les modèles légers (HD par défaut dans le jeu)
// Allure des personnages : Néphilim hybride (une aile de plumes, une membraneuse) ; ornements et ailes selon le rang.
const count = g => { let n = 0; g.traverse(() => { n++; }); return n; };
test('Néphilim : deux ailes de nature différente, distinct d’un humain', () => {
  const n = person('nephilim', false, 1), h = person('human', false, 1);
  expect(n.userData.wings).toHaveLength(2);
  const [l, r] = n.userData.wings; expect(l.children.length).not.toBe(r.children.length);   // plumes (3 pans) / membrane + 3 os
  expect(count(n)).toBeGreaterThan(count(h));
});
test('rang : séraphin à 4 ailes au rang 5 ; ailes de démon dès le rang 3 ; plus d’ornements à chaque rang', () => {
  expect(person('angel', false, 1).userData.wings).toHaveLength(2); expect(person('angel', false, 5).userData.wings).toHaveLength(4);
  expect(person('demon', false, 2).userData.wings).toHaveLength(0); expect(person('demon', false, 3).userData.wings).toHaveLength(2);
  for (const race of ['human', 'angel', 'demon', 'nephilim']) { const n = [1, 2, 3, 4, 5].map(r => count(person(race, false, r)));
    for (let i = 1; i < 5; i++) expect(n[i], `${race} rang ${i + 1}`).toBeGreaterThan(n[i - 1]); }
  expect(person('human', false, 5).scale.x).toBeCloseTo(1.08); expect(rankOf(undefined)).toBe(1); expect(rankOf(9)).toBe(5);
  const p = person('nephilim', false, 5); expect(() => p.userData.tick(1.2)).not.toThrow();
});
import { capital } from '../src/three/entities.js';
test('Hôtel de ville : architecture propre à chaque race, animée', () => {
  const sig = r => { const c = capital(r); let n = 0, col = new Set(); c.traverse(o => { n++; if (o.material?.color) col.add(o.material.color.getHex()); }); return [c, n, [...col].sort().join()]; };
  const [h, hn, hc] = sig('human'), [d, dn, dc] = sig('demon'), [a, an, ac] = sig('angel');
  expect(new Set([hc, dc, ac]).size).toBe(3); expect(new Set([hn, dn, an]).size).toBe(3);
  expect(sig(undefined)[2]).toBe(hc);   // sans race : hôtel de ville humain
  for (const c of [h, d, a]) expect(() => c.userData.tick(2.5)).not.toThrow();
});
import { HERO_LOOKS } from '../src/lib/heroLooks.js'; import { GEAR } from '../src/three/gear.js'; import { GEAR2 } from '../src/three/gear2.js';
test('équipement des apparences (champ gear) : connu, ajoute des pièces, animé', () => {
  const spectreGear = ['archange', 'soldier', 'reaper', 'death', 'lantern', 'king', ...Object.keys(GEAR2)];
  for (const l of HERO_LOOKS.filter(x => x.gear && !x.kit)) {
    expect(l.body === 'spectre' ? spectreGear : [...Object.keys(GEAR), ...Object.keys(GEAR2)], l.key).toContain(l.gear);
    const p = person(l.body, false, 1, l.key); expect(() => p.userData.tick(1.3), l.key).not.toThrow();
    if (l.body !== 'spectre') expect(count(p), l.key).toBeGreaterThan(count(person(l.body, false, 1, l.body)));
  }
  const lights = g => { let n = 0; g.traverse(o => { if (o.isPointLight) n++; }); return n; };
  expect(lights(person('spectre', false, 1, 'spectre_lantern'))).toBe(1);
  expect(count(person('spectre', false, 1, 'spectre_king'))).toBeGreaterThan(count(person('spectre', false, 1, 'spectre')));
});
test('lot 4 : chaque équipement de gear2 sert à une apparence et une seule', () => {
  expect(HERO_LOOKS.map(l => l.gear).filter(g => GEAR2[g]).sort()).toEqual(Object.keys(GEAR2).sort());
});
test('orbe : l’animation garde la position dans la main', () => {
  const p = person('angel', false, 1, 'angel_star'), orb = [];
  p.traverse(o => { if (o.isPointLight && o.parent?.userData.tick) orb.push(o.parent); });
  expect(orb).toHaveLength(1); const y = orb[0].position.y; p.userData.tick(0); expect(orb[0].position.y).toBeCloseTo(y, 5); expect(y).toBeLessThan(0);
});

import { KIT } from '../src/three/gear3.js';
test('lot 5 : quinze tenues par race, pièces connues (toutes utilisées), couples coiffe + armes différents dans une race, montage sans erreur', () => {
  const kits = HERO_LOOKS.filter(l => l.kit), used = { t: new Set(), m: new Set(), g: new Set(), d: new Set() }, errors = []; expect(kits).toHaveLength(75);
  const old = console.error; console.error = (...a) => errors.push(a.join(' ')); let bad;
  try { for (const l of kits) { for (const k of 'tmgd') if (l.kit[k]) { expect(KIT[k], `${l.key} ${k}`).toHaveProperty(l.kit[k]); used[k].add(l.kit[k]); } const n = errors.length, p = person(l.body, false, 1, l.key); p.userData.tick(1.3); if (errors.length > n) bad ??= `${l.key} : ${errors.at(-1)}`; } } finally { console.error = old; }
  expect(bad).toBeUndefined(); for (const k of 'tmgd') expect([...used[k]].sort()).toEqual(Object.keys(KIT[k]).sort());
  for (const b of ['human', 'angel', 'demon', 'nephilim', 'spectre']) { const L = kits.filter(l => l.body === b).map(l => `${l.kit.t}/${l.kit.m}/${l.kit.g}`); expect(L).toHaveLength(15); expect(new Set(L).size).toBe(15); }
});
