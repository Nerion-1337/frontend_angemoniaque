// Filtres d'objets en pastilles (capitale : boutique / marché / coffre ; inventaire : équipement & sac), même dessin que le classement :
// rareté = initiale dans un cercle de sa couleur, catégorie = lettre (O, S, B, R, I) ; nom complet au survol ; plusieurs à la fois.
import { Badge } from './GuildName'; import { RARITY_LABEL, RARITY_COLOR } from './Rarity'; import { CATS, CAT_LETTER, NO_FILTER } from '../lib/shopFilter';
const toggle = (list, v) => (list.includes(v) ? list.filter(x => x !== v) : [...list, v]);
export default function ItemFilters({ f, set }) {
  const chip = (k, v, label, badge) => { const on = f[k].includes(v);
    return <button key={v} type="button" className={`rk-chip${on ? ' on' : ''}${f[k].length && !on ? ' dim' : ''}`} aria-pressed={on} title={label} aria-label={label} onClick={() => set({ ...f, [k]: toggle(f[k], v) })}>{badge}</button>; };
  return <div className="cap-filters" role="group" aria-label="Filtres">
    <div className="rk-chips" role="group" aria-label="Rareté (plusieurs possibles)"><small>Rareté</small>{Object.entries(RARITY_LABEL).map(([k, l]) => chip('rar', k, l, <Badge c={RARITY_COLOR[k]}>{l.slice(0, 1).toUpperCase()}</Badge>))}</div>
    <div className="rk-chips" role="group" aria-label="Type (plusieurs possibles)"><small>Type</small>{Object.entries(CAT_LETTER).map(([k, L]) => chip('cat', k, CATS.find(c => c[0] === k)[1], <Badge c="#f0d28a">{L}</Badge>))}</div>
    {(f.cat.length || f.rar.length) ? <button type="button" className="sm rk-reset" onClick={() => set(NO_FILTER)}>Tout afficher</button> : null}
  </div>;
}
