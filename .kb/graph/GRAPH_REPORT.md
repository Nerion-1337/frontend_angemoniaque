# Graph Report - front  (2026-12-03)

## Corpus Check
- 186 files · ~114,845 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 942 nodes · 3218 edges · 27 communities (26 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 27 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `65e8e044`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- react
- Races.jsx
- Forum.jsx
- vitest
- api
- Guild.jsx
- entities.js
- SidePanel.jsx
- MonsterDetails.jsx
- creatures.js
- scene.js
- with
- terrain.js
- relief.js
- Login.jsx
- ResourcesTab.jsx
- TileCard.jsx
- package.json
- world2.js
- GameCanvas.jsx
- terrain
- activationShop.test.js
- Rarities.jsx
- MapLegend.jsx
- StatCostsTab.jsx
- AGENTS.md — ia_agent / front

## God Nodes (most connected - your core abstractions)
1. `api()` - 133 edges
2. `react` - 63 edges
3. `vitest` - 54 edges
4. `lucide-react` - 48 edges
5. `react-redux` - 43 edges
6. `Empty()` - 43 edges
7. `terrain()` - 34 edges
8. `confirmDel()` - 29 edges
9. `Ad` - 28 edges
10. `App()` - 27 edges

## Surprising Connections (you probably didn't know these)
- `stepInto()` --calls--> `pathEnergy()`  [EXTRACTED]
  test/lib.test.js → src/lib/energy.js
- `scan()` --calls--> `terrain()`  [EXTRACTED]
  test/levels.test.js → src/lib/terrain.js
- `find()` --calls--> `terrain()`  [EXTRACTED]
  test/lib.test.js → src/lib/terrain.js
- `ResourcesTab()` --indirect_call--> `groupDraft()`  [INFERRED]
  src/admin/ResourcesTab.jsx → src/admin/building.js
- `LegalEdit()` --calls--> `api()`  [EXTRACTED]
  src/components/ForumMod.jsx → src/lib/api.js

## Import Cycles
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (27 total, 1 thin omitted)

### Community 0 - "react"
Cohesion: 0.05
Nodes (99): lucide-react, react, react-redux, ActivationEditor(), ActivationElements(), BuildingExtras(), BuildingSpells(), ResQty() (+91 more)

### Community 1 - "Races.jsx"
Cohesion: 0.06
Nodes (54): activationBody(), activationsBody(), activationSummary(), bonusUnused(), buildingBody(), buildingDraft(), changedOnly(), ELEMENT_KIND (+46 more)

### Community 2 - "Forum.jsx"
Cohesion: 0.08
Nodes (52): History(), BugStatus(), BugThread(), fmtDate(), Img(), Author(), Badges(), Category() (+44 more)

### Community 3 - "vitest"
Cohesion: 0.06
Nodes (34): vitest, bonusesBody(), CORE_FAMILIES, familyLabel(), ITEM_SLOT_LABEL, ITEM_SLOTS, ITEM_STATS, itemBody() (+26 more)

### Community 4 - "api"
Cohesion: 0.12
Nodes (41): Admin, App(), Account(), RACE, raceName(), BugReport(), mo(), NewReport() (+33 more)

### Community 5 - "Guild.jsx"
Cohesion: 0.10
Nodes (40): Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), Arrows() (+32 more)

### Community 6 - "entities.js"
Cohesion: 0.10
Nodes (38): three, Appearance(), Preview(), CreatureIcon(), Glyph(), L, CREATURE, CREATURES (+30 more)

### Community 7 - "SidePanel.jsx"
Cohesion: 0.10
Nodes (41): react-dom, Capital(), capTheme(), Empty(), itemStat(), THEME, Info(), ItemFilters() (+33 more)

### Community 8 - "MonsterDetails.jsx"
Cohesion: 0.14
Nodes (31): structureRespawnBody(), structureRespawnDraft(), COLORS, MiniMap(), capLabel(), capsToMaxCaps(), EMPTY(), equipLabel() (+23 more)

### Community 9 - "creatures.js"
Cohesion: 0.28
Nodes (35): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+27 more)

### Community 10 - "scene.js"
Cohesion: 0.11
Nodes (27): Backdrop(), FLY, FLY_Y, LEVEL_H, levelAt(), levelLabel(), memo, ring() (+19 more)

