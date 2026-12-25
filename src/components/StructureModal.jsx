import { nextLevelLabel, canLevel, levelUpBody } from '../lib/entityLevels.js';
// Fenêtre d'une structure (migrations 48-49, 53) : points de structure, régénération, réparation au prorata contre des ressources ; état d'activation, éléments d'activation (chacun sa durée ; un élément consommé peut
// être payé plusieurs fois), conditions supplémentaires ; porte : portes en face, franchissement et choix de la porte d'arrivée.
import { leftLabel } from '../lib/dots.js'; import { Shield } from 'lucide-react'; import { useEffect, useState } from 'react'; import Modal from './Modal'; import { api } from '../lib/api'; import { doorLines, activeLine } from '../lib/doors'; import StructureIcon from './StructureIcon.jsx'; import { fxSummary } from '../lib/spellFx.js'; import { RARITY_LABEL } from '../lib/rarities.js';
const SCOPE = { race: 'Ma race', guild: 'Ma guilde', race_guild: 'Ma race et ma guilde', self: 'Moi seul', all: 'Tout le monde' };
export default function StructureModal({ id, me, close, done, toast }) {
  const [st, setSt] = useState(null), [times, setTimes] = useState({}), [choose, setChoose] = useState(null);
  const load = () => api(`/buildings/${id}/state/${me.id}`).then(setSt).catch(e => { toast(e.message); close(); });
  useEffect(() => { load(); }, [id]);   // corps de bloc
  const cross = async to => { try { const r = await api('/divine/door', { characterId: me.id, buildingId: id, ...(to ? { toBuildingId: to } : {}) }); if (r.choose) setChoose(r.choose); else { toast(`${st.name} franchie`); done(); } } catch (e) { toast(e.message); } };
  const activate = async el => { try { const r = await api(`/buildings/${id}/activate`, { characterId: me.id, ...(el ? { element: el.index, times: Number(times[el.index] ?? 1) } : {}) });
    toast(`${st.name} activée${r.results?.length ? ` : ${r.results.map(y => `${y.spell} → ${y.effect}`).join(' ; ')}` : ''}`); load(); } catch (e) { toast(e.message); } };
  const setScope = async scope => { try { await api(`/buildings/${id}/scope`, { characterId: me.id, scope }, 'PUT'); toast(`Portée : ${SCOPE[scope]}`); load(); } catch (e) { toast(e.message); } };
  const portal = async () => { try { const r = await api(`/buildings/${id}/cross`, { characterId: me.id }); toast(`Vous arrivez près de ${r.to}`); done(); } catch (e) { toast(e.message); } };
  const levelUp = async () => { try { const r = await api('/levels/up', levelUpBody(me.id, 'building', id)); toast(`${st.name} : niveau ${r.level}`); load(); } catch (e) { toast(e.message); } };
  const collect = async resource => { try { const r = await api(`/buildings/${id}/collect`, { characterId: me.id, ...(resource ? { resource } : {}) }); toast(`Récupéré : ${r.taken.join(', ')}`); load(); } catch (e) { toast(e.message); } };
  const repair = async option => { try { const r = await api(`/buildings/${id}/repair`, { characterId: me.id, option }); toast(r.partial ? `${st.name} : +${r.points} points de structure` : `${st.name} réparée`); load(); } catch (e) { toast(e.message); } };
  return <Modal onClose={close} className="inv small" label={st?.name ?? 'Structure'}>
    {!st ? <p>…</p> : <>
      <h3 className="sthead"><StructureIcon b={st} size={40} /> {st.name}</h3>
      {st.door && doorLines(st).map((l, i) => <p key={i} className="note">{l}</p>)}
      {!st.door && (st.elements.length > 0 || st.conditions) && <p className="note">{activeLine(st)}</p>}
      {!st.invulnerable && st.hp_max > 0 && <div className="structhp"><span>Structure <b>{st.hp}</b> / {st.hp_max}{st.recovery > 0 && <small> · +{st.recovery}/h</small>}</span>
        <span className="cap-meter"><i style={{ '--p': (100 * st.hp) / st.hp_max }} /></span></div>}
      {st.shields?.map((b, i) => <div key={i} className="structhp shieldhp"><span><Shield size={13} /> {b.name} <b>{b.energy}</b> / {b.energy_max}<small>{Number(b.regen_per_h) ? ` · +${b.regen_per_h}/h` : ' · sans régénération'} · {b.left_s == null ? 'sans fin' : `encore ${leftLabel(b.left_s)}`}</small></span>
        <span className="cap-meter"><i style={{ '--p': (100 * b.energy) / Math.max(1, b.energy_max) }} /></span></div>)}
      <div className="kvs stkv">{[['Rareté', RARITY_LABEL[st.rarity] ?? st.rarity], ['Armure', st.armor], ['Armure magique', st.magic_armor], ['Zone', st.zone ? `${st.zone} case(s) autour` : 'sa case'],
        ...(st.peace_radius ? [['Zone de paix', `${st.peace_radius} case(s)`]] : []), ['Propriétaire', st.owner ?? '—'], ['Profite à', st.scope_label ?? '—']].map(([k, v]) => <span key={k}><small>{k}</small><b>{v}</b></span>)}</div>
      {st.repairable && st.hp >= st.hp_max && <p className="note">Reconstruction / réparation : {st.repair_options.map(o => o.cost.length ? o.cost.map(x => x.name).join(' + ') : 'gratuite').join(' ou ')}, au prorata des points manquants.</p>}
      {st.factory && <><h4>Usine — stockage {st.factory.total} / {st.factory.storage_cap}</h4>
        <span className="cap-meter"><i style={{ '--p': st.factory.storage_cap ? (100 * st.factory.total) / st.factory.storage_cap : 0 }} /></span>
        {st.factory.harvest.map(h => <div key={h.resource} className="item row2"><span>{h.name} : {h.per_cell} par case × {h.cells} case(s) de la zone</span><b>+{h.per_hour}/h</b></div>)}
        {st.factory.harvest.some(h => !h.cells) && <p className="note">Une ressource absente de la zone n'est pas récoltée.</p>}
        {st.factory.stock_list.length ? <div className="row wrap">{st.factory.stock_list.map(x => <button key={x.resource} onClick={() => collect(x.resource)}>{x.name} ×{x.qty}</button>)}
          <button className="primary" onClick={() => collect()}>Tout récupérer</button></div> : <p className="note">Stock vide.</p>}</>}
      {st.spells?.length > 0 && <><h4>Effets</h4>{st.spells.map(s => <div key={`${s.id}${s.mode}`} className="item"><b>{s.name}</b> <small>· {s.mode === 'passive' ? 'en continu dans la zone' : 'à chaque activation'} · touche {s.affects_label}</small>
        {fxSummary(s.effects) && <><br /><small>{fxSummary(s.effects)}</small></>}</div>)}</>}
      {st.next_level && <div className="row"><small>Niveau {st.level ?? 1}</small><button className="primary" disabled={!canLevel(st.next_level, me.xp)} title="Ses réglages passent à ceux du niveau suivant de son type, payé avec votre XP" onClick={levelUp}>{nextLevelLabel(st.next_level)}</button></div>}
      {st.is_owner && st.scope_choices?.length > 0 && <><h4>Qui en profite (effets et interaction)</h4><div className="row wrap">{st.scope_choices.map(k =>
        <button key={k} className={st.scope === k ? 'primary' : ''} onClick={() => st.scope !== k && setScope(k)}>{SCOPE[k]}</button>)}</div></>}
      {!st.can_interact && <p className="note err">Réservée par son propriétaire ({st.scope_label}).</p>}
      {st.portal && <div className="row"><button className="primary" disabled={!st.portal.open || !st.can_interact} title={st.portal.open ? '' : 'Activez-le d\'abord'} onClick={portal}>Traverser vers {st.portal.name}</button></div>}
      {st.repairable && st.hp < st.hp_max && <><h4>Réparer avec{st.repair_options.length > 1 ? ' (au choix)' : ''}</h4>
        {st.repair_options.map(o => <div key={o.index} className="item row2"><span>{o.cost.map(x => `${x.name} ×${x.qty}`).join(' + ')}
          {o.missing && <><br /><small className="err">{o.missing}</small></>}
          {o.partial && <><br /><small className="note">Réparation partielle : +{o.points} / {st.hp_max - st.hp} points pour {o.partial.map(x => `${x.name} ×${x.qty}`).join(' + ')}</small></>}</span>
          <button className="primary" disabled={!!o.missing} onClick={() => repair(o.index)}>Réparer</button></div>)}</>}
      {st.race_note && <p className="note err">{st.race_note}</p>}
      {st.conditions && <p className="note">Conditions en plus : {st.conditions}</p>}
      {st.elements.length > 0 && <><h4>Activer avec</h4>
        {st.elements.map(el => { const n = Number(times[el.index] ?? 1);
          return <div key={el.index} className="item row2"><span>{el.label}{el.missing && <><br /><small className="err">{el.missing}</small></>}</span>
            <span className="row">{el.max_times > 1 && <label className="row"><small>×</small><input type="number" min="1" max={el.max_times} value={times[el.index] ?? 1} onChange={e => setTimes({ ...times, [el.index]: e.target.value })} style={{ width: '4em' }} /></label>}
              <button className="primary" disabled={!st.can_activate || !!el.missing || n < 1 || n > el.max_times} onClick={() => activate(el)}>Activer</button></span></div>; })}</>}
      {!st.elements.length && st.conditions && <div className="row"><button className="primary" disabled={!st.can_activate} onClick={() => activate(null)}>Activer</button></div>}
      {st.door && (choose ? <><h4>Où voulez-vous apparaître ?</h4><div className="row">{choose.map(c => <button key={c.id} className="primary" onClick={() => cross(c.id)}>{c.name}</button>)}</div></>
        : <div className="row"><button className="primary" disabled={!st.can_cross} onClick={() => cross()}>Franchir</button></div>)}
    </>}
  </Modal>;
}
