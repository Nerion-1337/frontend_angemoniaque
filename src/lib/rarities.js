// Raretés réglables (admin Règles générales) : clé, libellé, couleur, dans l'ordre d'affichage. Lues au démarrage
// (GET /ranking/rarities, public) et après un enregistrement admin ; les objets ci-dessous sont mis à jour SUR PLACE (mêmes
// références partout : pastilles, filtres, listes admin) et la feuille #rarity-colors recolore .rar-<clé> (--rc) et l'admin.
export const RARITIES = ['commun', 'rare', 'epique', 'legendaire', 'divin', 'unique'];
export const RARITY_LABEL = { commun: 'Commun', rare: 'Rare', epique: 'Épique', legendaire: 'Légendaire', divin: 'Divin', unique: 'Unique' };
export const RARITY_COLOR = { commun: '#b9c0cc', rare: '#59b7ff', epique: '#c678f5', legendaire: '#ffb347', divin: '#ff5f7a', unique: '#7ff5e1' };
const HEX = /^#[0-9a-f]{6}$/i, KEY = /^[a-z][a-z0-9_]{1,19}$/;
const norm = r => String(r ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
/** Clé de rareté : les anciens objets portent le LIBELLÉ (« Épique ») ; absente ou inconnue = commun. */
export const rarKey = r => { const k = norm(r); return RARITIES.includes(k) ? k : RARITIES.find(x => norm(RARITY_LABEL[x]) === k) ?? 'commun'; };
/** Feuille de style des couleurs (clés et couleurs validées : rien d'autre n'entre dans le CSS). */
export const rarityCss = list => list.filter(r => KEY.test(r.key) && HEX.test(r.color ?? '')).map(({ key: k, color: c }) => `.rar-${k}{--rc:${c}}.admin .rar.${k}{color:${c}}`).join('\n');
export function applyRarities(list) {
  const ok = list.filter(r => KEY.test(r.key) && HEX.test(r.color ?? '') && r.label); if (!ok.length) return;
  RARITIES.length = 0; for (const o of [RARITY_LABEL, RARITY_COLOR]) for (const k of Object.keys(o)) delete o[k];
  for (const r of ok) { RARITIES.push(r.key); RARITY_LABEL[r.key] = r.label; RARITY_COLOR[r.key] = r.color; }
  let el = document.getElementById('rarity-colors');
  if (!el) { el = document.createElement('style'); el.id = 'rarity-colors'; document.head.appendChild(el); }
  el.textContent = rarityCss(ok);
}
/** (api importé à la demande : module testable sans navigateur.) Hors ligne : valeurs par défaut. */
export const loadRarities = () => import('./api').then(m => m.api('/ranking/rarities')).then(applyRarities).catch(() => {});
