// Apparence 3D d'un personnage (catalogue lib/heroLooks.js) : admin Races & rangs (défaut d'une race, d'un rang) et Boutique.
import { useState } from 'react';
import { BODIES, HERO_LOOKS, LOOK_BY_KEY, lookFor, hex } from '../lib/heroLooks.js'; import { Preview } from './Appearance.jsx'; import { person } from '../three/entities.js';
const make = d => person(d.race, false, d.rank, d.look);
export const Swatch = ({ look }) => <span className="shop-sw" style={{ '--a': hex(look.cloth), '--b': hex(look.cloth2) }} />;
/** `value` = clé (null = automatique : `autoLabel`) ; aperçu tournant au rang donné. */
export default function HeroLookPick({ value, set, race, rank = 1, autoLabel = 'Automatique', size = 180 }) {
  const [body, setBody] = useState(LOOK_BY_KEY[value]?.body ?? (BODIES.some(b => b[0] === race) ? race : 'human')), L = lookFor(value, race);
  return <div className="look herolook">
    <div className="lookhead"><Preview size={size} make={make} design={{ key: `${value ?? 'auto'}:${race}:${rank}`, look: value, race, rank }} />
      <div className="lookinfo"><b>{value ? L.name : autoLabel}</b><small>{value ? `Silhouette : ${BODIES.find(b => b[0] === L.body)?.[1]} · aperçu au rang ${rank}` : 'Aucune apparence imposée'}</small>
        {value && <button type="button" className="sm" onClick={() => set(null)}>{autoLabel}</button>}</div></div>
    <div className="seg2">{BODIES.map(([k, l]) => <button key={k} type="button" className={`chip${body === k ? ' on' : ''}`} onClick={() => setBody(k)}>{l}</button>)}</div>
    <div className="lookgrid">{HERO_LOOKS.filter(l => l.body === body).map(l => <button key={l.key} type="button" className={`lookcard${value === l.key ? ' on' : ''}`} onClick={() => set(l.key)} title={l.name}>
      <Swatch look={l} /><span>{l.name}</span></button>)}</div>
  </div>;
}
