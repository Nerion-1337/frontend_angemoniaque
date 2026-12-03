# Graph Report - front  (2026-12-03)

## Corpus Check
- 192 files · ~121,207 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 978 nodes · 3318 edges · 28 communities (27 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 27 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `42b11c81`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- react
- entities.js
- MonsterDetails.jsx
- Forum.jsx
- Races.jsx
- Guild.jsx
- vitest
- TileCard.jsx
- SidePanel.jsx
- creatures.js
- api.js
- terrain.js
- with
- ResourcesTab.jsx
- api
- relief.js
- package.json
- MapLegend.jsx
- world2.js
- createScene
- lucide-react
- GameCanvas.jsx
- Rarities.jsx
- terrain
- App.jsx
- compressImage.js
- AGENTS.md — ia_agent / front

## God Nodes (most connected - your core abstractions)
1. `api()` - 133 edges
2. `react` - 64 edges
3. `vitest` - 55 edges
4. `lucide-react` - 48 edges
5. `react-redux` - 43 edges
6. `Empty()` - 43 edges
7. `terrain()` - 34 edges
8. `confirmDel()` - 29 edges
9. `Ad` - 28 edges
10. `App()` - 27 edges

## Surprising Connections (you probably didn't know these)
- `find()` --calls--> `terrain()`  [EXTRACTED]
  test/lib.test.js → src/lib/terrain.js
- `stepInto()` --calls--> `pathEnergy()`  [EXTRACTED]
  test/lib.test.js → src/lib/energy.js
- `Races()` --indirect_call--> `groupDraft()`  [INFERRED]
  src/admin/Races.jsx → src/admin/building.js
- `ResourcesTab()` --indirect_call--> `groupDraft()`  [INFERRED]
  src/admin/ResourcesTab.jsx → src/admin/building.js
- `LegalEdit()` --calls--> `api()`  [EXTRACTED]
  src/components/ForumMod.jsx → src/lib/api.js

## Import Cycles
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (28 total, 1 thin omitted)

### Community 0 - "react"
Cohesion: 0.05
Nodes (90): react, react-redux, ago(), Dashboard(), KPI, Divine(), Families(), blessingCost() (+82 more)

### Community 1 - "entities.js"
Cohesion: 0.06
Nodes (63): three, Appearance(), Preview(), make(), RACE_TABS, StructureLook(), CreatureIcon(), Glyph() (+55 more)

### Community 2 - "MonsterDetails.jsx"
Cohesion: 0.08
Nodes (60): activationBody(), activationsBody(), bonusUnused(), buildingBody(), buildingDraft(), changedOnly(), ELEMENT_KIND, elementDraft() (+52 more)

### Community 3 - "Forum.jsx"
Cohesion: 0.08
Nodes (51): History(), BugStatus(), BugThread(), fmtDate(), Img(), Author(), Badges(), Category() (+43 more)

### Community 4 - "Races.jsx"
Cohesion: 0.08
Nodes (38): groupSummary(), COMBAT_FIELDS, COMBAT_KEYS, combatBody(), CombatXp(), rankCombatValue(), jsonText(), RaceRules() (+30 more)

### Community 5 - "Guild.jsx"
Cohesion: 0.10
Nodes (44): Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), Arrows() (+36 more)

### Community 6 - "vitest"
Cohesion: 0.08
Nodes (23): vitest, bonusesBody(), CORE_FAMILIES, familyLabel(), ITEM_SLOT_LABEL, ITEM_SLOTS, ITEM_STATS, itemBody() (+15 more)

### Community 7 - "TileCard.jsx"
Cohesion: 0.10
Nodes (33): hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, hex(), TilesTab(), StructureModal(), cache (+25 more)

### Community 8 - "SidePanel.jsx"
Cohesion: 0.11
Nodes (34): Capital(), capTheme(), Empty(), itemStat(), THEME, Info(), ItemFilters(), toggle() (+26 more)

### Community 9 - "creatures.js"
Cohesion: 0.28
Nodes (35): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+27 more)

### Community 10 - "api.js"
Cohesion: 0.16
Nodes (23): AccountSettings(), Backdrop(), CharSelect(), GIcon(), GoogleLogin(), HomeLinks(), LatestNews(), Login() (+15 more)

