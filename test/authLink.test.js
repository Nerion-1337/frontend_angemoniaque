import { test, expect } from 'vitest';
import { authLink } from '../src/lib/authLink.js';
// Liens reçus par email : #verify/<jeton> et #reset/<jeton> reconnus ; tout autre fragment (forum, admin, jeton trop court) ignoré.
test('liens d’activation et de réinitialisation', () => {
  const t = 'Ab3_-'.repeat(8);
  expect(authLink(`#verify/${t}`)).toEqual(['verify', t]);
  expect(authLink(`#reset/${t}`)).toEqual(['reset', t]);
  expect(authLink('#reset/court')).toBeNull();
  expect(authLink(`#admin/${t}`)).toBeNull();
  expect(authLink(`#reset/${t}/x`)).toBeNull();
  expect(authLink('')).toBeNull();
});
