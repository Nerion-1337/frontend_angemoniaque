---
title: Fenêtre d'équipement d'une invocation, objets au sol, coût en énergie des objets (admin et jeu)
slug: summon-gear-ui
status: done
updated: 2026-12-04
files:
  - src/components/SummonGear.jsx
  - src/components/Panels.jsx
  - src/components/TileCard.jsx
  - src/admin/ItemsTab.jsx
  - src/admin/divine.js
symbols:
  - src/admin/divine.js:itemBody
tests:
  - test/adminDivinePlayers.test.js
---
## Purpose
Interface de la migration 61 côté jeu et admin Objets.

## Business rules
- Invocations : bouton « Équipement » si son type a des parties équipables (`equipable`), grisé hors case voisine (sauf montée) ; la fenêtre reprend l'inventaire : caractéristiques de la créature (équipement compris), mannequin réduit à ses parties équipables (celles du type grisées, non retirables), sac du joueur (objets non portables estompés) ; clic ou glisser pour équiper, clic sur une pièce propre pour la rendre.
- Fiche de case : « Ramasser <objet> » pour les objets au sol (s'approche si besoin).
- Admin Objets : « Coût en énergie » (arme : coût d'une attaque, vide = 5 ; autre : utilisation, vide = aucun) ; vide envoie null (efface).
- Boutons d'attaque : coût réel `me.attack_cost`.

## Tests
`test/adminDivinePlayers.test.js` (itemBody).