### Community 11 - "terrain.js"
Cohesion: 0.09
Nodes (24): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3 (+16 more)

### Community 12 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 13 - "ResourcesTab.jsx"
Cohesion: 0.23
Nodes (20): activationSummary(), area(), cellResource(), cellRoll(), KIND_NAME, KINDS, naturalScan(), newShare() (+12 more)

### Community 14 - "api"
Cohesion: 0.17
Nodes (23): ActionsPanel(), Bless(), blessCost(), BUILD, Craft(), FaithPanel(), KV(), LOCO_FR (+15 more)

### Community 15 - "relief.js"
Cohesion: 0.12
Nodes (23): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+15 more)

### Community 16 - "package.json"
Cohesion: 0.11
Nodes (21): dependencies, lucide-react@^0.460.0, react@^18, react-dom@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies (+13 more)

### Community 17 - "MapLegend.jsx"
Cohesion: 0.21
Nodes (14): hex(), Hint(), LegendAngDem(), MapLegend(), Name(), RES2_BY_ID, RESOURCES2, SIDES (+6 more)

### Community 18 - "world2.js"
Cohesion: 0.13
Nodes (18): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+10 more)

### Community 19 - "createScene"
Cohesion: 0.15
Nodes (16): coalesce(), nextDraw(), ss(), lerpHex(), waterTint(), cloudTex(), createScene(), animMotes() (+8 more)

### Community 20 - "lucide-react"
Cohesion: 0.25
Nodes (13): lucide-react, Account(), RACE, raceName(), BugReport(), mo(), NewReport(), CharCard() (+5 more)

### Community 21 - "GameCanvas.jsx"
Cohesion: 0.23
Nodes (12): useRefreshMe(), Chip(), DirArrow(), DIRS, Gauge(), TopBar(), Wheel(), pct() (+4 more)

### Community 22 - "Rarities.jsx"
Cohesion: 0.29
Nodes (11): Rarities(), newKey(), raritiesBody(), removedKeys(), REQUIRED, slug(), applyRarities(), loadRarities() (+3 more)

### Community 23 - "terrain"
Cohesion: 0.30
Nodes (13): FLY, FLY_Y, LEVEL_H, levelAt(), memo, ring(), ROCK, SKY (+5 more)

### Community 24 - "App.jsx"
Cohesion: 0.23
Nodes (10): Admin, App(), Compass(), GameCanvas(), KIND, Location(), RankingPanel(), SidePanel() (+2 more)

### Community 25 - "compressImage.js"
Cohesion: 0.39
Nodes (7): ATTEMPTS, compressImage(), fitSize(), KEEP, MAX_BYTES, MAX_IMAGES, toBase64()

### Community 26 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `react`, `MonsterDetails.jsx`, `Forum.jsx`, `Races.jsx`, `Guild.jsx`, `vitest`, `TileCard.jsx`, `SidePanel.jsx`, `api.js`, `ResourcesTab.jsx`, `lucide-react`, `GameCanvas.jsx`, `Rarities.jsx`, `App.jsx`?**
  _High betweenness centrality (0.162) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.051118610173728284 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `react`, `entities.js`, `MonsterDetails.jsx`, `Forum.jsx`, `Races.jsx`, `Guild.jsx`, `TileCard.jsx`, `api.js`, `ResourcesTab.jsx`, `package.json`, `MapLegend.jsx`, `createScene`, `GameCanvas.jsx`, `Rarities.jsx`, `terrain`, `compressImage.js`?**
  _High betweenness centrality (0.146) - this node is a cross-community bridge._
- **Should `entities.js` be split into smaller, more focused modules?**
  _Cohesion score 0.05690834473324213 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `entities.js`, `MonsterDetails.jsx`, `Forum.jsx`, `Races.jsx`, `Guild.jsx`, `vitest`, `TileCard.jsx`, `SidePanel.jsx`, `api.js`, `ResourcesTab.jsx`, `api`, `package.json`, `lucide-react`, `GameCanvas.jsx`, `Rarities.jsx`, `App.jsx`?**
  _High betweenness centrality (0.127) - this node is a cross-community bridge._
- **Should `MonsterDetails.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07684210526315789 - nodes in this community are weakly interconnected._
- **Should `Forum.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07704918032786885 - nodes in this community are weakly interconnected._