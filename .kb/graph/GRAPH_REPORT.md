# Graph Report - front  (2026-12-02)

## Corpus Check
- 162 files · ~106,309 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 853 nodes · 2863 edges · 30 communities (29 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 24 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `75445429`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Panels.jsx
- vitest
- App.jsx
- Guild.jsx
- entities.js
- Empty
- MonsterDetails.jsx
- creatures.js
- TileCard.jsx
- Login.jsx
- terrain.js
- api.js
- with
- react
- index.js
- relief.js
- ResourcesTab.jsx
- package.json
- world2.js
- createScene
- MapLegend.jsx
- api
- ui.jsx
- terrain
- PlayersTab.jsx
- StatCostsTab.jsx
- rankReq.js
- XpRank.jsx
- AGENTS.md — ia_agent / front

## God Nodes (most connected - your core abstractions)
1. `api()` - 117 edges
2. `react` - 56 edges
3. `vitest` - 45 edges
4. `lucide-react` - 41 edges
5. `Empty()` - 41 edges
6. `react-redux` - 40 edges
7. `terrain()` - 34 edges
8. `confirmDel()` - 29 edges
9. `Ad` - 27 edges
10. `App()` - 26 edges

## Surprising Connections (you probably didn't know these)
- `stepInto()` --calls--> `pathEnergy()`  [EXTRACTED]
  test/lib.test.js → src/lib/energy.js
- `find()` --calls--> `terrain()`  [EXTRACTED]
  test/lib.test.js → src/lib/terrain.js
- `Races()` --indirect_call--> `groupDraft()`  [INFERRED]
  src/admin/Races.jsx → src/admin/building.js
- `Races()` --indirect_call--> `groupSummary()`  [INFERRED]
  src/admin/Races.jsx → src/admin/building.js
- `ResourcesTab()` --indirect_call--> `groupDraft()`  [INFERRED]
  src/admin/ResourcesTab.jsx → src/admin/building.js

## Import Cycles
- None detected.

## Communities (30 total, 1 thin omitted)

### Community 0 - "Panels.jsx"
Cohesion: 0.05
Nodes (70): react-dom@^18, react-dom, Account(), RACE, raceName(), Capital(), capTheme(), Empty() (+62 more)

### Community 1 - "vitest"
Cohesion: 0.06
Nodes (35): vitest, activationBody(), activationsBody(), activationSummary(), bonusUnused(), buildingBody(), buildingDraft(), changedOnly() (+27 more)

### Community 2 - "App.jsx"
Cohesion: 0.09
Nodes (46): Admin, App(), Compass(), Author(), Badges(), Category(), Compose(), Forum() (+38 more)

### Community 3 - "Guild.jsx"
Cohesion: 0.11
Nodes (41): Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), Arrows() (+33 more)

### Community 4 - "entities.js"
Cohesion: 0.10
Nodes (38): three, Appearance(), Preview(), CreatureIcon(), Glyph(), L, CREATURE, CREATURES (+30 more)

### Community 5 - "Empty"
Cohesion: 0.14
Nodes (30): Divine(), Families(), familyLabel(), validFamilyKey(), blank, ItemsTab(), RARITIES, RARITY_LABEL (+22 more)

### Community 6 - "MonsterDetails.jsx"
Cohesion: 0.14
Nodes (31): structureRespawnBody(), structureRespawnDraft(), COLORS, MiniMap(), capLabel(), capsToMaxCaps(), EMPTY(), equipLabel() (+23 more)

### Community 7 - "creatures.js"
Cohesion: 0.28
Nodes (35): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+27 more)

### Community 8 - "TileCard.jsx"
Cohesion: 0.13
Nodes (26): hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, hex(), TilesTab(), cache, cellCost() (+18 more)

### Community 9 - "Login.jsx"
Cohesion: 0.16
Nodes (23): Backdrop(), CharCard(), CharSelect(), GIcon(), GoogleLogin(), HomeLinks(), LatestNews(), Login() (+15 more)

### Community 10 - "terrain.js"
Cohesion: 0.09
Nodes (24): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3 (+16 more)

### Community 11 - "api.js"
Cohesion: 0.15
Nodes (19): lucide-react, blessingCost(), faithBody(), STAT_LABEL, tierBody(), tierExample(), FaithTab(), Admin() (+11 more)

### Community 12 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 13 - "react"
Cohesion: 0.21
Nodes (19): react, react-redux, ActivationEditor(), ActivationElements(), BuildingExtras(), ResQty(), CombatXp(), Pick() (+11 more)

