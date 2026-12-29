---
title: Enregistrement unique de l'admin (une seule barre « Enregistrer », seuls les blocs modifiés partent)
slug: admin-save-all
status: done
updated: 2026-12-29
files:
  - src/admin/saveAll.js
  - src/admin/saveHook.js
  - src/admin/SaveBar.jsx
  - src/admin/crud.js
symbols:
  - src/admin/saveAll.js:createStore
  - src/admin/saveAll.js:norm
  - src/admin/saveAll.js:changed
  - src/admin/saveHook.js:useDraft
  - src/admin/saveHook.js:useSave
  - src/admin/saveHook.js:leave
tests:
  - test/saveAll.test.js
---
## Purpose
Un seul bouton « Enregistrer » pour tout l'écran admin (demande du 2026-12-29) : il repère ce qui a changé et n'envoie que cela.

## Business rules
- Chaque bloc modifiable garde son brouillon (`useDraft`) et s'inscrit (`useSave(libellé, { dirty, send, check, after, group, reset, scope })`). La barre du bas liste les blocs modifiés ; Ctrl+S ; « Annuler » remet tout.
- `check` de tous les blocs d'abord (texte = refus, false = annulé sans message) : si un seul refuse, RIEN ne part. Puis `send` un par un ; `after` (relecture) une fois par `group`, seulement quand tout est passé. Un bloc refusé par le serveur garde sa saisie et reste « modifié ».
- `send` doit appeler `keep()` ou `load(réponse)` ; il lève une erreur au lieu d'afficher un message.
- Tableaux (pactes, améliorations, plafonds) : seules les lignes modifiées partent. Monstres et structures posées : seuls les champs modifiés (les PV d'un monstre en combat ne sont pas remis à la valeur affichée). Champ de quantité max vidé = plafond retiré.
- Quitter une fiche, un onglet ou une section avec des modifications : confirmation (`leave(scope)`, scopes hiérarchiques `monster` › `monster/inst`) ; fermer la page aussi.
- Restent immédiats, avec leur propre bouton : créer, supprimer, ajouter / retirer (butin, capacités, sorts liés, objets d'un joueur), déplacer, téléporter, image d'avatar de race. Ils ne font pas perdre la saisie en cours.

## Gotchas
- Nouveau formulaire admin : pas de bouton « Enregistrer » propre (un test le refuse), passer par `useSave` ; appeler `useSave` avant tout `return` anticipé.
- Le forum (`ForumAdmin.jsx`) s'affiche dans le jeu, hors de l'admin : il garde ses boutons.
- `norm` : « 5 » = 5, vide = absent ; un tableau d'ensemble (cases cochées) est à trier pour qu'un aller-retour ne compte pas.

## Tests
`test/saveAll.test.js` ; vérifié à l'écran sur chaque section.
