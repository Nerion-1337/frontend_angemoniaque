import { useEffect, useRef, useState } from 'react'; import { useSelector, useDispatch, useStore } from 'react-redux'; import { createScene } from '../three/scene'; import { api } from '../lib/api'; import { setWorld } from '../lib/terrain'; import { A } from '../store'; import { coalesce } from '../lib/perf';
/** Recharge le personnage ACTIF : l'id est lu au moment de l'appel (un intervalle ou un WebSocket ouverts avant un changement
 *  de personnage ne doivent pas recharger l'ancien) ; une réponse arrivée après un changement est ignorée. */
export function useRefreshMe() {
  const d = useDispatch(), store = useStore();
  return async () => { const id = store.getState().game.charId; if (!id) return null; const me = await api(`/characters/${id}`); if (store.getState().game.charId !== id) return me; setWorld(me.actor.pos.map_id); d(A.setMe(me)); const P = me.actor.pos, ents = await api(`/map/${P.map_id}/area?x=${P.x}&y=${P.y}&r=${me.actor.see}`); d(A.setEntities(ents)); return me; };
}
export default function GameCanvas() {
  const el = useRef(), api3 = useRef(), d = useDispatch(), { me, entities, charId } = useSelector(s => s.game), refresh = useRefreshMe(), [sync] = useState(() => coalesce(refresh)), mapId = me?.actor.pos.map_id;
  useEffect(() => { api3.current = createScene(el.current, { onClick: (t, x, y) => d(A.setSelected({ ...t, sx: x, sy: y })), onHover: (t, x, y) => d(A.setHover(t && { ...t, sx: x, sy: y })) }); return () => api3.current.dispose(); }, []);
  // `sync` : un seul rechargement à la fois (une rafale d'événements de la carte n'en donne qu'un de plus)
  useEffect(() => { sync(); const i = setInterval(sync, 8000); return () => clearInterval(i); }, [charId]);   // changement de personnage → rechargé tout de suite
  useEffect(() => { if (!mapId) return; const ws = new WebSocket(`${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}/api/ws?map=${mapId}`);
    ws.onmessage = m => { let e = {}; try { e = JSON.parse(m.data); } catch { /* message illisible : traité comme un changement de la carte */ }
      dispatchEvent(new CustomEvent('ange:ws', { detail: e })); if (e.type !== 'chat') sync(); };   // un message de discussion ne recharge pas la carte : la messagerie l'écoute
    return () => ws.close(); }, [mapId]);           // événements temps réel de la carte commune
  const sel = useSelector(s => s.game.selected); useEffect(() => { if (!sel) api3.current?.setSelected(null); }, [sel]);
  useEffect(() => { if (me) api3.current.update(me, entities); }, [me, entities]);
  return <div ref={el} className="canvas" />;
}
