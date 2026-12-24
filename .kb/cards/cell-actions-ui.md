---
title: Actions sur une case choisie (fiche de case et panneau Actions) : sorts à distance, construction par parchemin, case ciblée
slug: cell-actions-ui
status: done
updated: 2026-12-24
files:
  - src/lib/cellSpells.js
  - src/components/TileCard.jsx
  - src/components/Panels.jsx
symbols:
  - src/lib/cellSpells.js:cellSpells
tests:
  - test/cellSpells.test.js
---
## Purpose
Sur la case choisie (clic sur la carte ou grille des directions du panneau Actions), proposer ce qui peut s'y faire : sorts à portée, attaque à distance, construction par parchemin avec son coût, récolte.

## Business rules
- (2026-12-04) Listes « Construire » et « Sorts (N) » : ouvertes JUSTE SOUS leur ligne d'action, même présentation (boutons `.tc-build`, coût en petit, raison du refus en rouge).
- (2026-12-04) Sa propre case : sorts sur soi-même (portée 0), de zone, et à cible unique touchant les alliés ou tous ; jamais un sort offensif à cible unique ni une invocation (`cellSpells`, self). Structures occupables : « Construire ».
- (2026-12-04) `cellSpells` v2 : portée 0 = soi-même (jamais proposé sur une case), plus de sorts historiques ; anciens effets relus par `fxV2`.
- `cellSpells` (pur, mêmes défauts que le serveur : cible unique, portée 4, rayon 0) : cible unique seulement sur un occupant (pas sa case) ; zone aussi sur une case vide ; invocation (monstre / bâtiment) seulement sur une case vide, portée ≥ 1 ; sur soi et objet invoqué : jamais proposés ; historiques : attaque (occupant, 4), invocation (voisine libre). Hors de portée / en recharge : affiché, grisé, avec la raison.
- Fiche de case : section « Sorts sur cette case » (sort hostile grisé en zone de paix) → POST /spells/cast avec la case (téléportation : depuis sa propre case, ouvre `TeleportMap`) ; attaque libellée « à distance » si l'arme porte jusqu'à la cible sans déplacement.
- Fiche de case : « Construire ici (parchemin) » liste les recettes de bâtiment du sac avec leur coût (ressources, énergie, énergie divine, capitale) ; grisée avec ce qui manque ; sur sa propre case, seulement les structures occupables ; s'approche d'abord si la case est loin, puis POST /craft. Parchemins historiques (mur, tour…) gardés.
- Panneau Actions : la grille sert aux onglets Sorts, Construire et Récolte ; la case centrale (« Vous ») est sélectionnable ; l'action se fait sur la case choisie (récolte : on s'y rend ; structure non occupable refusée sur sa case ; invocation refusée sur sa case).

## Gotchas
- Recettes relues quand la case, les ressources ou l'énergie du personnage changent.
- La fiche de case s'ouvre vers le haut si la case est dans la moitié basse de l'écran, et défile (hauteur limitée à l'écran).

## Tests
`test/cellSpells.test.js` ; serveur : `back/test/integration/buildFromScroll.test.ts`.
- (2026-12-04) Structure trop loin (> 1 case) : pas d'action « Interagir ». Sorts : une ligne « Sorts (N) » qui ouvre la liste (comme « Construire »). Bouton Attaquer grisé selon `prev.blocked` (modes d'attaque, deux sens).
