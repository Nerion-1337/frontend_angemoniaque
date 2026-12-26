// Admin › Emails : adresses, réponse citée et échappée, page d'aperçu isolée.
import { test, expect } from 'vitest'; import fs from 'node:fs';
import adminReducer, { Ad } from '../src/store/admin.js';
import { splitAddrs, bareAddr, replySubject, replyDraft, frameDoc, textToHtml, typing, pickAddr, applyTemplate, plannedDraft } from '../src/lib/emails.js';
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
  for (const f of ['MailFrame', 'EmailView', 'EmailCompose', 'EmailsTab', 'HtmlEditor', 'EmailTemplates', 'AddrInput']) expect(fs.readFileSync(`src/admin/${f}.jsx`, 'utf8')).not.toContain('dangerouslySetInnerHTML');
});
test('saisie des adresses : mot en cours, adresses déjà choisies, choix dans la liste', () => {
  expect(typing('')).toEqual({ word: '', done: [] }); expect(typing('le')).toEqual({ word: 'le', done: [] }); expect(typing('a@x.fr, le')).toEqual({ word: 'le', done: ['a@x.fr'] }); expect(typing('a@x.fr, ')).toEqual({ word: '', done: ['a@x.fr'] });
  expect(pickAddr('le', 'lea@x.fr')).toBe('lea@x.fr, '); expect(pickAddr('a@x.fr, le', 'lea@x.fr')).toBe('a@x.fr, lea@x.fr, '); expect(splitAddrs(pickAddr('a@x.fr, le', 'lea@x.fr'))).toEqual(['a@x.fr', 'lea@x.fr']);
});
test('modèle : objet gardé s’il est rempli ; réponse : message cité gardé', () => {
  const t = { subject: 'Modèle', html: '<p>M</p>' };
  expect(applyTemplate({ subject: '', html: 'x' }, t)).toEqual({ subject: 'Modèle', html: '<p>M</p>' });
  expect(applyTemplate({ subject: 'Re: A', html: '<q>cité</q>', replyToId: 3 }, t)).toMatchObject({ subject: 'Re: A', html: '<p>M</p>\n<q>cité</q>' });
});
test('envoi programmé rouvert ; bouton « Écrire » d’un compte', () => {
  const at = '2027-01-05T18:30:00.000Z', p = plannedDraft({ id: 9, from_addr: 'Équipe Augurion <support@jeu.test>', to_addrs: ['a@x.fr', 'b@x.fr'], cc_addrs: [], bcc_addrs: [], subject: 'S', html: '<p>', scheduled_at: at });
  expect(p).toMatchObject({ local: 'support', name: 'Équipe Augurion', to: 'a@x.fr, b@x.fr', replaceId: 9 }); expect(new Date(p.at).toISOString()).toBe(at);
  expect(plannedDraft({ id: 1, from_addr: 'no-reply@jeu.test', scheduled_at: at })).toMatchObject({ local: 'no-reply', name: '' });
  expect(adminReducer(undefined, Ad.compose({ to: 'a@x.fr' }))).toMatchObject({ section: 'emails', mailDraft: { to: 'a@x.fr' } });
});
