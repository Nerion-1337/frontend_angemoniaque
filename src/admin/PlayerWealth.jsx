// Fiche joueur admin › « Ressources & or » : or sur soi et au coffre, ressources du sac et du coffre (quantités éditables),
// parchemins (objets portant une recette, admin Parchemins) du sac et du coffre. Ressources et or : un seul enregistrement
// (PUT /admin/players/{id}, contenu complet de chaque emplacement modifié) ; parchemins : ajout / retrait immédiats (routes des objets).
import { useEffect, useRef, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { api } from '../lib/api.js';
import Pick from './Pick.jsx';
import { Empty } from './ui.jsx';
import { PLACE_LABEL, wealthDraft, wealthDiff } from './players.js'; import { useSave } from './saveHook.js';

const PLACES = [['resources', 'Sac (sur lui)'], ['chest_resources', 'Coffre-fort']];
function ResList({ list, value, onChange, names }) {
  const [add, setAdd] = useState({ id: '', qty: 1 }), rows = Object.entries(value).filter(([, q]) => Number(q) > 0 || q === '');
  return <>
    <div className="row add"><Pick options={list} value={add.id} onPick={v => setAdd({ ...add, id: v })} labelOf={o => o.name} placeholder="— Ressource —" />
      <input type="number" min="1" className="nb" value={add.qty} onChange={e => setAdd({ ...add, qty: e.target.value })} />
      <button className="sm" disabled={!add.id} onClick={() => onChange({ ...value, [add.id]: (Number(value[add.id]) || 0) + (Number(add.qty) || 1) })}><Plus size={14} /> Ajouter</button></div>
    {rows.length ? <div className="tablewrap"><table><thead><tr><th>Ressource</th><th>Quantité</th><th /></tr></thead><tbody>
      {rows.map(([id, q]) => <tr key={id}><td><b>{names[id] ?? id}</b></td>
        <td><input type="number" min="0" className="nb" value={q} onChange={e => onChange({ ...value, [id]: e.target.value })} /></td>
        <td><button className="sm danger" title="Retirer" onClick={() => onChange({ ...value, [id]: 0 })}><Trash2 size={13} /></button></td></tr>)}
    </tbody></table></div> : <Empty>Aucune ressource.</Empty>}
  </>;
}
/** `run(f, ok)` : action de la fiche (message, rechargement) ; `del(what, url, ok)` : retrait avec confirmation. */
export default function PlayerWealth({ p, cat, run, del, reload }) {
  const ch = p.character, id = ch.id, [f, setF] = useState(() => wealthDraft(ch)), [ns, setNs] = useState({ itemId: '', qty: 1, place: 'bag' });
  const diff = wealthDiff(ch, f), n = Object.keys(diff).length, names = Object.fromEntries((cat?.resources ?? []).map(r => [r.id, r.name]));
  const kept = useRef({}); useEffect(() => { kept.current = diff; });   // fiche relue (parchemin ajouté…) : la saisie en cours est gardée
  useEffect(() => { setF({ ...wealthDraft(ch), ...kept.current }); }, [ch]);   // corps de bloc
  useSave(`ressources et or de ${ch.pseudo}`, { dirty: n > 0, scope: 'player/onglet', group: 'player', reset: () => setF(wealthDraft(ch)), after: reload, send: async () => { await api(`/admin/players/${id}`, diff, 'PUT'); kept.current = {}; } });
  const scrolls = (cat?.items ?? []).filter(i => i.scroll), mine = p.items.filter(i => i.scroll && i.place !== 'equipped');
  return <>
    <h4>Or</h4>
    <div className="form">
      <div className="fcell"><small>Sur lui</small><input type="number" min="0" value={f.gold} onChange={e => setF({ ...f, gold: e.target.value })} /></div>
      <div className="fcell"><small>Au coffre-fort</small><input type="number" min="0" value={f.chest_gold} onChange={e => setF({ ...f, chest_gold: e.target.value })} /></div>
    </div>
    {PLACES.map(([k, l]) => <div key={k}><h4>Ressources — {l}</h4>
      <ResList list={cat?.resources ?? []} value={f[k]} names={names} onChange={v => setF({ ...f, [k]: v })} /></div>)}
    <small className="hint">L'admin n'est pas limité par la place du sac ni par le plafond d'or du coffre.</small>

    <h4>Parchemins ({mine.length})</h4>
    <div className="row add"><Pick options={scrolls} value={ns.itemId} onPick={v => setNs({ ...ns, itemId: v })} labelOf={o => o.name} placeholder="— Parchemin —" />
      <input type="number" min="1" className="nb" value={ns.qty} onChange={e => setNs({ ...ns, qty: e.target.value })} />
      <select value={ns.place} onChange={e => setNs({ ...ns, place: e.target.value })}><option value="bag">Sac</option><option value="chest">Coffre-fort</option></select>
      <button className="sm" disabled={!ns.itemId} onClick={run(() => api(`/admin/players/${id}/items`, { itemId: Number(ns.itemId), qty: Number(ns.qty) || 1, place: ns.place }, 'POST'), 'Parchemin ajouté')}><Plus size={14} /> Ajouter</button></div>
    {mine.length ? <div className="tablewrap"><table><thead><tr><th>Parchemin</th><th>Emplacement</th><th>Qté</th><th /></tr></thead><tbody>
      {mine.map((i, k) => <tr key={`${i.place}${i.item_id}-${k}`}><td><b>{i.name}</b> <small>{i.rarity}</small></td><td>{PLACE_LABEL[i.place]}</td><td>{i.qty}</td>
        <td><button className="sm danger" title="Retirer" onClick={del(`« ${i.name} » (${PLACE_LABEL[i.place]})`, `/admin/players/${id}/items/${i.item_id}?place=${i.place}`, 'Parchemin retiré')}><Trash2 size={13} /></button></td></tr>)}
    </tbody></table></div> : <Empty>Aucun parchemin.</Empty>}
    {!scrolls.length && <small className="hint">Aucun parchemin au catalogue : en créer dans l'admin Parchemins.</small>}
  </>;
}