### Community 14 - "index.js"
Cohesion: 0.16
Nodes (17): Chat(), ChatDock(), Mail(), Chip(), DIRS, Gauge(), TopBar(), Wheel() (+9 more)

### Community 15 - "relief.js"
Cohesion: 0.12
Nodes (23): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+15 more)

### Community 16 - "ResourcesTab.jsx"
Cohesion: 0.25
Nodes (19): area(), cellResource(), cellRoll(), KIND_NAME, KINDS, naturalScan(), newShare(), overLimit() (+11 more)

### Community 17 - "package.json"
Cohesion: 0.11
Nodes (19): dependencies, lucide-react@^0.460.0, react@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies, vite@^5 (+11 more)

### Community 18 - "world2.js"
Cohesion: 0.13
Nodes (18): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+10 more)

### Community 19 - "createScene"
Cohesion: 0.15
Nodes (17): GameCanvas(), useRefreshMe(), ss(), setWorld(), lerpHex(), waterTint(), cloudTex(), createScene() (+9 more)

### Community 20 - "MapLegend.jsx"
Cohesion: 0.21
Nodes (12): hex(), LegendAngDem(), MapLegend(), RES2_BY_ID, RESOURCES2, SIDES, ZONES2, GROUPS (+4 more)

### Community 21 - "api"
Cohesion: 0.27
Nodes (14): BuildingSpells(), FIELDS, jsonOr(), jsonText(), URL_KIND, RuleForms(), RulesList(), blank() (+6 more)

### Community 22 - "ui.jsx"
Cohesion: 0.25
Nodes (11): ago(), Dashboard(), KPI, recipeBody(), recipeDraft(), resLabel(), TARGET_LABEL, ScrollsTab() (+3 more)

### Community 23 - "terrain"
Cohesion: 0.30
Nodes (13): FLY, FLY_Y, LEVEL_H, levelAt(), memo, ring(), ROCK, SKY (+5 more)

### Community 24 - "PlayersTab.jsx"
Cohesion: 0.35
Nodes (10): pageWindow(), PLACE_LABEL, posLabel(), RACE_LABEL, STAT_GROUPS, STAT_KEYS, statDiff(), PlayerSheet() (+2 more)

### Community 25 - "StatCostsTab.jsx"
Cohesion: 0.44
Nodes (9): MAX_TIERS, multisOf(), newRule(), num(), preview(), ruleBody(), STAT_LABEL, upgradeCost() (+1 more)

### Community 26 - "rankReq.js"
Cohesion: 0.33
Nodes (7): condBody(), condDraft(), condSummary(), MODES, reqBody(), reqDraft(), reqSummary()

### Community 27 - "XpRank.jsx"
Cohesion: 0.61
Nodes (5): diffLabel(), rankPercent(), rowsOf(), tableOf(), XpRank()

### Community 28 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `Panels.jsx`, `App.jsx`, `Guild.jsx`, `Empty`, `MonsterDetails.jsx`, `TileCard.jsx`, `Login.jsx`, `api.js`, `react`, `index.js`, `ResourcesTab.jsx`, `createScene`, `ui.jsx`, `PlayersTab.jsx`, `StatCostsTab.jsx`, `XpRank.jsx`?**
  _High betweenness centrality (0.168) - this node is a cross-community bridge._
- **Should `Panels.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.052184769038701624 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `Panels.jsx`, `App.jsx`, `Guild.jsx`, `entities.js`, `Empty`, `MonsterDetails.jsx`, `TileCard.jsx`, `Login.jsx`, `api.js`, `react`, `index.js`, `ResourcesTab.jsx`, `package.json`, `MapLegend.jsx`, `api`, `ui.jsx`, `terrain`, `PlayersTab.jsx`, `StatCostsTab.jsx`, `rankReq.js`, `XpRank.jsx`?**
  _High betweenness centrality (0.137) - this node is a cross-community bridge._
- **Should `vitest` be split into smaller, more focused modules?**
  _Cohesion score 0.05902980713033314 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Panels.jsx`, `App.jsx`, `Guild.jsx`, `entities.js`, `Empty`, `MonsterDetails.jsx`, `TileCard.jsx`, `Login.jsx`, `api.js`, `index.js`, `ResourcesTab.jsx`, `package.json`, `createScene`, `api`, `ui.jsx`, `PlayersTab.jsx`, `StatCostsTab.jsx`, `XpRank.jsx`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **Should `App.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09090909090909091 - nodes in this community are weakly interconnected._
- **Should `Guild.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10745098039215686 - nodes in this community are weakly interconnected._