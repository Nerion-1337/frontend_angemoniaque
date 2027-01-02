# Atelier graphique

Tout ce qui est dessiné pour le jeu se refait d'ici. Rien de ce dossier n'est livré au navigateur.

| Quoi | Données | Version légère | Version HD / image |
|---|---|---|---|
| Créatures | `src/lib/creatureCatalog.js`, `creatureCatalog2.js` | `src/three/creatures.js`, `creatures2.js`, `creatureDeco.js` | `creatures.py`, `creatures2.py` |
| Héros | `src/lib/heroLooks.js`, `heroLooks2.js` | `src/three/gear.js`, `gear2.js`, `gear3.js` | `heros.py`, `heros_lot4.py`, `heros_lot5.py`, `heros_lot6.py` (L’Ange de la Mort, avec `src/three/archange.js`) |
| Avatars, blasons | | | `images/avatars2.py`, `blasons2.py` (pièces : `pieces.py`, `kit.py`), `decharne.py`, `archange.py` |
| Portraits de créatures | | | `banc/portraits.mjs` → `public/icones/` |

1. Ajouter l'entrée au catalogue, puis `node modeles/catalogue.mjs`.
2. `docker build -t ange-blender modeles/atelier`, lancer le script (commande en tête d'`atelier/kit3d.py`, environ 20 s par créature et 45 s par héros), puis `python3 modeles/publier.py <sortie>`.
3. Nouvelle créature : construire le banc (`vite build modeles/banc`) et refaire son portrait avec `banc/portraits.mjs`.
4. Images : `python3 images/exporter2.py <dossier>`, `node images/webp2.mjs <dossier>` (Playwright), `python3 images/migration.py <dossier>/img.json` écrit le SQL. Les images animées sont des WebP (16 images, 1,8 s) : plus légers qu'un GIF, toutes les couleurs et la transparence. Exception : `archange.py`, en vrai GIF (`png.mjs` puis `gif.sh`), décor immobile pour tenir sous 300 Ko.

Les créatures du lot 2 ne sont jamais tirées au hasard pour un monstre sans design : les monstres existants gardent leur allure.
