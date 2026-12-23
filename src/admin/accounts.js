// Admin › Joueurs › Comptes : état de l'email (activation) d'un compte, d'après GET /admin/accounts (verified_at, verify_link).
const day = d => new Date(d).toLocaleString('fr-FR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
/** → { key: 'ok' | 'pending' | 'expired' | 'none', label, detail } ; `now` pour les tests. */
export function mailState(a, now = Date.now()) {
  if (a.verified_at) return { key: 'ok', label: 'Email vérifié', detail: `depuis le ${day(a.verified_at)}` };
  const l = a.verify_link;
  if (!l) return { key: 'none', label: 'Email non vérifié', detail: 'aucun lien d’activation en attente' };
  if (new Date(l.expires).getTime() < now) return { key: 'expired', label: 'Lien d’activation expiré', detail: `envoyé le ${day(l.sent)}` };
  return { key: 'pending', label: 'Activation en attente', detail: `lien envoyé le ${day(l.sent)}, valable jusqu’au ${day(l.expires)}` };
}
