// Qualité graphique choisie par le joueur, gardée sur l'appareil : `light` (Rapide, par défaut : formes construites par le code, rien
// à télécharger) ou `hd` (modèles Blender de public/hd, chargés seulement quand ils sont visibles ; le modèle léger s'affiche en attendant).
// `hdModels.json` (généré par modeles/publier.py) : clé du design → { f: fichier (empreinte dans le nom), o: octets }.
import MODELS from './hdModels.json';
export const GFX = [['light', 'Rapide', 'Affichage immédiat, aucun modèle à télécharger.'], ['hd', 'HD', 'Modèles détaillés, téléchargés au fil du jeu puis gardés par le navigateur.']];
export const GFX_EVENT = 'ange:gfx';
const KEY = 'gfx';
export const gfx = () => { try { return localStorage.getItem(KEY) === 'hd' ? 'hd' : 'light'; } catch { return 'light'; } };
export function setGfx(v) { try { localStorage.setItem(KEY, v === 'hd' ? 'hd' : 'light'); } catch { /* stockage refusé : reste en Rapide */ } globalThis.dispatchEvent?.(new Event(GFX_EVENT)); }
/** Fichier HD d'un design, ou null (mode Rapide, ou design sans modèle HD : le modèle léger reste). */
export const hdFile = key => (gfx() === 'hd' && Object.hasOwn(MODELS, key) ? `/hd/${MODELS[key].f}` : null);
