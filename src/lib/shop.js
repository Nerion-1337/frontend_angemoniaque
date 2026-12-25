// Boutique (migration 71) : helpers purs partagés par le jeu et l'admin.
/** 199, 'eur' → « 1,99 € » ; 0 → « Gratuit ». */
export const money = (cents, cur = 'eur') => (!cents ? 'Gratuit' : new Intl.NumberFormat('fr-FR', { style: 'currency', currency: cur.toUpperCase() }).format(cents / 100));
/** « 1,99 » ou « 2 » saisi en euros → centimes entiers (null si invalide). */
export const toCents = v => { const n = Number(String(v).replace(',', '.').trim()); return Number.isFinite(n) && n >= 0 ? Math.round(n * 100) : null; };
export const PAY_STATUS = { pending: 'En attente', paid: 'Payé', expired: 'Expiré', failed: 'Échoué' };
export const KIND_LABEL = { avatar: 'Avatars', crest: 'Blasons de guilde', look: 'Apparences 3D' };
/** Retour de Stripe : `?paiement=ok&p=12` → { ok: true, id: 12 } ; rien sinon. */
export const payReturn = search => { const q = new URLSearchParams(search); const v = q.get('paiement'); return v ? { ok: v === 'ok', id: Number(q.get('p')) || null } : null; };
