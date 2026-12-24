---
title: Carte de téléportation, condition « mort en un lieu », grille des races qui s'attaquent
slug: death-teleport-ui
status: done
updated: 2026-12-24
files:
  - src/components/TeleportMap.jsx
  - src/components/MiniMap.jsx
  - src/components/Panels.jsx
  - src/components/TileCard.jsx
  - src/lib/spellFx.js
  - src/lib/cellSpells.js
  - src/lib/terrain.js
  - src/admin/SpellFx.jsx
  - src/admin/BuildingExtras.jsx
  - src/admin/building.js
  - src/admin/RulesTab.jsx
  - src/admin/rules.js
symbols:
  - src/lib/spellFx.js:tpEnergy
  - src/lib/spellFx.js:tpAreas
  - src/admin/rules.js:togglePair
  - src/admin/building.js:activationBody
tests:
  - test/teleport.test.js
---
## Purpose
Interfaces du lot du 2026-12-24 (back, fiche `death-teleport`).

## Business rules
- Lancer un sort de téléportation (panneau Actions ou fiche de sa propre case) ouvre `TeleportMap` (état `game.teleport`) au lieu de le lancer. Plusieurs mondes possibles : choix du monde d'abord ; sinon la carte directement.
- Carte : zone accessible claire et encadrée, le reste assombri ; un clic choisit la case et affiche son énergie totale ; « Se téléporter » confirme. Le serveur revérifie : un refus s'affiche dans la fenêtre, qui reste ouverte.
- `tpAreas` / `tpEnergy` : miroir du calcul serveur (`game/teleport.ts`).
- `MiniMap` est partagée jeu / admin : elle vit dans `components/`, car le paquet joueur n'importe rien de `src/admin/`.
- Admin Sorts : deux options (même carte : distance maximale ; autre monde : mondes) ; l'énergie est le « Coût en énergie » du sort, et « Énergie du changement de monde » n'apparaît que si les deux sont cochées ; sans monde coché, l'option n'est pas enregistrée.
- Admin Races (`raceFields` seulement) : « Être mort dans un lieu », carte, avec ou sans zone précise choisie sur la mini-carte.
- Admin Règles générales : une grille par carte, case cochée = ces races peuvent s'attaquer ; le corps n'envoie que les paires interdites.

## Tests
`test/teleport.test.js`.
