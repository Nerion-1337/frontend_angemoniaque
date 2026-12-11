---
title: Admin Monstres : IA (valeurs générales) et comportement par type
slug: monster-ai-ui
status: done
updated: 2026-12-11
files:
  - src/admin/MonsterParts.jsx
  - src/admin/MonsterAi.jsx
  - src/admin/monsterAi.js
  - src/admin/MonsterDetails.jsx
  - src/admin/entityFields.js
  - src/admin/monsterDetails.js
  - src/components/Panels.jsx
symbols:
  - src/admin/monsterAi.js:aiBody
  - src/admin/monsterAi.js:aiTypeValue
tests:
  - test/monsterAi.test.js
---
## Purpose
Réglage de l'IA des monstres (back card `monster-ai`, migration 74) dans la section admin Monstres.

## Business rules
- `instAiBody` : `mode` 'learned' | 'berserker' (migration 87), sinon 'rules' ; `berserkWhen` = `berserkBody` (conditions sans référence retirées, min ≥ 1, objet / sort → id) ; éditeur `BerserkWhen` (MonsterParts.jsx), masqué quand le mode est déjà berserker.
- `instAiBody` envoie aussi `mode` : 'learned' (IA apprise, migration 85) ou 'rules' (toute autre valeur) ; sélecteur dans `MonsterDetails.jsx` (InstAi).
- Panneau repliable en tête de la section : cadence de combat (s), zones d'aggro / combat / fuite (cases), seuil de fuite (%) par défaut ; `PUT /admin/content/monster-ai` ; combat forcé ≥ aggro (`aiBody`).
- Onglet « Sur les cartes », monstre sélectionné : « IA et point d'ancrage » (`InstAi`) — IA attribuée, ancrage x/y (bouton : case choisie sur la mini-carte), zones propres (vide = type) ; `PUT /admin/bestiary/ai/{id}` (`instAiBody`). Colonne « IA (ancrage) » dans la liste.
- Type de monstre, groupe « Comportement (IA) » : 4 champs `optnum` ; vide = null = valeur générale (affichée en placeholder) ; `aiTypeValue` borne les entiers.

- Type, groupe « Rareté et déplacement » : case « Insensible aux dégâts des cases » (`ground_immune`, migration 76).

- (2026-12-08) Type : `air_toggle_cost` (énergie pour décoller / se poser) ; libellé des modes d'attaque = cavalier. Monstre posé : case « En vol » si le type combine le vol (`canToggleAir`).
- Jeu, panneau Invocations : bouton « Décoller / Se poser » (`POST /summons/{id}/air`) et état « en vol / au sol » pour un type combiné.

## Tests
`test/monsterAi.test.js` (corps général, champ vide → null, champs et groupe présents).
