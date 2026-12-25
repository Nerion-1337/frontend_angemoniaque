import { useSyncExternalStore } from 'react'; import { gfx, GFX_EVENT } from './graphics.js';
const sub = f => { addEventListener(GFX_EVENT, f); return () => removeEventListener(GFX_EVENT, f); };
/** Qualité graphique courante, suivie en direct. */
export const useGfx = () => useSyncExternalStore(sub, gfx);
