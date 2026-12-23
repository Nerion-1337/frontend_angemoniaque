---
title: React + Redux base: store, app shell, API client, Vite config
slug: react-redux-base
status: done
updated: 2026-12-23
files:
  - src/main.jsx
  - src/store/index.js
  - src/App.jsx
  - src/lib/api.js
  - vite.config.js
symbols:
  - src/main.jsx:App
  - src/store/index.js:game
  - src/store/index.js:store
  - src/App.jsx:App
  - src/lib/api.js:api
  - vite.config.js:defineConfig
tests:
  - test/lib.test.js
---
## Purpose
Socle de la SPA : React 18 + Redux Toolkit, coquille `App.jsx` (connexion → choix du personnage → jeu, ou `#admin`), client API
unique, proxy `/api` vers le back.

## Business rules
- Logo et icônes dans `public/` (copiés tels quels à la racine) : `logo.svg` (source : « A » au dégradé du titre, auréole autour de la pointe, couronne fondue dans le A (même dégradé, sert de barre, pointes débordant des jambes), jambe droite finissant en queue de démon ; fond transparent + liseré sombre pour rester lisible sur onglet clair ou sombre) et `logo-1024.png` ; onglet = `favicon.svg` (variante simplifiée, lisible en 16 px) + `favicon.ico` (16/32/48) ; `apple-touch-icon.png` 180 (seul avec `icon-maskable-512.png` à garder un fond plein, iOS arrondit lui-même) ; `site.webmanifest` → `icon-192/512.png` + `icon-maskable-512.png` (motif dans la zone sûre 80 %). Liens dans `index.html` ; `test/brandIcons.test.js` vérifie qu'ils existent.
- Tout appel serveur passe par `lib/api.js` avec une URL RELATIVE `/api/...` (Nginx/Vite retirent le préfixe) ; jamais de `fetch` direct.
- Le jeton est gardé dans `localStorage.token` et envoyé en `Authorization: Bearer` ; au démarrage, `/auth/me` restaure la session (rôle admin compris), un échec efface le jeton.
- `api()` lève une erreur sur toute réponse non 2xx avec le message du back (affiché tel quel dans les toasts) ; pas de nouvelle tentative silencieuse.
- État partagé dans des slices déclarées dans `store/index.js` (`game`, `admin`) ; pas de `useState` pour de l'état partagé.
- Navigation : hash + état (`charId`) ; `#admin` est la seule route hash, réservée aux admins.
- `setPanel` bascule : renvoyer le panneau courant le ferme ; un toast s'efface seul après 3,5 s.
- App : tutoriel guidé (card tutorial-ui) affiché à l'entrée en jeu si GET /auth/me → tutorial (pas encore vu par le compte), ou sur l'événement ange:tutorial ; fermé → POST /auth/tutorial.

## Gotchas
- Les routes du back s'écrivent SANS `/api` (le préfixe est retiré par le proxy).
- Le front ne connaît du back que la surface `/api` : déployable derrière Nginx sans modification.

## Tests
`test/lib.test.js` (aides de jeu pures : terrain déterministe, `pathEnergy`, `stopAt`).
