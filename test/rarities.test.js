import { test, expect } from 'vitest';
import { rarityCss, rarKey, applyRarities, RARITIES, RARITY_LABEL } from '../src/lib/rarities.js';
import { newKey, removedKeys, raritiesBody } from '../src/admin/raritiesEdit.js';
test('raretés : CSS validé, clé depuis un libellé ancien, mise à jour sur place', () => {
  const css = rarityCss([{ key: 'rare', color: '#102030' }, { key: 'x}body{', color: '#ffffff' }, { key: 'epique', color: 'red;}' }]);
  expect(css).toBe('.rar-rare{--rc:#102030}.admin .rar.rare{color:#102030}');
  expect(rarKey('Épique')).toBe('epique'); expect(rarKey('zzz')).toBe('commun');
  globalThis.document ??= { getElementById: () => ({}), createElement: () => ({}), head: { appendChild() {} } };
  const ref = RARITIES; applyRarities([{ key: 'commun', label: 'Commun', color: '#aaaaaa' }, { key: 'mythique', label: 'Mythique', color: '#00ffaa' }, { key: 'divin', label: 'Divin', color: '#ff0000' }]);
  expect(ref).toEqual(['commun', 'mythique', 'divin']); expect(RARITY_LABEL.mythique).toBe('Mythique'); expect(RARITY_LABEL.rare).toBeUndefined();
  expect(rarKey('Mythique')).toBe('mythique'); expect(rarKey('rare')).toBe('commun');
});
test('éditeur : clé tirée du libellé, unique ; retirées ; corps nettoyé', () => {
  expect(newKey('Mythique ✦', ['commun'])).toBe('mythique'); expect(newKey('Mythique', ['mythique'])).toBe('mythique_2'); expect(newKey('Épique sombre', [])).toBe('epique_sombre');
  expect(removedKeys([{ key: 'a' }, { key: 'b' }], [{ key: 'b' }])).toEqual(['a']);
  expect(raritiesBody([{ key: 'a', label: ' A ', color: '#ABCDEF' }])).toEqual([{ key: 'a', label: 'A', color: '#abcdef' }]);
});
