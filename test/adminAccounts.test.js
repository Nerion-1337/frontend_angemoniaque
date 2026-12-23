import { test, expect } from 'vitest';
import { mailState } from '../src/admin/accounts.js';
test('état de l’email d’un compte : vérifié, activation en attente, lien expiré, aucun lien', () => {
  const now = Date.parse('2026-12-24T12:00:00Z');
  expect(mailState({ verified_at: '2026-12-01T10:00:00Z' }, now).key).toBe('ok');
  expect(mailState({ verified_at: null, verify_link: { sent: '2026-12-24T10:00:00Z', expires: '2026-12-26T10:00:00Z' } }, now).key).toBe('pending');
  expect(mailState({ verified_at: null, verify_link: { sent: '2026-12-20T10:00:00Z', expires: '2026-12-22T10:00:00Z' } }, now).key).toBe('expired');
  expect(mailState({ verified_at: null, verify_link: null }, now).key).toBe('none');
});
