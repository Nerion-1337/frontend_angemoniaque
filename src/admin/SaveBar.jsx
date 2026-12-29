// Barre d'enregistrement unique de l'admin : liste ce qui a changé, enregistre tout en une fois (Ctrl+S) ou annule.
import { useEffect, useSyncExternalStore } from 'react'; import { useDispatch } from 'react-redux'; import { Save, Undo2 } from 'lucide-react';
import { Ad } from '../store/admin.js'; import { saves } from './saveAll.js';
export const useSaves = () => useSyncExternalStore(saves.subscribe, saves.snapshot, saves.snapshot);
export default function SaveBar() {
  const d = useDispatch(), s = useSaves(), n = s.dirty.length;
  const save = async () => { const r = await saves.saveAll(); if (!r) return;
    if (!r.ko.length) d(Ad.ok(`Enregistré : ${r.ok.join(', ')}`)); else d(Ad.msg(`${r.ko.join(' · ')}${r.ok.length ? ` — enregistré : ${r.ok.join(', ')}` : ' — rien n’a été enregistré'}`)); };
  useEffect(() => {
    const quit = e => { if (saves.snapshot().dirty.length) { e.preventDefault(); e.returnValue = ''; } };
    const key = e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's' && saves.snapshot().any) { e.preventDefault(); save(); } };
    addEventListener('beforeunload', quit); addEventListener('keydown', key);
    return () => { removeEventListener('beforeunload', quit); removeEventListener('keydown', key); };
  }, []);
  if (!s.any) return null;
  return <div className={`savebar${n ? ' on' : ''}`} role="region" aria-label="Enregistrement">
    <span className="what">{n ? <><b>{n} modification{n > 1 ? 's' : ''}</b><small>{s.dirty.join(', ')}</small></> : <small>Aucune modification</small>}</span>
    {n > 0 && <button className="ghost" disabled={s.busy} onClick={() => saves.reset()}><Undo2 size={14} /> Annuler</button>}
    <button className="primary" disabled={!n || s.busy} onClick={save}><Save size={14} /> {s.busy ? 'Enregistrement…' : 'Enregistrer'}</button></div>;
}
