# Graph Report - front  (2026-12-03)

## Corpus Check
- 180 files · ~113,326 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 921 nodes · 3128 edges · 35 communities (33 shown, 2 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 25 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `daf4b413`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Guild.jsx
- vitest
- SidePanel.jsx
- entities.js
- Races.jsx
- TileCard.jsx
- PlayersTab.jsx
- Empty
- Panels.jsx
- creatures.js
- MonsterDetails.jsx
- terrain.js
- Login.jsx
- with
- lucide-react
- package.json
- api
- relief.js
- Forum.jsx
- MapLegend.jsx
- world2.js
- react
- StructuresTab.jsx
- createScene
- terrain
- PactTab.jsx
- password.js
- StatCostsTab.jsx
- ChatDock.jsx
- compressImage.js
- TopBar.jsx
- AGENTS.md — ia_agent / front
- navOrder.js
- ChestGold.jsx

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
- `scan()` --calls--> `levelAt()`  [EXTRACTED]
  test/levels.test.js → src/lib/levels.js

## Import Cycles
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (35 total, 2 thin omitted)

### Community 0 - "Guild.jsx"
Cohesion: 0.06
Nodes (61): Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), Arrows() (+53 more)

### Community 1 - "vitest"
Cohesion: 0.09
Nodes (37): vitest, activationBody(), activationsBody(), activationSummary(), bonusUnused(), buildingBody(), buildingDraft(), changedOnly() (+29 more)

### Community 2 - "SidePanel.jsx"
Cohesion: 0.10
Nodes (43): Capital(), capTheme(), Empty(), itemStat(), THEME, useRefreshMe(), ItemFilters(), toggle() (+35 more)

### Community 3 - "entities.js"
Cohesion: 0.10
Nodes (38): three, Appearance(), Preview(), CreatureIcon(), Glyph(), L, CREATURE, CREATURES (+30 more)

### Community 4 - "Races.jsx"
Cohesion: 0.10
Nodes (31): ActivationEditor(), COMBAT_FIELDS, COMBAT_KEYS, combatBody(), CombatXp(), rankCombatValue(), jsonText(), RaceRules() (+23 more)

### Community 5 - "TileCard.jsx"
Cohesion: 0.10
Nodes (32): hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, hex(), TilesTab(), StructureModal(), cache (+24 more)

### Community 6 - "PlayersTab.jsx"
Cohesion: 0.10
Nodes (26): bonusesBody(), CORE_FAMILIES, familyLabel(), ITEM_SLOT_LABEL, ITEM_SLOTS, ITEM_STATS, itemBody(), NUM (+18 more)

### Community 7 - "Empty"
Cohesion: 0.15
Nodes (28): Divine(), Families(), blank, ItemsTab(), RARITIES, RARITY_LABEL, USABLE_KINDS, USABLE_LABEL (+20 more)

### Community 8 - "Panels.jsx"
Cohesion: 0.11
Nodes (30): Admin, App(), BugReport(), Compass(), GameCanvas(), Location(), ActionsPanel(), Bless() (+22 more)

### Community 9 - "creatures.js"
Cohesion: 0.28
Nodes (35): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+27 more)

### Community 10 - "MonsterDetails.jsx"
Cohesion: 0.16
Nodes (29): structureRespawnBody(), structureRespawnDraft(), capLabel(), capsToMaxCaps(), EMPTY(), equipLabel(), InstXp(), LIMIT_KIND (+21 more)

### Community 11 - "terrain.js"
Cohesion: 0.09
Nodes (24): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3 (+16 more)

### Community 12 - "Login.jsx"
Cohesion: 0.17
Nodes (21): Account(), RACE, raceName(), AccountSettings(), Backdrop(), CharCard(), CharManager(), RACES (+13 more)

### Community 13 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 14 - "lucide-react"
Cohesion: 0.18
Nodes (19): lucide-react, ago(), Dashboard(), KPI, Admin(), ICONS, SECTIONS, SUBS (+11 more)

### Community 15 - "package.json"
Cohesion: 0.10
Nodes (22): dependencies, lucide-react@^0.460.0, react@^18, react-dom@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies (+14 more)

### Community 16 - "api"
Cohesion: 0.19
Nodes (20): History(), mo(), NewReport(), BugStatus(), BugThread(), fmtDate(), Img(), BLANK (+12 more)

### Community 17 - "relief.js"
Cohesion: 0.12
Nodes (23): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+15 more)

### Community 18 - "Forum.jsx"
Cohesion: 0.26
Nodes (20): Author(), Badges(), Category(), Compose(), Forum(), go(), Home_(), Legal() (+12 more)

