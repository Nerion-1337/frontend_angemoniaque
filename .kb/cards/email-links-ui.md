---
title: Écrans des liens reçus par email et mot de passe oublié
slug: email-links-ui
status: done
updated: 2026-12-16
files:
  - src/components/AuthLink.jsx
  - src/lib/authLink.js
  - src/components/Login.jsx
  - src/App.jsx
symbols:
  - src/lib/authLink.js:authLink
tests:
  - test/authLink.test.js
---
## Purpose
Activation du compte et choix d'un nouveau mot de passe depuis les liens envoyés par le back (card email-verification).

## Business rules
- #verify/<jeton> : POST /auth/verify puis connexion directe ; #reset/<jeton> : formulaire nouveau mot de passe (jauge et critères de PasswordMeter), sessions fermées côté serveur → reconnexion. Traités dans App avant l'écran de connexion.
- Connexion : lien « Mot de passe oublié ? » (POST /auth/forgot, message identique que le compte existe ou non) ; après inscription { verify: true } : message « ouvrez le lien » ; erreur « Email non vérifié… » : bouton « Renvoyer le lien d'activation ».

## Pitfalls
- lib/authLink.js reste pur (sans api.js, qui lit localStorage au chargement) pour être testé sous Node.
