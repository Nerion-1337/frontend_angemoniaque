// Admin › Emails : adresses, réponse citée et échappée, page d'aperçu isolée.
import { test, expect } from 'vitest'; import fs from 'node:fs';
import { splitAddrs, bareAddr, replySubject, replyDraft, frameDoc, textToHtml } from '../src/lib/emails.js';
test('adresses et objet de réponse', () => {
  expect(splitAddrs(' a@x.fr, b@y.fr;a@x.fr\nc@z.fr ')).toEqual(['a@x.fr', 'b@y.fr', 'c@z.fr']); expect(splitAddrs('')).toEqual([]);
  expect(bareAddr('Bob <bob@x.fr>')).toBe('bob@x.fr'); expect(replySubject('Aide')).toBe('Re: Aide'); expect(replySubject('RE: Aide')).toBe('RE: Aide');
});
test('réponse : « Répondre à » prioritaire, même adresse d’expédition, texte d’origine échappé', () => {
  const r = replyDraft({ id: 4, from_addr: 'Bob <bob@x.fr>', reply_to: 'aide@x.fr', to_addrs: ['Contact@jeu.test'], subject: 'Aide', body: '<img src=x onerror=1>', created_at: '2026-12-26T00:00:00Z' }, 'jeu.test');
  expect(r).toMatchObject({ to: 'aide@x.fr', local: 'contact', subject: 'Re: Aide', replyToId: 4 }); expect(r.html).not.toContain('<img'); expect(r.html).toContain('&lt;img');
  expect(textToHtml('<b>x')).toContain('&lt;b&gt;x');
});
test('aperçu isolé : iframe sandbox sans aucun droit, CSP avant le contenu, jamais de HTML injecté dans la page admin', () => {
  const doc = frameDoc('<script>1</script>', 'https://jeu.test'); expect(doc.indexOf('Content-Security-Policy')).toBeLessThan(doc.indexOf('<script>')); expect(doc).toContain("default-src 'none'"); expect(doc).toContain('img-src data: https://jeu.test;');
  expect(fs.readFileSync('src/admin/MailFrame.jsx', 'utf8')).toContain('sandbox=""');
  for (const f of ['MailFrame', 'EmailView', 'EmailCompose', 'EmailsTab']) expect(fs.readFileSync(`src/admin/${f}.jsx`, 'utf8')).not.toContain('dangerouslySetInnerHTML');
});
