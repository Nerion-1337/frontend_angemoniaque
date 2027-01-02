// Achats des joueurs (admin) : calculs purs de Purchases.jsx.
import { money } from '../lib/shop.js';
export const KIND_ONE = { cosmetic: 'Article supprimé de la boutique', avatar: 'Avatar', look: 'Apparence', crest: 'Blason', slot: 'Place de personnage', storage: 'Places de sac ou de coffre' };
export const PURCHASE_KINDS = [['', 'Tout'], ['avatar', 'Avatars'], ['look', 'Apparences'], ['crest', 'Blasons'], ['slot', 'Places de personnage'], ['storage', 'Sac et coffres']];
/** Origine d'un article possédé : payé (montant et date), offert par l'administration, ou acquis avant le suivi. */
export const sourceOf = x => { const j = d => (d ? ` le ${new Date(d).toLocaleDateString('fr-FR')}` : ''); return x.payment ? { gift: false, text: `payé ${money(x.payment.amount, x.payment.currency)}${j(x.payment.at)}` } : { gift: true, text: x.gift ? `offert${j(x.acquired_at)}` : 'acquis sans paiement' }; };
/** Places payées d'un personnage supprimé, gardées par le compte : « Sac à dos +10 ». */
export const keptText = k => [['bag', 'sac à dos'], ['chest', 'coffre de race'], ['guild_chest', 'coffre de guilde']].filter(([x]) => k?.[x]?.slots).map(([x, l]) => `${l} +${k[x].slots}`).join(', ');
const norm = s => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
/** Articles que l'on peut offrir : payants, pas encore possédés, de la race du joueur (blason : au joueur, ou à une de ses guildes) ; prix croissant. */
export function giftable(shop, data, kind, q = '', guild = null) {
  const races = new Set(data.characters.map(c => c.race)), has = new Set(kind === 'crest' && guild ? data.crests.filter(c => c.guild_id === guild).map(c => c.id) : data.owned.map(c => c.id)), n = norm(q).trim();
  return shop.filter(x => x.kind === kind && x.price_cents > 0 && !has.has(x.id) && (!x.race || !races.size || races.has(x.race)) && (!n || norm(x.name).includes(n))).sort((a, b) => a.price_cents - b.price_cents || a.name.localeCompare(b.name));
}
/** Une ligne par personnage et par réserve payante. */
export const storageRows = list => list.flatMap(c => Object.entries(c.offers).map(([kind, o]) => ({ id: c.id, pseudo: c.pseudo, kind, label: o.label, slots: o.paid_slots, buys: o.buys, max: o.max_buys })));
