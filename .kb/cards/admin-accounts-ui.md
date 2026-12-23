---
title: Admin › Joueurs › Comptes : état de l'email et du compte, actions (valider, liens, bloquer)
slug: admin-accounts-ui
status: done
updated: 2026-12-23
files:
  - src/admin/AccountCard.jsx
  - src/admin/accounts.js
  - src/admin/PlayersTab.jsx
  - src/styles.css
symbols:
  - src/admin/accounts.js:mailState
tests:
  - test/adminAccounts.test.js
---
## Purpose
Gérer un compte joueur depuis l'admin (back card account-admin).

## Business rules
- Liste des comptes : colonne État (pastilles vérifié / activation en attente / non vérifié, et bloqué).
- Compte ouvert : carte AccountCard au-dessus de ses personnages : état de l'email (date de vérification, ou lien envoyé le … valable jusqu'au …, ou lien expiré), état du compte (actif / bloqué depuis …).
- Actions : « Valider l'email » et « Renvoyer le lien d'activation » (email non vérifié seulement), « Envoyer un lien de mot de passe », « Bloquer le compte » (confirmation) / « Débloquer » ; pas de blocage proposé pour un administrateur.
- Après chaque action, le compte est relu (/admin/accounts?q=email).

## Tests
- test/adminAccounts.test.js (mailState) ; vérifié en navigateur : attente → validé → bloqué, connexion refusée.
