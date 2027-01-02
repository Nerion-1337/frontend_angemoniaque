import { test, expect } from 'vitest'; import fs from 'node:fs';
import { giftable, keptText, sourceOf, storageRows } from '../src/admin/purchases.js'; import { byPrice, animatedImage } from '../src/lib/shop.js';
const shop = [{ id: 1, kind: 'avatar', race: 'human', name: 'Élu', price_cents: 300 }, { id: 2, kind: 'avatar', race: 'demon', name: 'Oni', price_cents: 100 }, { id: 3, kind: 'avatar', race: null, name: 'Tous', price_cents: 100 }, { id: 4, kind: 'avatar', race: 'human', name: 'Gratuit', price_cents: 0 }, { id: 5, kind: 'crest', race: null, name: 'Lion', price_cents: 500 }];
const data = { characters: [{ race: 'human', guild_id: 7, guild: 'G' }], owned: [], crests: [{ id: 5, guild_id: 8 }] };
test('articles à offrir : payants, non possédés, de la race du joueur, prix croissant, recherche sans accent', () => {
  expect(giftable(shop, data, 'avatar').map(x => x.id)).toEqual([3, 1]); expect(giftable(shop, { ...data, owned: [{ id: 3 }] }, 'avatar').map(x => x.id)).toEqual([1]); expect(giftable(shop, data, 'avatar', 'elu').map(x => x.id)).toEqual([1]);
  expect(giftable(shop, data, 'crest').map(x => x.id)).toEqual([5]); expect(giftable(shop, { ...data, owned: [{ id: 5 }] }, 'crest')).toEqual([]); expect(keptText({ bag: { slots: 10 }, chest: {} })).toBe('sac à dos +10'); expect(keptText({})).toBe('');
  expect(giftable(shop, data, 'crest', '', 7).map(x => x.id)).toEqual([5]); expect(giftable(shop, data, 'crest', '', 8)).toEqual([]);
});
test('origine d’un article et places par personnage', () => {
  expect(sourceOf({ payment: { amount: 199, currency: 'eur', at: '2027-01-02T10:00:00Z' } })).toMatchObject({ gift: false }); expect(sourceOf({ gift: true }).text).toBe('offert'); expect(sourceOf({ gift: false }).text).toBe('acquis sans paiement');
  expect(storageRows([{ id: 1, pseudo: 'A', offers: { bag: { label: 'Sac', paid_slots: 5, buys: 1, max_buys: 4 } } }])).toEqual([{ id: 1, pseudo: 'A', kind: 'bag', label: 'Sac', slots: 5, buys: 1, max: 4 }]);
});
test('prix croissant ; image animée reconnue (gardée telle quelle à l’import)', () => {
  expect([...shop].sort(byPrice).map(x => x.price_cents)).toEqual([0, 100, 100, 300, 500]); const o = s => Uint8Array.from(s, c => c.charCodeAt(0)), w = f => { const b = new Uint8Array(30); b.set(o('RIFF')); b.set(o('WEBPVP8X'), 8); b[20] = f; return b; };
  expect([o('GIF89a'), w(18), w(16), o('\x89PNG')].map(animatedImage)).toEqual([true, true, false, false]);
});
test('chaque design a son portrait, et aucun portrait orphelin', async () => {
  const { CREATURES } = await import('../src/lib/creatureCatalog.js'); expect(fs.readdirSync(new URL('../public/icones/', import.meta.url)).sort()).toEqual(CREATURES.map(c => `${c.key}.webp`).sort());
});
