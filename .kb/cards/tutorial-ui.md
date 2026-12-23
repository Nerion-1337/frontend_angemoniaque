---
title: Tutoriel guidé du premier personnage (icônes, actions, passer, revoir)
slug: tutorial-ui
status: done
updated: 2026-12-23
files:
  - src/lib/tutorial.js
  - src/components/Tutorial.jsx
  - src/App.jsx
  - src/components/Account.jsx
  - src/styles.css
symbols:
  - src/lib/tutorial.js:cardPos
  - src/lib/tutorial.js:STEPS
tests:
  - test/tutorial.test.js
---
## Purpose
À la première entrée en jeu après la création du PREMIER personnage d'un compte, un tutoriel en 10 étapes présente l'interface : chaque icône et les actions possibles. Il peut être passé à tout moment et revu depuis Paramètres › Le jeu.

## Business rules
- Suivi par COMPTE sur le serveur (back card account-settings, migration 92) : à l'entrée en jeu (changement de `charId`), App lit GET /auth/me → `tutorial` ; vrai = tutoriel montré. Passer, Échap ou terminer → POST /auth/tutorial : il ne revient sur aucun appareil.
- Comptes existants ayant déjà un personnage : marqués vus par la migration ; un nouveau compte le voit à l'entrée en jeu de son premier personnage.
- « Revoir » (Account, onglet Le jeu) émet l'événement `ange:tutorial` ; App ferme le panneau ouvert et rouvre le tutoriel.
- Étapes (STEPS) : bienvenue, roue de déplacement, centre de la roue (panneau Actions : combat, sorts, récolte, construire, interactions), menu principal (Pactes, Invocations, Guilde, Carte), caractéristiques (légende des icônes de StatsDock), position, boussole, carte 3D, barre d'accès (Messages, Classement, Paramètres, Signaler), fin.
- Chaque étape vise un sélecteur CSS de l'interface (`.wheel`, `.wheel .core`, `.mainnav`, `.sd-me .dockbtn`, `.sd-place .dockbtn`, `.compass`, `.dockbar`) ; cible absente : carte centrée sans projecteur.
- Placement (cardPos) : dessous (cible en haut) ou dessus, sinon à droite, sinon à gauche ; jamais sur la cible quand une place existe.
- Clavier : → / Entrée suivant, ← précédent, Échap passer.

## Pitfalls
- Renommer une classe ciblée (wheel, mainnav, statsdock, dockbar, compass) éteint le projecteur de l'étape : mettre STEPS à jour.
- Textes des légendes = règles de jeu résumées (énergie par terrain, régénération horaire…) : à revoir si ces règles changent.
- « Revoir » ne touche pas au serveur (le tutoriel est déjà marqué vu).

## Tests
- test/tutorial.test.js : complétude des étapes, placement de la carte ; back test/integration/tutorial.test.ts : état par compte.
- Vérifié en navigateur (bureau 1440×900 et mobile 390×844) : 10 étapes, projecteur sur chaque cible, « Revoir », aucune erreur JS ; terminé sur un navigateur, absent sur un autre.
