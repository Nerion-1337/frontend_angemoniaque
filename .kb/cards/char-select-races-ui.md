---
title: Écran des personnages (évoluer, supprimer, déconnexion) ; admin races (création, accès par évolution) ; forum invisible
slug: char-select-races-ui
status: done
updated: 2026-12-02
files:
  - src/components/CharCard.jsx
  - src/components/Login.jsx
  - src/admin/Races.jsx
  - src/admin/BuildingExtras.jsx
  - src/admin/building.js
  - src/components/ForumMod.jsx
symbols:
  - src/admin/building.js:activationBody
  - src/admin/building.js:groupSummary
tests:
  - test/building.test.js
  - test/buildingActivation.test.js
---
## Purpose
Gérer ses personnages depuis l'écran de choix ; régler en admin l'accès aux races ; cacher une catégorie de forum.

## Business rules
- Carte personnage : Jouer ; « Évoluer » (si une race est accessible) : options avec ce qui manque, « Devenir X » (confirmation) ; corbeille : suppression après avoir retapé le pseudo.
- « Se déconnecter » sur l'écran ; « Créer le personnage » centré, espacé du champ pseudo.
- Races verrouillées : « Accessible par évolution seulement » (raison serveur).
- Admin Races : case « Choisissable à la création » ; « Accès par évolution » = `ActivationEditor` avec `raceFields` (race actuelle, XP totale) ; résumé dans l'en-tête de la race.
- `groupDraft` / `activationBody` portent `races` et `minXp` (aussi pour les structures, sans effet si vides).
- Forum (modération) : « Invisible pour les autres races » quand des races sont cochées.

## Gotchas
- Dans `.form` (grille), `.bldextras` / `.racerules` / `label.check` prennent toute la largeur.

## Tests
`test/building.test.js`, `test/buildingActivation.test.js`.
