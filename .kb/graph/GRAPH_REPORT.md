# Graph Report - front  (2026-12-04)

## Corpus Check
- 204 files · ~130,057 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 1036 nodes · 3542 edges · 39 communities (38 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 27 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4f2b42fc`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- entities.js
- Forum.jsx
- vitest
- Guild.jsx
- MonsterDetails.jsx
- creatures.js
- Login.jsx
- StructuresTab.jsx
- SpellsTab.jsx
- SidePanel.jsx
- PlayersTab.jsx
- Races.jsx
- terrain.js
- with
- BugReport.jsx
- Panels.jsx
- lucide-react
- relief.js
- ResourcesTab.jsx
- Capital.jsx
- createScene
- package.json
- TopBar.jsx
- api
- world2.js
- ui.jsx
- rarities.js
- App.jsx
- TileCard.jsx
- terrain
- react
- lib.test.js
- MapLegend.jsx
- StatCostsTab.jsx
- rankReq.js
- ChatDock.jsx
- TilesTab.jsx
- AGENTS.md — ia_agent / front

## God Nodes (most connected - your core abstractions)
1. `api()` - 140 edges
2. `react` - 66 edges
3. `vitest` - 60 edges
4. `lucide-react` - 50 edges
5. `Empty()` - 46 edges
6. `react-redux` - 43 edges
7. `terrain()` - 34 edges
8. `Pick()` - 33 edges
9. `confirmDel()` - 29 edges
10. `createScene()` - 29 edges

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

## Communities (39 total, 1 thin omitted)

### Community 0 - "entities.js"
Cohesion: 0.06
Nodes (63): three, Appearance(), Preview(), make(), RACE_TABS, StructureLook(), CreatureIcon(), Glyph() (+55 more)

### Community 1 - "Forum.jsx"
Cohesion: 0.08
Nodes (53): asChar(), AsPicker(), Author(), Badges(), Category(), Compose(), Forum(), go() (+45 more)

### Community 2 - "vitest"
Cohesion: 0.07
Nodes (27): vitest, bonusesBody(), CORE_FAMILIES, familyLabel(), ITEM_SLOT_LABEL, ITEM_SLOTS, ITEM_STATS, itemBody() (+19 more)

### Community 3 - "Guild.jsx"
Cohesion: 0.11
Nodes (40): Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), Arrows() (+32 more)

### Community 4 - "MonsterDetails.jsx"
Cohesion: 0.14
Nodes (32): structureRespawnBody(), structureRespawnDraft(), COLORS, MiniMap(), ATTACK_MODES, capLabel(), capsToMaxCaps(), EMPTY() (+24 more)

### Community 5 - "creatures.js"
Cohesion: 0.28
Nodes (35): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+27 more)

### Community 6 - "Login.jsx"
Cohesion: 0.15
Nodes (25): AccountSettings(), Backdrop(), CharCard(), CharManager(), RACES, CharSelect(), GIcon(), GoogleLogin() (+17 more)

### Community 7 - "StructuresTab.jsx"
Cohesion: 0.14
Nodes (25): activationBody(), activationsBody(), activationSummary(), buildingBody(), buildingDraft(), changedOnly(), FAM_KIND, groupDraft() (+17 more)

### Community 8 - "SpellsTab.jsx"
Cohesion: 0.15
Nodes (25): SpellEffects(), useSummonables(), blank(), numOr(), SpellsTab(), cellSpells(), AFFECTS_LABEL, capBody() (+17 more)

### Community 9 - "SidePanel.jsx"
Cohesion: 0.13
Nodes (29): react-dom, Info(), rarClass(), Rarity(), BONUS_LABEL, condText(), DLABEL, FILTERS (+21 more)

### Community 10 - "PlayersTab.jsx"
Cohesion: 0.14
Nodes (25): cleanRes(), PLACE_LABEL, posLabel(), qty(), RACE_LABEL, sameRes(), STAT_GROUPS, STAT_KEYS (+17 more)

### Community 11 - "Races.jsx"
Cohesion: 0.17
Nodes (20): ActivationEditor(), COMBAT_FIELDS, COMBAT_KEYS, combatBody(), CombatXp(), rankCombatValue(), jsonText(), RaceRules() (+12 more)

### Community 12 - "terrain.js"
Cohesion: 0.09
Nodes (24): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3 (+16 more)

### Community 13 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 14 - "BugReport.jsx"
Cohesion: 0.15
Nodes (23): History(), mo(), NewReport(), BugStatus(), BugThread(), fmtDate(), Img(), BLANK (+15 more)

### Community 15 - "Panels.jsx"
Cohesion: 0.14
Nodes (21): Modal(), ActionsPanel(), Bless(), blessCost(), BUILD, Craft(), LOCO_FR, mapResources() (+13 more)

### Community 16 - "lucide-react"
Cohesion: 0.17
Nodes (19): lucide-react, react-redux, blessingCost(), faithBody(), STAT_LABEL, tierBody(), tierExample(), FaithTab() (+11 more)

### Community 17 - "relief.js"
Cohesion: 0.12
Nodes (23): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+15 more)

### Community 18 - "ResourcesTab.jsx"
Cohesion: 0.25
Nodes (19): area(), cellResource(), cellRoll(), KIND_NAME, KINDS, naturalScan(), newShare(), overLimit() (+11 more)

### Community 19 - "Capital.jsx"
Cohesion: 0.18
Nodes (19): Account(), RACE, raceName(), Capital(), capTheme(), Empty(), itemStat(), THEME (+11 more)

### Community 20 - "createScene"
Cohesion: 0.12
Nodes (18): coalesce(), nextDraw(), ss(), lerpHex(), waterTint(), zoneEdges(), cloudTex(), createScene() (+10 more)

### Community 21 - "package.json"
Cohesion: 0.11
Nodes (20): dependencies, lucide-react@^0.460.0, react@^18, react-dom@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies (+12 more)

### Community 22 - "TopBar.jsx"
Cohesion: 0.18
Nodes (15): GameCanvas(), useRefreshMe(), Chip(), DirArrow(), DIRS, Gauge(), TopBar(), Wheel() (+7 more)

### Community 23 - "api"
Cohesion: 0.23
Nodes (15): Divine(), Families(), URL_KIND, RuleForms(), RulesList(), blank, ItemsTab(), usableBadge() (+7 more)

### Community 24 - "world2.js"
Cohesion: 0.13
Nodes (18): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+10 more)

### Community 25 - "ui.jsx"
Cohesion: 0.21
Nodes (13): ago(), Dashboard(), KPI, recipeBody(), recipeDraft(), resLabel(), TARGET_LABEL, RACE_FR (+5 more)

### Community 26 - "rarities.js"
Cohesion: 0.22
Nodes (14): Rarities(), newKey(), raritiesBody(), removedKeys(), REQUIRED, slug(), USABLE_KINDS, USABLE_LABEL (+6 more)

### Community 27 - "App.jsx"
Cohesion: 0.19
Nodes (14): Admin, App(), BugReport(), Compass(), KIND, Location(), FaithPanel(), KV() (+6 more)

### Community 28 - "TileCard.jsx"
Cohesion: 0.24
Nodes (14): cache, cellCost(), divCost(), Entity(), HEALTH, KIND, TileCard(), TileInfo() (+6 more)

### Community 29 - "terrain"
Cohesion: 0.28
Nodes (14): FLY, FLY_Y, LEVEL_H, levelAt(), levelLabel(), memo, ring(), ROCK (+6 more)

### Community 30 - "react"
Cohesion: 0.28
Nodes (13): react, AFFECTS, ELEMENT_KIND, elementDraft(), slotTierPrices(), ActivationElements(), BuildingExtras(), BuildingSpells() (+5 more)

### Community 31 - "lib.test.js"
Cohesion: 0.23
Nodes (10): COLORS, pathEnergy(), water(), GROUPS, RES_BY_ID, RESOURCES, costOf(), COSTS (+2 more)

### Community 32 - "MapLegend.jsx"
Cohesion: 0.32
Nodes (9): hex(), Hint(), LegendAngDem(), MapLegend(), Name(), RES2_BY_ID, RESOURCES2, SIDES (+1 more)

### Community 33 - "StatCostsTab.jsx"
Cohesion: 0.44
Nodes (9): MAX_TIERS, multisOf(), newRule(), num(), preview(), ruleBody(), STAT_LABEL, upgradeCost() (+1 more)

### Community 34 - "rankReq.js"
Cohesion: 0.33
Nodes (7): condBody(), condDraft(), condSummary(), MODES, reqBody(), reqDraft(), reqSummary()

### Community 35 - "ChatDock.jsx"
Cohesion: 0.49
Nodes (7): Chat(), ChatDock(), Mail(), ago(), CHANNELS, groupChat(), reSubject()

### Community 36 - "TilesTab.jsx"
Cohesion: 0.56
Nodes (6): hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, hex(), TilesTab()

### Community 37 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `Forum.jsx`, `vitest`, `Guild.jsx`, `MonsterDetails.jsx`, `Login.jsx`, `StructuresTab.jsx`, `SpellsTab.jsx`, `SidePanel.jsx`, `PlayersTab.jsx`, `Races.jsx`, `BugReport.jsx`, `Panels.jsx`, `lucide-react`, `ResourcesTab.jsx`, `Capital.jsx`, `TopBar.jsx`, `ui.jsx`, `rarities.js`, `App.jsx`, `TileCard.jsx`, `react`, `StatCostsTab.jsx`, `ChatDock.jsx`, `TilesTab.jsx`?**
  _High betweenness centrality (0.164) - this node is a cross-community bridge._
- **Should `entities.js` be split into smaller, more focused modules?**
  _Cohesion score 0.05690834473324213 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `entities.js`, `Forum.jsx`, `Guild.jsx`, `MonsterDetails.jsx`, `Login.jsx`, `StructuresTab.jsx`, `SpellsTab.jsx`, `PlayersTab.jsx`, `Races.jsx`, `BugReport.jsx`, `Panels.jsx`, `lucide-react`, `ResourcesTab.jsx`, `createScene`, `package.json`, `TopBar.jsx`, `ui.jsx`, `rarities.js`, `TileCard.jsx`, `terrain`, `lib.test.js`, `MapLegend.jsx`, `StatCostsTab.jsx`, `rankReq.js`, `ChatDock.jsx`, `TilesTab.jsx`?**
  _High betweenness centrality (0.136) - this node is a cross-community bridge._
- **Should `Forum.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07505827505827506 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `entities.js`, `Forum.jsx`, `vitest`, `Guild.jsx`, `MonsterDetails.jsx`, `Login.jsx`, `StructuresTab.jsx`, `SpellsTab.jsx`, `SidePanel.jsx`, `PlayersTab.jsx`, `Races.jsx`, `BugReport.jsx`, `Panels.jsx`, `lucide-react`, `ResourcesTab.jsx`, `Capital.jsx`, `package.json`, `TopBar.jsx`, `api`, `ui.jsx`, `rarities.js`, `App.jsx`, `TileCard.jsx`, `StatCostsTab.jsx`, `ChatDock.jsx`, `TilesTab.jsx`?**
  _High betweenness centrality (0.135) - this node is a cross-community bridge._
- **Should `vitest` be split into smaller, more focused modules?**
  _Cohesion score 0.0660377358490566 - nodes in this community are weakly interconnected._
- **Should `Guild.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1096938775510204 - nodes in this community are weakly interconnected._