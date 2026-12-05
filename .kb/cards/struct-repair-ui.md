---
title: Admin structures : régénération et réparation ; fenêtre de structure : points et bouton Réparer
slug: struct-repair-ui
status: done
updated: 2026-12-05
files:
  - src/admin/BuildingExtras.jsx
  - src/admin/building.js
  - src/admin/entityFields.js
  - src/components/StructureModal.jsx
symbols:
  - src/admin/building.js:buildingBody
tests:
  - test/building.test.js
---
## Purpose
Régler en admin la régénération et les ressources de réparation ; le joueur voit les points de structure et répare.

## Business rules
- (2026-12-04) Fenêtre de structure : une jauge par bouclier (énergie / max, régénération ou « sans régénération », temps restant ou « sans fin »), seulement pour qui peut interagir.
- Admin : champ « Régénération (points / h) » ; « Réparation par les joueurs » = combinaisons au choix (chacune ressource → quantité d'une réparation totale, éditeur `ResQty`).
- `buildingBody` envoie `repair` = tableau (entiers ≥ 1, combinaisons vides retirées) ; `buildingDraft` reprend un ancien objet comme 1re combinaison.
- Fenêtre : « Structure hp / max · +N/h » et jauge (sauf invulnérable) ; si réparable et abîmée : une ligne par combinaison (coût au prorata, manque en rouge, bouton Réparer).
- La ligne « Activée / Non activée » ne s'affiche que pour une structure activable.

## Gotchas
- Dans `.bldextras`, `.note` est en flex : pas de `<b>` dans la note (il se met en colonne).

## Tests
`test/building.test.js`.
- (2026-12-04) Réparation partielle : note « +N / manquants points pour … » quand les ressources ne suffisent pas pour tout ; toast selon `partial`.
