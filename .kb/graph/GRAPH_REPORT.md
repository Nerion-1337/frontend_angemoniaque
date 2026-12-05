# Graph Report - front  (2026-12-05)

## Corpus Check
- 213 files · ~135,152 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 1087 nodes · 3761 edges · 36 communities (35 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 27 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `477e097c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- StructuresTab.jsx
- Guild.jsx
- Forum.jsx
- vitest
- api.js
- react
- MonsterDetails.jsx
- creatures.js
- Panels.jsx
- SidePanel.jsx
- Shop.jsx
- Empty
- api
- SpellsTab.jsx
- with
- terrain.js
- relief.js
- ResourcesTab.jsx
- MapLegend.jsx
- Capital.jsx
- TopBar.jsx
- Appearance.jsx
- entities.js
- scene.js
- package.json
- StructureLook.jsx
- world2.js
- Modal
- terrain
- structures.js
- rarities.js
- ScrollsTab.jsx
- Rarities.jsx
- TilesTab.jsx
- AGENTS.md — ia_agent / front

## God Nodes (most connected - your core abstractions)
1. `api()` - 149 edges
2. `react` - 70 edges
3. `vitest` - 62 edges
4. `lucide-react` - 54 edges
5. `Empty()` - 48 edges
6. `react-redux` - 45 edges
7. `terrain()` - 34 edges
8. `Pick()` - 33 edges
9. `confirmDel()` - 31 edges
10. `Ad` - 29 edges

## Surprising Connections (you probably didn't know these)
- `find()` --calls--> `terrain()`  [EXTRACTED]
  test/lib.test.js → src/lib/terrain.js
- `stepInto()` --calls--> `pathEnergy()`  [EXTRACTED]
  test/lib.test.js → src/lib/energy.js
- `make()` --calls--> `person()`  [EXTRACTED]
  src/admin/HeroLook.jsx → src/three/entities.js
- `ResourcesTab()` --indirect_call--> `groupDraft()`  [INFERRED]
  src/admin/ResourcesTab.jsx → src/admin/building.js
- `LegalEdit()` --calls--> `api()`  [EXTRACTED]
  src/components/ForumMod.jsx → src/lib/api.js

## Import Cycles
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (36 total, 1 thin omitted)

### Community 0 - "StructuresTab.jsx"
Cohesion: 0.06
Nodes (64): activationBody(), activationsBody(), activationSummary(), AFFECTS, buildingBody(), buildingDraft(), changedOnly(), ELEMENT_KIND (+56 more)

### Community 1 - "Guild.jsx"
Cohesion: 0.06
Nodes (69): Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), agoFr() (+61 more)

### Community 2 - "Forum.jsx"
Cohesion: 0.07
Nodes (55): History(), BugStatus(), BugThread(), fmtDate(), Img(), asChar(), AsPicker(), Author() (+47 more)

### Community 3 - "vitest"
Cohesion: 0.06
Nodes (34): vitest, ITEM_SLOTS, moveKey(), orderKeys(), read(), useNavOrder(), MAX_TIERS, multisOf() (+26 more)

### Community 4 - "api.js"
Cohesion: 0.12
Nodes (32): Account(), RACE, raceName(), AccountSettings(), Backdrop(), CharCard(), CharManager(), RACES (+24 more)

### Community 5 - "react"
Cohesion: 0.14
Nodes (25): lucide-react, react, react-redux, ago(), Dashboard(), KPI, blessingCost(), faithBody() (+17 more)

### Community 6 - "MonsterDetails.jsx"
Cohesion: 0.14
Nodes (32): structureRespawnBody(), structureRespawnDraft(), COLORS, MiniMap(), ATTACK_MODES, capLabel(), capsToMaxCaps(), EMPTY() (+24 more)

### Community 7 - "creatures.js"
Cohesion: 0.24
Nodes (37): three, anim(), batWing(), beastHead(), biped(), bird(), blob(), bug() (+29 more)

### Community 8 - "Panels.jsx"
Cohesion: 0.10
Nodes (30): Admin, App(), BugReport(), mo(), NewReport(), Compass(), KIND, Location() (+22 more)

### Community 9 - "SidePanel.jsx"
Cohesion: 0.12
Nodes (30): react-dom, Info(), rarClass(), Rarity(), BONUS_LABEL, condText(), DLABEL, FILTERS (+22 more)

### Community 10 - "Shop.jsx"
Cohesion: 0.14
Nodes (28): HeroLookPick(), make(), Swatch(), Cosmetics(), draftOf(), EVENTS, ShopTab(), Slots() (+20 more)

### Community 11 - "Empty"
Cohesion: 0.15
Nodes (28): Pick(), cleanRes(), PLACE_LABEL, posLabel(), qty(), RACE_LABEL, sameRes(), STAT_GROUPS (+20 more)

### Community 12 - "api"
Cohesion: 0.15
Nodes (26): bonusesBody(), CORE_FAMILIES, Divine(), Families(), familyLabel(), ITEM_SLOT_LABEL, ITEM_STATS, itemBody() (+18 more)

### Community 13 - "SpellsTab.jsx"
Cohesion: 0.19
Nodes (23): SpellEffects(), blank(), numOr(), SpellsTab(), cellSpells(), AFFECTS_LABEL, capBody(), capLabel() (+15 more)

### Community 14 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 15 - "terrain.js"
Cohesion: 0.10
Nodes (22): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3 (+14 more)

### Community 16 - "relief.js"
Cohesion: 0.11
Nodes (25): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+17 more)

### Community 17 - "ResourcesTab.jsx"
Cohesion: 0.23
Nodes (21): area(), cellBody(), cellLabel(), cellResource(), cellRoll(), KIND_NAME, KINDS, naturalScan() (+13 more)

### Community 18 - "MapLegend.jsx"
Cohesion: 0.18
Nodes (17): hex(), Hint(), LegendAngDem(), MapLegend(), Name(), COLORS, pathEnergy(), water() (+9 more)

### Community 19 - "Capital.jsx"
Cohesion: 0.17
Nodes (17): Capital(), capTheme(), Empty(), itemStat(), THEME, ChestGold(), ItemFilters(), toggle() (+9 more)

### Community 20 - "TopBar.jsx"
Cohesion: 0.18
Nodes (16): GameCanvas(), useRefreshMe(), Chip(), DirArrow(), DIRS, Gauge(), TopBar(), Wheel() (+8 more)

### Community 21 - "Appearance.jsx"
Cohesion: 0.22
Nodes (16): Appearance(), CreatureIcon(), Glyph(), L, CREATURE, CREATURES, designFor(), habitatOf() (+8 more)

### Community 22 - "entities.js"
Cohesion: 0.21
Nodes (19): make(), BAT_PTS, batWing(), building(), capital(), creature(), featherWing(), horn() (+11 more)

### Community 23 - "scene.js"
Cohesion: 0.16
Nodes (15): coalesce(), nextDraw(), hash(), setWorld(), waterTint(), zoneEdges(), cloudTex(), createScene() (+7 more)

### Community 24 - "package.json"
Cohesion: 0.11
Nodes (20): dependencies, lucide-react@^0.460.0, react@^18, react-dom@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies (+12 more)

### Community 25 - "StructureLook.jsx"
Cohesion: 0.23
Nodes (16): RACE_TABS, StructureLook(), SGlyph(), StructureIcon(), FACTORY_GROUPS, FAMILIES, KIND_MODEL, LEGACY (+8 more)

### Community 26 - "world2.js"
Cohesion: 0.13
Nodes (19): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+11 more)

### Community 27 - "Modal"
Cohesion: 0.23
Nodes (12): Modal(), ActionsPanel(), Craft(), SCOPE, StructureModal(), activeLine(), doorLines(), REALM_FR (+4 more)

### Community 28 - "terrain"
Cohesion: 0.20
Nodes (17): FLY, FLY_Y, LEVEL_H, levelAt(), levelLabel(), memo, ring(), ROCK (+9 more)

### Community 29 - "structures.js"
Cohesion: 0.18
Nodes (8): buildStructure(), crenels(), FAM, gable(), hallRoof(), kit(), MACHINE, TH

### Community 30 - "rarities.js"
Cohesion: 0.28
Nodes (9): USABLE_KINDS, USABLE_LABEL, applyRarities(), loadRarities(), norm(), RARITIES, RARITY_LABEL, rarityCss() (+1 more)

### Community 31 - "ScrollsTab.jsx"
Cohesion: 0.29
Nodes (9): recipeBody(), recipeDraft(), resLabel(), TARGET_LABEL, RACE_FR, RACES, ScrollsTab(), matches() (+1 more)

### Community 32 - "Rarities.jsx"
Cohesion: 0.54
Nodes (6): Rarities(), newKey(), raritiesBody(), removedKeys(), REQUIRED, slug()

### Community 33 - "TilesTab.jsx"
Cohesion: 0.57
Nodes (6): hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, hex(), TilesTab()

### Community 34 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `StructuresTab.jsx`, `Guild.jsx`, `Forum.jsx`, `vitest`, `api.js`, `react`, `MonsterDetails.jsx`, `Panels.jsx`, `SidePanel.jsx`, `Shop.jsx`, `Empty`, `SpellsTab.jsx`, `ResourcesTab.jsx`, `Capital.jsx`, `TopBar.jsx`, `Modal`, `ScrollsTab.jsx`, `Rarities.jsx`, `TilesTab.jsx`?**
  _High betweenness centrality (0.190) - this node is a cross-community bridge._
- **Should `StructuresTab.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0590751136059877 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `StructuresTab.jsx`, `Guild.jsx`, `Forum.jsx`, `vitest`, `api.js`, `MonsterDetails.jsx`, `creatures.js`, `Panels.jsx`, `SidePanel.jsx`, `Shop.jsx`, `Empty`, `api`, `SpellsTab.jsx`, `ResourcesTab.jsx`, `Capital.jsx`, `TopBar.jsx`, `Appearance.jsx`, `scene.js`, `package.json`, `StructureLook.jsx`, `Modal`, `ScrollsTab.jsx`, `Rarities.jsx`, `TilesTab.jsx`?**
  _High betweenness centrality (0.125) - this node is a cross-community bridge._
- **Should `Guild.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06101231190150479 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `StructuresTab.jsx`, `Guild.jsx`, `Forum.jsx`, `api.js`, `react`, `MonsterDetails.jsx`, `SidePanel.jsx`, `Shop.jsx`, `Empty`, `api`, `SpellsTab.jsx`, `ResourcesTab.jsx`, `MapLegend.jsx`, `Capital.jsx`, `TopBar.jsx`, `Appearance.jsx`, `entities.js`, `scene.js`, `package.json`, `StructureLook.jsx`, `Modal`, `terrain`, `rarities.js`, `ScrollsTab.jsx`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **Should `Forum.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07259615384615385 - nodes in this community are weakly interconnected._
- **Should `vitest` be split into smaller, more focused modules?**
  _Cohesion score 0.059562841530054644 - nodes in this community are weakly interconnected._