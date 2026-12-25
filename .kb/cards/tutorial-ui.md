---
title: Tutoriel guidé du premier personnage (icônes, actions, passer, revoir)
slug: tutorial-ui
status: done
updated: 2026-12-24
files:
  - src/lib/tutorial.js
  - src/components/Tutorial.jsx
  - src/App.jsx
  - src/components/Account.jsx
  - src/styles.css
  - src/three/scene.js
symbols:
  - src/lib/tutorial.js:cardPos
  - src/lib/tutorial.js:STEPS
  - src/lib/tutorial.js:capitalOf
tests:
  - test/tutorial.test.js
---
## Purpose
À la première entrée en jeu après la création du PREMIER personnage d'un compte, un tutoriel en 13 étapes présente l'interface : chaque icône et les actions possibles. Il peut être passé à tout moment et revu depuis Paramètres › Le jeu.

## Business rules
- Suivi par COMPTE sur le serveur (back card account-settings, migration 92) : à l'entrée en jeu (changement de `charId`), App lit GET /auth/me → `tutorial` ; vrai = tutoriel montré. Passer, Échap ou terminer → POST /auth/tutorial : il ne revient sur aucun appareil.
- Comptes existants ayant déjà un personnage : marqués vus par la migration ; un nouveau compte le voit à l'entrée en jeu de son premier personnage.
- « Revoir » (Account, onglet Le jeu) émet l'événement `ange:tutorial` ; App ferme le panneau ouvert et rouvre le tutoriel.
- Étapes (STEPS) : bienvenue, roue de déplacement, centre de la roue (panneau Actions : combat, sorts, récolte, construire, interactions), menu principal (Pactes, Invocations, Guilde, Carte), caractéristiques (légende des icônes de StatsDock), position, boussole, panneau de droite (changer d'avatar, apparence, inventaire, parchemin d'historique, personnages), inventaire et progression (équipement & sac, verrou 12 h, sac à dos, amélioration par l'XP, rang), capitale de la race (Boutique, Carte des ressources, Marché, Coffre ; 0 énergie), carte 3D, barre d'accès (Messages, Classement, Paramètres, Signaler), fin.
- Chaque étape vise un sélecteur CSS de l'interface (`.wheel`, `.wheel .core`, `.mainnav`, `.sd-me .dockbtn`, `.sd-place .dockbtn`, `.compass`, `aside.portrait`, `aside.portrait .tools`, `.dockbar`) ; cible absente : carte centrée sans projecteur.
- Étape `spot: 'capital'` : capitale de la race du personnage parmi les entités visibles (capitalOf ; sinon la première capitale visible) ; sa position à l'écran vient de la scène 3D par l'événement `ange:project` (case + hauteur → detail.at), relue toutes les 500 ms ; pied hors écran ou capitale non visible : carte centrée.
- Placement (cardPos) : dessous (cible en haut) ou dessus, sinon à droite, sinon à gauche ; jamais sur la cible quand une place existe.
- Clavier : → / Entrée suivant, ← précédent, Échap passer.

## Pitfalls
- Renommer une classe ciblée (wheel, mainnav, statsdock, dockbar, compass, portrait, tools) éteint le projecteur de l'étape : mettre STEPS à jour.
- Textes des légendes = règles de jeu résumées (énergie par terrain, régénération horaire…) : à revoir si ces règles changent.
- « Revoir » ne touche pas au serveur (le tutoriel est déjà marqué vu).

## Tests
- test/tutorial.test.js : complétude des étapes, placement de la carte ; back test/integration/tutorial.test.ts : état par compte.
- Vérifié en navigateur (bureau 1440×900 et mobile 390×844) : 13 étapes (capitale mise en lumière sur bureau, carte centrée quand elle est hors écran), projecteur sur chaque cible, « Revoir », aucune erreur JS ; terminé sur un navigateur, absent sur un autre.
