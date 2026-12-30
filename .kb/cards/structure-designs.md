---
title: Designs 3D de structures (144 + 8 classiques) et icônes de structures (médaillon + initiales)
slug: structure-designs
status: done
updated: 2026-12-30
files:
  - src/lib/structureCatalog.js
  - src/three/structures.js
  - src/lib/structureIcons.js
  - src/components/StructureIcon.jsx
  - src/admin/StructureLook.jsx
  - src/admin/Appearance.jsx
  - src/three/entities.js
  - src/admin/StructuresTab.jsx
  - src/admin/entityFields.js
  - src/components/TileCard.jsx
  - src/components/StructureModal.jsx
symbols:
  - src/lib/structureCatalog.js:structureFor
  - src/lib/structureIcons.js:structIconKey
  - src/three/structures.js:buildStructure
  - src/components/StructureIcon.jsx:StructureIcon
  - src/admin/StructureLook.jsx:StructureLook
tests:
  - test/structures.test.js
---
## Purpose
Catalogue de designs 3D de structures et bibliothèque d'icônes ; l'admin Structures associe un design (`buildings.model`) et une icône
(`buildings.icon`) à chaque type ou structure posée, comme Monstres › Apparence.

## Business rules
- (2026-12-30) Cinquième thème, Spectres (`spectre`) : ardoise funéraire, stèles et grilles, flammes d'âmes ; 36 designs, légers et HD → 180 au total. Capitale automatique d'une race sans rendu classique : sa Citadelle.
- Catalogue (`lib/structureCatalog.js`, données pures) : 7 familles (capitale, porte, portail, mur, tour, obélisque, usine) × 4 thèmes de race
  (human, demon, angel, nephilim) × 3 variantes = clé `<famille>_<race>_<1-3>` ; usines × 6 groupes de ressources (bois, minerai, abysses,
  eaux, plaines, arides = `GROUPS` de lib/resources.js) = `usine_<race>_<groupe>_<1-3>` ; total 144. Plus 8 rendus classiques (`legacy`,
  clés d'origine : capital_<race>, door, tower, wall, factory, totem) gardés tels quels.
- Rendu (`three/structures.js`) : famille → silhouette de la variante ; race → matériaux et ornements (toits : ardoise / flèche à pointes /
  dôme d'or / cristal flottant ; couronnements : merlons / pointes / balustres dorés / éclats) ; usine = bâtiment de la variante + machine
  du groupe (scie, fourneau et wagonnet, derrick et balancier, roue à aubes, moulin à vent, four et miroir solaire), animées par `tick(t)`.
  Repère : pieds à y = 0, façade vers +z ; emprise ≤ 2,1 (capitale ≤ 2,8) ; `userData.height` = hauteur réelle (étiquette).
- Portails : une lumière ponctuelle chacun ; aucune autre structure n'en ajoute (coût de rendu).
- Design d'une structure (`structureFor`) : clé choisie si elle existe, sinon le classique de son type de construction (capitale : selon sa race,
  Hommes par défaut ; type inconnu : mur). `entities.building` : design du catalogue → `buildStructure`, sinon rendu classique.
- Icônes (`lib/structureIcons.js`) : glyphes au trait 24×24 ; icône = choisie (`buildings.icon`) si elle existe, sinon celle du design.
- Médaillon (`StructureIcon`) : glyphe en fond, initiales du nom, teinte = couleur de la race (`race-<clé>`, réglée en admin) ; carte de case,
  fenêtre d'une structure, liste des types de l'admin.
- Admin (`StructureLook`) : aperçu 3D tournant (`Preview` d'Appearance avec `make`), filtres famille / race (+ Classiques) / ressource (usines),
  grille d'icônes filtrable ; vide = automatique (envoyé null). Structure posée : marques « type : … / individuel ↺ ».

## Gotchas
- Garder les clés classiques : des structures existantes les portent (migration 50).
- `ExtrudeGeometry` des pignons : profil dans XY extrudé en z puis tourné (`rotateY`) — l'axe du faîtage est x.

## Tests
`test/structures.test.js` (3 par famille et race, 3 par ressource et race, clés valides, chaque design se construit, tient dans son emprise et
s'anime, choix automatique, icônes) ; back `test/integration/structTypes.test.ts` (icône héritée, refus d'une clé invalide, carte).
