---
title: Barre du haut sur une ligne, caractéristiques en tiroir (bas à gauche), liste des personnages défilante ; champs admin du lot 79
slug: game-hud-stats
status: done
updated: 2026-12-10
files:
  - src/components/TopBar.jsx
  - src/components/StatsDock.jsx
  - src/App.jsx
  - src/styles.css
  - src/admin/MonsterDetails.jsx
  - src/admin/Races.jsx
  - src/admin/SpellsTab.jsx
  - src/admin/entityFields.js
  - src/admin/monsterDetails.js
  - src/components/SummonUpgrades.jsx
  - src/components/Panels.jsx
  - src/lib/raceColors.js
  - src/components/CharCard.jsx
  - src/components/Location.jsx
  - src/components/Ranking.jsx
  - src/components/GuildName.jsx
  - src/components/Account.jsx
symbols:
  - src/components/StatsDock.jsx:StatsDock
tests:
  - test/instStats.test.js
---
## Purpose
Interface de jeu plus compacte et admin des options de la migration 79 (back card `lot79-options`).

## Business rules
- (2026-12-10) Position (`Location.jsx`) : même principe que les caractéristiques : bouton à gauche (284 px, sous ceux du personnage et de la monture) qui ouvre une ligne : monde, case, terrain, vision (et créature contrôlée) ; ouvert / fermé retenu (`localStorage` ange.placeOpen). Plus de fiche « Lieu » fixe.
- (2026-12-10) Classement : fenêtre à part (`Panel cls="rankpanel"`, 960 px) ; filtres de race et de rang chacun sur une ligne ; lignes des joueurs deux fois plus hautes (avatar 60 px, pseudo 1,35 em). Pastille d'une race très sombre (`isDark`, lib/raceColors.js) : contour et lettre pâles.
- (2026-12-10) Carte de personnage : bouton Transformation réduit à l'icône, détail (races possibles) au survol.
- (2026-12-10, v3) Plus de jauges au centre de l'écran. Deux boutons à gauche (`StatsDock`) : personnage (ou invocation contrôlée), à 172 px ; monture quand il est monté, à 228 px. Le clic ouvre à droite du bouton une section sur UNE ligne : vie, énergie (énergie divine), régénération, vision, agilité, force, dégâts, armures, + XP, or, brûlure, effets par heure et boucliers pour le personnage. Ouvert / fermé retenu par navigateur (`localStorage` ange.statsOpen, try/catch). Téléphone : la ligne défile horizontalement.
- (2026-12-10) Noms des races : un seul objet `RACE_NAME` (lib/raceColors.js), complété par GET /ranking/races au démarrage (avec les couleurs) : une race ajoutée en admin apparaît partout (classement, guilde, fiche, compte). Filtres du classement : couleur venue du serveur.
- Portrait (droite) : centré verticalement sur ordinateur (top 50 %, translateY(-50 %), au plus 100vh − 200px : 100px libres en haut et en bas pour la barre du haut et le dock) ; sur mobile (≤ 900px) il reste ancré en bas (bottom 80px). La liste des personnages défile, le portrait entier défile si l'écran est trop bas.
- Admin Monstres : énergie divine max, « Unique à l'invocation » ; onglet Sur les cartes : « Caractéristiques de ce monstre » (toutes, pour lui seul ; remplace l'ancien bloc XP).
- Invocations (migration 80) : bouton « Amélioration (n XP) » sur une créature dont le type gagne de l'XP ; fenêtre = paliers et +1 comme l'onglet Amélioration du personnage, payés avec l'XP de la créature. Admin Monstres : groupe « Expérience (une fois invoqué) ».
- Admin Races : sensibilité aux dégâts physiques / magiques en % ; Structures : XP donnée au propriétaire quand elle est touchée ; Sorts : énergie par heure pour le lanceur.

## Tests
`test/instStats.test.js` (corps envoyé pour un monstre posé) ; vérifié à l'écran (captures bureau, petit écran, téléphone ; aucune erreur JS).
