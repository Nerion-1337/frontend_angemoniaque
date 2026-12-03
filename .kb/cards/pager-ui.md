---
title: Pagination commune (composant Pager) appliquée partout
slug: pager-ui
status: done
updated: 2026-12-02
files:
  - src/components/Pager.jsx
  - src/components/Guild.jsx
  - src/components/Forum.jsx
  - src/components/Ranking.jsx
  - src/admin/PlayersTab.jsx
  - src/admin/Pick.jsx
symbols:
  - src/components/Pager.jsx:pagesOf
  - src/components/Pager.jsx:clampPage
tests:
  - test/pager.test.js
---
## Purpose
Une seule pagination dans tout le front : « ‹ [page] / total › ».

## Business rules
- `<Pager page pages onPage label small?>` : flèches précédente / suivante, champ de la page actuelle modifiable (Entrée ou perte du focus ; borné à 1..total ; saisie vide ou invalide ignorée), total ; rien s'il n'y a qu'une page.
- `pagesOf(total, size)` pour les listes paginées côté client (guilde : postulants, membres, catégories, sujets, messages).
- Utilisé par : guilde (5 listes), forum (catégorie, sujet ; la page va dans l'adresse #forum/…/N), classement, admin Joueurs (personnages, comptes), listes déroulantes Pick (version `small`).
- Anciennes versions supprimées : PageNav (guilde), pager() de lib/forum.js, pageWindow (admin), pieds .pickpg, classes .pagenav / .fo-pages / .admin .pager.

## Gotchas
- Élément racine `div role="navigation"` (pas `nav`) : en admin, `.admin.shell nav` est mis en colonne.

## Tests
`test/pager.test.js` (bornes + présence partout, anciennes versions absentes), `test/guild.test.js`.
