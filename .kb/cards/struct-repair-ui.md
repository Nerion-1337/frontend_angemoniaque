---
title: Admin structures : régénération et réparation ; fenêtre de structure : points et bouton Réparer
slug: struct-repair-ui
status: done
updated: 2026-11-29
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
- Admin : champ « Régénération (points / h) » ; liste « Réparation par les joueurs » (ressource → quantité pour une réparation totale), même éditeur que la production (`ResQty`).
- `buildingBody` envoie `repair` en entiers ≥ 1 ; `buildingDraft` le reprend de la fiche.
- Fenêtre : « Structure hp / max · +N/h » et jauge (sauf invulnérable) ; si réparable et abîmée : coût au prorata, manque en rouge, bouton Réparer.
- La ligne « Activée / Non activée » ne s'affiche que pour une structure activable.

## Gotchas
- Dans `.bldextras`, `.note` est en flex : pas de `<b>` dans la note (il se met en colonne).

## Tests
`test/building.test.js`.
