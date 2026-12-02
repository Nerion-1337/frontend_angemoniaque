# Graph Report - front  (2026-12-02)

## Corpus Check
- 179 files · ~113,008 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 915 nodes · 3104 edges · 34 communities (33 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 25 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0a653761`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Guild.jsx
- ItemsTab.jsx
- entities.js
- index.jsx
- TileCard.jsx
- Panels.jsx
- creatures.js
- MonsterDetails.jsx
- api.js
- Forum.jsx
- vitest
- ResourcesTab.jsx
- with
- api
- Races.jsx
- react
- terrain.js
- App.jsx
- relief.js
- SidePanel.jsx
- Empty
- Capital.jsx
- createScene
- world2.js
- PlayersTab.jsx
- react-redux
- terrain
- admin.js
- RankReq.jsx
- ChatDock.jsx
- compressImage.js
- XpRank.jsx
- AGENTS.md — ia_agent / front

## God Nodes (most connected - your core abstractions)
1. `api()` - 131 edges
2. `react` - 62 edges
3. `vitest` - 52 edges
4. `lucide-react` - 47 edges
5. `Empty()` - 43 edges
6. `react-redux` - 42 edges
7. `terrain()` - 34 edges
8. `confirmDel()` - 29 edges
9. `App()` - 27 edges
10. `Pick()` - 27 edges

## Surprising Connections (you probably didn't know these)
- `find()` --calls--> `terrain()`  [EXTRACTED]
  test/lib.test.js → src/lib/terrain.js
- `stepInto()` --calls--> `pathEnergy()`  [EXTRACTED]
  test/lib.test.js → src/lib/energy.js
- `Races()` --indirect_call--> `groupDraft()`  [INFERRED]
  src/admin/Races.jsx → src/admin/building.js
- `Races()` --indirect_call--> `groupSummary()`  [INFERRED]
  src/admin/Races.jsx → src/admin/building.js
- `ResourcesTab()` --indirect_call--> `groupDraft()`  [INFERRED]
  src/admin/ResourcesTab.jsx → src/admin/building.js

## Import Cycles
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (34 total, 1 thin omitted)

### Community 0 - "Guild.jsx"
Cohesion: 0.07
Nodes (58): Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), Arrows() (+50 more)

### Community 1 - "ItemsTab.jsx"
Cohesion: 0.08
Nodes (44): bonusesBody(), CORE_FAMILIES, Divine(), Families(), familyLabel(), ITEM_SLOT_LABEL, ITEM_SLOTS, ITEM_STATS (+36 more)

### Community 2 - "entities.js"
Cohesion: 0.10
Nodes (38): three, Appearance(), Preview(), CreatureIcon(), Glyph(), L, CREATURE, CREATURES (+30 more)

### Community 3 - "index.jsx"
Cohesion: 0.10
Nodes (31): blessingCost(), faithBody(), STAT_LABEL, tierBody(), tierExample(), FaithTab(), Admin(), ICONS (+23 more)

### Community 4 - "TileCard.jsx"
Cohesion: 0.10
Nodes (31): hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, hex(), TilesTab(), StructureModal(), cache (+23 more)

### Community 5 - "Panels.jsx"
Cohesion: 0.10
Nodes (31): KIND_COLOR, hex(), Hint(), LegendAngDem(), MapLegend(), Name(), Bless(), blessCost() (+23 more)

### Community 6 - "creatures.js"
Cohesion: 0.28
Nodes (35): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+27 more)

### Community 7 - "MonsterDetails.jsx"
Cohesion: 0.16
Nodes (29): structureRespawnBody(), structureRespawnDraft(), capLabel(), capsToMaxCaps(), EMPTY(), equipLabel(), InstXp(), LIMIT_KIND (+21 more)

### Community 8 - "api.js"
Cohesion: 0.16
Nodes (23): AccountSettings(), Backdrop(), CharSelect(), GIcon(), GoogleLogin(), HomeLinks(), LatestNews(), Login() (+15 more)

### Community 9 - "Forum.jsx"
Cohesion: 0.17
Nodes (25): Author(), Badges(), Category(), Compose(), Forum(), go(), Home_(), Legal() (+17 more)

### Community 10 - "vitest"
Cohesion: 0.13
Nodes (19): vitest, activationBody(), activationsBody(), activationSummary(), bonusUnused(), buildingBody(), buildingDraft(), changedOnly() (+11 more)

### Community 11 - "ResourcesTab.jsx"
Cohesion: 0.17
Nodes (19): area(), cellResource(), cellRoll(), KIND_NAME, KINDS, naturalScan(), newShare(), overLimit() (+11 more)

### Community 12 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 13 - "api"
Cohesion: 0.18
Nodes (22): lucide-react, History(), mo(), NewReport(), BugStatus(), BugThread(), fmtDate(), Img() (+14 more)

### Community 14 - "Races.jsx"
Cohesion: 0.19
Nodes (17): COMBAT_FIELDS, COMBAT_KEYS, combatBody(), CombatXp(), rankCombatValue(), jsonText(), RaceRules(), RULE_KEYS (+9 more)

### Community 15 - "react"
Cohesion: 0.10
Nodes (22): dependencies, lucide-react@^0.460.0, react@^18, react-dom@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies (+14 more)

### Community 16 - "terrain.js"
Cohesion: 0.10
Nodes (21): CODES, FEATURES, H, ROWS, W, BURN_DAMAGE, BY_CODE, CELLS (+13 more)

### Community 17 - "App.jsx"
Cohesion: 0.18
Nodes (20): Admin, App(), Account(), RACE, raceName(), BugReport(), Compass(), Location() (+12 more)

### Community 18 - "relief.js"
Cohesion: 0.12
Nodes (23): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+15 more)

### Community 19 - "SidePanel.jsx"
Cohesion: 0.15
Nodes (23): Info(), BONUS_LABEL, condText(), DLABEL, FILTERS, fmtLock(), History(), Inventory() (+15 more)

### Community 20 - "Empty"
Cohesion: 0.21
Nodes (18): elementDraft(), ActivationEditor(), ActivationElements(), BuildingExtras(), BuildingSpells(), ResQty(), RuleForms(), RulesList() (+10 more)

### Community 21 - "Capital.jsx"
Cohesion: 0.19
Nodes (15): Capital(), capTheme(), Empty(), Filters(), itemStat(), THEME, ChestGold(), rarClass() (+7 more)

### Community 22 - "createScene"
Cohesion: 0.15
Nodes (17): GameCanvas(), coalesce(), nextDraw(), ss(), lerpHex(), waterTint(), cloudTex(), createScene() (+9 more)

### Community 23 - "world2.js"
Cohesion: 0.13
Nodes (18): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+10 more)

### Community 24 - "PlayersTab.jsx"
Cohesion: 0.21
Nodes (14): PLACE_LABEL, posLabel(), RACE_LABEL, STAT_GROUPS, statDiff(), SUMMON_FIELDS, summonDiff(), Characters() (+6 more)

### Community 25 - "react-redux"
Cohesion: 0.21
Nodes (13): react-redux, useRefreshMe(), Chip(), DirArrow(), DIRS, Gauge(), TopBar(), Wheel() (+5 more)

### Community 26 - "terrain"
Cohesion: 0.30
Nodes (13): FLY, FLY_Y, LEVEL_H, levelAt(), memo, ring(), ROCK, SKY (+5 more)

### Community 27 - "admin.js"
Cohesion: 0.28
Nodes (9): ago(), Dashboard(), KPI, Accounts(), matches(), norm(), Search(), Ad (+1 more)

### Community 28 - "RankReq.jsx"
Cohesion: 0.31
Nodes (9): condBody(), condDraft(), condSummary(), MODES, Path(), RankReq(), reqBody(), reqDraft() (+1 more)

### Community 29 - "ChatDock.jsx"
Cohesion: 0.49
Nodes (7): Chat(), ChatDock(), Mail(), ago(), CHANNELS, groupChat(), reSubject()

### Community 30 - "compressImage.js"
Cohesion: 0.39
Nodes (7): ATTEMPTS, compressImage(), fitSize(), KEEP, MAX_BYTES, MAX_IMAGES, toBase64()

### Community 31 - "XpRank.jsx"
Cohesion: 0.61
Nodes (5): diffLabel(), rankPercent(), rowsOf(), tableOf(), XpRank()

### Community 32 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `Guild.jsx`, `ItemsTab.jsx`, `index.jsx`, `TileCard.jsx`, `Panels.jsx`, `MonsterDetails.jsx`, `api.js`, `Forum.jsx`, `ResourcesTab.jsx`, `Races.jsx`, `App.jsx`, `SidePanel.jsx`, `Empty`, `Capital.jsx`, `createScene`, `PlayersTab.jsx`, `react-redux`, `admin.js`, `RankReq.jsx`, `ChatDock.jsx`, `XpRank.jsx`?**
  _High betweenness centrality (0.175) - this node is a cross-community bridge._
- **Should `Guild.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07343987823439878 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `Guild.jsx`, `ItemsTab.jsx`, `entities.js`, `index.jsx`, `TileCard.jsx`, `Panels.jsx`, `MonsterDetails.jsx`, `api.js`, `Forum.jsx`, `ResourcesTab.jsx`, `Races.jsx`, `react`, `Capital.jsx`, `createScene`, `PlayersTab.jsx`, `react-redux`, `terrain`, `admin.js`, `RankReq.jsx`, `ChatDock.jsx`, `compressImage.js`, `XpRank.jsx`?**
  _High betweenness centrality (0.141) - this node is a cross-community bridge._
- **Should `ItemsTab.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08408249603384453 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Guild.jsx`, `ItemsTab.jsx`, `entities.js`, `index.jsx`, `TileCard.jsx`, `Panels.jsx`, `MonsterDetails.jsx`, `api.js`, `Forum.jsx`, `ResourcesTab.jsx`, `api`, `Races.jsx`, `App.jsx`, `SidePanel.jsx`, `Empty`, `Capital.jsx`, `createScene`, `PlayersTab.jsx`, `react-redux`, `admin.js`, `RankReq.jsx`, `ChatDock.jsx`, `XpRank.jsx`?**
  _High betweenness centrality (0.116) - this node is a cross-community bridge._
- **Should `entities.js` be split into smaller, more focused modules?**
  _Cohesion score 0.10289115646258504 - nodes in this community are weakly interconnected._
- **Should `index.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10299003322259136 - nodes in this community are weakly interconnected._