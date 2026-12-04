---
title: Admin Structures (portée, capitale de race, portail relié, sorts liés, rareté) et fenêtre de structure du jeu
slug: struct-zone-ui
status: done
updated: 2026-12-04
files:
  - src/admin/Races.jsx
  - src/components/Guild.jsx
  - src/admin/rules.js
  - src/admin/RulesTab.jsx
  - src/admin/StructuresTab.jsx
  - src/admin/BuildingExtras.jsx
  - src/admin/building.js
  - src/admin/entityFields.js
  - src/components/StructureModal.jsx
symbols:
  - src/admin/building.js:structKind
  - src/admin/building.js:FAM_KIND
tests:
  - test/structTypes.test.js
  - test/building.test.js
---
## Purpose
Interface de la migration 61 : effets des structures par sorts liés, portée, capitale de race, portails reliés ; le joueur voit et règle sa structure.

## Business rules
- (2026-12-04) Admin : « Capitale de guilde » (exclusive de la capitale de race) → kind capital + data.guildCapital. Guilde : bouton « Exclure » (rang qui attribue les rangs, jamais un Chef). Admin Races : avatar par défaut de la race (envoi d'image 128 px, retour à l'avatar dessiné).
- (migration 65) Admin : « Usine : récolte sur la zone (par case et par heure) » + Stockage (capacité). Fenêtre de structure : stockage x / capacité, récolte par ressource (cases de la zone, par heure), boutons de récupération (une ressource ou tout).
- (2026-12-04) Sort lié : « Les alliés du propriétaire » ou « Tous les autres » ; portée « Sa race et sa guilde » ; règles générales : alliés de chaque race (races + même guilde).
- Plus de champ « Type » ni de bonus généraux ; champs : rareté, armure, armure magique, zone de la structure (`bonus_radius`).
- Genre interne (`structKind`) : « capitale de race » cochée → capital (+ `data.race`) ; sinon famille du design (porte → door, portail → portal, mur → wall, tour → tower, obélisque → totem, usine → factory, capitale → hall) ; sans design : genre actuel (ancienne capitale → hall).
- Portée : par défaut + choix laissés au propriétaire (cases à cocher) ; portail relié : structures posées seulement (réciproque côté serveur).
- Sorts liés : type = réglage global ; structure posée = les siens (remplacent ceux du type, affichés en note) ; chaque lien : en continu / après activation, et qui il touche (portée, autres, tous), modifiables dans le tableau.
- Jeu : interagir avec une structure (hors capitale) ouvre sa fenêtre : rareté, armure, armure magique, zone, propriétaire, bénéficiaires, réparation, effets (sorts), choix de la portée pour le propriétaire, « Traverser vers … » pour un portail relié.

## Tests
`test/structTypes.test.js` (structKind), `test/building.test.js` (champs).