### Community 19 - "MapLegend.jsx"
Cohesion: 0.21
Nodes (14): hex(), Hint(), LegendAngDem(), MapLegend(), Name(), RES2_BY_ID, RESOURCES2, SIDES (+6 more)

### Community 20 - "world2.js"
Cohesion: 0.13
Nodes (18): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+10 more)

### Community 21 - "react"
Cohesion: 0.23
Nodes (12): react, react-redux, elementDraft(), ActivationElements(), ResQty(), Pick(), Path(), FACTION_FR (+4 more)

### Community 22 - "StructuresTab.jsx"
Cohesion: 0.19
Nodes (15): MODELS, BuildingSpells(), FIELDS, jsonOr(), URL_KIND, RuleForms(), RulesList(), COLORS (+7 more)

### Community 23 - "createScene"
Cohesion: 0.15
Nodes (16): coalesce(), nextDraw(), ss(), lerpHex(), waterTint(), cloudTex(), createScene(), animMotes() (+8 more)

### Community 24 - "terrain"
Cohesion: 0.30
Nodes (13): FLY, FLY_Y, LEVEL_H, levelAt(), memo, ring(), ROCK, SKY (+5 more)

### Community 25 - "PactTab.jsx"
Cohesion: 0.30
Nodes (9): blessingCost(), faithBody(), STAT_LABEL, tierBody(), tierExample(), FaithTab(), blank, FIELDS (+1 more)

### Community 26 - "password.js"
Cohesion: 0.32
Nodes (9): bits(), checklist(), classes(), COMMON, LEVELS, passwordOk(), strength(), solve() (+1 more)

### Community 27 - "StatCostsTab.jsx"
Cohesion: 0.44
Nodes (9): MAX_TIERS, multisOf(), newRule(), num(), preview(), ruleBody(), STAT_LABEL, upgradeCost() (+1 more)

### Community 28 - "ChatDock.jsx"
Cohesion: 0.49
Nodes (7): Chat(), ChatDock(), Mail(), ago(), CHANNELS, groupChat(), reSubject()

### Community 29 - "compressImage.js"
Cohesion: 0.39
Nodes (7): ATTEMPTS, compressImage(), fitSize(), KEEP, MAX_BYTES, MAX_IMAGES, toBase64()

### Community 30 - "TopBar.jsx"
Cohesion: 0.43
Nodes (7): Chip(), DirArrow(), DIRS, Gauge(), TopBar(), Wheel(), pct()

### Community 31 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

### Community 32 - "navOrder.js"
Cohesion: 0.67
Nodes (4): moveKey(), orderKeys(), read(), useNavOrder()

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `Guild.jsx`, `vitest`, `SidePanel.jsx`, `Races.jsx`, `TileCard.jsx`, `PlayersTab.jsx`, `Empty`, `Panels.jsx`, `MonsterDetails.jsx`, `Login.jsx`, `lucide-react`, `Forum.jsx`, `react`, `StructuresTab.jsx`, `PactTab.jsx`, `StatCostsTab.jsx`, `ChatDock.jsx`, `TopBar.jsx`?**
  _High betweenness centrality (0.175) - this node is a cross-community bridge._
- **Should `Guild.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06455696202531645 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `Guild.jsx`, `SidePanel.jsx`, `entities.js`, `Races.jsx`, `TileCard.jsx`, `PlayersTab.jsx`, `Empty`, `Panels.jsx`, `MonsterDetails.jsx`, `lucide-react`, `package.json`, `MapLegend.jsx`, `react`, `StructuresTab.jsx`, `createScene`, `terrain`, `PactTab.jsx`, `password.js`, `StatCostsTab.jsx`, `ChatDock.jsx`, `compressImage.js`, `navOrder.js`, `ChestGold.jsx`?**
  _High betweenness centrality (0.140) - this node is a cross-community bridge._
- **Should `vitest` be split into smaller, more focused modules?**
  _Cohesion score 0.08571428571428572 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Guild.jsx`, `vitest`, `SidePanel.jsx`, `entities.js`, `Races.jsx`, `TileCard.jsx`, `PlayersTab.jsx`, `Empty`, `Panels.jsx`, `MonsterDetails.jsx`, `Login.jsx`, `lucide-react`, `package.json`, `api`, `Forum.jsx`, `StructuresTab.jsx`, `PactTab.jsx`, `StatCostsTab.jsx`, `ChatDock.jsx`, `navOrder.js`, `ChestGold.jsx`?**
  _High betweenness centrality (0.116) - this node is a cross-community bridge._
- **Should `SidePanel.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09506531204644413 - nodes in this community are weakly interconnected._
- **Should `entities.js` be split into smaller, more focused modules?**
  _Cohesion score 0.10289115646258504 - nodes in this community are weakly interconnected._