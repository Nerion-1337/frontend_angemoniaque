// Fiche d'un type : « Appliquer aux monstres sur les cartes ». Modifier le type ne change jamais les monstres déjà posés (et inversement) ;
// ce panneau recopie, à la demande, les réglages cochés du type sur tous ses monstres posés, ou ceux d'un groupe.
import { useState } from 'react'; import { useDispatch } from 'react-redux'; import { CopyCheck } from 'lucide-react';
import { api } from '../lib/api.js'; import { Ad } from '../store/admin.js'; import { applyLabel, applyValue, applyTargets } from './monsterGroup.js';
/** `type` : fiche enregistrée du type ; `dirty` : modifications non enregistrées ; `mine` : ses monstres posés ; `groups` : groupes où il en a. */
export default function MonsterApply({ type, dirty, mine, groups, onDone }) {
  const d = useDispatch(), [diff, setDiff] = useState(null), [off, setOff] = useState(() => new Set()), [who, setWho] = useState(''), [busy, setBusy] = useState(false);
  const read = async () => { try { setDiff(await api(`/admin/content/monsters/${type.id}/apply`)); setOff(new Set()); } catch (e) { d(Ad.msg(e.message)); } };
  const ids = applyTargets(mine, who).map(i => i.id), rows = (diff?.diffs ?? []).map(x => ({ ...x, n: x.ids.filter(i => ids.includes(i)).length })).filter(x => x.n), on = rows.filter(x => !off.has(x.field));
  const flip = k => { const s = new Set(off); s.has(k) ? s.delete(k) : s.add(k); setOff(s); };
  const run = async () => { if (!window.confirm(`Remplacer ${on.length} réglage(s) sur ${ids.length} monstre(s) « ${type.name} » par ceux du type ? Leurs valeurs propres pour ces réglages sont perdues.`)) return; setBusy(true);
    try { const r = await api(`/admin/content/monsters/${type.id}/apply`, { fields: on.map(x => x.field), ...(who === '' ? {} : { monsterIds: ids }) }); d(Ad.ok(`Réglages du type appliqués à ${r.n} monstre(s)`)); onDone(); await read(); } catch (e) { d(Ad.msg(e.message)); } setBusy(false); };
  return <div className="fgroup mapply"><h5>Monstres déjà sur les cartes ({mine.length})</h5>
    <p className="note">Modifier ce type ne change que les monstres posés ensuite. Pour mettre à jour ceux qui sont déjà sur les cartes, appliquez-leur les réglages voulus.</p>
    {!diff && <button type="button" className="sm" disabled={!mine.length || dirty} onClick={read}><CopyCheck size={14} /> Appliquer aux monstres sur les cartes…</button>}
    {!diff && dirty && mine.length > 0 && <small className="note"> Enregistrez d’abord la fiche.</small>}
    {diff && <><div className="form"><div className="cell"><small>À qui</small><select value={who} onChange={e => setWho(e.target.value)}><option value="">Tous ({mine.length})</option>{groups.map(g => <option key={g.id} value={g.id}>Groupe {g.name}</option>)}{mine.some(i => !i.group_id) && <option value="none">Ceux sans groupe</option>}</select></div></div>
      {rows.length ? <><div className="applylist">{rows.map(x => <label key={x.field} className="check"><input type="checkbox" checked={!off.has(x.field)} onChange={() => flip(x.field)} /> <span><b>{applyLabel(x.field)}</b> : {applyValue(x.field, type)}<small> · différent sur {x.n} monstre(s)</small></span></label>)}</div>
        <p className="note">Décochez ce qui doit rester propre aux monstres posés. La réapparition, le butin et l’équipement ne sont jamais touchés.</p></>
        : <p className="note">Ces monstres ont déjà tous les réglages du type.</p>}
      <div className="actions"><button type="button" className="ghost" onClick={() => setDiff(null)}>Fermer</button>{rows.length > 0 && <button type="button" className="primary" disabled={busy || dirty || !on.length} onClick={run}><CopyCheck size={14} /> Appliquer à {ids.length} monstre(s)</button>}</div></>}
  </div>;
}
