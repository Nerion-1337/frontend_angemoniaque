---
title: Onglets de niveaux (admin Objets, Sorts, Structures, Monstres) et boutons « Niveau n (XP) » en jeu
slug: entity-levels-ui
status: done
updated: 2026-12-09
files:
  - src/admin/LevelTabs.jsx
  - src/admin/levels.js
  - src/lib/entityLevels.js
  - src/admin/ItemsTab.jsx
  - src/admin/SpellsTab.jsx
  - src/admin/StructuresTab.jsx
  - src/admin/MonsterDetails.jsx
  - src/components/SidePanel.jsx
  - src/components/Panels.jsx
  - src/components/StructureModal.jsx
symbols:
  - src/admin/LevelTabs.jsx:LevelTabs
  - src/lib/entityLevels.js:canLevel
tests:
  - test/entityLevels.test.js
---
## Purpose
Interface des niveaux (back card `entity-levels`, migration 81).

## Business rules
- Admin : au-dessus de la fiche d'un objet, d'un sort, d'un TYPE de structure ou d'un TYPE de monstre, onglets « Niveau 1 … n · XP » ; cliquer ouvre la fiche de ce niveau dans le même formulaire ; « + Niveau n » copie le dernier niveau ; sur un niveau > 1 : coût en XP et « Retirer ce niveau » (le dernier).
- Jeu : bouton « Niveau n (XP) » (grisé si XP insuffisante) : objet choisi dans le sac (Inventaire), sort appris (Actions › Sorts, pastille « niv. n »), sa structure (fenêtre de structure), son invocation (panneau Invocations).

## Gotchas
- `src/lib/levels.js` = hauteurs du relief (autre sujet) ; les niveaux d'éléments sont dans `src/lib/entityLevels.js` et `src/admin/levels.js`.

## Tests
`test/entityLevels.test.js`.
