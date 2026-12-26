// Admin › Emails : helpers purs (testés) — listes d'adresses, réponse, page isolée d'aperçu.
/** « a@x.fr, b@y.fr ; c@z.fr » → tableau sans doublon. */
export const splitAddrs = s => [...new Set(String(s ?? '').split(/[\s,;]+/).map(x => x.trim()).filter(Boolean))];
/** Adresse seule d'un « Nom <a@b> ». */
export const bareAddr = s => (/<([^<>]+)>\s*$/.exec(s ?? '')?.[1] ?? s ?? '').trim();
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export const replySubject = s => (/^\s*re\s*:/i.test(s ?? '') ? s : `Re: ${s ?? ''}`.trim());
/** Texte brut d'un message → HTML sûr (échappé, retours à la ligne gardés). */
export const textToHtml = t => `<div style="white-space:pre-wrap;font-family:sans-serif">${esc(t)}</div>`;
/**
 * Page affichée dans l'iframe isolée. La politique (CSP) placée en tête interdit scripts, formulaires, cadres et connexions ;
 * images distantes bloquées (elles serviraient à savoir qu'un message a été ouvert), sauf celles du site.
 */
export const frameDoc = (html, origin = '') => `<!doctype html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data: ${origin}; style-src 'unsafe-inline'; font-src data:; form-action 'none'; base-uri 'none'"><meta name="referrer" content="no-referrer"><style>body{margin:12px;background:#fff;color:#111;font-family:sans-serif;overflow-wrap:anywhere}img{max-width:100%}</style></head><body>${html ?? ''}</body></html>`;
/** Réponse préremplie : destinataire (Répondre à, sinon expéditeur), objet, texte d'origine cité et échappé, même adresse d'expédition. */
export function replyDraft(m, domain) {
  const mine = [...(m.to_addrs ?? []), ...(m.cc_addrs ?? [])].map(bareAddr).find(a => a.toLowerCase().endsWith(`@${domain}`));
  const quote = `<blockquote style="border-left:3px solid #ccc;margin:16px 0;padding-left:12px;color:#555">${esc(m.body ?? '').replace(/\n/g, '<br>')}</blockquote>`;
  return { ...(mine ? { local: mine.split('@')[0].toLowerCase() } : {}), to: bareAddr(m.reply_to || m.from_addr), subject: replySubject(m.subject), html: `<p></p>\n<p>Le ${new Date(m.created_at).toLocaleString('fr-FR')}, ${esc(m.from_addr)} a écrit :</p>\n${quote}`, replyToId: m.id };
}
/** Champ d'adresses séparées par des virgules : texte en cours de frappe (après le dernier séparateur) et adresses déjà saisies. */
export const typing = s => { const m = /^([\s\S]*[,;\s])?([^,;\s]*)$/.exec(s ?? ''); return { word: m[2], done: splitAddrs(m[1]) }; };
/** Remplace le texte en cours par l'adresse choisie, prêt pour la suivante. */
export const pickAddr = (s, email) => `${[...typing(s).done, email].join(', ')}, `;
/** Modèle appliqué au brouillon : l'objet n'est rempli que s'il est vide ; dans une réponse, le message cité est gardé dessous. */
export const applyTemplate = (f, t) => ({ ...f, subject: f.subject.trim() ? f.subject : t.subject, html: f.replyToId ? `${t.html}\n${f.html}` : t.html });
/** Date ISO → valeur d'un champ datetime-local (heure du navigateur). */
export const toLocalInput = iso => { const d = new Date(iso); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16); };
/** Envoi programmé rouvert dans l'éditeur. */
export function plannedDraft(m) {
  const addr = bareAddr(m.from_addr), name = /^(.*?)\s*<[^<>]+>\s*$/.exec(m.from_addr)?.[1] ?? '', join = l => (l ?? []).join(', ');
  return { local: addr.split('@')[0], name, to: join(m.to_addrs), cc: join(m.cc_addrs), bcc: join(m.bcc_addrs), subject: m.subject, html: m.html ?? '', at: toLocalInput(m.scheduled_at), replaceId: m.id };
}
