// Passage de rang en jeu (testé dans test/rankReq.test.js) : lignes à proposer et conditions en clair.
const LABEL = { permanent: 'définitif', temporary: 'temporaire' };
/** Une ligne par rang accessible et par voie ouverte. */
export const rankRows = r => (r?.options ?? []).flatMap(o => ['permanent', 'temporary'].filter(m => o.requirements?.[m])
  .map(mode => ({ next: o.next, mode, label: LABEL[mode], c: o.requirements[mode], miss: o.missing?.[mode] ?? [], place: o.place ?? 'free' })));
export const PLACE_TEXT = { dethrone: 'Rang complet : vous prendrez la place du détenteur qui est au Monde des Morts depuis le plus longtemps.', full: 'Rang complet : aucune place libre, et aucun de ses détenteurs n\'est au Monde des Morts.' };
export const condText = (c, xp, names) => {
  const item = i => `${names?.items?.[i.itemId] ?? `objet n°${i.itemId}`} ×${i.qty}`;
  return [...(c.items ?? []).map(item), ...Object.entries(c.resources ?? {}).map(([k, q]) => `${names?.resources?.[k] ?? k} ×${q}`),
    c.energyCost ? `⚡${c.energyCost}` : null, c.divineEnergyCost ? `✦${c.divineEnergyCost} énergie divine` : null, xp ? `${xp} XP` : null,
    c.holdItems?.length ? `posséder ${c.holdItems.map(item).join(' et ')}` : null,
    c.spellId ? `lancer « ${names?.spells?.[c.spellId] ?? `sort n°${c.spellId}`} » juste avant` : null].filter(Boolean).join(', ') || 'aucune condition';
};
