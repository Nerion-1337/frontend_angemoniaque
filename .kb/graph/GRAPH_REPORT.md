# Graph Report - front  (2026-12-03)

## Corpus Check
- 194 files · ~122,119 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 988 nodes · 3359 edges · 27 communities (26 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 27 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `52b9c99d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- react
- Races.jsx
- entities.js
- SidePanel.jsx
- MonsterDetails.jsx
- TileCard.jsx
- Guild.jsx
- vitest
- creatures.js
- App.jsx
- Forum.jsx
- Login.jsx
- terrain.js
- api
- with
- Panels.jsx
- relief.js
- ResourcesTab.jsx
- package.json
- MapLegend.jsx
- world2.js
- createScene
- terrain
- compressImage.js
- XpRank.jsx
- AGENTS.md — ia_agent / front

## God Nodes (most connected - your core abstractions)
1. `api()` - 135 edges
2. `react` - 65 edges
3. `vitest` - 56 edges
4. `lucide-react` - 49 edges
5. `Empty()` - 46 edges
6. `react-redux` - 43 edges
7. `terrain()` - 34 edges
8. `Pick()` - 30 edges
9. `confirmDel()` - 29 edges
10. `Ad` - 28 edges

## Surprising Connections (you probably didn't know these)
- `stepInto()` --calls--> `pathEnergy()`  [EXTRACTED]
  test/lib.test.js → src/lib/energy.js
- `find()` --calls--> `terrain()`  [EXTRACTED]
  test/lib.test.js → src/lib/terrain.js
- `ResourcesTab()` --indirect_call--> `groupDraft()`  [INFERRED]
  src/admin/ResourcesTab.jsx → src/admin/building.js
- `scan()` --calls--> `levelAt()`  [EXTRACTED]
  test/levels.test.js → src/lib/levels.js
- `scan()` --calls--> `terrain()`  [EXTRACTED]
  test/levels.test.js → src/lib/terrain.js

## Import Cycles
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (27 total, 1 thin omitted)

### Community 0 - "react"
Cohesion: 0.06
Nodes (72): react, ago(), Dashboard(), KPI, Divine(), Families(), blessingCost(), faithBody() (+64 more)

### Community 1 - "Races.jsx"
Cohesion: 0.06
Nodes (62): activationBody(), activationsBody(), activationSummary(), bonusUnused(), buildingBody(), buildingDraft(), changedOnly(), ELEMENT_KIND (+54 more)

### Community 2 - "entities.js"
Cohesion: 0.06
Nodes (60): three, Appearance(), Preview(), make(), RACE_TABS, CreatureIcon(), Glyph(), L (+52 more)

### Community 3 - "SidePanel.jsx"
Cohesion: 0.06
Nodes (61): react-dom, Rarities(), newKey(), raritiesBody(), removedKeys(), REQUIRED, slug(), Capital() (+53 more)

### Community 4 - "MonsterDetails.jsx"
Cohesion: 0.08
Nodes (54): structureRespawnBody(), structureRespawnDraft(), capLabel(), capsToMaxCaps(), EMPTY(), equipLabel(), InstXp(), LIMIT_KIND (+46 more)

### Community 5 - "TileCard.jsx"
Cohesion: 0.07
Nodes (48): hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, hex(), TilesTab(), Badge(), GuildName() (+40 more)

### Community 6 - "Guild.jsx"
Cohesion: 0.11
Nodes (41): Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), Arrows() (+33 more)

### Community 7 - "vitest"
Cohesion: 0.09
Nodes (21): vitest, bonusesBody(), CORE_FAMILIES, familyLabel(), ITEM_SLOT_LABEL, ITEM_SLOTS, ITEM_STATS, itemBody() (+13 more)

### Community 8 - "creatures.js"
Cohesion: 0.28
Nodes (35): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+27 more)

### Community 9 - "App.jsx"
Cohesion: 0.14
Nodes (21): react-redux, Admin, App(), Compass(), GameCanvas(), KIND, Location(), RankingPanel() (+13 more)

### Community 10 - "Forum.jsx"
Cohesion: 0.17
Nodes (25): Author(), Badges(), Category(), Compose(), Forum(), go(), Home_(), Legal() (+17 more)

### Community 11 - "Login.jsx"
Cohesion: 0.17
Nodes (22): AccountSettings(), Backdrop(), CharSelect(), GIcon(), GoogleLogin(), HomeLinks(), LatestNews(), Login() (+14 more)

### Community 12 - "terrain.js"
Cohesion: 0.09
Nodes (24): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3 (+16 more)

### Community 13 - "api"
Cohesion: 0.18
Nodes (23): lucide-react, BugReport(), History(), mo(), NewReport(), BugStatus(), BugThread(), fmtDate() (+15 more)

### Community 14 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 15 - "Panels.jsx"
Cohesion: 0.14
Nodes (22): Account(), RACE, raceName(), Bless(), blessCost(), BUILD, Craft(), FaithPanel() (+14 more)

### Community 16 - "relief.js"
Cohesion: 0.12
Nodes (23): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+15 more)

### Community 17 - "ResourcesTab.jsx"
Cohesion: 0.25
Nodes (19): area(), cellResource(), cellRoll(), KIND_NAME, KINDS, naturalScan(), newShare(), overLimit() (+11 more)

### Community 18 - "package.json"
Cohesion: 0.11
Nodes (20): dependencies, lucide-react@^0.460.0, react@^18, react-dom@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies (+12 more)

### Community 19 - "MapLegend.jsx"
Cohesion: 0.19
Nodes (15): hex(), Hint(), LegendAngDem(), MapLegend(), Name(), RES2_BY_ID, RESOURCES2, SIDES (+7 more)

### Community 20 - "world2.js"
Cohesion: 0.13
Nodes (18): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+10 more)

### Community 21 - "createScene"
Cohesion: 0.15
Nodes (16): coalesce(), nextDraw(), ss(), lerpHex(), waterTint(), cloudTex(), createScene(), animMotes() (+8 more)

### Community 22 - "terrain"
Cohesion: 0.30
Nodes (13): FLY, FLY_Y, LEVEL_H, levelAt(), memo, ring(), ROCK, SKY (+5 more)

### Community 23 - "compressImage.js"
Cohesion: 0.39
Nodes (7): ATTEMPTS, compressImage(), fitSize(), KEEP, MAX_BYTES, MAX_IMAGES, toBase64()

### Community 24 - "XpRank.jsx"
Cohesion: 0.61
Nodes (5): diffLabel(), rankPercent(), rowsOf(), tableOf(), XpRank()

### Community 25 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `react`, `Races.jsx`, `SidePanel.jsx`, `MonsterDetails.jsx`, `TileCard.jsx`, `Guild.jsx`, `vitest`, `App.jsx`, `Forum.jsx`, `Login.jsx`, `Panels.jsx`, `ResourcesTab.jsx`, `XpRank.jsx`?**
  _High betweenness centrality (0.164) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.062376237623762376 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `react`, `Races.jsx`, `entities.js`, `SidePanel.jsx`, `MonsterDetails.jsx`, `TileCard.jsx`, `Guild.jsx`, `App.jsx`, `Forum.jsx`, `Login.jsx`, `ResourcesTab.jsx`, `package.json`, `MapLegend.jsx`, `createScene`, `terrain`, `compressImage.js`, `XpRank.jsx`?**
  _High betweenness centrality (0.147) - this node is a cross-community bridge._
- **Should `Races.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06228281208233093 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Races.jsx`, `entities.js`, `SidePanel.jsx`, `MonsterDetails.jsx`, `TileCard.jsx`, `Guild.jsx`, `vitest`, `App.jsx`, `Forum.jsx`, `Login.jsx`, `api`, `Panels.jsx`, `ResourcesTab.jsx`, `package.json`, `XpRank.jsx`?**
  _High betweenness centrality (0.128) - this node is a cross-community bridge._
- **Should `entities.js` be split into smaller, more focused modules?**
  _Cohesion score 0.05759623861298854 - nodes in this community are weakly interconnected._
- **Should `SidePanel.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06263173742848539 - nodes in this community are weakly interconnected._