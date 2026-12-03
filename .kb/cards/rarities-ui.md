---
title: Raretés réglables : éditeur (Règles générales) et application en jeu
slug: rarities-ui
status: done
updated: 2026-12-03
files:
  - src/lib/rarities.js
  - src/admin/Rarities.jsx
  - src/admin/raritiesEdit.js
  - src/admin/RulesTab.jsx
  - src/admin/rarity.js
  - src/components/Rarity.jsx
  - src/lib/shopFilter.js
symbols:
  - src/lib/rarities.js:applyRarities
  - src/lib/rarities.js:rarKey
  - src/admin/raritiesEdit.js:newKey
tests:
  - test/rarities.test.js
  - test/itemSpellRarity.test.js
---
## Purpose
Ajouter, renommer, recolorer, réordonner, supprimer les raretés ; leur couleur s'applique partout.

## Business rules
- `lib/rarities.js` : `RARITIES`, `RARITY_LABEL`, `RARITY_COLOR` sont des objets PARTAGÉS mis à jour sur place (`applyRarities`) au démarrage (`loadRarities` dans main.jsx) et après un enregistrement admin ; tout le jeu et l'admin les importent (Rarity.jsx, admin/rarity.js et shopFilter.js les réexportent).
- Feuille `#rarity-colors` : `.rar-<clé>{--rc}` (pastilles, liserés, cartes) et `.admin .rar.<clé>` ; clé et couleur validées.
- `rarKey` : clé connue, ou libellé ancien (« Épique ») → sa clé ; sinon commun.
- Éditeur : clé tirée du libellé à l'ajout puis figée ; Commun et Divin non supprimables ; confirmation avant d'enregistrer une suppression (éléments repassés en Commun).

## Tests
`test/rarities.test.js`, `test/itemSpellRarity.test.js`.
