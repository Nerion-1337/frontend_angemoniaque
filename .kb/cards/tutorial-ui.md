---
title: Tutoriel guidé du premier personnage (icônes, actions, passer, revoir)
slug: tutorial-ui
status: done
updated: 2026-12-23
files:
  - src/lib/tutorial.js
  - src/components/Tutorial.jsx
  - src/components/CharManager.jsx
  - src/App.jsx
  - src/components/Account.jsx
  - src/styles.css
symbols:
  - src/lib/tutorial.js:armTutorial
  - src/lib/tutorial.js:cardPos
  - src/lib/tutorial.js:STEPS
tests:
  - test/tutorial.test.js
---
## Purpose
À la première entrée en jeu après la création du PREMIER personnage d'un compte, un tutoriel en 10 étapes présente l'interface : chaque icône et les actions possibles. Il peut être passé à tout moment et revu depuis Paramètres › Le jeu.

## Business rules
- Armé seulement si le compte n'avait aucun personnage au moment de la création (`armTutorial(list.length)`, liste non chargée = pas armé) ; état dans localStorage `ange.tutorial` : `pending` → `done` (passer, Échap ou terminer).
- App relit l'indicateur à l'entrée en jeu (changement de `charId`) : App est monté bien avant la création du personnage.
- « Revoir » (Account, onglet Le jeu) émet l'événement `ange:tutorial` ; App ferme le panneau ouvert et rouvre le tutoriel.
- Étapes (STEPS) : bienvenue, roue de déplacement, centre de la roue (panneau Actions : combat, sorts, récolte, construire, interactions), menu principal (Pactes, Invocations, Guilde, Carte), caractéristiques (légende des icônes de StatsDock), position, boussole, carte 3D, barre d'accès (Messages, Classement, Paramètres, Signaler), fin.
- Chaque étape vise un sélecteur CSS de l'interface (`.wheel`, `.wheel .core`, `.mainnav`, `.sd-me .dockbtn`, `.sd-place .dockbtn`, `.compass`, `.dockbar`) ; cible absente : carte centrée sans projecteur.
- Placement (cardPos) : dessous (cible en haut) ou dessus, sinon à droite, sinon à gauche ; jamais sur la cible quand une place existe.
- Clavier : → / Entrée suivant, ← précédent, Échap passer.

## Pitfalls
- Renommer une classe ciblée (wheel, mainnav, statsdock, dockbar, compass) éteint le projecteur de l'étape : mettre STEPS à jour.
- Textes des légendes = règles de jeu résumées (énergie par terrain, régénération horaire…) : à revoir si ces règles changent.
- Indicateur par navigateur (pas côté serveur) : un premier personnage créé sur un appareil ne montre pas le tutoriel sur un autre.

## Tests
- test/tutorial.test.js : armement (premier personnage seulement), complétude des étapes, placement de la carte.
- Vérifié en navigateur (bureau 1440×900 et mobile 390×844) : 10 étapes, projecteur sur chaque cible, « Revoir », aucune erreur JS.
