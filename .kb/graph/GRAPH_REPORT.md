# Graph Report - front  (2026-12-05)

## Corpus Check
- 205 files · ~131,545 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 1047 nodes · 3597 edges · 32 communities (31 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 27 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6edc5162`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- api
- StructuresTab.jsx
- TileCard.jsx
- vitest
- App.jsx
- api.js
- Guild.jsx
- StructureLook.jsx
- MonsterDetails.jsx
- Empty
- creatures.js
- SpellsTab.jsx
- with
- terrain.js
- relief.js
- index.jsx
- entities.js
- scene.js
- ResourcesTab.jsx
- world2.js
- package.json
- rarities.js
- react
- MapLegend.jsx
- terrain
- ItemsTab.jsx
- structures.js
- StatCostsTab.jsx
- ScrollsTab.jsx
- XpRank.jsx
- AGENTS.md — ia_agent / front

## God Nodes (most connected - your core abstractions)
1. `api()` - 142 edges
2. `react` - 66 edges
3. `vitest` - 60 edges
4. `lucide-react` - 52 edges
5. `Empty()` - 46 edges
6. `react-redux` - 43 edges
7. `terrain()` - 34 edges
8. `Pick()` - 33 edges
9. `confirmDel()` - 29 edges
10. `createScene()` - 29 edges

## Surprising Connections (you probably didn't know these)
- `stepInto()` --calls--> `pathEnergy()`  [EXTRACTED]
  test/lib.test.js → src/lib/energy.js
- `find()` --calls--> `terrain()`  [EXTRACTED]
  test/lib.test.js → src/lib/terrain.js
- `RuleForms()` --calls--> `api()`  [EXTRACTED]
  src/admin/EntityRules.jsx → src/lib/api.js
- `RulesList()` --calls--> `api()`  [EXTRACTED]
  src/admin/EntityRules.jsx → src/lib/api.js
- `ResourcesTab()` --indirect_call--> `groupDraft()`  [INFERRED]
  src/admin/ResourcesTab.jsx → src/admin/building.js

## Import Cycles
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (32 total, 1 thin omitted)

### Community 0 - "api"
Cohesion: 0.05
Nodes (93): react-dom@^18, react-dom, BugReport(), mo(), NewReport(), Capital(), capTheme(), Empty() (+85 more)

### Community 1 - "StructuresTab.jsx"
Cohesion: 0.07
Nodes (59): activationBody(), activationsBody(), activationSummary(), AFFECTS, buildingBody(), buildingDraft(), changedOnly(), ELEMENT_KIND (+51 more)

### Community 2 - "TileCard.jsx"
Cohesion: 0.07
Nodes (51): hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, hex(), TilesTab(), Badge(), GuildName() (+43 more)

### Community 3 - "vitest"
Cohesion: 0.06
Nodes (33): vitest, bonusesBody(), CORE_FAMILIES, familyLabel(), ITEM_SLOT_LABEL, ITEM_SLOTS, ITEM_STATS, itemBody() (+25 more)

### Community 4 - "App.jsx"
Cohesion: 0.09
Nodes (48): Admin, App(), History(), BugStatus(), BugThread(), fmtDate(), Img(), Compass() (+40 more)

### Community 5 - "api.js"
Cohesion: 0.11
Nodes (36): Account(), RACE, raceName(), AccountSettings(), Backdrop(), CharCard(), CharManager(), RACES (+28 more)

### Community 6 - "Guild.jsx"
Cohesion: 0.11
Nodes (40): Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), agoFr() (+32 more)

### Community 7 - "StructureLook.jsx"
Cohesion: 0.11
Nodes (34): Appearance(), Preview(), make(), RACE_TABS, StructureLook(), CreatureIcon(), Glyph(), L (+26 more)

### Community 8 - "MonsterDetails.jsx"
Cohesion: 0.13
Nodes (33): structureRespawnBody(), structureRespawnDraft(), jsonText(), COLORS, MiniMap(), ATTACK_MODES, capLabel(), capsToMaxCaps() (+25 more)

### Community 9 - "Empty"
Cohesion: 0.14
Nodes (29): Pick(), cleanRes(), PLACE_LABEL, posLabel(), qty(), RACE_LABEL, sameRes(), STAT_GROUPS (+21 more)

### Community 10 - "creatures.js"
Cohesion: 0.28
Nodes (35): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+27 more)

### Community 11 - "SpellsTab.jsx"
Cohesion: 0.18
Nodes (25): Conditions(), SpellEffects(), useSummonables(), blank(), numOr(), SpellsTab(), cellSpells(), AFFECTS_LABEL (+17 more)

### Community 12 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 13 - "terrain.js"
Cohesion: 0.10
Nodes (22): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3 (+14 more)

### Community 14 - "relief.js"
Cohesion: 0.11
Nodes (26): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+18 more)

### Community 15 - "index.jsx"
Cohesion: 0.15
Nodes (19): ago(), Dashboard(), blessingCost(), faithBody(), STAT_LABEL, tierBody(), tierExample(), FaithTab() (+11 more)

### Community 16 - "entities.js"
Cohesion: 0.19
Nodes (21): three, buildCreature(), BAT_PTS, batWing(), building(), capital(), creature(), featherWing() (+13 more)

### Community 17 - "scene.js"
Cohesion: 0.16
Nodes (16): GameCanvas(), coalesce(), nextDraw(), hash(), setWorld(), waterTint(), zoneEdges(), cloudTex() (+8 more)

### Community 18 - "ResourcesTab.jsx"
Cohesion: 0.25
Nodes (19): area(), cellResource(), cellRoll(), KIND_NAME, KINDS, naturalScan(), newShare(), overLimit() (+11 more)

### Community 19 - "world2.js"
Cohesion: 0.13
Nodes (19): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+11 more)

### Community 20 - "package.json"
Cohesion: 0.11
Nodes (19): dependencies, lucide-react@^0.460.0, react@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies, vite@^5 (+11 more)

### Community 21 - "rarities.js"
Cohesion: 0.20
Nodes (15): Rarities(), newKey(), raritiesBody(), removedKeys(), REQUIRED, slug(), USABLE_KINDS, USABLE_LABEL (+7 more)

### Community 22 - "react"
Cohesion: 0.26
Nodes (11): lucide-react, react, react-redux, KPI, URL_KIND, RuleForms(), RulesList(), matches() (+3 more)

### Community 23 - "MapLegend.jsx"
Cohesion: 0.23
Nodes (12): hex(), Hint(), LegendAngDem(), MapLegend(), Name(), RES2_BY_ID, RESOURCES2, SIDES (+4 more)

### Community 24 - "terrain"
Cohesion: 0.20
Nodes (17): FLY, FLY_Y, LEVEL_H, levelAt(), levelLabel(), memo, ring(), ROCK (+9 more)

### Community 25 - "ItemsTab.jsx"
Cohesion: 0.27
Nodes (11): Divine(), Families(), blank, ItemsTab(), usableBadge(), ShopFields(), shopLabel(), ElementSpells() (+3 more)

### Community 26 - "structures.js"
Cohesion: 0.18
Nodes (8): buildStructure(), crenels(), FAM, gable(), hallRoof(), kit(), MACHINE, TH

### Community 27 - "StatCostsTab.jsx"
Cohesion: 0.44
Nodes (9): MAX_TIERS, multisOf(), newRule(), num(), preview(), ruleBody(), STAT_LABEL, upgradeCost() (+1 more)

### Community 28 - "ScrollsTab.jsx"
Cohesion: 0.36
Nodes (7): recipeBody(), recipeDraft(), resLabel(), TARGET_LABEL, RACE_FR, RACES, ScrollsTab()

### Community 29 - "XpRank.jsx"
Cohesion: 0.61
Nodes (5): diffLabel(), rankPercent(), rowsOf(), tableOf(), XpRank()

### Community 30 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `StructuresTab.jsx`, `TileCard.jsx`, `vitest`, `App.jsx`, `api.js`, `Guild.jsx`, `MonsterDetails.jsx`, `Empty`, `SpellsTab.jsx`, `index.jsx`, `scene.js`, `ResourcesTab.jsx`, `rarities.js`, `react`, `ItemsTab.jsx`, `StatCostsTab.jsx`, `ScrollsTab.jsx`, `XpRank.jsx`?**
  _High betweenness centrality (0.192) - this node is a cross-community bridge._
- **Should `api` be split into smaller, more focused modules?**
  _Cohesion score 0.050562597920524144 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `api`, `StructuresTab.jsx`, `TileCard.jsx`, `App.jsx`, `api.js`, `Guild.jsx`, `StructureLook.jsx`, `MonsterDetails.jsx`, `Empty`, `SpellsTab.jsx`, `index.jsx`, `entities.js`, `scene.js`, `ResourcesTab.jsx`, `package.json`, `rarities.js`, `react`, `MapLegend.jsx`, `terrain`, `StatCostsTab.jsx`, `ScrollsTab.jsx`, `XpRank.jsx`?**
  _High betweenness centrality (0.119) - this node is a cross-community bridge._
- **Should `StructuresTab.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06523855890944498 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `api`, `StructuresTab.jsx`, `TileCard.jsx`, `vitest`, `App.jsx`, `api.js`, `Guild.jsx`, `StructureLook.jsx`, `MonsterDetails.jsx`, `Empty`, `SpellsTab.jsx`, `index.jsx`, `scene.js`, `ResourcesTab.jsx`, `package.json`, `rarities.js`, `ItemsTab.jsx`, `StatCostsTab.jsx`, `ScrollsTab.jsx`, `XpRank.jsx`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._
- **Should `TileCard.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07132867132867132 - nodes in this community are weakly interconnected._
- **Should `vitest` be split into smaller, more focused modules?**
  _Cohesion score 0.05902980713033314 - nodes in this community are weakly interconnected._