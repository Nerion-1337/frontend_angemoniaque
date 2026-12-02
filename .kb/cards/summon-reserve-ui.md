---
title: Invocations en réserve (jeu), invocations dans la fiche admin, joueurs sur la carte du monde
slug: summon-reserve-ui
status: done
updated: 2026-12-02
files:
  - src/components/Panels.jsx
  - src/admin/PlayersTab.jsx
  - src/admin/players.js
  - src/admin/RulesTab.jsx
  - src/admin/rules.js
symbols:
  - src/admin/players.js:summonDiff
tests:
  - test/summonAdmin.test.js
  - test/gatesUi.test.js
---
## Purpose
Rappeler une invocation sans la perdre ; l'éditer depuis l'admin ; voir les autres joueurs sur la carte si sa race en a le droit.

## Business rules
- Fenêtre Invocations : invoquée → « Rappeler » (en réserve) et « Libérer » ; en réserve → « Faire revenir » et « Libérer », note « reviendra avec sa vie et son énergie + régénération par heure écoulée » ; compteur « dont n en réserve ».
- Admin, fiche du joueur : onglet « Invocations » ; par invocation : nom et caractéristiques (seuls les champs modifiés envoyés, `summonDiff`), sorts individuels (ajout actif / passif, retrait) et sorts du type en lecture (« du type »), équipement du type en lecture.
- Admin, Règles générales : « Carte du monde », une case par race (`map_players`).
- Carte du monde : si `me.map_players`, les autres joueurs du monde sont des points à la couleur de leur race (relus toutes les 30 s) ; légende par race.

## Tests
`test/summonAdmin.test.js` (summonDiff), `test/gatesUi.test.js` (rulesBody.map_players).
