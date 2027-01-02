// Réponses du serveur dans le désordre : seule celle de la DERNIÈRE demande est affichée (clics rapides d'un élément, d'un onglet ou
// d'un filtre à l'autre). Sans cela, l'ancien contenu, plus lent, remplace le bon — et une fiche d'admin s'enregistre au mauvais endroit.
import { useState } from 'react';
/** `ask(promesse, ok, erreur)` ; `ask.skip()` : périme les demandes en cours ; `ask.turn()` : renvoie un test « suis-je encore la dernière ? ». */
export function latest() {
  let n = 0;
  const turn = () => { const k = ++n; return () => k === n; };
  const ask = (p, ok, ko) => { const mine = turn(); return p.then(v => (mine() ? ok(v) : undefined), e => { if (mine()) ko?.(e); }); };
  return Object.assign(ask, { turn, skip: () => { n++; } });
}
export const useLatest = () => useState(latest)[0];
