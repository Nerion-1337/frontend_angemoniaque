// Sélection multiple pour MODIFIER (prix, réglages) : contrairement à la suppression groupée (bulk.jsx), une ligne cochée le reste
// quand un filtre la masque ; les noms cochés sont affichés. Compatible avec les cases BulkBox / BulkAll.
import { useState } from 'react'; import { X } from 'lucide-react'; import { toggleView, namesOf } from './bulkEdit.js';
/** `rows` : toutes les lignes ; `view` : lignes affichées (« tout sélectionner » ne porte que sur elles). */
export function usePicks(rows, view) {
  const [ids, setIds] = useState(() => new Set()), picked = rows.filter(r => ids.has(r.id)), nv = view.filter(r => ids.has(r.id)).length, all = view.length > 0 && nv === view.length;
  return { has: id => ids.has(id), toggle: id => { const s = new Set(ids); s.has(id) ? s.delete(id) : s.add(id); setIds(s); }, toggleAll: () => setIds(toggleView(ids, view)),
    clear: () => setIds(new Set()), picked, n: picked.length, all, some: nv > 0 && !all, total: view.length, step: null };
}
/** Décompte, noms et « Tout désélectionner ». */
export const PickHead = ({ p, unit, onClear = p.clear }) => <><div className="row"><b>{p.n} {unit}</b><span className="grow" />
  <button type="button" className="sm" disabled={!p.n} onClick={onClear}><X size={13} /> Tout désélectionner</button></div>
  {p.n > 0 && <small className="picknames">{namesOf(p.picked.map(r => r.name))}</small>}</>;
