// Éditeur des raretés (Règles générales) : clé tirée du libellé à l'ajout (puis figée : elle est stockée sur les objets),
// commun et divin indispensables, raretés retirées (leurs objets, sorts, monstres repassent en « commun »).
export const REQUIRED = ['commun', 'divin'];
const slug = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^[^a-z]+|_+$/g, '').slice(0, 20);
/** Clé libre pour un nouveau libellé (« Mythique » → mythique, puis mythique_2…). */
export const newKey = (label, keys) => { const b = slug(label) || 'rarete'; let k = b.length > 1 ? b : `${b}_r`, i = 2; while (keys.includes(k)) k = `${b.slice(0, 17)}_${i++}`; return k; };
/** Clés présentes avant et absentes maintenant. */
export const removedKeys = (before, rows) => before.map(r => r.key).filter(k => !rows.some(r => r.key === k));
/** Corps envoyé : libellés nettoyés, couleurs en minuscules. */
export const raritiesBody = rows => rows.map(r => ({ key: r.key, label: r.label.trim(), color: r.color.toLowerCase() }));
