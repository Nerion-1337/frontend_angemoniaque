---
title: Coffre de la capitale : trésor d'or mis en avant, emplacements, colonnes coffre / sac
slug: chest-vault-ui
status: done
updated: 2026-11-29
files:
  - src/components/ChestGold.jsx
  - src/lib/chestGold.js
  - src/components/Capital.jsx
symbols:
  - src/lib/chestGold.js:goldMoves
tests:
  - test/chestGold.test.js
---
## Purpose
Le dépôt / retrait d'or du coffre est l'action principale de l'onglet Coffre : bloc « Trésor » en tête, au-dessus des emplacements.

## Business rules
- Dépôt ≤ or porté et ≤ place restante sous le plafond (`goldCap` = or par emplacement × emplacements) ; retrait ≤ or au coffre.
- Montant tronqué à l'entier ; raccourcis « Max à déposer » / « Tout retirer » ; message clair si le montant dépasse (or porté ou plafond).
- L'or du coffre est à l'abri : la perte à la mort ne touche que l'or porté (back `divine.ts` deathLoss).
- Emplacements : jauge, bouton « +1 emplacement · prix » (désactivé si or porté insuffisant ou maximum atteint).
- Colonnes « Dans le coffre » / « Dans le sac » avec compteur ; liseré et pastille de rareté.

## Gotchas
- `has-text("Déposer")` de Playwright attrape aussi « Max à déposer » (insensible à la casse) : viser `button.primary`.

## Tests
`test/chestGold.test.js` (bornes) ; capture E2E de l'onglet (bureau + téléphone).
