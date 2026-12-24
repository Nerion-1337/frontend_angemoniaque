// Choix de la destination d'un sort de téléportation (migration 98) : le monde d'abord s'il y en a plusieurs, puis la case sur sa carte. Le serveur revérifie tout.
import { useEffect, useMemo, useState } from 'react'; import { useDispatch, useSelector } from 'react-redux'; import { X, ArrowLeft, Sparkles } from 'lucide-react';
import Modal from './Modal'; import MiniMap from './MiniMap.jsx'; import { api } from '../lib/api'; import { A } from '../store'; import { useRefreshMe } from './GameCanvas'; import { worldName } from '../lib/worlds.js'; import { tpAreas, tpEnergy } from '../lib/spellFx.js';
export default function TeleportMap({ cast }) {
  const d = useDispatch(), refresh = useRefreshMe(), me = useSelector(s => s.game.me), [info, setInfo] = useState(null), [world, setWorld] = useState(null), [cell, setCell] = useState(null), [err, setErr] = useState(''), [busy, setBusy] = useState(false);
  const close = () => d(A.setTeleport(null));
  useEffect(() => { api(`/spells/${me.id}/teleport/${cast.spellId}`).then(i => { setInfo(i); if (!i.worlds.length && i.teleport) setWorld(i.from.mapId); }).catch(e => { d(A.toast(e.message)); close(); }); }, [cast.spellId]);
  const areas = useMemo(() => (info && world ? tpAreas(info, world) : []), [info, world]);
  if (!info) return null;
  const here = world === info.from.mapId, w = here ? info.from : info.worlds.find(x => x.id === world), cost = cell ? tpEnergy(info, world, cell) : null, pool = me.actor.kind === 'hero' ? me.energy_current : null;
  const items = !w ? [] : here ? [{ id: 'me', x: info.from.x, y: info.from.y, color: '#ff4d4d' }] : w.doors.map((o, i) => ({ id: i, x: o.x, y: o.y, color: '#b070ff' }));
  const start = !w ? null : here ? { x: info.from.x, y: info.from.y, w: 2 * info.teleport.maxCells + 5 } : w.doors.length === 1 ? { x: w.doors[0].x, y: w.doors[0].y, w: 2 * areas[0].r + 5 } : null;
  const go = async () => { setBusy(true); setErr('');
    try { const { spellId, x, y, ride } = cast, r = await api('/spells/cast', { characterId: me.id, spellId, x, y, ...(ride ? { ride: true } : {}), teleport: { mapId: world, ...cell } });
      d(A.toast(r.results.map(o => `${o.target} : ${o.effect}`).join(' ; '))); d(A.setSelected(null)); d(A.setPanel(null)); close(); await refresh(); }
    catch (e) { setErr(e.message); setBusy(false); } };
  return <Modal onClose={close} className="inv tpmap" label={`Téléportation : ${info.name}`}>
    <div className="banner"><h3>{info.name}{w ? ` — ${worldName(world)}` : ''}</h3><span className="row">{w && info.worlds.length > 0 && <button onClick={() => { setWorld(null); setCell(null); setErr(''); }}><ArrowLeft size={14} /> Mondes</button>}<button className="x2" onClick={close} aria-label="Fermer"><X size={14} /></button></span></div>
    {!w ? <><p>Dans quel monde souhaitez-vous vous rendre ?</p><div className="tpworlds">
      {info.teleport && <button onClick={() => setWorld(info.from.mapId)}><b>{worldName(info.from.mapId)}</b><small>où vous êtes · jusqu'à {info.teleport.maxCells} cases · ⚡{info.baseEnergy + info.teleport.maxEnergy} au plus</small></button>}
      {info.worlds.map(x => <button key={x.id} disabled={!x.doors.length} onClick={() => setWorld(x.id)}><b>{worldName(x.id)}</b><small>{x.doors.length ? `près d'une porte (${x.doors.length}) · à partir de ⚡${info.baseEnergy + info.energy}` : 'aucune porte debout'}</small></button>)}
      {!info.teleport && !info.worlds.length && <p className="empty">Ce sort ne mène à aucun autre monde depuis ici.</p>}</div></>
      : <><MiniMap key={world} game max={560} width={w.width} height={w.height} mapId={world} items={items} areas={areas} start={start} pending={cell} onPick={c => { setCell(c); setErr(''); }} />
        <div className="row"><span className="grow">{!cell ? <small>Cliquez sur la case où vous rendre, dans la zone claire. Molette : zoom · glisser : déplacer.</small>
          : cost == null ? <span className="err">Case ({cell.x}, {cell.y}) hors de portée</span> : <>Case ({cell.x}, {cell.y}) · <b>⚡{cost}</b>{pool != null && <small> sur {pool}</small>}</>}</span>
          <button className="primary" disabled={busy || cost == null || (pool != null && cost > pool)} onClick={go}><Sparkles size={14} /> Se téléporter</button></div></>}
    {err && <p className="err" role="alert">{err}</p>}</Modal>;
}
