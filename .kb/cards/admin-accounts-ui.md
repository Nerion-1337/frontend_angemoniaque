---
title: Admin › Joueurs › Comptes : email, blocage, tutoriel, connexions (IP partagées), actions
slug: admin-accounts-ui
status: done
updated: 2026-12-24
files:
  - src/admin/AccountCard.jsx
  - src/admin/accounts.js
  - src/admin/PlayersTab.jsx
  - src/styles.css
symbols:
  - src/admin/accounts.js:mailState
  - src/admin/accounts.js:tutoState
  - src/admin/accounts.js:placeOf
  - src/admin/accounts.js:flag
tests:
  - test/adminAccounts.test.js
---
## Purpose
Gérer un compte joueur depuis l'admin (back card account-admin).

## Business rules
- Liste des comptes : colonne État (pastilles vérifié / activation en attente / non vérifié, bloqué, IP partagée) ; ligne d'un compte qui partage une IP publique avec un autre compte mise en valeur (fond et liseré rouges) ; case « IP partagée avec un autre compte » = filtre `shared=1`.
- Compte ouvert : carte AccountCard au-dessus de ses personnages : état de l'email (date de vérification, ou lien envoyé le … valable jusqu'au …, ou lien expiré), état du compte (actif / bloqué depuis …).
- Actions : « Valider l'email » et « Renvoyer le lien d'activation » (email non vérifié seulement), « Envoyer un lien de mot de passe », « Bloquer le compte » (confirmation) / « Débloquer » ; pas de blocage proposé pour un administrateur.
- Tutoriel : « Tutoriel suivi le … » ou « Tutoriel pas encore vu » ; « Relancer le tutoriel » (si suivi) → POST tutorial : il se rouvre à la prochaine entrée en jeu.
- Connexions (Logins, GET /admin/accounts/{id}/logins) : appareil + système (icône ordinateur / téléphone / tablette), navigateur, IP (pastille « partagée »), localisation (drapeau + ville, pays ; « réseau local » ; « inconnue »), dernière et première fois, nombre de sessions, autres comptes sur cette IP (boutons qui ouvrent ce compte). User-agent complet au survol. Mention obligatoire « IP Geolocation by DB-IP » (licence CC BY).
- Après chaque action, le compte est relu (openAccount : /admin/accounts?q=email).

## Tests
- test/adminAccounts.test.js (mailState, flag, placeOf, tutoState) ; vérifié en navigateur : attente → validé → bloqué, connexion refusée ; liste et filtre IP partagée, connexions, ouverture de l'autre compte, relance du tutoriel.
