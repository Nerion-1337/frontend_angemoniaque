// Suppression groupée : fonctions pures (testées dans test/bulk.test.js), utilisées par bulk.jsx.
/** Supprime chaque ligne avec `delOne` ; renvoie { done: [lignes], failed: [{ row, error }] }. */
export async function deleteAll(list, delOne, onStep = () => {}) {
  const done = [], failed = [];
  for (const row of list) { try { await delOne(row); done.push(row); } catch (e) { failed.push({ row, error: e.message }); } onStep(done.length + failed.length); }
  return { done, failed };
}
/** Texte de la confirmation : nombre et noms (12 au plus). */
export const bulkLabel = (names, unit, note = '') => `${names.length} ${unit}${note ? ` (${note})` : ''} :\n${names.slice(0, 12).map(n => `• ${n}`).join('\n')}${names.length > 12 ? `\n… et ${names.length - 12} de plus` : ''}\n\nConfirmer`;
