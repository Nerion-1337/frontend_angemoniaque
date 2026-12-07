---
title: Admin Monstres : IA (valeurs générales) et comportement par type
slug: monster-ai-ui
status: done
updated: 2026-12-07
files:
  - src/admin/MonsterAi.jsx
  - src/admin/monsterAi.js
  - src/admin/MonsterDetails.jsx
  - src/admin/entityFields.js
  - src/admin/monsterDetails.js
symbols:
  - src/admin/monsterAi.js:aiBody
  - src/admin/monsterAi.js:aiTypeValue
tests:
  - test/monsterAi.test.js
---
## Purpose
Réglage de l'IA des monstres (back card `monster-ai`, migration 74) dans la section admin Monstres.

## Business rules
- Panneau repliable en tête de la section : activation, cadence (s), zones d'aggro / combat / fuite (cases), seuil de fuite (%) ; `PUT /admin/content/monster-ai` ; combat forcé ≥ aggro (`aiBody`).
- Type de monstre, groupe « Comportement (IA) » : 4 champs `optnum` ; vide = null = valeur générale (affichée en placeholder) ; `aiTypeValue` borne les entiers.

- Type, groupe « Rareté et déplacement » : case « Insensible aux dégâts des cases » (`ground_immune`, migration 76).

## Tests
`test/monsterAi.test.js` (corps général, champ vide → null, champs et groupe présents).
