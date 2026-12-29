---
title: Qualité graphique Rapide / HD, modèles Blender compressés, décor HD
slug: graphics-hd
status: done
updated: 2026-12-29
files:
  - src/lib/graphics.js
  - src/lib/useGfx.js
  - src/lib/hdModels.json
  - src/three/hd.js
  - src/three/hdLoader.js
  - src/three/nature.js
  - src/components/GfxChoice.jsx
  - src/components/LookPreview.jsx
  - modeles/forge.py
  - modeles/publier.py
  - modeles/nature.py
  - modeles/sols.py
  - modeles/yggdrasil.py
  - modeles/citadelle_humaine.py
  - modeles/architecture.py
  - modeles/structures.py
  - modeles/vivant.py
  - modeles/creatures.py
  - modeles/heros.py
  - modeles/heros_lot4.py
  - modeles/atelier/kit3d.py
  - modeles/catalogue.json
  - modeles/banc/banc.js
  - nginx.conf
symbols:
  - src/lib/graphics.js:gfx
  - src/lib/graphics.js:hdFile
  - src/three/hd.js:withHD
  - src/three/nature.js:loadNature
tests:
  - test/graphics.test.js
---
## Purpose
Deux qualités au choix du joueur : Rapide (formes construites par le code, aucun modèle téléchargé) et HD (modèles Blender compressés).

## Business rules
- Choix gardé sur l'appareil (localStorage `gfx`), HD par défaut (un choix « Rapide » déjà fait est respecté) ; réglable dans l'onglet « Le jeu » (écran des personnages et Compte & paramètres) ; appliqué sans recharger la page (scène reconstruite).
- En HD, un modèle n'est téléchargé que lorsqu'il est visible, une seule fois ; le modèle léger s'affiche en attendant et reste en cas d'échec réseau ou si le design n'a pas de modèle HD. Avancement affiché en haut (`HdProgress`).
- La clé d'un fichier HD est la clé du design (structureCatalog, creatureCatalog ; `heros_<look>`), index `hdModels.json` généré par `modeles/publier.py` ; l'empreinte dans le nom permet un cache d'un an (nginx.conf). Chaque fichier < 1 Mo.
- `capitale_human_1` (Citadelle des Hommes) est VALIDÉE par l'humain (2026-12-25) : ne pas la modifier sans demande. Elle est la référence de style.
- Rendus classiques (structure sans design choisi) : `HD_CLASSIC` (entities.js) leur donne un design du catalogue en HD.
- Pièce animée : le début du nom de l'objet Blender dit le mouvement (`drapeau`, `flamme`, `tourne`, `flotte`, `orbite`, `balance`), réglages en propriétés de l'objet.
- Décor HD (`nature`) : pièces claires, instanciées et teintées par le jeu (essence, roche, plante) ; sol = tableau de textures (tuile par type de case, attribut `sol`), couleur RELATIVE multipliée par la teinte de la case.

- Couverture complète : chaque design du jeu (structures, 85 créatures, 48 apparences de héros) a son modèle HD ; un test échoue si un design est ajouté sans modèle. `modeles/catalogue.json` est la copie du catalogue lue par Blender : la régénérer quand un design change (test d'égalité).
- Êtres vivants : squelette + mouvements en DONNÉES sur l'objet `squelette` : `mouv` (repos), `marche` (selon la vitesse de déplacement), `assis` (cavalier), `selle`, `long` (longueur au sol), `fantome` (transparence). `hd.js:animated` les joue ; aucune animation glTF.
- Héros : un fichier par apparence ; les pièces de rang (`rang_2_5`… = rangs 2 à 5, `vol_*` = ailes) sont des objets séparés, affichés et teintés selon le rang.
- Monture HD courte : agrandie jusqu'à 1,5 case de long (`fitCreature`) ; l'échelle des modèles légers ne change pas.
- Aperçus (boutique, admin) : même modèle que le jeu, recadré à l'arrivée du modèle HD (`onSwap`).

## Pitfalls
- CSP de production : le décodeur Draco est la version JavaScript (le WebAssembly exigerait `wasm-unsafe-eval`) et les textures passent par `<img>` (`fetch(blob:)` est refusé par connect-src).
- Géométries et matériaux HD sont partagés entre copies (`userData.shared`) : `freeTree` ne les libère pas ; ne jamais modifier un matériau HD sans le cloner.
- Les scripts `modeles/*.py` ne s'exécutent que par `./aictl blender` (conteneur jetable, hôte), puis `python3 modeles/publier.py <dossier de sortie>`.
- Sans `./aictl` (serveur de production) : `modeles/atelier/` (Dockerfile Blender complet + mini `kit3d.py`) refait les héros à l'identique ; mode d'emploi en tête de `kit3d.py`. Une facette plus petite qu'un texel ressort noire à la cuisson : `raccorder` lui donne la couleur d'une voisine. La roue Python `bpy` n'a pas Draco (fichiers 4 fois plus lourds).
- Banc d'essai visuel : `npx vite build modeles/banc --outDir dist/banc` (jamais livré dans le jeu).
- Au plus deux Blender en même temps sur l'hôte ; `--part=i/n` partage le travail, `--manquants` reprend après une erreur (un modèle en échec arrête le script : lire la fin du journal).
