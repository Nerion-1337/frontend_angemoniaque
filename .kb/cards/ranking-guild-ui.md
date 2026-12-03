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
  - src/lib/rankingQuery.js:guildSuggest
tests:
  - test/rankingQuery.test.js
---
## Purpose
Découvrir une guilde depuis son nom et filtrer le classement ; légende de la carte lisible.

## Business rules
- `GuildName` : un nom de guilde (classement, fiche joueur `PlayerCard`, carte de case, invitations reçues) ouvre la présentation publique : en-tête (blason, nom, tag, devise), chiffres (membres, chef, races en pastilles), présentation, encart « Postuler » (en jeu, sans guilde ; puis « Candidature envoyée »), membres en cartes (initiale sur la couleur de la race, rang de guilde, chef en premier).
- Classement, filtres dans une 2e ligne d'en-tête du tableau, chacun sous SA colonne (Rang, Race, Guilde ; « Tout afficher » sous # / Pseudo). Races = initiale dans un cercle de la couleur de la race ; rangs = numéro du palier dans un cercle ; PLUSIEURS races et paliers à la fois (clic = ajoute / retire), les pastilles non choisies s'estompent. Guilde = champ libre + 5 suggestions (`guildSuggest` : début du nom d'abord, sans accents ni casse) + « Sans guilde » ; Entrée = 1re suggestion ; champ vidé = filtre retiré. « Tout afficher » ; un changement rouvre la page du joueur dans la liste filtrée.
- Carte du monde, colonne de droite (défile) : bloc « Vous » mis en valeur (votre position = point rouge, cadre bleu = champ de vision et sa taille), Repères, Autres joueurs (par race, si la règle le permet), Types de case ; puis les ressources.

## Gotchas
- La classe `.dot` est déjà prise ailleurs (positionnée) : la légende utilise `.lg-me` / `.lg-frame`.

## Tests
`test/rankingQuery.test.js`.
