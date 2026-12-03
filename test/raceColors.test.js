import { test, expect } from 'vitest';
import { raceCss } from '../src/lib/raceColors.js';
test('raceCss : couleur appliquée aux classes de la race ; clé ou couleur invalide ignorée', () => {
  const css = raceCss([{ key: 'human', color: '#102030' }, { key: 'x}body{', color: '#ffffff' }, { key: 'demon', color: 'red;}' }, { key: 'angel', color: null }]);
  expect(css).toContain('.race-human{--race:#102030}'); expect(css).toContain('.cap-human{--capc:16,32,48}');
  expect(css).not.toContain('body'); expect(css).not.toContain('demon'); expect(css).not.toContain('angel');
});
