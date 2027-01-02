// Onglet Races & Rangs : ce que les joueurs voient d'une race sur la page publique « Races & rangs » (#races) — texte de présentation,
// éléments masqués pour toute la race ou rang par rang (migration 9Q ; le serveur n'envoie jamais ce qui est masqué).
import { api } from '../lib/api.js'; import { RACE_HIDE, RANK_HIDE, guideDraft, toggle } from '../lib/raceGuide.js'; import { useDraft, useSave } from './saveHook.js';
export default function GuideEdit({ race, onSaved }) {
  const dr = useDraft(() => guideDraft(race)), g = dr.v, set = dr.set, all = k => g.hide.includes(k), gone = all('race');
  useSave(`présentation — ${race.name}`, { dirty: dr.dirty, reset: dr.reset, group: 'races', scope: 'race/guide', after: onSaved, send: async () => { await api(`/admin/content/races/${race.id}/guide`, g, 'PUT'); dr.keep(); } });
  return <div className="rankreq guideedit">
    <div className="headrow"><h4>Page « Races & rangs » : {race.name}</h4><span className="grow" /><a className="btnlike sm" href="#races" target="_blank" rel="noreferrer">Voir la page</a></div>
    <p className="note">Rangs, caractéristiques et conditions viennent directement des réglages de cette race : rien à recopier. Un élément masqué est affiché « gardé secret » ; une race ou un rang masqué en entier n'apparaît pas du tout.</p>
    <div className="cell span-all"><small>Texte de présentation</small><textarea rows="4" maxLength={2000} value={g.text} onChange={e => set({ ...g, text: e.target.value })} /></div>
    <h5>Masquer pour toute la race</h5>
    <div className="row wrap">{RACE_HIDE.map(([k, l]) => <label key={k} className="check"><input type="checkbox" checked={all(k)} onChange={() => set({ ...g, hide: toggle(g.hide, k) })} /> {l}</label>)}</div>
    <h5>Masquer pour un rang</h5>
    <div className="scrollx"><table><thead><tr><th>Rang</th>{RANK_HIDE.map(([k, l]) => <th key={k} scope="col">{l}</th>)}</tr></thead>
      <tbody>{race.ranks.map(s => { const h = g.ranks[s.id] ?? []; return <tr key={s.id}><th scope="row">{s.current_rank}. {s.name}</th>{RANK_HIDE.map(([k, l]) => { const forced = gone || all(k) || (k !== 'rank' && h.includes('rank'));
        return <td key={k}><input type="checkbox" aria-label={`Masquer ${l} : ${s.name}`} title={forced ? 'Déjà masqué par un réglage plus large' : undefined} disabled={forced} checked={forced || h.includes(k)} onChange={() => set({ ...g, ranks: { ...g.ranks, [s.id]: toggle(h, k) } })} /></td>; })}</tr>; })}</tbody></table></div>
  </div>;
}
