// Usure des outils (migration 9K du back) : `durability` = récoltes avant de se briser (vide ou 0 = inusable), `uses_left` = ce qu'il reste.
/** « 43 / 50 récoltes » ; null pour un objet inusable. */
export const wearText = i => (i?.durability > 0 ? `${i.uses_left ?? i.durability} / ${i.durability} récoltes` : null);
/** Message après une récolte : outil brisé, ou bientôt (5 récoltes ou moins) ; sinon null. */
export const wearToast = tools => (tools ?? []).filter(t => t.broken || t.left <= 5).map(t => (t.broken ? `${t.name} s’est brisé(e) : il en faut un autre pour continuer` : `${t.name} : plus que ${t.left} récolte${t.left > 1 ? 's' : ''}`)).join(' · ') || null;
