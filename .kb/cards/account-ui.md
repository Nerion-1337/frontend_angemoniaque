---
title: Compte : onglets Personnages / Compte (écran de choix et paramètres du jeu) ; admin Joueurs : onglet Comptes
slug: account-ui
status: done
updated: 2026-12-23
files:
  - src/components/GameLinks.jsx
  - src/components/CharManager.jsx
  - src/components/AccountSettings.jsx
  - src/components/CharCard.jsx
  - src/components/Login.jsx
  - src/components/Account.jsx
  - src/admin/PlayersTab.jsx
symbols:
  -
tests:
  - test/raceRules.test.js
  - test/adminEffects.test.js
---
## Purpose
Gérer personnages et compte au même endroit, avant et pendant le jeu ; l'admin retrouve les comptes sans personnage.

## Business rules
- (migration 71) Plus de place : « Acheter une place de personnage · prix » (Stripe) si le serveur en vend une (`slots.next`).
- (2026-12-04) Écran de choix, onglet Mon compte : bouton « Se déconnecter » identique à celui des paramètres du jeu (section Session, bouton rouge pleine largeur).
- (2026-12-04) « Se déconnecter » seulement dans l'onglet Compte (paramètres du jeu et écran de choix). L'écran de choix a aussi l'onglet « Le jeu » (`GameLinks` : histoire, forum, mentions légales, modération, espace admin) ; les liens du bas sont retirés.
- `CharManager` (partagé) : liste (CharCard : jouer, évoluer, supprimer), création (races fournies par le serveur), erreurs.
- Écran après connexion : onglets « Personnages » / « Mon compte » (onglet retenu), lien admin, déconnexion.
- Paramètres du jeu : onglets « Personnages » (personnage actif en tête, CharManager ; l'actif marqué « En jeu », non supprimable ; son évolution recharge la fiche) / « Compte » / « Le jeu » (histoire, forum, mentions légales, modération pour l’équipe ; bloc Administration pour l’admin, dans cet onglet seulement) ; puis session.
- `AccountSettings` : e-mail, mode de connexion ; mot de passe (actuel, nouveau avec jauge, confirmation) seulement si le compte en a un ; sinon note Google.
- Admin Joueurs : onglets « Personnages » (inchangé) et « Comptes » (tous, même sans personnage) ; un compte cliqué → ses personnages seulement (fiche éditable), retour aux comptes.
- Onglet Le jeu (en jeu) : ligne « Tutoriel › Revoir » (événement ange:tutorial, card tutorial-ui) ; « Revoir » rejoue le tutoriel sans changer l'état serveur.
- Admin Joueurs › Comptes : état email / blocage et actions du compte (card admin-accounts-ui).

## Gotchas
- Champ pseudo : classe `pseudofield` (la classe `.pseudo` existe déjà : nom affiché en serif) ; borne PSEUDO_MAX = 20 comme le serveur, compteur affiché.
- Onglets `.gtabs` aussi stylés dans `.auth` (écran de choix), non collants.

## Tests
`test/raceRules.test.js` (création pilotée par le serveur), `test/adminEffects.test.js` ; E2E (écrans).
