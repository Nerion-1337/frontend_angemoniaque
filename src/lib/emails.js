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
/** Modèle de départ aux couleurs du jeu (styles en ligne : les messageries ignorent les feuilles de style). */
export const TEMPLATE = `<div style="background:#14121f;padding:32px 12px;font-family:Georgia,serif">
  <div style="max-width:560px;margin:0 auto;background:#1f1c2e;border:1px solid #4a4260;border-radius:14px;padding:28px;color:#ece6f5">
    <h1 style="margin:0 0 18px;color:#f0d28a;font-size:26px;text-align:center">Augurion</h1>
    <p style="font-size:16px;line-height:1.6">Bonjour,</p>
    <p style="font-size:16px;line-height:1.6">Votre message ici.</p>
    <p style="text-align:center;margin:28px 0"><a href="https://augurion.eu" style="background:#f0d28a;color:#14121f;padding:12px 26px;border-radius:999px;text-decoration:none;font-weight:bold">Rejoindre le jeu</a></p>
    <p style="font-size:13px;color:#a79fbd;text-align:center;margin:24px 0 0">L’équipe Augurion</p>
  </div>
</div>`;
