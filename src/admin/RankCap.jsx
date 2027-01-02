// Capacité d'un rang : % de tous les joueurs, % d'une ou plusieurs races, ou nombre fixe de places. `races` : races de la base.
import { RACE_PLURAL, plural } from '../lib/raceColors.js'; import { toggle } from '../lib/raceGuide.js';
export default function RankCap({ label, cap, set, races, first }) {
  const up = o => set({ ...cap, ...o });
  return <div className="cell span-all"><small>{label}</small>
    <span className="row"><input type="number" style={{ width: 120, flex: 'none' }} min="0" max={cap.unit === 'count' ? undefined : 100} step={cap.unit === 'count' ? 1 : 'any'} aria-label={label} value={cap.value} onChange={e => up({ value: e.target.value })} />
      <select aria-label="Unité de la capacité" value={cap.unit} onChange={e => up({ unit: e.target.value })}><option value="percent">% de tous les joueurs</option><option value="races">% d’une ou plusieurs races</option><option value="count">places (quantité fixe)</option></select></span>
    {cap.unit === 'races' && <span className="chips" role="group" aria-label="Races prises en compte">{races.map(r => <button key={r.key} type="button" aria-pressed={cap.races.includes(r.key)} className={`chip${cap.races.includes(r.key) ? ' on' : ''}`} onClick={() => up({ races: toggle(cap.races, r.key) })}>{r.name ? plural(r.name) : RACE_PLURAL[r.key] ?? r.key}</button>)}</span>}
    <small className="note">{cap.unit === 'count' ? 'Nombre de personnages admis à ce rang en même temps.' : cap.unit === 'races' ? 'Le % porte sur le total des personnages des races cochées, arrondi au supérieur.' : 'Le % porte sur tous les personnages du jeu, arrondi au supérieur.'}
      {first && ' Rang de départ de la race : une fois complet, plus personne ne peut rejoindre cette race (transformation ou création), même en remplissant les conditions.'}</small></div>;
}
