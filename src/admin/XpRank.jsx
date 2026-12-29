// Races & rangs : gain d'XP selon l'écart de rang entre le personnage et ce qu'il frappe (game_config.xp_rank_diff, migration 35).
import { useEffect } from 'react'; import { useDispatch } from 'react-redux';
import { Plus, TrendingUp } from 'lucide-react';
import { api } from '../lib/api'; import { Ad } from '../store/admin.js';
import { rowsOf, tableOf, diffLabel } from './xpRank.js'; import { useDraft, useSave } from './saveHook.js';
export default function XpRank() {
  const d = useDispatch(), dr = useDraft(null), rows = dr.v, setRows = dr.set;
  useEffect(() => { api('/admin/content/xp-rank').then(r => dr.load(rowsOf(r.table))).catch(e => d(Ad.msg(e.message))); }, []);   // corps de bloc
  const set = (i, k, v) => setRows(rows.map((r, j) => (j === i ? { ...r, [k]: v } : r)));
  useSave('gain d’XP selon l’écart de rang', { on: !!rows, dirty: dr.dirty, reset: dr.reset, check: () => !Object.keys(tableOf(rows)).length && 'au moins une ligne' || null,
    send: async () => dr.load(rowsOf((await api('/admin/content/xp-rank', { table: tableOf(rows) }, 'PUT')).table)) });
  const next = rows?.length ? Math.max(...rows.map(r => Number(r.diff) || 0)) + 1 : 0;
  return <div className="race apanel xprank">
    <div className="headrow"><TrendingUp size={16} /><b>Gain d'XP selon l'écart de rang</b><span className="grow" /></div>
    <p className="note">Pourcentage de l'XP gagnée en frappant une cible (personnage ou monstre) selon son rang comparé à celui du personnage : XP d'un monstre tué,
      XP des armes à chaque coup porté, XP des sorts. Écart absent de la table : la ligne la plus proche s'applique. Sans cible (sort sur soi, parchemin) : 100 %.</p>
    {rows && <div className="xprows">{rows.map((r, i) => <div key={i} className="xprow">
      <label><small>Écart</small><input type="number" min="-99" max="99" value={r.diff} onChange={e => set(i, 'diff', e.target.value)} /></label>
      <span className="xplabel">{Number.isFinite(Number(r.diff)) && r.diff !== '' ? diffLabel(Number(r.diff)) : '—'}</span>
      <label><small>XP</small><input type="number" min="0" max="1000" value={r.pct} onChange={e => set(i, 'pct', e.target.value)} /> %</label>
      <button className="sm danger" aria-label="Retirer la ligne" onClick={() => setRows(rows.filter((_, j) => j !== i))}>×</button></div>)}</div>}
    <div className="actions"><button className="sm" onClick={() => setRows([...(rows ?? []), { diff: next, pct: 100 }])}><Plus size={14} /> Ligne</button></div>
  </div>;
}
