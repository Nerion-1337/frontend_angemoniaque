// Races & rangs : valeurs GÉNÉRALES de l'XP de combat et de l'entraînement (game_config.combat_xp, migration 47), appliquées à
// chaque race et chaque rang qui ne précise rien (champ vide sur le rang).
import { useEffect } from 'react'; import { useDispatch } from 'react-redux';
import { Swords } from 'lucide-react';
import { api } from '../lib/api'; import { Ad } from '../store/admin.js';
import { COMBAT_FIELDS, combatBody } from './combatXp.js'; import { useDraft, useSave } from './saveHook.js';
export default function CombatXp({ onSaved }) {
  const d = useDispatch(), dr = useDraft(null), v = dr.v, setV = dr.set;
  useEffect(() => { api('/admin/content/combat-xp').then(dr.load).catch(e => d(Ad.msg(e.message))); }, []);   // corps de bloc
  useSave('XP de combat et entraînement', { on: !!v, dirty: dr.dirty, reset: dr.reset, send: async () => { const r = await api('/admin/content/combat-xp', combatBody(v), 'PUT'); dr.load(r); onSaved?.(r); } });
  return <div className="race apanel xprank">
    <div className="headrow"><Swords size={16} /><b>XP de combat et entraînement (valeurs générales)</b><span className="grow" /></div>
    <p className="note">S'appliquent à chaque race et chaque rang qui ne précise rien (champ laissé vide sur le rang). Un rang qui précise une valeur l'emporte.
      Entraînement : XP 0 = pas d'entraînement.</p>
    {v && <div className="form">{COMBAT_FIELDS.map(([k, l]) => <div key={k} className="cell"><small>{l}</small>
      <input type="number" min="0" value={v[k] ?? 0} onChange={e => setV({ ...v, [k]: e.target.value })} /></div>)}</div>}
  </div>;
}
