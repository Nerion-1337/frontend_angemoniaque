// Côté React de l'enregistrement unique (saveAll.js).
import { useEffect, useId, useState } from 'react';
import { saves, same } from './saveAll.js';
/** Brouillon + dernière version enregistrée. `load(x)` : valeur reçue du serveur ; `keep()` : la saisie actuelle vient d'être enregistrée. */
export function useDraft(init = null) {
  const [v, set] = useState(init), [base, setBase] = useState(v);
  return { v, set, base, dirty: !same(v, base), load: x => { set(x); setBase(x); }, keep: () => setBase(v), reset: () => set(base),
    cut: f => { set(f); setBase(f); } };   // même retouche des deux côtés (ligne ajoutée ou supprimée aussitôt sur le serveur)
}
/** Inscrit un bloc à l'enregistrement unique tant que `on` est vrai. `scope` : partie de l'écran (voir `leave`). */
export function useSave(label, { on = true, dirty, send, check, after, group, reset, scope }) {
  const id = useId();
  useEffect(() => { if (on) saves.put(id, { id, label, dirty: !!dirty, send, check, after, group, reset, scope }); else saves.drop(id); });
  useEffect(() => () => saves.drop(id), [id]);
}
/** « Quitter sans enregistrer ? » pour une partie de l'écran (tout l'admin sans `scope`). */
export const leave = scope => saves.leave(scope);
