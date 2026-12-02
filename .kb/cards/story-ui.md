---
title: L'histoire du jeu (#histoire) à jour des mécaniques
slug: story-ui
status: done
updated: 2026-12-02
files:
  - src/components/Story.jsx
symbols:
  - src/components/Story.jsx:CHAPTERS
tests:
  - test/story.test.js
---
## Purpose
Chronique publique du jeu ; chaque chapitre rappelle en une ligne ce que le récit signifie en jeu.

## Business rules
- À mettre à jour à chaque mécanique visible des joueurs. État du 2026-12-02 : races par évolution (Néphilim), capitale (parchemins de sort, marché objets/parchemins/ressources, coffre et or protégé), structures (paix, sans construction, activation, régénération, réparation), pactes de Demi-Dieu, chapitre XIV « Les Portes et le Royaume des Morts » (activation, alliances, portes détruites, mort et Porte des Âmes), XP totale.

## Tests
`test/story.test.js` (chapitres uniques, chapitre des Portes, ligne « en jeu ») ; E2E : liste des chapitres.
