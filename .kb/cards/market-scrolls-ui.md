---
title: Hôtel de ville sans sorts : boutique de parchemins, vente de ressources au marché ; admin Sorts sans boutique
slug: market-scrolls-ui
status: done
updated: 2026-11-29
files:
  - src/components/Capital.jsx
  - src/lib/shopFilter.js
  - src/admin/SpellsTab.jsx
symbols:
  - src/lib/shopFilter.js:shopEntries
tests:
  - test/activationShop.test.js
---
## Purpose
Un sort s'apprend et ne se vend pas : l'interface ne propose que des objets (parchemins compris) et des ressources.

## Business rules
- Boutique : objets seulement (dont « Parchemin : <sort> »).
- Marché, « Mettre en vente » : objets du sac et ressources du sac (quantité ≤ celle du sac).
- Filtres : « Parchemins de sort », « Parchemins d'invocation », « Parchemins de structure », Objets, Ressources.
- Admin Sorts : plus d'option boutique (note : vendre le sort par son parchemin).

## Gotchas
- Les catégories viennent du serveur (`cat`).

## Tests
`test/activationShop.test.js`.
