import { useEffect, useRef, useState } from 'react'; import { useSelector, useDispatch, useStore } from 'react-redux'; import { createScene } from '../three/scene'; import { api } from '../lib/api'; import { setWorld } from '../lib/terrain'; import { A } from '../store'; import { coalesce } from '../lib/perf'; import { useGfx } from '../lib/useGfx.js'; import { hdProgress } from '../three/hd.js';
/** Recharge le personnage ACTIF : l'id est lu au moment de l'appel (un intervalle ou un WebSocket ouverts avant un changement
 *  de personnage ne doivent pas recharger l'ancien) ; une réponse arrivée après un changement est ignorée. */
let asked = 0, shown = 0;   // ordre des relectures, tous composants confondus : une réponse en retard ne ramène pas le personnage en arrière
export function useRefreshMe() {
  const d = useDispatch(), store = useStore();
  return async () => { const id = store.getState().game.charId; if (!id) return null; const k = ++asked, me = await api(`/characters/${id}`), g = store.getState().game; if (g.charId !== id || k < shown) return me; shown = k;
    setWorld(me.actor.pos.map_id); if (g.me && g.me.actor.pos.map_id !== me.actor.pos.map_id) d(A.setEntities([])); /* autre monde : sans les personnages du précédent */ d(A.setMe(me)); const P = me.actor.pos, ents = await api(`/map/${P.map_id}/area?x=${P.x}&y=${P.y}&r=${me.actor.see}`); if (k === shown && store.getState().game.charId === id) d(A.setEntities(ents)); return me; };
}
export default function GameCanvas() {
  const el = useRef(), api3 = useRef(), d = useDispatch(), { me, entities, charId } = useSelector(s => s.game), refresh = useRefreshMe(), [sync] = useState(() => coalesce(refresh)), mapId = me?.actor.pos.map_id, quality = useGfx(), [no3d, setNo3d] = useState(false);
  useEffect(() => { try { api3.current = createScene(el.current, { onClick: (t, x, y) => d(A.setSelected({ ...t, sx: x, sy: y })), onHover: (t, x, y) => d(A.setHover(t && { ...t, sx: x, sy: y })) }); setNo3d(false); } catch { api3.current = null; setNo3d(true); return; } return () => { api3.current?.dispose(); api3.current = null; }; }, [quality]);   // Rapide / HD : scène reconstruite, sans recharger la page
  // `sync` : un seul rechargement à la fois (une rafale d'événements de la carte n'en donne qu'un de plus)
  useEffect(() => { sync(); const i = setInterval(sync, 8000); return () => clearInterval(i); }, [charId]);   // changement de personnage → rechargé tout de suite
  useEffect(() => { if (!mapId) return; const ws = new WebSocket(`${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}/api/ws?map=${mapId}`);
    ws.onmessage = m => { let e = {}; try { e = JSON.parse(m.data); } catch { /* message illisible : traité comme un changement de la carte */ }
      dispatchEvent(new CustomEvent('ange:ws', { detail: e })); if (e.type !== 'chat') sync(); };   // un message de discussion ne recharge pas la carte : la messagerie l'écoute
    return () => ws.close(); }, [mapId]);           // événements temps réel de la carte commune
  const sel = useSelector(s => s.game.selected); useEffect(() => { if (!sel) api3.current?.setSelected(null); }, [sel]);
  useEffect(() => { if (me) api3.current?.update(me, entities); }, [me, entities, quality]);
  return <><div ref={el} className="canvas" />{no3d && <div className="center box" role="alert">Votre navigateur n’a pas pu afficher la carte en 3D. Fermez les autres onglets de jeu ou de vidéo, vérifiez que l’accélération graphique est activée, puis rechargez la page.</div>}{quality === 'hd' && <HdProgress />}</>;
}
/** Téléchargement des modèles HD en cours : discret, disparaît à la fin. */
function HdProgress() {
  const [p, set] = useState(hdProgress);
  useEffect(() => { const f = e => set(e.detail); addEventListener('ange:hd', f); return () => removeEventListener('ange:hd', f); }, []);
  return p.done < p.total ? <div className="hdload" role="status">Graphismes HD <progress value={p.done} max={p.total} /> {p.done} / {p.total}</div> : null;
}
