// Helpers purs de la section « Parchemins » (testés dans test/scrolls.test.js).
import { usableList } from './rarity.js';
export const TARGET_LABEL = { item: 'Objet', spell: 'Sort', building: 'Structure' };
/** Brouillon du formulaire depuis une recette de l'API (null = nouvelle recette). */
export const recipeDraft = r => ({
  newScrollName: '', scrollItemId: r?.scroll_item_id ?? '',
  targetKind: r?.target_kind ?? 'item', targetId: r?.target_id ?? '', qtyOut: r?.qty_out ?? 1,
  resources: { ...(r?.resources ?? {}) }, consumeScroll: r?.consume_scroll ?? true, atCapital: r?.at_capital ?? false, energyCost: r?.energy_cost ?? 0, divineEnergyCost: r?.divine_energy_cost ?? 0,
  races: [...(r?.races ?? [])], minRank: r?.min_rank ?? '',   // qui peut l'utiliser (migration 63)
  // l'objet parchemin : nom, rareté, prix, vente à l'hôtel de ville
  name: r?.scroll_name ?? '', rarity: r?.rarity ?? 'commun', price: r?.price ?? (r ? '' : 15), shop: r?.shop ?? true, shop_stock: r?.shop_stock ?? 100000, shop_races: usableList(r?.shop_races),
});
const int = (v, min = 0) => Math.max(min, Math.trunc(Number(v) || 0));
/** Corps POST/PUT : entiers bornés, quantité 1 hors objets ; création → nom du nouveau parchemin, édition → parchemin de la recette. */
export const recipeBody = f => {
  const b = { targetKind: f.targetKind, targetId: int(f.targetId), qtyOut: f.targetKind === 'item' ? int(f.qtyOut, 1) : 1,
    resources: Object.fromEntries(Object.entries(f.resources ?? {}).map(([k, q]) => [k, int(q, 1)])),
    consumeScroll: !!f.consumeScroll, atCapital: !!f.atCapital, energyCost: int(f.energyCost), divineEnergyCost: int(f.divineEnergyCost),
    races: [...new Set(f.races ?? [])], minRank: f.minRank === '' || f.minRank == null ? null : int(f.minRank) };
  b.scroll = { rarity: f.rarity || 'commun', price: int(f.price), shop: !!f.shop, shop_stock: int(f.shop_stock), shop_races: f.shop ? [...new Set(f.shop_races ?? [])] : [], ...(f.scrollItemId !== '' && f.scrollItemId != null && f.name?.trim() ? { name: f.name.trim() } : {}) };
  if (f.scrollItemId !== '' && f.scrollItemId != null) b.scrollItemId = int(f.scrollItemId);
  else if (f.newScrollName?.trim()) b.newScrollName = f.newScrollName.trim();
  return b;
};
/** Nom affiché d'une ressource du catalogue (repli : son id). */
export const resLabel = (list, id) => (list ?? []).find(r => String(r.id) === String(id))?.name ?? id;
