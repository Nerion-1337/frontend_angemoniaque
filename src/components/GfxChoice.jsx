// Choix de la qualité graphique (onglet « Le jeu » : écran des personnages et paramètres en jeu) : Rapide ou HD, appliqué tout de suite.
import { Gauge, Sparkles } from 'lucide-react'; import { GFX, setGfx } from '../lib/graphics.js'; import { useGfx } from '../lib/useGfx.js';
const ICON = { light: Gauge, hd: Sparkles };
export default function GfxChoice() {
  const cur = useGfx();
  return <div className="gfx" role="radiogroup" aria-label="Qualité graphique">{GFX.map(([k, name, help]) => { const I = ICON[k];
    return <button key={k} type="button" role="radio" aria-checked={cur === k} className={`gfx-opt${cur === k ? ' on' : ''}`} onClick={() => setGfx(k)}><I size={20} /><span><b>{name}</b><small>{help}</small></span></button>; })}</div>;
}