### Community 11 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 12 - "terrain.js"
Cohesion: 0.10
Nodes (22): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3 (+14 more)

### Community 13 - "relief.js"
Cohesion: 0.11
Nodes (26): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+18 more)

### Community 14 - "Login.jsx"
Cohesion: 0.19
Nodes (19): AccountSettings(), GIcon(), GoogleLogin(), HomeLinks(), LatestNews(), Login(), Logo(), PasswordMeter() (+11 more)

### Community 15 - "ResourcesTab.jsx"
Cohesion: 0.25
Nodes (19): area(), cellResource(), cellRoll(), KIND_NAME, KINDS, naturalScan(), newShare(), overLimit() (+11 more)

### Community 16 - "TileCard.jsx"
Cohesion: 0.17
Nodes (19): Badge(), GuildName(), GuildView(), RACE_FR, Modal(), cache, cellCost(), divCost() (+11 more)

### Community 17 - "package.json"
Cohesion: 0.11
Nodes (20): dependencies, lucide-react@^0.460.0, react@^18, react-dom@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies (+12 more)

### Community 18 - "world2.js"
Cohesion: 0.13
Nodes (18): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+10 more)

### Community 19 - "GameCanvas.jsx"
Cohesion: 0.19
Nodes (14): GameCanvas(), useRefreshMe(), Chip(), DirArrow(), DIRS, Gauge(), TopBar(), Wheel() (+6 more)

### Community 20 - "terrain"
Cohesion: 0.26
Nodes (11): COLORS, pathEnergy(), water(), GROUPS, RES_BY_ID, RESOURCES, h0(), procNoise() (+3 more)

### Community 21 - "activationShop.test.js"
Cohesion: 0.32
Nodes (8): StructureModal(), activeLine(), doorLines(), REALM_FR, harmfulFx(), peaceAt(), peaceBlock(), fmtWait()

### Community 22 - "Rarities.jsx"
Cohesion: 0.33
Nodes (9): Rarities(), newKey(), raritiesBody(), removedKeys(), REQUIRED, slug(), applyRarities(), loadRarities() (+1 more)

### Community 23 - "MapLegend.jsx"
Cohesion: 0.32
Nodes (9): hex(), Hint(), LegendAngDem(), MapLegend(), Name(), RES2_BY_ID, RESOURCES2, SIDES (+1 more)

### Community 24 - "StatCostsTab.jsx"
Cohesion: 0.44
Nodes (9): MAX_TIERS, multisOf(), newRule(), num(), preview(), ruleBody(), STAT_LABEL, upgradeCost() (+1 more)

### Community 25 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `react`, `Races.jsx`, `Forum.jsx`, `vitest`, `Guild.jsx`, `SidePanel.jsx`, `MonsterDetails.jsx`, `Login.jsx`, `ResourcesTab.jsx`, `TileCard.jsx`, `GameCanvas.jsx`, `activationShop.test.js`, `Rarities.jsx`, `StatCostsTab.jsx`?**
  _High betweenness centrality (0.173) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.05359190908143051 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `react`, `Races.jsx`, `Forum.jsx`, `Guild.jsx`, `entities.js`, `MonsterDetails.jsx`, `scene.js`, `Login.jsx`, `ResourcesTab.jsx`, `TileCard.jsx`, `package.json`, `GameCanvas.jsx`, `terrain`, `activationShop.test.js`, `Rarities.jsx`, `MapLegend.jsx`, `StatCostsTab.jsx`?**
  _High betweenness centrality (0.144) - this node is a cross-community bridge._
- **Should `Races.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06049213943950786 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Races.jsx`, `Forum.jsx`, `vitest`, `api`, `Guild.jsx`, `entities.js`, `SidePanel.jsx`, `MonsterDetails.jsx`, `scene.js`, `Login.jsx`, `ResourcesTab.jsx`, `TileCard.jsx`, `package.json`, `GameCanvas.jsx`, `activationShop.test.js`, `Rarities.jsx`, `StatCostsTab.jsx`?**
  _High betweenness centrality (0.113) - this node is a cross-community bridge._
- **Should `Forum.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07562136435748282 - nodes in this community are weakly interconnected._
- **Should `vitest` be split into smaller, more focused modules?**
  _Cohesion score 0.059322033898305086 - nodes in this community are weakly interconnected._