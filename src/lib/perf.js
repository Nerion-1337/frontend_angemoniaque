// Économie de GPU / réseau pour la scène de jeu.

/** Plafond d'images par seconde : renvoie la nouvelle date de dessin si l'image `now` doit être dessinée, sinon null.
 *  Garde la cadence (last + intervalle) ; après une pause (onglet caché), repart de `now`. */
export function nextDraw(now, last, fps) {
  const gap = 1000 / fps, el = now - last;
  if (el < gap - 1) return null;
  return el > 2 * gap ? now : last + gap;
}

/** Un seul appel de `fn` à la fois : les appels reçus pendant qu'il tourne donnent UN appel de plus à la fin (pas de rafale). */
export function coalesce(fn) {
  let running = false, again = false;
  return async () => {
    if (running) { again = true; return; }
    running = true;
    try { do { again = false; try { await fn(); } catch { /* erreur réseau : le prochain appel réessaiera */ } } while (again); }
    finally { running = false; }
  };
}
