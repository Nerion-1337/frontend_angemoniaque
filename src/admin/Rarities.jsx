// Admin Règles générales : niveaux de rareté (ajouter, renommer, recolorer, réordonner, supprimer) ; appliqués partout en jeu.
import { useEffect, useState } from 'react'; import { useDispatch } from 'react-redux'; import { Save, Plus, Trash2, ArrowUp } from 'lucide-react';
import { api } from '../lib/api.js'; import { Ad } from '../store/admin.js'; import { loadRarities } from '../lib/rarities.js'; import { REQUIRED, newKey, removedKeys, raritiesBody } from './raritiesEdit.js';
export default function Rarities() {
  const d = useDispatch(), [before, setBefore] = useState(null), [rows, setRows] = useState(null), [label, setLabel] = useState('');
  const load = () => api('/admin/content/rarities').then(l => { setBefore(l); setRows(l); }).catch(e => d(Ad.msg(e.message)));
  useEffect(() => { load(); }, []);   // corps de bloc
  if (!rows) return null;
  const set = (i, k, v) => setRows(rows.map((r, j) => (j === i ? { ...r, [k]: v } : r)));
  const up = i => { const n = [...rows]; [n[i - 1], n[i]] = [n[i], n[i - 1]]; setRows(n); };
  const add = () => { if (!label.trim()) return; setRows([...rows, { key: newKey(label, rows.map(r => r.key)), label: label.trim(), color: '#9aa4b8', fresh: true }]); setLabel(''); };
  const save = async () => {
    const gone = removedKeys(before, rows);
    if (gone.length && !window.confirm(`Supprimer ${gone.map(k => before.find(r => r.key === k).label).join(', ')} ? Les objets, sorts et monstres de ces raretés repasseront en « Commun ».`)) return;
    try { const r = await api('/admin/content/rarities', raritiesBody(rows), 'PUT'); d(Ad.ok(`Raretés enregistrées${r.reset ? ` · ${r.reset} élément(s) repassé(s) en Commun` : ''}`)); await loadRarities(); load(); } catch (e) { d(Ad.msg(e.message)); }
  };
  return <div className="apanel rarities"><h4>Niveaux de rareté</h4>
    <p className="note">Ordre = ordre d'affichage (filtres, listes). La couleur s'applique partout en jeu : pastilles, liserés de l'inventaire, boutique, filtres. « Commun » (par défaut) et « Divin » (familles divines) ne se suppriment pas ; la clé d'une rareté est figée une fois créée.</p>
    <ul className="rar-rows">{rows.map((r, i) => <li key={r.key}>
      <button type="button" className="sm ghost" disabled={!i} title="Monter" aria-label={`Monter ${r.label}`} onClick={() => up(i)}><ArrowUp size={13} /></button>
      <input type="color" value={/^#[0-9a-f]{6}$/i.test(r.color) ? r.color : '#888888'} aria-label={`Couleur de ${r.label}`} onChange={e => set(i, 'color', e.target.value)} />
      <span className="rtag" style={{ '--rc': r.color }}>{r.label || '…'}</span>
      <input value={r.label} maxLength={30} aria-label="Libellé" onChange={e => set(i, 'label', e.target.value)} />
      <code>{r.key}</code>{r.fresh && <small className="note">nouvelle</small>}
      <button type="button" className="sm danger" disabled={REQUIRED.includes(r.key)} title={REQUIRED.includes(r.key) ? 'Indispensable' : 'Supprimer'} aria-label={`Supprimer ${r.label}`} onClick={() => setRows(rows.filter((_, j) => j !== i))}><Trash2 size={13} /></button></li>)}</ul>
    <div className="row"><input value={label} placeholder="Nouvelle rareté (ex. Mythique)" maxLength={30} onChange={e => setLabel(e.target.value)} onKeyDown={e => e.key === 'Enter' && add()} />
      <button type="button" className="sm" disabled={!label.trim()} onClick={add}><Plus size={13} /> Ajouter</button><span className="grow" />
      <button className="primary" onClick={save}><Save size={14} /> Enregistrer les raretés</button></div>
  </div>;
}
