// « Qui peut s'en servir » (migration 9G) : cases des races de la base (une race ajoutée dans « Races & rangs » y est d'office), et
// sous-onglets par race des listes de l'admin (objets, sorts, parchemins, monstres).
import { SubTabs } from './ui.jsx'; import { useRaces } from './useRaces.js'; import { raceTabs } from './rarity.js';
/** `value` : clés cochées ([] = tout le monde) ; `extra` : [[clé, libellé]] en plus des races. */
export function UsableBy({ value, set, title, extra = [], note }) {
  const races = useRaces(), v = value ?? [], keys = extra.map(e => e[0]);
  return <div className="cell span-all"><small>{title}</small>
    <div className="ux">{[...races(v.filter(k => !keys.includes(k))), ...extra].map(([k, l]) => <button key={k} type="button" aria-pressed={v.includes(k)} className={`chip${v.includes(k) ? ' on' : ''}`} onClick={() => set(v.includes(k) ? v.filter(x => x !== k) : [...v, k])}>{l}</button>)}</div>
    <p className="note">Rien de coché = tout le monde. Un Humain en pacte avec une de ces races y a droit aussi, jusqu'à la rupture du pacte.{note ? ` ${note}` : ''}</p></div>;
}
/** Sous-onglets par race : tout, sans réservation, puis chaque race. */
export const RaceTabs = ({ value, onChange }) => { const races = useRaces(); return <div className="subrace"><SubTabs items={raceTabs(races())} value={value} onChange={onChange} /></div>; };
