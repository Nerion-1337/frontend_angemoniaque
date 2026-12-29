// Admin « Pacte » : pactes rang par rang, pour toutes les races : nombre simultané, « propose des pactes », onglet de compositions.
import { useEffect } from 'react';
import { api } from '../lib/api.js'; import { useRaces } from './useRaces.js'; import { limitBody, limitDefault } from './faithPact.js'; import { useDraft, useSave } from './saveHook.js'; import { changedRows } from './saveAll.js';

export default function PactRanks({ groups, err }) {
  const dr = useDraft([]), lim = dr.v, setLim = dr.set, names = Object.fromEntries(useRaces()());
  useEffect(() => { api('/admin/content/pact-limits').then(dr.load).catch(err); }, []);
  const up = (id, v) => setLim(l => l.map(x => (x.id === id ? { ...x, ...v } : x)));
  const todo = changedRows(lim, dr.base);
  useSave(`pactes par rang (${todo.map(r => r.name).join(', ')})`, { dirty: todo.length > 0, reset: dr.reset, send: async () => { for (const r of todo) { const x = await api(`/admin/content/pact-limits/${r.id}`, limitBody(r), 'PUT'); dr.cut(l => l.map(y => (y.id === r.id ? { ...y, ...x } : y))); } } });
  return <div className="apanel"><h4>Pactes par rang</h4>
    <small className="note">« Propose des pactes » : ce rang peut se lier à des Humains (un rang humain : à des Humains de rang inférieur), avec les compositions de l'onglet choisi.
      Décocher n'annule pas les pactes déjà conclus. Pactes max vide = règle par défaut (rang qui propose : 3, +1 par rang au-dessus de 2 ; Humain : 1 pacte reçu ; autres 0).</small>
    <div className="tablewrap"><table><thead><tr><th>Race</th><th>Rang</th><th>Pactes max</th><th>Défaut</th><th>Propose des pactes</th><th>Onglet de compositions</th></tr></thead><tbody>
      {lim.map(r => { const who = `${names[r.race] ?? r.race} ${r.name}`; return <tr key={r.id}><td>{names[r.race] ?? r.race}</td><td>{r.current_rank} · {r.name}</td>
        <td><input type="number" min="0" placeholder="défaut" aria-label={`${who} : pactes max`} value={r.max_pacts ?? ''} onChange={e => up(r.id, { max_pacts: e.target.value })} style={{ width: '6em' }} /></td>
        <td><small>{limitDefault(r)}</small></td>
        <td><input type="checkbox" aria-label={`${who} propose des pactes`} checked={!!r.pact_patron} onChange={e => up(r.id, { pact_patron: e.target.checked, pact_group_id: r.pact_group_id ?? groups[0]?.id ?? null })} /></td>
        <td><select aria-label={`${who} : onglet de compositions`} disabled={!r.pact_patron} value={r.pact_group_id ?? ''} onChange={e => up(r.id, { pact_group_id: Number(e.target.value) || null })}>
          <option value="">—</option>{groups.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}</select></td></tr>; })}
    </tbody></table></div></div>;
}
