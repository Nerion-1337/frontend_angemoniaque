// Amélioration d'une invocation (migration 80) : même interface que l'onglet « Amélioration » du personnage, payée avec l'XP de l'invocation.
import Modal from './Modal'; import { api } from '../lib/api'; import { useData, useDo } from '../lib/hooks'; import CreatureIcon from './CreatureIcon.jsx';
const LABEL = { hp_max: 'Vie max', energy_max: 'Énergie max', divine_energy_max: 'Énergie divine max', recovery: 'Régénération (/h)', see: 'Vision (cases)', strength: 'Force', agility: 'Agilité', armor: 'Armure physique', magic_armor: 'Armure magique' };
export default function SummonUpgrades({ s, me, close, after }) {
  const [u, load] = useData(`/summons/${s.id}/upgrades/${me.id}`), run = useDo();
  const buy = stat => run(() => api(`/summons/${s.id}/upgrade/${stat}`, { characterId: me.id }), () => { load(); after?.(); });
  return <Modal onClose={close} className="inv" label={`Amélioration : ${s.name}`}>
    <h3 className="sthead"><CreatureIcon c={s} size={34} /> {s.name} <span className="pill">{u?.xp ?? s.xp ?? 0} XP</span></h3>
    <div className="upgrades"><small>Expérience gagnée par la créature (par heure, ses coups, ses sorts). Le coût suit les mêmes paliers que pour un personnage ; chaque amélioration donne +1.</small>
      {u?.stats.map(x => <div key={x.stat} className="item row2"><div><b>{LABEL[x.stat] ?? x.stat}</b> <span className="pill">{x.value}</span> <span className="pill">Palier {x.tier}{x.tiers ? ` / ${x.tiers}` : ''}</span><br />
        <small>{x.tiers && x.tier >= x.tiers ? 'Dernier palier' : `${x.untilNextTier} amélioration(s) avant le palier suivant`} · {x.count} effectuée(s)</small></div>
        <button className="primary" disabled={u.xp < x.nextCost} onClick={() => buy(x.stat)}>+1 ({x.nextCost} XP)</button></div>)}</div></Modal>;
}
