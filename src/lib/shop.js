// Boutique (migration 71) : helpers purs partagés par le jeu et l'admin.
/** 199, 'eur' → « 1,99 € » ; 0 → « Gratuit ». */
export const money = (cents, cur = 'eur') => (!cents ? 'Gratuit' : new Intl.NumberFormat('fr-FR', { style: 'currency', currency: cur.toUpperCase() }).format(cents / 100));
/** « 1,99 » ou « 2 » saisi en euros → centimes entiers (null si invalide). */
export const toCents = v => { const n = Number(String(v).replace(',', '.').trim()); return Number.isFinite(n) && n >= 0 ? Math.round(n * 100) : null; };
/** Articles par prix croissant, puis ordre d'affichage. */
export const byPrice = (a, b) => a.price_cents - b.price_cents || (a.sort_order ?? 0) - (b.sort_order ?? 0) || a.id - b.id;
/** Premiers octets d'un GIF, ou d'un WebP dont le drapeau « animation » est levé. */
export const animatedImage = b => { const t = (i, s) => [...s].every((c, j) => b[i + j] === c.charCodeAt(0)); return t(0, 'GIF8') || (t(0, 'RIFF') && t(8, 'WEBPVP8X') && !!(b[20] & 2)); };
export const PAY_STATUS = { pending: 'En attente', paid: 'Payé', expired: 'Expiré', failed: 'Échoué' };
export const KIND_LABEL = { avatar: 'Avatars', crest: 'Blasons de guilde', look: 'Apparences 3D' };
/** Retour de Stripe : `?paiement=ok&p=12` → { ok: true, id: 12 } ; rien sinon. */
export const payReturn = search => { const q = new URLSearchParams(search); const v = q.get('paiement'); return v ? { ok: v === 'ok', id: Number(q.get('p')) || null } : null; };
