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

/** Drapeau emoji d'un code pays ISO (FR → 🇫🇷) ; vide si inconnu. */
export const flag = code => /^[A-Z]{2}$/.test(code ?? '') ? String.fromCodePoint(...[...code].map(c => 0x1f1e6 + c.charCodeAt(0) - 65)) : '';
/** Lieu lisible d'une localisation d'IP (GET /admin/accounts/{id}/logins → geo). */
export const placeOf = geo => !geo ? 'inconnue' : geo.local ? 'réseau local' : [geo.city, geo.country].filter(Boolean).join(', ') || 'inconnue';
/** État du tutoriel d'un compte (tutorial_done_at). */
export const tutoState = a => a.tutorial_done_at ? { done: true, label: 'Tutoriel suivi', detail: `le ${day(a.tutorial_done_at)}` } : { done: false, label: 'Tutoriel pas encore vu', detail: 'il s’ouvrira à sa prochaine entrée en jeu' };
