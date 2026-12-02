// Ordre du menu admin réorganisable (appui long puis glisser) : helpers purs (test/navOrder.test.js) + petit crochet.
import { useEffect, useRef, useState } from 'react';
/** Clés dans l'ordre enregistré ; clés inconnues ignorées, nouvelles sections ajoutées à la fin (à leur place par défaut). */
export const orderKeys = (keys, saved) => [...(saved ?? []).filter(k => keys.includes(k)).filter((k, i, a) => a.indexOf(k) === i), ...keys.filter(k => !(saved ?? []).includes(k))];
/** Déplace la clé `from` à la position de `to` (les autres glissent). */
export const moveKey = (list, from, to) => { const i = list.indexOf(from), j = list.indexOf(to); if (i < 0 || j < 0 || i === j) return list; const out = [...list]; out.splice(i, 1); out.splice(j, 0, from); return out; };
const STORE = 'admin.navOrder', HOLD_MS = 350;
const read = () => { try { return JSON.parse(localStorage.getItem(STORE) ?? 'null'); } catch { return null; } };
/**
 * Ordre du menu (retenu sur ce navigateur) et gestes : maintenir un bouton HOLD_MS ms l'« attrape », le glisser sur un autre le
 * déplace, relâcher enregistre. Un clic simple reste un clic (le clic qui suit un déplacement est ignoré).
 */
export function useNavOrder(keys) {
  const [order, setOrder] = useState(() => orderKeys(keys, read())), [held, setHeld] = useState(null);
  const timer = useRef(null), moved = useRef(false), cur = useRef(order);
  cur.current = order;
  const save = o => { try { localStorage.setItem(STORE, JSON.stringify(o)); } catch { /* stockage indisponible */ } };
  useEffect(() => () => clearTimeout(timer.current), []);   // corps de bloc
  const props = k => ({
    'data-navkey': k,
    onPointerDown: e => { moved.current = false; const id = e.pointerId, el = e.currentTarget;
      timer.current = setTimeout(() => { setHeld(k); el.setPointerCapture?.(id); }, HOLD_MS); },
    onPointerMove: e => { if (held !== k) return; e.preventDefault();
      const over = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-navkey]')?.getAttribute('data-navkey');
      if (over && over !== k) { moved.current = true; setOrder(o => moveKey(o, k, over)); } },
    onPointerUp: () => { clearTimeout(timer.current); if (held === k) { setHeld(null); if (moved.current) save(cur.current); } },
    onPointerCancel: () => { clearTimeout(timer.current); setHeld(null); },
    onPointerLeave: () => { if (held !== k) clearTimeout(timer.current); },
    onClickCapture: e => { if (moved.current) { e.stopPropagation(); e.preventDefault(); moved.current = false; } },
    onContextMenu: e => e.preventDefault(),   // appui long sur mobile : pas de menu contextuel
  });
  const reset = () => { setOrder(keys); try { localStorage.removeItem(STORE); } catch { /* idem */ } };
  return { order, held, props, reset, custom: order.join() !== keys.join() };
}
