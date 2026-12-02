---
title: Signaler un problème (jeu) et modération des bugs ; liens du jeu dans les paramètres ; défilement des fenêtres
slug: bug-reports-ui
status: done
updated: 2026-12-02
files:
  - src/components/BugReport.jsx
  - src/components/BugThread.jsx
  - src/lib/compressImage.js
  - src/lib/api.js
  - src/components/ChatDock.jsx
  - src/components/ForumMod.jsx
  - src/components/Account.jsx
  - src/App.jsx
symbols:
  - src/lib/compressImage.js:fitSize
  - src/lib/compressImage.js:compressImage
  - src/lib/api.js:apiBlobUrl
tests:
  - test/compressImage.test.js
---
## Purpose
Le joueur signale un bug depuis le jeu et suit sa prise en charge ; l'équipe traite les bugs dans l'espace de modération.

## Business rules
- Barre du bas : bouton « Signaler » (triangle d'alerte) à droite de Paramètres, icône seule, libellé « Signaler » au survol comme les autres boutons ; pastille = réponses de l'équipe non lues (relue toutes les 2 min et à la fermeture de la fenêtre).
- Fenêtre : onglet « Signaler » (description 10..4000, jusqu'à 3 images, contexte joint automatiquement) et « Mes signalements » (statut Envoyé / Vu par l'équipe le… / Clos, réponses non lues, fil et réponse).
- Images : gardées telles quelles si JPEG / PNG / WebP ≤ 2 Mo ; sinon redessinées en JPEG (grand côté 1920 → 800, qualité 0,85 → 0,55) jusqu'à ≤ 2 Mo ; refusées sinon. Affichées via `apiBlobUrl` (une balise img ne peut pas porter le jeton).
- Modération (#forum/mod) : onglet « Bugs » pour mods et admins (ouverts / clos ; ouvrir = vu ; répondre ; clore / rouvrir) ; contexte du signalement visible par l'équipe.
- Paramètres, 3e onglet « Le jeu » : liens L'histoire du jeu, Annonces & forum, Mentions légales ; Modération pour l'équipe.
- Fenêtres : seul `.pbody` défile (l'en-tête reste au-dessus, les onglets collent en haut du contenu, jamais par-dessus le titre ou le bouton fermer).

## Gotchas
- Une image de bruit (pire cas) met ~9 s à compresser ; une vraie capture d'écran bien moins.
- 413 sans corps JSON (nginx) → message « Envoi trop volumineux pour le serveur ».

## Tests
`test/compressImage.test.js` ; E2E : capture de 15 Mo compressée à 1,5 Mo, envoi, modération (vu, réponse), fil côté joueur.
