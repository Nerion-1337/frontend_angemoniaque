---
title: Nom de guilde cliquable (présentation, membres, postuler) ; filtres du classement ; légende de la carte du monde
slug: ranking-guild-ui
status: done
updated: 2026-12-02
files:
  - src/components/GuildName.jsx
  - src/components/Ranking.jsx
  - src/lib/rankingQuery.js
  - src/components/TileCard.jsx
  - src/components/Guild.jsx
  - src/components/Panels.jsx
symbols:
  - src/lib/rankingQuery.js:rankingQuery
tests:
  - test/rankingQuery.test.js
---
## Purpose
Découvrir une guilde depuis son nom et filtrer le classement ; légende de la carte lisible.

## Business rules
- `GuildName` : un nom de guilde (classement, fiche joueur `PlayerCard`, carte de case, invitations reçues) ouvre la présentation publique (logo, tag, devise, description, membres et rang de guilde) ; « Postuler » seulement en jeu, sans guilde ; puis « Candidature envoyée ».
- Classement : listes Race, Rang (palier), Guilde (+ « Sans guilde »), combinables ; « Tout afficher » ; un changement de filtre rouvre la page du joueur dans la liste filtrée ; « Aucun joueur pour ces critères ».
- Carte du monde, colonne de droite (défile) : bloc « Vous » mis en valeur (votre position = point rouge, cadre bleu = champ de vision et sa taille), Repères, Autres joueurs (par race, si la règle le permet), Types de case ; puis les ressources.

## Gotchas
- La classe `.dot` est déjà prise ailleurs (positionnée) : la légende utilise `.lg-me` / `.lg-frame`.

## Tests
`test/rankingQuery.test.js`.
