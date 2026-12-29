import { test, expect, vi } from 'vitest'; import fs from 'node:fs';
import { createStore, same, changed, changedRows } from '../src/admin/saveAll.js';
const bloc = (label, o = {}) => ({ label, dirty: true, send: vi.fn(async () => {}), reset: vi.fn(), ...o });
test('comparaison : « 5 » saisi = 5 chargé, vide = absent, ordre des clés sans effet', () => {
  expect(same({ a: '5', b: '' }, { a: 5 })).toBe(true); expect(same({ x: 1, y: 2 }, { y: 2, x: 1 })).toBe(true); expect(same(null, '')).toBe(true); expect(same(undefined, undefined)).toBe(true);
  expect(same({ a: 0 }, {})).toBe(false); expect(same([1, 2], [2, 1])).toBe(false); expect(same({ a: false }, { a: true })).toBe(false);
  expect(changed({ hp: 10, force: 6 }, { hp: 10, force: 5 })).toEqual({ force: 6 });
  expect(changedRows([{ id: 1, n: '2' }, { id: 2, n: 9 }, { id: 3, n: 1 }], [{ id: 1, n: 2 }, { id: 2, n: 3 }]).map(r => r.id)).toEqual([2, 3]);
});
test('un seul enregistrement : seuls les blocs modifiés partent, une relecture par groupe, après tous les envois', async () => {
  const s = createStore(), log = [], b = (l, o) => bloc(l, { send: async () => { log.push(l); }, group: 'inst', after: () => log.push(`relit ${l}`), ...o });
  s.put(1, b('IA')); s.put(2, b('butin', { dirty: false })); s.put(3, b('stats'));
  expect(s.snapshot()).toMatchObject({ any: true, dirty: ['IA', 'stats'] });
  expect(await s.saveAll()).toEqual({ ok: ['IA', 'stats'], ko: [] }); expect(log).toEqual(['IA', 'stats', 'relit stats']);
  expect(s.snapshot()).toMatchObject({ dirty: [], busy: false }); expect(await s.saveAll()).toBeNull();
});
test('vérification refusée : rien ne part ; annulation silencieuse avec false', async () => {
  const s = createStore(), a = bloc('A'), b = bloc('B', { check: () => 'JSON invalide' }); s.put(1, a); s.put(2, b);
  expect(await s.saveAll()).toEqual({ ok: [], ko: ['B : JSON invalide'] }); expect(a.send).not.toHaveBeenCalled(); expect(s.snapshot().dirty).toEqual(['A', 'B']);
  s.put(2, bloc('B', { check: () => false })); expect(await s.saveAll()).toBeNull(); expect(a.send).not.toHaveBeenCalled();
});
test('envoi refusé par le serveur : les autres passent, le bloc refusé reste modifié et aucune relecture ne l’efface', async () => {
  const s = createStore(), after = vi.fn(); let ko = true;
  s.put(1, bloc('A', { after })); s.put(2, bloc('B', { send: async () => { if (ko) throw new Error('refus'); } }));
  expect(await s.saveAll()).toEqual({ ok: ['A'], ko: ['B : refus'] }); expect(s.snapshot().dirty).toEqual(['B']); expect(after).not.toHaveBeenCalled();
  ko = false; expect((await s.saveAll()).ok).toEqual(['B']); expect(after).toHaveBeenCalledTimes(1);   // relecture en attente faite au succès suivant
});
test('double clic : un seul envoi', async () => {
  const s = createStore(), a = bloc('A'); s.put(1, a); const [x, y] = await Promise.all([s.saveAll(), s.saveAll()]);
  expect(a.send).toHaveBeenCalledTimes(1); expect([x, y].filter(Boolean)).toHaveLength(1);
});
test('quitter une partie de l’écran : demande seulement si elle a changé, abandonne sur accord', () => {
  let rep = false; const ask = vi.fn(() => rep), s = createStore(ask), a = bloc('A', { scope: 'monster/inst' }), b = bloc('B', { scope: 'races' }); s.put(1, a); s.put(2, b);
  expect(s.leave('player')).toBe(true); expect(ask).not.toHaveBeenCalled(); expect(s.leave('monster')).toBe(false); expect(a.reset).not.toHaveBeenCalled();
  rep = true; expect(s.leave('monster')).toBe(true); expect(a.reset).toHaveBeenCalled(); expect(b.reset).not.toHaveBeenCalled(); expect(s.snapshot().dirty).toEqual(['B']);
  s.drop(2); s.drop(1); expect(s.snapshot().any).toBe(false);
});
test('admin : plus aucun bouton « Enregistrer » en dehors de la barre unique (forum : affiché dans le jeu)', () => {
  for (const f of fs.readdirSync('src/admin').filter(x => x.endsWith('.jsx') && !['SaveBar.jsx', 'ForumAdmin.jsx'].includes(x)))
    expect(/<button[^\n]*(>|\} )Enregistrer/.test(fs.readFileSync(`src/admin/${f}`, 'utf8')), f).toBe(false);
});
test('JSON illisible : signalé (undefined), jamais envoyé vide', async () => {
  const { jsonOr } = await import('../src/admin/entityFields.js');
  expect(jsonOr('{x', undefined)).toBeUndefined(); expect(jsonOr('{x')).toBeNull(); expect(jsonOr('', undefined)).toBeNull(); expect(jsonOr(null, undefined)).toBeNull(); expect(jsonOr('{"a":1}', undefined)).toEqual({ a: 1 });
});
