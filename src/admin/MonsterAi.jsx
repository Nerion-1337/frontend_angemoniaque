// Monstres : valeurs GÉNÉRALES de l'IA (game_config.monster_ai, migration 74) — activation, cadence, zones et seuil de fuite
// appliqués à chaque type qui ne précise rien (champ vide dans « Comportement » du type).
import { useState } from 'react'; import { useDispatch } from 'react-redux';
import { Save, Brain } from 'lucide-react';
import { api } from '../lib/api'; import { Ad } from '../store/admin.js';
import { AI_FIELDS, aiBody } from './monsterAi.js';
export default function MonsterAi({ value, onSaved }) {
  const d = useDispatch(), [v, setV] = useState(null), cur = v ?? value;
  const save = async () => { try { const r = await api('/admin/content/monster-ai', aiBody(cur), 'PUT'); setV(null); onSaved(r); d(Ad.ok('IA des monstres enregistrée')); } catch (e) { d(Ad.msg(e.message)); } };
  return <details className="apanel xprank"><summary className="headrow"><Brain size={16} /><b>IA des monstres (valeurs générales)</b>
    <span className="grow" /><small>{value ? (value.enabled ? 'activée' : 'désactivée') : '…'}</small></summary>
    <p className="note">Zones comptées en cases autour du point d'attache du monstre (sa case de pose). Il attaque tout personnage entré dans la zone d'aggro (au rang le plus faible d'abord),
      poursuit qui l'a attaqué dans la zone de combat, fuit sous le seuil de vie sans quitter la zone de fuite, puis rentre. Chaque type peut préciser ses zones (« Comportement »).</p>
    {cur && <div className="form">
      <div className="cell span-all"><label className="check"><input type="checkbox" checked={!!cur.enabled} onChange={e => setV({ ...cur, enabled: e.target.checked })} /> Monstres actifs (ils se déplacent et attaquent)</label></div>
      {AI_FIELDS.map(([k, l]) => <div key={k} className="cell"><small>{l}</small><input type="number" min="0" value={cur[k] ?? 0} onChange={e => setV({ ...cur, [k]: e.target.value })} /></div>)}</div>}
    <div className="actions"><span className="grow" /><button className="primary" disabled={!cur} onClick={save}><Save size={14} /> Enregistrer</button></div>
  </details>;
}
