---
title: Menu admin réorganisable (appui long puis glisser)
slug: admin-nav-order
status: done
updated: 2026-12-02
files:
  - src/admin/navOrder.js
  - src/admin/index.jsx
symbols:
  - src/admin/navOrder.js:orderKeys
  - src/admin/navOrder.js:moveKey
  - src/admin/navOrder.js:useNavOrder
tests:
  - test/navOrder.test.js
---
## Purpose
L'admin range les sections du menu dans l'ordre qui lui convient.

## Business rules
- Maintenir une entrée 350 ms l'attrape ; la glisser sur une autre la déplace ; relâcher enregistre. Un clic simple ouvre toujours la section ; le clic qui suit un déplacement est ignoré.
- Ordre retenu sur ce navigateur (localStorage `admin.navOrder`) ; section inconnue ignorée, nouvelle section ajoutée en fin ; bouton « Ordre par défaut » quand l'ordre est personnalisé.

## Gotchas
- `touch-action:pan-y` sur les boutons (défilement mobile) ; `none` pendant le glisser ; pas de menu contextuel sur appui long.

## Tests
`test/navOrder.test.js` ; E2E (glisser « Règles générales » sur « Joueurs », ordre conservé après rechargement).
