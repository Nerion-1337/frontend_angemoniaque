# Graph Report - front  (2026-12-03)

## Corpus Check
- 196 files · ~123,288 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 995 nodes · 3367 edges · 33 communities (32 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 27 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3671cb74`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Guild.jsx
- SidePanel.jsx
- vitest
- MonsterDetails.jsx
- entities.js
- TileCard.jsx
- Races.jsx
- SpellFx.jsx
- Panels.jsx
- creatures.js
- Empty
- terrain
- with
- relief.js
- lucide-react
- PlayersTab.jsx
- terrain.js
- Login.jsx
- api
- ResourcesTab.jsx
- MapLegend.jsx
- package.json
- world2.js
- react
- BugReport.jsx
- GameCanvas.jsx
- StatCostsTab.jsx
- api.js
- CombatXp.jsx
- StartKit.jsx
- XpRank.jsx
- AGENTS.md — ia_agent / front

## God Nodes (most connected - your core abstractions)
1. `api()` - 135 edges
2. `react` - 65 edges
3. `vitest` - 57 edges
4. `lucide-react` - 49 edges
5. `Empty()` - 46 edges
6. `react-redux` - 43 edges
7. `terrain()` - 34 edges
8. `Pick()` - 30 edges
9. `confirmDel()` - 29 edges
10. `Ad` - 28 edges

## Surprising Connections (you probably didn't know these)
- `find()` --calls--> `terrain()`  [EXTRACTED]
  test/lib.test.js → src/lib/terrain.js
- `stepInto()` --calls--> `pathEnergy()`  [EXTRACTED]
  test/lib.test.js → src/lib/energy.js
- `ResourcesTab()` --indirect_call--> `groupDraft()`  [INFERRED]
  src/admin/ResourcesTab.jsx → src/admin/building.js
- `scan()` --calls--> `levelAt()`  [EXTRACTED]
  test/levels.test.js → src/lib/levels.js
- `scan()` --calls--> `terrain()`  [EXTRACTED]
  test/levels.test.js → src/lib/terrain.js

## Import Cycles
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (33 total, 1 thin omitted)

### Community 0 - "Guild.jsx"
Cohesion: 0.07
Nodes (58): Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), Arrows() (+50 more)

### Community 1 - "SidePanel.jsx"
Cohesion: 0.07
Nodes (49): react-dom@^18, react-dom, bonusesBody(), CORE_FAMILIES, ITEM_SLOT_LABEL, ITEM_SLOTS, ITEM_STATS, itemBody() (+41 more)

### Community 2 - "vitest"
Cohesion: 0.07
Nodes (41): vitest, moveKey(), orderKeys(), read(), useNavOrder(), Backdrop(), Chat(), ChatDock() (+33 more)

### Community 3 - "MonsterDetails.jsx"
Cohesion: 0.08
Nodes (48): Appearance(), Preview(), structureRespawnBody(), structureRespawnDraft(), COLORS, MiniMap(), capLabel(), capsToMaxCaps() (+40 more)

### Community 4 - "entities.js"
Cohesion: 0.07
Nodes (46): three, make(), RACE_TABS, StructureLook(), SGlyph(), StructureIcon(), hash(), FACTORY_GROUPS (+38 more)

### Community 5 - "TileCard.jsx"
Cohesion: 0.08
Nodes (38): hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, hex(), TilesTab(), StructureModal(), cache (+30 more)

### Community 6 - "Races.jsx"
Cohesion: 0.12
Nodes (35): activationBody(), activationsBody(), activationSummary(), bonusUnused(), buildingBody(), buildingDraft(), changedOnly(), ELEMENT_KIND (+27 more)

### Community 7 - "SpellFx.jsx"
Cohesion: 0.12
Nodes (29): Rarities(), newKey(), raritiesBody(), removedKeys(), REQUIRED, slug(), USABLE_KINDS, USABLE_LABEL (+21 more)

### Community 8 - "Panels.jsx"
Cohesion: 0.12
Nodes (32): Admin, App(), Account(), RACE, raceName(), Compass(), GameCanvas(), useRefreshMe() (+24 more)

### Community 9 - "creatures.js"
Cohesion: 0.28
Nodes (35): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+27 more)

### Community 10 - "Empty"
Cohesion: 0.16
Nodes (25): BuildingSpells(), ago(), Dashboard(), KPI, Divine(), Families(), familyLabel(), validFamilyKey() (+17 more)

### Community 11 - "terrain"
Cohesion: 0.13
Nodes (27): FLY, FLY_Y, LEVEL_H, levelAt(), memo, ring(), ROCK, SKY (+19 more)

### Community 12 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 13 - "relief.js"
Cohesion: 0.11
Nodes (26): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+18 more)

### Community 14 - "lucide-react"
Cohesion: 0.16
Nodes (20): lucide-react, react-redux, blessingCost(), faithBody(), STAT_LABEL, tierBody(), tierExample(), FaithTab() (+12 more)

### Community 15 - "PlayersTab.jsx"
Cohesion: 0.17
Nodes (20): cleanRes(), PLACE_LABEL, posLabel(), qty(), sameRes(), STAT_GROUPS, STAT_KEYS, statDiff() (+12 more)

### Community 16 - "terrain.js"
Cohesion: 0.10
Nodes (21): CODES, FEATURES, H, ROWS, W, BURN_DAMAGE, BY_CODE, CELLS (+13 more)

### Community 17 - "Login.jsx"
Cohesion: 0.21
Nodes (19): AccountSettings(), CharSelect(), GIcon(), GoogleLogin(), HomeLinks(), LatestNews(), Login(), Logo() (+11 more)

### Community 18 - "api"
Cohesion: 0.16
Nodes (21): RuleForms(), RulesList(), History(), BugStatus(), BugThread(), fmtDate(), Img(), CharCard() (+13 more)

### Community 19 - "ResourcesTab.jsx"
Cohesion: 0.25
Nodes (19): area(), cellResource(), cellRoll(), KIND_NAME, KINDS, naturalScan(), newShare(), overLimit() (+11 more)

### Community 20 - "MapLegend.jsx"
Cohesion: 0.17
Nodes (16): hex(), Hint(), LegendAngDem(), MapLegend(), Name(), RES2_BY_ID, RESOURCES2, SIDES (+8 more)

### Community 21 - "package.json"
Cohesion: 0.11
Nodes (19): dependencies, lucide-react@^0.460.0, react@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies, vite@^5 (+11 more)

### Community 22 - "world2.js"
Cohesion: 0.13
Nodes (18): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+10 more)

### Community 23 - "react"
Cohesion: 0.21
Nodes (14): react, Pick(), PLACES, PlayerWealth(), ResList(), condBody(), condDraft(), condSummary() (+6 more)

### Community 24 - "BugReport.jsx"
Cohesion: 0.25
Nodes (12): BugReport(), mo(), NewReport(), Tabs(), useTab(), ATTEMPTS, compressImage(), fitSize() (+4 more)

### Community 25 - "GameCanvas.jsx"
Cohesion: 0.23
Nodes (11): Chip(), DirArrow(), DIRS, Gauge(), TopBar(), Wheel(), pct(), A (+3 more)

### Community 26 - "StatCostsTab.jsx"
Cohesion: 0.44
Nodes (9): MAX_TIERS, multisOf(), newRule(), num(), preview(), ruleBody(), STAT_LABEL, upgradeCost() (+1 more)

### Community 27 - "api.js"
Cohesion: 0.29
Nodes (7): setToken(), token, postAuth(), applyRaceColors(), loadRaceColors(), raceCss(), rgb()

### Community 28 - "CombatXp.jsx"
Cohesion: 0.39
Nodes (5): COMBAT_FIELDS, COMBAT_KEYS, combatBody(), CombatXp(), rankCombatValue()

### Community 29 - "StartKit.jsx"
Cohesion: 0.61
Nodes (5): int(), kitBody(), kitDraft(), kitSummary(), StartKit()

### Community 30 - "XpRank.jsx"
Cohesion: 0.61
Nodes (5): diffLabel(), rankPercent(), rowsOf(), tableOf(), XpRank()

### Community 31 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `Guild.jsx`, `SidePanel.jsx`, `vitest`, `MonsterDetails.jsx`, `TileCard.jsx`, `Races.jsx`, `SpellFx.jsx`, `Panels.jsx`, `Empty`, `lucide-react`, `PlayersTab.jsx`, `Login.jsx`, `ResourcesTab.jsx`, `react`, `BugReport.jsx`, `GameCanvas.jsx`, `StatCostsTab.jsx`, `api.js`, `CombatXp.jsx`, `StartKit.jsx`, `XpRank.jsx`?**
  _High betweenness centrality (0.164) - this node is a cross-community bridge._
- **Should `Guild.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07071455016660497 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `Guild.jsx`, `SidePanel.jsx`, `MonsterDetails.jsx`, `entities.js`, `TileCard.jsx`, `Races.jsx`, `SpellFx.jsx`, `Empty`, `terrain`, `PlayersTab.jsx`, `Login.jsx`, `ResourcesTab.jsx`, `MapLegend.jsx`, `package.json`, `react`, `BugReport.jsx`, `GameCanvas.jsx`, `StatCostsTab.jsx`, `api.js`, `CombatXp.jsx`, `StartKit.jsx`, `XpRank.jsx`?**
  _High betweenness centrality (0.152) - this node is a cross-community bridge._
- **Should `SidePanel.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0670762928827445 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Guild.jsx`, `SidePanel.jsx`, `vitest`, `MonsterDetails.jsx`, `entities.js`, `TileCard.jsx`, `Races.jsx`, `SpellFx.jsx`, `Panels.jsx`, `Empty`, `lucide-react`, `PlayersTab.jsx`, `Login.jsx`, `api`, `ResourcesTab.jsx`, `package.json`, `BugReport.jsx`, `GameCanvas.jsx`, `StatCostsTab.jsx`, `CombatXp.jsx`, `StartKit.jsx`, `XpRank.jsx`?**
  _High betweenness centrality (0.127) - this node is a cross-community bridge._
- **Should `vitest` be split into smaller, more focused modules?**
  _Cohesion score 0.06963645673323093 - nodes in this community are weakly interconnected._
- **Should `MonsterDetails.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08461131676361713 - nodes in this community are weakly interconnected._