// Couleur de chaque race : réglée dans l'admin (Races & rangs), lue au démarrage (GET /ranking/races, public) et appliquée partout :
// pastilles et points (RACE_COLOR, objet mis à jour sur place), classes CSS .race-<clé> (--race), .rc-<clé>, .cap-<clé>, .r-<clé>.
export const RACE_COLOR = { human: '#d9b47a', demon: '#ec623c', angel: '#bfe4ff', nephilim: '#b28cff', spectre: '#292929' };
/** Nom de chaque race (singulier), complété au démarrage par les races de la base : une race ajoutée en admin apparaît partout. */
export const RACE_NAME = { human: 'Humain', demon: 'Démon', angel: 'Ange', nephilim: 'Néphilim', spectre: 'Spectre' };
/** Pluriel d'un nom de race (« Spectre » → « Spectres » ; déjà terminé par s, x ou z : inchangé). */
export const plural = n => (/[sxz]$/i.test(n) ? n : `${n}s`);
/** Nom au pluriel de chaque race, tenu à jour avec RACE_NAME. */
export const RACE_PLURAL = Object.fromEntries(Object.entries(RACE_NAME).map(([k, n]) => [k, plural(n)]));
/** Noms des races d'une liste de clés (« Ange, Démon »). */
export const raceNames = keys => (keys ?? []).map(k => RACE_NAME[k] ?? k).join(', ');
/** Choix de races [clé, pluriel] : les races de la base, plus celles déjà cochées qui n'y sont plus (désactivées), pour pouvoir les retirer. */
export const raceOptions = (list, selected = []) => [...list.map(r => [r.key, plural(r.name || r.key)]),
  ...selected.filter(k => k && !list.some(r => r.key === k)).map(k => [k, RACE_PLURAL[k] ?? k])];
const HEX = /^#[0-9a-f]{6}$/i;
const rgb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)).join(',');
/** Feuille de style des couleurs de race (clés et couleurs validées : rien d'autre n'entre dans le CSS). */
export const raceCss = list => list.filter(r => /^[a-z0-9_-]+$/i.test(r.key) && HEX.test(r.color ?? '')).map(({ key: k, color: c }) =>
  `.race-${k}{--race:${c}}:is(.bubble .who b,.mailhead span).rc-${k}{color:${c}}.story-race.r-${k}{color:${c}}:is(.capital,.wheel).cap-${k}{--capc:${rgb(c)}}`).join('\n');
export function applyRaceColors(list) {
  for (const r of list) { if (HEX.test(r.color ?? '')) RACE_COLOR[r.key] = r.color; if (r.name) { RACE_NAME[r.key] = r.name; RACE_PLURAL[r.key] = plural(r.name); } }
  let el = document.getElementById('race-colors');
  if (!el) { el = document.createElement('style'); el.id = 'race-colors'; document.head.appendChild(el); }
  el.textContent = raceCss(list);
}
/** (api importé à la demande : ce module reste testable sans navigateur.) Au démarrage et après un enregistrement dans l'admin ; hors ligne : couleurs par défaut. */
export const loadRaceColors = () => import('./api').then(m => m.api('/ranking/races')).then(applyRaceColors).catch(() => {});
/** Couleur très sombre (ex. Spectre, noir) : pastilles avec contour et lettre pâles pour rester lisibles. */
export const isDark = c => /^#[0-9a-f]{6}$/i.test(c ?? '') && [1, 3, 5].reduce((a, i, j) => a + parseInt(c.slice(i, i + 2), 16) * [0.299, 0.587, 0.114][j], 0) / 255 < 0.2;
