---
title: Fiche « Plus d'informations » (joueur, monstre, invocation, structure, case libre) et contour des zones de structures sur la carte
slug: map-info-ui
status: done
updated: 2026-12-04
files:
  - src/components/SidePanel.jsx
  - src/components/TopBar.jsx
  - src/lib/hourly.js
  - src/components/Ranking.jsx
  - src/components/Forum.jsx
  - src/components/TileCard.jsx
  - src/components/Identity.jsx
  - src/three/scene.js
  - src/lib/zoneOutline.js
symbols:
  - src/lib/zoneOutline.js:zoneEdges
tests:
  - test/hourly.test.js
  - test/zoneOutline.test.js
---
## Purpose
Informer le joueur sur ce qu'il voit : état, équipement, à qui appartient une entité, sa race, son rang et sa guilde ; zones d'action des structures.

## Business rules
- Attaque : grisée avec la raison quand le corps à corps est impossible depuis une hauteur (`melee_blocked` de l'aperçu), fiche de case et panneau Combat.
- Avatars partout : classement (toujours une image : celle du joueur, sinon l'avatar de sa race, agrandissable) et forum (auteur : avatar devant le nom ; compte sans personnage « Voyageur # » : aucun).
- (2026-12-04) Plus de points de vie des structures dans la carte de case. Fiche : avatar du joueur (image, défaut de la race, dessiné), bouclier (« Bouclier : Intact… », couleur) à côté de l'état. Identité : petit avatar. Carte 3D : halo bleu translucide autour d'une entité à bouclier (opacité selon son énergie) ; occupant d'une structure occupable affiché à son sommet.
- Interaction : capitale de guilde proposée aux membres de sa guilde (`building_guild`).
- Fiche : joueur (identité, état, équipement visible) ; monstre (rang, état, PV / armure, équipement, personnage lié ou « sauvage ») ; invocation (état, maître, équipement) ; structure (rareté, état sauf invulnérable, armures, zones, propriétaire ou « sans propriétaire ») ; case libre (ressource et quantité : gisement stock / max, régénération, par récolte ; ressource du terrain : illimitée, 1 par récolte).
- `Identity` : pseudo et race à la couleur de la race, `RankBadge` (chevrons = palier jusqu'à 5, éclat croissant avec le palier), guilde cliquable (GuildName).
- Interagir avec une structure : proposé seulement à son propriétaire (ou si elle n'en a pas).
- Carte 3D : contour de la zone d'action (`zone`) de chaque structure à sorts liés, trait à la couleur de la race du propriétaire (doré sinon), à hauteur du sol, redessiné quand les structures visibles changent.

## Tests
`test/zoneOutline.test.js` ; serveur : `back/test/integration/mapDetails.test.ts`.
- (2026-12-04) RankBadge : nom du rang puis étoiles (★ × palier, 5 max), plus de « palier N » ; guilde : lien seul (sans « Guilde : »), même taille que le pseudo, absent sans guilde. Barre du haut : infobulles XP / or avec le gain par heure (lib/hourly.js) ; inventaire : or + gain/h (sac), XP/h à côté du rang (Amélioration). Classement : cellules centrées verticalement.
