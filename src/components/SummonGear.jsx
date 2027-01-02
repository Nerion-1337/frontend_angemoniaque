// Équipement d'une invocation (migration 61), sur le modèle de l'inventaire : ses caractéristiques (équipement compris), le
// mannequin réduit aux parties équipables de son type, et le sac du joueur. Cliquer un objet du sac (les emplacements possibles
// s'illuminent) puis l'emplacement, ou le glisser ; cliquer un emplacement porté le rend au sac. L'équipement du type (réglé en
// admin) est affiché, non retirable. Une pièce posée est verrouillée (délai « monstre » des règles générales). Il faut être à côté de la créature (ou monté dessus).
import { costText } from '../lib/itemCosts.js'; import { useState } from 'react'; import Modal from './Modal'; import { api } from '../lib/api'; import { useData, useDo } from '../lib/hooks';
import { Rarity, rarClass } from './Rarity'; import { Lock } from 'lucide-react';
const fmtLock = s => { const m = Math.ceil(s / 60), h = Math.floor(m / 60); return h ? `${h} h ${String(m % 60).padStart(2, '0')}` : `${m} min`; }; import CreatureIcon from './CreatureIcon.jsx'; import { SLOTS, LEADERS } from './SidePanel.jsx';
const line = i => [i.weapon_damage ? `Arme ×${i.weapon_damage}${i.two_handed ? ' (deux mains)' : ''}` : null, i.armor || i.magic_armor ? `Armure ${i.armor ?? 0}/${i.magic_armor ?? 0}` : null,
  i.strength_bonus ? `${i.strength_bonus > 0 ? '+' : ''}${i.strength_bonus} Force` : null, i.agility_bonus ? `${i.agility_bonus > 0 ? '+' : ''}${i.agility_bonus} Agilité` : null, costText(i)].filter(Boolean).join(' · ');
export default function SummonGear({ id, me, close, after }) {
  const [g, load] = useData(`/summons/${id}/gear/${me.id}`), run = useDo(), [sel, setSel] = useState(null), [drag, setDrag] = useState(null);
  const act = f => run(f, () => { load(); after?.(); });
  if (!g) return <Modal onClose={close} className="inv big" label="Équipement de l'invocation"><p>…</p></Modal>;
  const s = g.summon, worn = k => g.worn.find(w => w.slot === k), pick = g.bag.find(i => i.id === (drag ?? sel)), ok = pick?.fits ?? [];
  const equip = (itemId, slot) => act(async () => { await api(`/summons/${id}/equip`, { characterId: me.id, itemId, slot }); setSel(null); });
  const click = k => { const w = worn(k); if (w?.own && w.lock_seconds > 0) return; if (w?.own) act(() => api(`/summons/${id}/unequip`, { characterId: me.id, slot: k })); else if (!w && sel && ok.includes(k)) equip(sel, k); };
  const T = [['Vie', `${s.hp_current}/${s.hp_max}`, 'var(--hp)'], ['Énergie', `${s.energy_current}/${s.energy_max}`, 'var(--en)'], ['Régénération', `+${s.recovery}/h`, '#b6dd6a'],
    ['Force', s.strength, '#ff9a5a'], ['Agilité', s.agility, 'var(--ok)'], ['Dégâts', s.damage, 'var(--hp)'], ['Armure', `${s.armor}/${s.magicArmor}`, '#8fc2ff']];
  return <Modal onClose={close} className="inv big" label={`Équipement : ${s.name}`}>
    <h3 className="sthead"><CreatureIcon c={s} size={38} /> {s.name} <small>{s.type_name}{s.reserve ? ' · en réserve' : ''}</small></h3>
    <div className="sumgrid" style={{ '--n': T.length }}>{T.map(([l, v, c]) => <div key={l} className="sumc" style={{ '--c': c }}><small>{l}</small><b>{v}</b></div>)}</div>
    {s.weapon && <p className="formula">Arme : <b>{s.weapon}</b> · dégâts = arme × (Force − Force requise), ou ses dégâts naturels s'ils sont plus forts.</p>}
    <div className="invbody2"><div><h4>Équipement</h4>
      {!g.slots.length ? <p className="note">Cette créature ne peut rien porter (aucune partie équipable pour son type).</p>
        : <div className="star2"><svg className="body" viewBox="0 0 120 100" aria-hidden="true"><g className="limbs"><circle cx="60" cy="22" r="6.5" /><path d="M50 29 L70 29 L66 66 L54 66 Z" /><line x1="52" y1="31" x2="11" y2="33" /><line x1="68" y1="31" x2="109" y2="33" /><line x1="56" y1="66" x2="36" y2="96" /><line x1="64" y1="66" x2="84" y2="96" /></g>
            {LEADERS.map((l, i) => <line key={i} className="leader" x1={l[0]} y1={l[1]} x2={l[2]} y2={l[3]} />)}</svg>
          {SLOTS.filter(([k]) => g.slots.includes(k)).map(([k, label, x, y]) => { const w = worn(k);   // seules les parties équipables de son type apparaissent
            const lock = w?.own && w.lock_seconds > 0;
            return <button key={k} type="button" className={'slot2' + (w ? ' full' : '') + (w && (!w.own || lock) ? ' locked' : '') + (!w && ok.includes(k) ? ' ok' : '')} style={{ left: `${x / 1.2}%`, top: `${y}%` }}
              onClick={() => click(k)} onDragOver={e => !w && ok.includes(k) && e.preventDefault()} onDrop={e => { e.preventDefault(); const it = Number(e.dataTransfer.getData('text/plain')) || drag; setDrag(null); if (it) equip(it, k); }}
              title={w ? `${w.name}${line(w) ? ` — ${line(w)}` : ''}${!w.own ? ' (équipement de son type)' : lock ? ` — verrouillé encore ${fmtLock(w.lock_seconds)}` : ' (cliquer pour le rendre au sac)'}` : `${label} : vide`} aria-label={`${label} : ${w?.name ?? 'vide'}`}>
              <span className="sl-label">{label}{lock && <em className="lk"><Lock size={11} />{fmtLock(w.lock_seconds)}</em>}</span><b className={'sl-item' + (w ? '' : ' none')}>{w?.name ?? 'Vide'}{w && <Rarity r={w.rarity} />}</b></button>; })}</div>}
      <small className="hint">Cliquez un objet du sac puis un emplacement qui s'illumine (ou glissez-le) ; cliquez un objet porté pour le rendre au sac. Comme pour vous, une pièce posée est verrouillée {g.lockHours} h (cadenas). Grisé : équipement de son type. À sa mort, ce que vous lui avez donné tombe au sol.</small></div>
      <div><h4>Votre sac à dos</h4>
        <div className="bag2">{g.bag.map(it => <button type="button" key={it.id} className={`bagcell full ${rarClass(it.rarity)}${it.id === sel ? ' sel' : ''}${it.fits.length ? '' : ' fl-off'}`}
          onClick={() => setSel(it.id === sel ? null : it.id)} draggable={it.fits.length > 0} onDragStart={e => { e.dataTransfer.setData('text/plain', String(it.id)); setDrag(it.id); }} onDragEnd={() => setDrag(null)}
          title={`${it.name}${line(it) ? ` — ${line(it)}` : ''}${it.fits.length ? '' : ' (ne se porte pas sur cette créature)'}`}><b>{it.name}{it.qty > 1 && <small> ×{it.qty}</small>}</b><small>{line(it)}</small></button>)}
          {!g.bag.length && <p className="note">Sac vide.</p>}</div></div></div>
  </Modal>;
}
