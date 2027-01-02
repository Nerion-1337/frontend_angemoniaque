// Administration du forum (admin seulement, paquet admin protégé par Nginx) : catégories et leurs accès, pages légales.
// Chargé à la demande par components/ForumMod.jsx (onglets « Catégories » et « Pages légales »).
import { useLatest } from '../lib/latest.js'; import { useEffect, useState } from 'react';
import { Plus, Save, Trash2, ScrollText, FolderTree } from 'lucide-react';
import { api } from '../lib/api';
import { useRaces } from './useRaces.js';
const BLANK = { name: '', description: '', kind: 'forum', position: 0, read_access: 'public', post_access: 'members', races: [], min_rank: 1, locked: false, hidden: false, races_hidden: false };
function CatRow({ k, onSaved }) {
  const [f, set] = useState({ ...BLANK, ...k }), [msg, setMsg] = useState(''), isNew = !k.id, races = useRaces();
  const v = (key, val) => set({ ...f, [key]: val }), race = r => v('races', f.races.includes(r) ? f.races.filter(x => x !== r) : [...f.races, r]);
  const body = () => { const { id, created_at, topics, posts, ...b } = f; return { ...b, position: Number(b.position) || 0, min_rank: Math.max(1, Number(b.min_rank) || 1) }; };
  const save = () => (isNew ? api('/admin/forum/categories', body()) : api(`/admin/forum/categories/${k.id}`, body(), 'PUT')).then(() => { setMsg('Enregistré'); onSaved(); if (isNew) set(BLANK); }).catch(e => setMsg(e.message));
  return <div className={`fo-catedit${isNew ? ' new' : ''}`}>
    <div className="fo-grid"><label>Nom<input value={f.name} onChange={e => v('name', e.target.value)} /></label>
      <label>Type<select value={f.kind} onChange={e => v('kind', e.target.value)}><option value="announce">Annonces</option><option value="forum">Forum</option></select></label>
      <label>Ordre<input type="number" min="0" value={f.position} onChange={e => v('position', e.target.value)} /></label>
      <label className="span2">Description<input value={f.description} onChange={e => v('description', e.target.value)} /></label>
      <label>Lecture<select value={f.read_access} onChange={e => v('read_access', e.target.value)}><option value="public">Tout le monde (sans compte)</option><option value="members">Membres connectés</option><option value="staff">Équipe seulement</option></select></label>
      <label>Écriture<select value={f.post_access} onChange={e => v('post_access', e.target.value)}><option value="members">Membres</option><option value="staff">Équipe seulement</option></select></label>
      <label>Rang minimal<input type="number" min="1" max="10" value={f.min_rank} onChange={e => v('min_rank', e.target.value)} /></label></div>
    <div className="fo-row"><small>Races :</small>{races(f.races).map(([r, l]) => <label key={r} className="chk"><input type="checkbox" checked={f.races.includes(r)} onChange={() => race(r)} /> {l}</label>)}<small>(aucune = toutes)</small>
      {f.races.length > 0 && <label className="chk" title="Les autres races ne voient pas du tout cette catégorie (sinon elle apparaît verrouillée)"><input type="checkbox" checked={!!f.races_hidden} onChange={e => v('races_hidden', e.target.checked)} /> Invisible pour les autres races</label>}
      <span className="grow" /><label className="chk"><input type="checkbox" checked={f.locked} onChange={e => v('locked', e.target.checked)} /> Verrouillée</label>
      <label className="chk"><input type="checkbox" checked={f.hidden} onChange={e => v('hidden', e.target.checked)} /> Masquée</label>
      {msg && <small className="fo-msg">{msg}</small>}
      {!isNew && <button className="sm danger" onClick={() => confirm(`Supprimer « ${k.name} » et tous ses sujets ?`) && api(`/admin/forum/categories/${k.id}`, undefined, 'DELETE').then(onSaved).catch(e => setMsg(e.message))}><Trash2 size={13} /></button>}
      <button className="sm primary" disabled={f.name.trim().length < 2} onClick={save}>{isNew ? <><Plus size={13} /> Créer</> : <><Save size={13} /> Enregistrer</>}</button></div></div>;
}
export function Categories() {
  const [list, setList] = useState(null), [sel, setSel] = useState(null), load = () => api('/admin/forum/categories').then(setList);
  useEffect(() => { load(); }, []);
  useEffect(() => { if (list && sel === null) setSel(list[0]?.id ?? 'new'); }, [list]);   // première catégorie par défaut
  const cur = list?.find(k => k.id === sel);
  return <section><h3 className="fo-h"><FolderTree size={16} /> Catégories et accès</h3>
    <p className="fo-muted">Lecture « Tout le monde » : visible depuis l'écran d'accueil sans compte. Races et rang minimal : un des personnages du compte doit y correspondre. L'équipe voit et écrit partout.</p>
    <div className="fo-subtabs">{list?.map(k => <button key={k.id} className={sel === k.id ? 'on' : ''} onClick={() => setSel(k.id)}>{k.name}</button>)}
      <button className={sel === 'new' ? 'on' : ''} onClick={() => setSel('new')}><Plus size={13} /> Nouvelle</button></div>
    {!list ? null : cur ? <CatRow key={`${cur.id}-${cur.position}-${cur.name}`} k={cur} onSaved={load} /> : <CatRow key="new" k={BLANK} onSaved={load} />}</section>;
}
export function LegalEdit() {
  const [list, setList] = useState([]), [key, setKey] = useState('cgu'), [f, set] = useState(null), [bump, setBump] = useState(false), [msg, setMsg] = useState('');
  useEffect(() => { api('/legal').then(setList); }, []);
  const ask = useLatest();
  useEffect(() => { setMsg(''); setBump(false); set(null); ask(api(`/legal/${key}`), set, e => setMsg(e.message)); }, [key]);   // texte d'une autre page, ou vide après une erreur : ne doit jamais pouvoir être enregistré ici
  const save = () => api(`/admin/legal/${key}`, { title: f.title, body: f.body, bump }, 'PUT').then(p => { setMsg(`Enregistré (version ${p.version})`); set({ ...f, version: p.version }); setBump(false); api('/legal').then(setList); }).catch(e => setMsg(e.message));
  return <section><h3 className="fo-h"><ScrollText size={16} /> Pages légales</h3>
    <div className="fo-row"><select value={key} onChange={e => setKey(e.target.value)}>{list.map(p => <option key={p.key} value={p.key}>{p.title}</option>)}</select>
      <small>Complétez les mentions entre crochets (éditeur, hébergeur, contact).</small></div>
    {!f && msg && <p className="err">{msg}</p>}
    {f && <div className="form"><label>Titre<input value={f.title} onChange={e => set({ ...f, title: e.target.value })} /></label>
      <label>Texte (brut)<textarea rows={16} value={f.body} onChange={e => set({ ...f, body: e.target.value })} /></label>
      <div className="fo-row">{key === 'cgu' && <label className="chk"><input type="checkbox" checked={bump} onChange={e => setBump(e.target.checked)} /> Nouvelle version (version {f.version + 1}) : chaque membre devra la réaccepter pour écrire</label>}
        <span className="grow" />{msg && <small className="fo-msg">{msg}</small>}<button className="primary" onClick={save}><Save size={14} /> Enregistrer</button></div></div>}</section>;
}
