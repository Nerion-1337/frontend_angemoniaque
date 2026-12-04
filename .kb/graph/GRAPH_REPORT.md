# Graph Report - front  (2026-12-04)

## Corpus Check
- 196 files · ~124,308 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 1001 nodes · 3391 edges · 29 communities (28 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 27 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1f7b5ea6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- api
- react
- Guild.jsx
- SidePanel.jsx
- vitest
- Forum.jsx
- TileCard.jsx
- StructuresTab.jsx
- MonsterDetails.jsx
- ItemsTab.jsx
- creatures.js
- terrain
- Empty
- terrain.js
- with
- entities.js
- relief.js
- Appearance.jsx
- ResourcesTab.jsx
- StructureLook.jsx
- world2.js
- MapLegend.jsx
- structures.js
- StatCostsTab.jsx
- ScrollsTab.jsx
- ChatDock.jsx
- StructureModal.jsx
- AGENTS.md — ia_agent / front

## God Nodes (most connected - your core abstractions)
1. `api()` - 136 edges
2. `react` - 65 edges
3. `vitest` - 57 edges
4. `lucide-react` - 49 edges
5. `Empty()` - 46 edges
6. `react-redux` - 43 edges
7. `terrain()` - 34 edges
8. `Pick()` - 32 edges
9. `confirmDel()` - 29 edges
10. `Ad` - 28 edges

## Surprising Connections (you probably didn't know these)
- `find()` --calls--> `terrain()`  [EXTRACTED]
  test/lib.test.js → src/lib/terrain.js
- `stepInto()` --calls--> `pathEnergy()`  [EXTRACTED]
  test/lib.test.js → src/lib/energy.js
- `RuleForms()` --calls--> `api()`  [EXTRACTED]
  src/admin/EntityRules.jsx → src/lib/api.js
- `RulesList()` --calls--> `api()`  [EXTRACTED]
  src/admin/EntityRules.jsx → src/lib/api.js
- `Races()` --indirect_call--> `groupDraft()`  [INFERRED]
  src/admin/Races.jsx → src/admin/building.js

## Import Cycles
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (29 total, 1 thin omitted)

### Community 0 - "api"
Cohesion: 0.06
Nodes (81): Admin, App(), Account(), RACE, raceName(), AccountSettings(), Backdrop(), BugReport() (+73 more)

### Community 1 - "react"
Cohesion: 0.05
Nodes (68): dependencies, lucide-react@^0.460.0, react@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, lucide-react, react (+60 more)

### Community 2 - "Guild.jsx"
Cohesion: 0.07
Nodes (59): Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), Arrows() (+51 more)

### Community 3 - "SidePanel.jsx"
Cohesion: 0.07
Nodes (50): Rarities(), newKey(), raritiesBody(), removedKeys(), REQUIRED, slug(), Capital(), capTheme() (+42 more)

### Community 4 - "vitest"
Cohesion: 0.06
Nodes (34): react-dom@^18, devDependencies, vite@^5, @vitejs/plugin-react@^4, vitest@^2, name, scripts, build (+26 more)

### Community 5 - "Forum.jsx"
Cohesion: 0.11
Nodes (39): History(), BugStatus(), BugThread(), fmtDate(), Img(), Author(), Badges(), Category() (+31 more)

### Community 6 - "TileCard.jsx"
Cohesion: 0.10
Nodes (32): hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, hex(), TilesTab(), cache, cellCost() (+24 more)

### Community 7 - "StructuresTab.jsx"
Cohesion: 0.12
Nodes (34): activationBody(), activationsBody(), activationSummary(), AFFECTS, buildingBody(), buildingDraft(), changedOnly(), ELEMENT_KIND (+26 more)

### Community 8 - "MonsterDetails.jsx"
Cohesion: 0.14
Nodes (31): structureRespawnBody(), structureRespawnDraft(), COLORS, MiniMap(), capLabel(), capsToMaxCaps(), EMPTY(), equipLabel() (+23 more)

### Community 9 - "ItemsTab.jsx"
Cohesion: 0.14
Nodes (30): Divine(), Families(), ITEM_SLOT_LABEL, blank, ItemsTab(), USABLE_KINDS, USABLE_LABEL, usableBadge() (+22 more)

### Community 10 - "creatures.js"
Cohesion: 0.30
Nodes (33): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+25 more)

### Community 11 - "terrain"
Cohesion: 0.13
Nodes (26): FLY, FLY_Y, LEVEL_H, levelAt(), memo, ring(), ROCK, SKY (+18 more)

