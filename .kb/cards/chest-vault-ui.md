---
title: Coffre de la capitale : trésor d'or mis en avant, emplacements, colonnes coffre / sac
slug: chest-vault-ui
status: done
updated: 2026-12-24
files:
  - src/store/index.js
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
- (migration 97) En-tête des emplacements : `utilisés / size` (places payées comprises), « max N en or » = borne des seules places achetées en or ; les places payées ne sont détaillées qu'au survol du bouton payant ; le bouton +1 emplacement compare `base` (places gratuites) à `max`. En-tête de la capitale de guilde : coffre commun à toutes les capitales de la guilde, perdu si la dernière est détruite.
- (migration 68) La fenêtre de capitale sait laquelle est ouverte (`capPlace` du store, posé à l'interaction : race | guilde) et l'envoie (`place`) à toutes les routes du coffre et du marché : coffre de guilde distinct. Capitale de guilde : titre propre ; marché : choix « Ouvert à toute la race / Réservé à ma guilde », annonces réservées marquées « Guilde ».
- Dépôt ≤ or porté et ≤ place restante sous le plafond (`goldCap` = or par emplacement × emplacements) ; retrait ≤ or au coffre.
- Montant tronqué à l'entier ; raccourcis « Max à déposer » / « Tout retirer » ; message clair si le montant dépasse (or porté ou plafond).
- L'or du coffre est à l'abri : la perte à la mort ne touche que l'or porté (back `divine.ts` deathLoss).
- Emplacements : jauge, bouton « +1 emplacement · prix » (désactivé si or porté insuffisant ou maximum atteint).
- Colonnes « Dans le coffre » / « Dans le sac » avec compteur ; liseré et pastille de rareté.

## Gotchas
- `has-text("Déposer")` de Playwright attrape aussi « Max à déposer » (insensible à la casse) : viser `button.primary`.

## Tests
`test/chestGold.test.js` (bornes) ; capture E2E de l'onglet (bureau + téléphone).
