// Position : bouton à gauche (sous ceux des caractéristiques) ; le clic ouvre à sa droite une ligne : monde, case, terrain, vision.
// Ouvert / fermé : retenu dans ce navigateur (comme les caractéristiques).
import { useState } from 'react'; import { useSelector } from 'react-redux'; import { MapPin } from 'lucide-react'; import { terrain } from '../lib/terrain';
import { WORLDS } from '../lib/worlds.js';
const KIND = { plain: 'Plaine', forest: 'Forêt', mountain: 'Montagne', shallow: 'Eau peu profonde', deep: 'Eau profonde', arid: 'Terre aride', snow: 'Pics glacés', ether: 'Pics d’éther', volcano: 'Volcan' };
const KEY = 'ange.placeOpen', read = () => { try { return localStorage.getItem(KEY) === '1'; } catch { return false; } };
export default function Location() {
  const me = useSelector(s => s.game.me), [open, setOpen] = useState(read);
  if (!me) return null;
  const P = me.actor.pos, t = terrain(P.x, P.y);
  const toggle = () => { setOpen(!open); try { localStorage.setItem(KEY, open ? '0' : '1'); } catch { /* stockage indisponible */ } };
  return <div className="dock statsdock sd-place">
    <button className={`dockbtn${open ? ' on' : ''}`} aria-expanded={open} aria-label="Position" title="Position" onClick={toggle}><MapPin size={20} /></button>
    {open && <section className="glass gauges statsline place-line" aria-label="Position"><b>{WORLDS[P.map_id]}</b>
      <span className="chip">Case {P.x}, {P.y}</span><span className="chip">{t.zone ?? KIND[t.kind]}</span><span className="chip">Vision {me.actor.see}</span>
      {me.actor.kind === 'summon' && <span className="chip">{me.actor.name}</span>}</section>}
  </div>;
}
