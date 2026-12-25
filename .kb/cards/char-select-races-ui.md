---
title: Écran des personnages (transformation, supprimer, déconnexion) ; admin races (onglets, couleur, création, accès par transformation) ; forum invisible
slug: char-select-races-ui
status: done
updated: 2026-12-05
files:
  - src/components/CharCard.jsx
  - src/components/Login.jsx
  - src/admin/Races.jsx
  - src/admin/BuildingExtras.jsx
  - src/admin/building.js
  - src/components/ForumMod.jsx
  - src/lib/raceColors.js
  - src/main.jsx
  - src/components/GuildName.jsx
symbols:
  - src/admin/building.js:activationBody
  - src/admin/building.js:groupSummary
  - src/lib/raceColors.js:raceCss
tests:
  - test/building.test.js
  - test/buildingActivation.test.js
  - test/raceColors.test.js
---
## Purpose
Gérer ses personnages depuis l'écran de choix ; régler en admin l'accès aux races ; cacher une catégorie de forum.

## Business rules
- (migration 71) Admin Races & rangs : apparence 3D de la race et de chaque palier existant (`HeroLookPick`).
- Changer de race s'appelle « Transformation » (pas forcément une évolution).
- Carte personnage : Jouer ; « Transformation » (seulement si au moins une race est proposée : le serveur ne propose que les options visant la race actuelle) : options avec ce qui manque, « Devenir X » (confirmation) ; corbeille : suppression après avoir retapé le pseudo.
- « Se déconnecter » sur l'écran ; « Créer le personnage » centré, espacé du champ pseudo.
- Races verrouillées : « Accessible par transformation seulement » (raison serveur).
- Admin Races & rangs : une race par onglet (pastille de sa couleur ; `.racetabs` est un div : le style `nav` de l'admin empilerait les onglets) ; couleur = sélecteur + code #rrggbb.
- Couleur de race : lue au démarrage (`loadRaceColors`, GET /ranking/races) et après un enregistrement admin ; `RACE_COLOR` mis à jour sur place (pastilles, points de la carte, guilde) et feuille `#race-colors` (`.race-<clé>` --race, `.rc-`, `.cap-` --capc, `.r-`) ; clé et couleur validées avant d'entrer dans le CSS. La capitale (fond en dégradé, boutons principaux, en-tête, onglets) dérive TOUT de `--capc` : pas de couleur de race écrite en dur dans styles.css.
- Admin Races : case « Choisissable à la création » ; « Accès par transformation » = `ActivationEditor` avec `raceFields` (race actuelle, XP totale) ; résumé dans l'en-tête de la race.
- `groupDraft` / `activationBody` portent `races` et `minXp` (aussi pour les structures, sans effet si vides).
- Forum (modération) : « Invisible pour les autres races » quand des races sont cochées.

## Gotchas
- Dans `.form` (grille), `.bldextras` / `.racerules` / `label.check` prennent toute la largeur.

## Tests
`test/building.test.js`, `test/buildingActivation.test.js`, `test/raceColors.test.js`.
