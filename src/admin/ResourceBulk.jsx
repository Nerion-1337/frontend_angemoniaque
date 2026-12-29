// Ressources : mêmes réglages (quantité par emplacement, stock par case, conditions de récolte) pour toutes les ressources cochées.
import { useState } from 'react';
import { api } from '../lib/api.js'; import { ActivationEditor } from './BuildingExtras.jsx'; import { BulkBox, BulkAll } from './bulk.jsx'; import { usePicks, PickHead } from './picks.jsx';
import { filterRes, resBulkDraft, resBulkOn, resBulkBody, resBulkWrong } from './bulkEdit.js'; import { cellBody, cellLabel } from './deposits.js'; import { RES_COLOR } from './ResourceMap.jsx'; import { useDraft, useSave } from './saveHook.js'; import { Empty } from './ui.jsx';
const Part = ({ on, set, title, children }) => <div className="bulkpart"><label className="check"><input type="checkbox" checked={on} onChange={e => set(e.target.checked)} /> <b>{title}</b></label>{on && children}</div>;
/** `ruleRow` : réglages actuels par ressource ; `reload` : relire après enregistrement ; `close` : retour à la liste. */
export default function ResourceBulk({ res, ruleRow, cat, reload, close }) {
  const [q, setQ] = useState(''), [group, setGroup] = useState(''), view = filterRes(res, q, group), p = usePicks(res, view), dr = useDraft(resBulkDraft), f = dr.v, up = v => dr.set({ ...f, ...v });
  useSave(`réglages de ${p.n} ressource(s)`, { dirty: resBulkOn(f), scope: 'res/bulk', reset: dr.reset, check: () => resBulkWrong(p.n, f), after: () => { p.clear(); return reload(); },
    send: async () => { await api('/admin/content/resources-bulk', resBulkBody(p.picked.map(r => r.id), f), 'PUT'); dr.load(resBulkDraft()); } });
  const groups = [...new Set(res.map(r => r.group).filter(Boolean))];
  return <div className="editor apanel resbulk"><h3>Régler plusieurs ressources</h3>
    <div className="filterrow"><input type="search" placeholder="Chercher une ressource" aria-label="Chercher une ressource" value={q} onChange={e => setQ(e.target.value)} />
      <select aria-label="Groupe" value={group} onChange={e => setGroup(e.target.value)}><option value="">Tous les groupes</option>{groups.map(g => <option key={g}>{g}</option>)}</select></div>
    <label className="bulkall"><BulkAll b={p} /> Tout sélectionner ({view.length} affichée{view.length > 1 ? 's' : ''})</label>
    {!view.length && <Empty>Aucune ressource ne correspond.</Empty>}
    <div className="respicks">{view.map(r => { const w = ruleRow[r.id]; return <label key={r.id} className={p.has(r.id) ? 'on' : ''}><BulkBox b={p} id={r.id} label={r.name} /><i className="resdot" style={{ background: RES_COLOR[r.id] ?? '#ccc' }} />
      <span><b>{r.name}</b><small>{w?.stack_max ?? 20} / emplacement · {cellLabel(w)} · {w?.harvest?.groups?.length ? `récolte : ${w.needs || 'conditions'}` : 'récolte libre'}</small></span></label>; })}</div>
    <PickHead p={p} unit="ressource(s) sélectionnée(s)" />
    <h4>À appliquer</h4><p className="note">Cochez ce que vous voulez changer ; le reste garde la valeur propre à chaque ressource.</p>
    <Part on={f.stackOn} set={v => up({ stackOn: v })} title="Quantité par emplacement (sac et coffre)"><div className="form"><div className="cell"><input type="number" min="1" aria-label="Quantité par emplacement" value={f.stack} onChange={e => up({ stack: e.target.value })} /></div></div></Part>
    <Part on={f.cellOn} set={v => up({ cellOn: v })} title="Stock par case (terrain naturel)"><div className="form">
      <div className="cell"><small>Disponible par case (vide = illimité)</small><input type="number" min="1" placeholder="illimité" value={f.cell} onChange={e => up({ cell: e.target.value })} /></div>
      <div className="cell"><small>Renouvelé par heure</small><input type="number" min="0" disabled={!cellBody(f).cellStock} value={f.regen} onChange={e => up({ regen: e.target.value })} /></div></div></Part>
    <Part on={f.rulesOn} set={v => up({ rulesOn: v })} title="Conditions de récolte (objet, sort…)">
      <ActivationEditor groups={f.groups} set={g => up({ groups: g })} cat={cat} title={null} itemHint="— Objet (équipé ou sac) —" consumeLabel="Consommés à chaque récolte (objets, ressources, or)"
        note="Remplace les conditions actuelles de toutes les ressources cochées. Il suffit de remplir UNE option ; dans une option, tout ce qui est renseigné est exigé. Aucune option : la récolte devient libre." /></Part>
    <div className="actions"><span className="grow" /><button type="button" className="ghost" onClick={close}>Fermer</button></div></div>;
}
