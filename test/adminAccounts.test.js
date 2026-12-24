import { test, expect } from 'vitest';
import { mailState, flag, placeOf, tutoState } from '../src/admin/accounts.js';
test('état de l’email d’un compte : vérifié, activation en attente, lien expiré, aucun lien', () => {
  const now = Date.parse('2026-12-24T12:00:00Z');
  expect(mailState({ verified_at: '2026-12-01T10:00:00Z' }, now).key).toBe('ok');
  expect(mailState({ verified_at: null, verify_link: { sent: '2026-12-24T10:00:00Z', expires: '2026-12-26T10:00:00Z' } }, now).key).toBe('pending');
  expect(mailState({ verified_at: null, verify_link: { sent: '2026-12-20T10:00:00Z', expires: '2026-12-22T10:00:00Z' } }, now).key).toBe('expired');
  expect(mailState({ verified_at: null, verify_link: null }, now).key).toBe('none');
});
test('connexions : drapeau, lieu, état du tutoriel', () => {
  expect(flag('FR')).toBe('🇫🇷'); expect(flag(null)).toBe(''); expect(flag('fra')).toBe('');
  expect(placeOf({ country: 'France', code: 'FR', city: 'Paris' })).toBe('Paris, France'); expect(placeOf({ local: true })).toBe('réseau local'); expect(placeOf(null)).toBe('inconnue');
  expect(tutoState({ tutorial_done_at: null }).done).toBe(false); expect(tutoState({ tutorial_done_at: '2026-12-20T10:00:00Z' }).done).toBe(true);
});
