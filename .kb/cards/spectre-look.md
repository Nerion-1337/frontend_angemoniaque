---
title: Apparences 3D du Spectre : soldat spectral, la Faucheuse, la Mort (divin), Lanternier, Roi Fantôme
slug: spectre-look
status: done
updated: 2026-12-29
files:
  - src/three/spectre.js
  - src/three/entities.js
  - src/lib/heroLooks.js
symbols:
  - src/three/spectre.js:spectreHero
tests:
  - test/shop.test.js
  - test/personLook.test.js
---
## Purpose
Silhouette 3D de la race Spectre (back : migrations 82-84) et ses apparences du catalogue.

## Business rules
- `body: 'spectre'` → `spectreHero` (three/spectre.js), pas le personnage commun : pas de jambes, robe en lambeaux qui flotte, capuche au visage d'ombre, yeux lumineux, mains osseuses (`skin`).
- `gear` (catalogue) : `soldier` (épaulières, épée spectrale) = `spectre` « Soldat spectral (origine) » ; `reaper` (grande faux) = `spectre_reaper` « La Faucheuse » ; `death` = `spectre_death` « La Mort (divin) » : ×1,18, couronne d'épines, faux lumineuse, aura violette, trois âmes en orbite, lumière.
- `lantern` = `spectre_lantern` « Lanternier des Âmes » : lanterne à la main droite (`lantern()` de three/gear.js, lumière chaude qui vacille) ; `king` = `spectre_king` « Roi Fantôme » : équipement du soldat, épée dorée, couronne d'or à gemme sur la capuche (payantes, migration 96).
- Lot 4 (2026-12-29) : `peste`, `feux`, `ancre` (three/gear2.js) = Médecin de la Peste, Dame blanche, Capitaine noyé.
- Le rang ajoute le métal des épaulières / ceinture et l'aura dès le rang 4, comme les autres races.
- Attribution par défaut (migration 84, infra) : race et rangs 1-2 → soldat, 3-4 → Faucheuse, 5 (Divin) → la Mort ; modifiable en admin (Races & Rangs) et vendable en boutique comme toute apparence.

## Tests
`test/shop.test.js` (clés uniques, corps connus, apparence d'origine par corps) ; vérifié à l'écran (trois Spectres aux rangs 1, 3, 5).