### Community 12 - "Empty"
Cohesion: 0.16
Nodes (26): Pick(), cleanRes(), PLACE_LABEL, posLabel(), qty(), RACE_LABEL, sameRes(), STAT_GROUPS (+18 more)

### Community 13 - "terrain.js"
Cohesion: 0.09
Nodes (24): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3 (+16 more)

### Community 14 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 15 - "entities.js"
Cohesion: 0.16
Nodes (24): three, make(), hash(), buildCreature(), materials(), shadeMat(), BAT_PTS, batWing() (+16 more)

### Community 16 - "relief.js"
Cohesion: 0.11
Nodes (26): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+18 more)

### Community 17 - "Appearance.jsx"
Cohesion: 0.21
Nodes (17): Appearance(), Preview(), CreatureIcon(), Glyph(), L, CREATURE, CREATURES, designFor() (+9 more)

### Community 18 - "ResourcesTab.jsx"
Cohesion: 0.25
Nodes (19): area(), cellResource(), cellRoll(), KIND_NAME, KINDS, naturalScan(), newShare(), overLimit() (+11 more)

### Community 19 - "StructureLook.jsx"
Cohesion: 0.23
Nodes (16): RACE_TABS, StructureLook(), SGlyph(), StructureIcon(), FACTORY_GROUPS, FAMILIES, KIND_MODEL, LEGACY (+8 more)

### Community 20 - "world2.js"
Cohesion: 0.13
Nodes (18): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+10 more)

### Community 21 - "MapLegend.jsx"
Cohesion: 0.22
Nodes (13): hex(), Hint(), LegendAngDem(), MapLegend(), Name(), RES2_BY_ID, RESOURCES2, SIDES (+5 more)

### Community 22 - "structures.js"
Cohesion: 0.18
Nodes (8): buildStructure(), crenels(), FAM, gable(), hallRoof(), kit(), MACHINE, TH

### Community 23 - "StatCostsTab.jsx"
Cohesion: 0.44
Nodes (9): MAX_TIERS, multisOf(), newRule(), num(), preview(), ruleBody(), STAT_LABEL, upgradeCost() (+1 more)

### Community 24 - "ScrollsTab.jsx"
Cohesion: 0.44
Nodes (6): recipeBody(), recipeDraft(), resLabel(), TARGET_LABEL, ScrollsTab(), Search()

### Community 25 - "ChatDock.jsx"
Cohesion: 0.49
Nodes (7): Chat(), ChatDock(), Mail(), ago(), CHANNELS, groupChat(), reSubject()

### Community 26 - "StructureModal.jsx"
Cohesion: 0.42
Nodes (6): SCOPE, StructureModal(), activeLine(), doorLines(), REALM_FR, fmtWait()

### Community 27 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `react`, `Guild.jsx`, `SidePanel.jsx`, `Forum.jsx`, `TileCard.jsx`, `StructuresTab.jsx`, `MonsterDetails.jsx`, `ItemsTab.jsx`, `Empty`, `ResourcesTab.jsx`, `StatCostsTab.jsx`, `ScrollsTab.jsx`, `ChatDock.jsx`, `StructureModal.jsx`?**
  _High betweenness centrality (0.172) - this node is a cross-community bridge._
- **Should `api` be split into smaller, more focused modules?**
  _Cohesion score 0.06005538248528903 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `api`, `react`, `Guild.jsx`, `SidePanel.jsx`, `Forum.jsx`, `TileCard.jsx`, `StructuresTab.jsx`, `MonsterDetails.jsx`, `ItemsTab.jsx`, `terrain`, `Empty`, `entities.js`, `Appearance.jsx`, `ResourcesTab.jsx`, `StructureLook.jsx`, `MapLegend.jsx`, `StatCostsTab.jsx`, `ScrollsTab.jsx`, `ChatDock.jsx`, `StructureModal.jsx`?**
  _High betweenness centrality (0.128) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.054455445544554455 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `api`, `Guild.jsx`, `SidePanel.jsx`, `vitest`, `Forum.jsx`, `TileCard.jsx`, `StructuresTab.jsx`, `MonsterDetails.jsx`, `ItemsTab.jsx`, `Empty`, `Appearance.jsx`, `ResourcesTab.jsx`, `StructureLook.jsx`, `StatCostsTab.jsx`, `ScrollsTab.jsx`, `ChatDock.jsx`, `StructureModal.jsx`?**
  _High betweenness centrality (0.117) - this node is a cross-community bridge._
- **Should `Guild.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06912280701754386 - nodes in this community are weakly interconnected._
- **Should `SidePanel.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06874717322478517 - nodes in this community are weakly interconnected._