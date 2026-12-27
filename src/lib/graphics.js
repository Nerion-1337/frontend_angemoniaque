// Qualité graphique choisie par le joueur, gardée sur l'appareil : `hd` (par défaut) ou `light` (Rapide : formes construites par le code,
// rien à télécharger). HD : modèles Blender de public/hd, chargés seulement quand ils sont visibles ; le modèle léger s'affiche en attendant.
// `hdModels.json` (généré par modeles/publier.py) : clé du design → { f: fichier (empreinte dans le nom), o: octets }.
import MODELS from './hdModels.json';
export const GFX = [['light', 'Rapide', 'Affichage immédiat, aucun modèle à télécharger.'], ['hd', 'HD', 'Modèles détaillés, téléchargés au fil du jeu puis gardés par le navigateur.']];
export const GFX_EVENT = 'ange:gfx';
const KEY = 'gfx';
let kept = null;   // choix de cette visite quand le navigateur refuse le stockage
export const gfx = () => { let v = kept; try { v = localStorage.getItem(KEY) ?? kept; } catch { /* stockage refusé */ } return v === 'light' ? 'light' : 'hd'; };
export function setGfx(v) { const q = v === 'light' ? 'light' : 'hd'; kept = null; try { localStorage.setItem(KEY, q); } catch { kept = q; } globalThis.dispatchEvent?.(new Event(GFX_EVENT)); }
/** Fichier HD d'un design, ou null (mode Rapide, ou design sans modèle HD : le modèle léger reste). */
export const hdFile = key => (gfx() === 'hd' && Object.hasOwn(MODELS, key) ? `/hd/${MODELS[key].f}` : null);
