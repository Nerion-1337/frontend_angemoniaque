// Réponses dans le désordre : la dernière demande gagne.
import { test, expect } from 'vitest'; import { latest } from '../src/lib/latest.js'; import { store, A } from '../src/store/index.js';
const later = (v, ms, bad) => new Promise((ok, ko) => setTimeout(() => (bad ? ko(new Error(v)) : ok(v)), ms));
test('la réponse lente d’une ancienne demande (ou son erreur) est ignorée ; l’attente se termine toujours', async () => {
  const ask = latest(), seen = [], put = v => seen.push(v), err = e => seen.push(`err ${e.message}`);
  await Promise.all([ask(later('ancien', 30), put, err), ask(later('raté', 20, true), put, err), ask(later('bon', 5), put, err)]); expect(seen).toEqual(['bon']);
  await ask(later('seul', 1, true), put, err); expect(seen).toEqual(['bon', 'err seul']);
  const p = ask(later('x', 5), put, err); ask.skip(); await p; expect(seen).toHaveLength(2);
  const a = ask.turn(), b = ask.turn(); expect([a(), b()]).toEqual([false, true]);
});
test('changer de personnage vide l’écran de l’ancien ; recliquer sur le personnage en jeu ne change rien', () => {
  const g = () => store.getState().game; store.dispatch(A.setChar(1)); store.dispatch(A.setMe({ id: 1 })); store.dispatch(A.setEntities([{ x: 1 }])); store.dispatch(A.setSelected({ x: 1, y: 1 }));
  store.dispatch(A.setChar(1)); expect(g()).toMatchObject({ me: { id: 1 }, entities: [{ x: 1 }] });
  store.dispatch(A.setChar(2)); expect(g()).toMatchObject({ charId: 2, me: null, entities: [], selected: null });
});
