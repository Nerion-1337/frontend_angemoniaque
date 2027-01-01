// Sélection multiple des listes de l'admin (objets, sorts, parchemins, structures) : cases à cocher, « tout sélectionner » (les
// lignes affichées seulement), une confirmation, puis suppression une par une avec la route habituelle. Les refus du serveur (objet
// détenu, structure posée…) n'arrêtent pas les autres : l'élément est conservé, reste coché, et sa raison s'affiche.
import { useState } from 'react'; import { useDispatch } from 'react-redux'; import { Trash2, X } from 'lucide-react';
import { Ad } from '../store/admin.js'; import { api } from '../lib/api.js'; import { confirmDel } from './ui.jsx'; import { deleteAll, bulkLabel } from './bulkDelete.js';

/** `view` : lignes affichées ; `url` : collection ; `name(row)` ; `unit` : « objet(s) » ; `note` : précision (texte, ou fonction des lignes cochées) ; `after(lignes supprimées)` : recharger. */
export function useBulk({ view, url, name = r => r.name, unit, note, after }) {
  const d = useDispatch(), [ids, setIds] = useState(() => new Set()), [step, setStep] = useState(null), [failed, setFailed] = useState([]);
  const picked = view.filter(r => ids.has(r.id)), all = view.length > 0 && picked.length === view.length;   // une ligne masquée par un filtre n'est jamais supprimée
  const toggle = id => { const s = new Set(ids); s.has(id) ? s.delete(id) : s.add(id); setIds(s); };
  const toggleAll = () => setIds(all ? new Set() : new Set(view.map(r => r.id)));
  const clear = () => { setIds(new Set()); setFailed([]); };
  const run = async () => {
    if (!confirmDel(bulkLabel(picked.map(name), unit, typeof note === 'function' ? note(picked) : note))) return;
    setFailed([]); setStep(0);
    const r = await deleteAll(picked, row => api(`${url}/${row.id}`, undefined, 'DELETE'), setStep);
    setStep(null); setFailed(r.failed.map(f => ({ id: f.row.id, name: name(f.row), error: f.error }))); setIds(new Set(r.failed.map(f => f.row.id)));
    if (r.done.length) await after(r.done);
    d(r.failed.length ? Ad.msg(`${r.done.length} supprimé(s), ${r.failed.length} conservé(s)`) : Ad.ok(`${r.done.length} ${unit} : suppression faite`));
  };
  return { has: id => ids.has(id), toggle, toggleAll, all, some: picked.length > 0 && !all, n: picked.length, picked, total: view.length, clear, run, step, failed, unit };
}
/** Case d'une ligne ; `label` : nom de l'élément (lecteurs d'écran). */
export const BulkBox = ({ b, id, label }) => <input type="checkbox" className="bulkbox" aria-label={`Sélectionner ${label}`} checked={b.has(id)} disabled={b.step != null} onChange={() => b.toggle(id)} />;
/** Case « tout sélectionner » (lignes affichées). */
export const BulkAll = ({ b }) => <input type="checkbox" className="bulkbox" aria-label="Tout sélectionner" title="Tout sélectionner (lignes affichées)" checked={b.all} disabled={!b.total || b.step != null}
  ref={el => { if (el) el.indeterminate = b.some; }} onChange={b.toggleAll} />;
/** Barre affichée dès qu'un élément est coché : décompte, suppression, actions en plus (`children`), puis raisons des éléments conservés. */
export function BulkBar({ b, children }) {
  if (!b.n && !b.failed.length && b.step == null) return null;
  return <div className="bulkbar" role="region" aria-label="Sélection">
    <div className="row"><b>{b.step != null ? `Suppression… ${b.step} / ${b.n}` : `${b.n} ${b.unit} sélectionné(s)`}</b><span className="grow" />
      <button type="button" className="sm" disabled={b.step != null} onClick={b.clear}><X size={13} /> Tout désélectionner</button>
      <button type="button" className="sm danger" disabled={!b.n || b.step != null} onClick={b.run}><Trash2 size={13} /> Supprimer la sélection</button></div>
    {b.n > 0 && b.step == null && children}
    {b.failed.length > 0 && <ul>{b.failed.map(f => <li key={f.id}><b>{f.name}</b> conservé : {f.error}</li>)}</ul>}</div>;
}
