import { describe, test, expect } from 'vitest';
import { money, toCents, payReturn } from '../src/lib/shop.js';
import { HERO_LOOKS, LOOK_BY_KEY, BODIES, lookFor } from '../src/lib/heroLooks.js';
describe('boutique : formats', () => {
  test('prix', () => { expect(money(0)).toBe('Gratuit'); expect(money(199).replace(/\s/g, ' ')).toBe('1,99 €'); });
  test('saisie en euros → centimes', () => { expect(toCents('1,99')).toBe(199); expect(toCents('2')).toBe(200); expect(toCents('0')).toBe(0); expect(toCents('abc')).toBeNull(); expect(toCents('-1')).toBeNull(); });
  test('retour de Stripe', () => { expect(payReturn('?paiement=ok&p=12')).toEqual({ ok: true, id: 12 }); expect(payReturn('?paiement=annule&p=3')).toEqual({ ok: false, id: 3 }); expect(payReturn('?x=1')).toBeNull(); });
});
describe('apparences 3D des personnages', () => {
  test('clés uniques et valides (contrainte SQL), une apparence d’origine par race, silhouette connue', () => {
    expect(new Set(HERO_LOOKS.map(l => l.key)).size).toBe(HERO_LOOKS.length);
    for (const l of HERO_LOOKS) { expect(l.key).toMatch(/^[a-z0-9_]{1,40}$/); expect(BODIES.map(b => b[0])).toContain(l.body); }
    for (const [b] of BODIES) expect(LOOK_BY_KEY[b].body).toBe(b);
  });
  test('repli : clé inconnue → origine de la race, sinon humain', () => {
    expect(lookFor('human_noble', 'demon').key).toBe('human_noble'); expect(lookFor('inconnue', 'demon').key).toBe('demon'); expect(lookFor(null, 'xx').key).toBe('human');
  });
});
import { readFileSync, readdirSync, statSync } from 'node:fs'; import { join } from 'node:path';
test('le paquet joueur n’importe rien de src/admin/ (servi aux seuls administrateurs)', () => {
  const walk = d => readdirSync(d).flatMap(f => { const p = join(d, f); return statSync(p).isDirectory() ? (f === 'admin' ? [] : walk(p)) : /\.(jsx?|tsx?)$/.test(f) ? [p] : []; });
  const bad = walk('src').filter(f => !f.includes('main.jsx') && !f.endsWith('App.jsx') && /from ['"][./]+admin\//.test(readFileSync(f, 'utf8')));
  expect(bad).toEqual([]);
});
