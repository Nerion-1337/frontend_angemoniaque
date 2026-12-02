# Graph Report - front  (2026-12-02)

## Corpus Check
- 164 files · ~106,930 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 861 nodes · 2913 edges · 26 communities (25 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 24 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `243b0a86`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Panels.jsx
- api
- ItemsTab.jsx
- Guild.jsx
- entities.js
- vitest
- index.jsx
- creatures.js
- MonsterDetails.jsx
- TileCard.jsx
- terrain.js
- terrain
- with
- Races.jsx
- relief.js
- ResourcesTab.jsx
- StructuresTab.jsx
- world2.js
- MapLegend.jsx
- building.js
- RankReq.jsx
- Empty
- XpRank.jsx
- ui.jsx
- AGENTS.md — ia_agent / front

## God Nodes (most connected - your core abstractions)
1. `api()` - 122 edges
2. `react` - 57 edges
3. `vitest` - 45 edges
4. `lucide-react` - 43 edges
5. `Empty()` - 42 edges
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
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (26 total, 1 thin omitted)

### Community 0 - "Panels.jsx"
Cohesion: 0.05
Nodes (81): react-redux, Account(), RACE, raceName(), Capital(), capTheme(), Empty(), Filters() (+73 more)

### Community 1 - "api"
Cohesion: 0.06
Nodes (74): lucide-react, react, Admin, App(), AccountSettings(), Backdrop(), CharCard(), CharManager() (+66 more)

### Community 2 - "ItemsTab.jsx"
Cohesion: 0.06
Nodes (59): bonusesBody(), CORE_FAMILIES, Divine(), Families(), familyLabel(), ITEM_SLOT_LABEL, ITEM_SLOTS, ITEM_STATS (+51 more)

### Community 3 - "Guild.jsx"
Cohesion: 0.11
Nodes (41): Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), Arrows() (+33 more)

### Community 4 - "entities.js"
Cohesion: 0.10
Nodes (38): three, Appearance(), Preview(), CreatureIcon(), Glyph(), L, CREATURE, CREATURES (+30 more)

### Community 5 - "vitest"
Cohesion: 0.06
Nodes (31): dependencies, lucide-react@^0.460.0, react@^18, react-dom@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies (+23 more)

### Community 6 - "index.jsx"
Cohesion: 0.12
Nodes (26): blessingCost(), faithBody(), STAT_LABEL, tierBody(), tierExample(), FaithTab(), Admin(), ICONS (+18 more)

### Community 7 - "creatures.js"
Cohesion: 0.28
Nodes (35): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+27 more)

### Community 8 - "MonsterDetails.jsx"
Cohesion: 0.16
Nodes (29): structureRespawnBody(), structureRespawnDraft(), capLabel(), capsToMaxCaps(), EMPTY(), equipLabel(), InstXp(), LIMIT_KIND (+21 more)

### Community 9 - "TileCard.jsx"
Cohesion: 0.13
Nodes (26): hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, hex(), TilesTab(), cache, cellCost() (+18 more)

### Community 10 - "terrain.js"
Cohesion: 0.09
Nodes (24): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3 (+16 more)

### Community 11 - "terrain"
Cohesion: 0.15
Nodes (24): FLY, FLY_Y, LEVEL_H, levelAt(), memo, ring(), ROCK, SKY (+16 more)

### Community 12 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 13 - "Races.jsx"
Cohesion: 0.18
Nodes (18): ActivationEditor(), COMBAT_FIELDS, COMBAT_KEYS, combatBody(), CombatXp(), rankCombatValue(), jsonText(), RaceRules() (+10 more)

### Community 14 - "relief.js"
Cohesion: 0.11
Nodes (26): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+18 more)

### Community 15 - "ResourcesTab.jsx"
Cohesion: 0.23
Nodes (20): activationSummary(), area(), cellResource(), cellRoll(), KIND_NAME, KINDS, naturalScan(), newShare() (+12 more)

### Community 16 - "StructuresTab.jsx"
Cohesion: 0.18
Nodes (17): MODELS, FIELDS, jsonOr(), URL_KIND, RuleForms(), RulesList(), COLORS, MiniMap() (+9 more)

### Community 17 - "world2.js"
Cohesion: 0.13
Nodes (18): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+10 more)

### Community 18 - "MapLegend.jsx"
Cohesion: 0.21
Nodes (12): hex(), LegendAngDem(), MapLegend(), RES2_BY_ID, RESOURCES2, SIDES, ZONES2, GROUPS (+4 more)

### Community 19 - "building.js"
Cohesion: 0.30
Nodes (10): activationBody(), activationsBody(), bonusUnused(), buildingBody(), buildingDraft(), changedOnly(), groupDraft(), groupSummary() (+2 more)

### Community 20 - "RankReq.jsx"
Cohesion: 0.31
Nodes (9): condBody(), condDraft(), condSummary(), MODES, Path(), RankReq(), reqBody(), reqDraft() (+1 more)

### Community 21 - "Empty"
Cohesion: 0.38
Nodes (9): ELEMENT_KIND, elementDraft(), slotTierPrices(), ActivationElements(), BuildingExtras(), BuildingSpells(), ResQty(), Pick() (+1 more)

### Community 22 - "XpRank.jsx"
Cohesion: 0.61
Nodes (5): diffLabel(), rankPercent(), rowsOf(), tableOf(), XpRank()

### Community 23 - "ui.jsx"
Cohesion: 0.48
Nodes (5): ago(), Dashboard(), KPI, matches(), norm()

### Community 24 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `Panels.jsx`, `ItemsTab.jsx`, `Guild.jsx`, `vitest`, `index.jsx`, `MonsterDetails.jsx`, `TileCard.jsx`, `Races.jsx`, `ResourcesTab.jsx`, `StructuresTab.jsx`, `RankReq.jsx`, `Empty`, `XpRank.jsx`, `ui.jsx`?**
  _High betweenness centrality (0.173) - this node is a cross-community bridge._
- **Should `Panels.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05216067009328003 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `Panels.jsx`, `api`, `ItemsTab.jsx`, `Guild.jsx`, `entities.js`, `index.jsx`, `MonsterDetails.jsx`, `TileCard.jsx`, `terrain`, `Races.jsx`, `ResourcesTab.jsx`, `StructuresTab.jsx`, `MapLegend.jsx`, `building.js`, `RankReq.jsx`, `XpRank.jsx`?**
  _High betweenness centrality (0.134) - this node is a cross-community bridge._
- **Should `api` be split into smaller, more focused modules?**
  _Cohesion score 0.064501679731243 - nodes in this community are weakly interconnected._
- **Why does `react` connect `api` to `Panels.jsx`, `ItemsTab.jsx`, `Guild.jsx`, `entities.js`, `vitest`, `index.jsx`, `MonsterDetails.jsx`, `TileCard.jsx`, `Races.jsx`, `ResourcesTab.jsx`, `StructuresTab.jsx`, `RankReq.jsx`, `Empty`, `XpRank.jsx`, `ui.jsx`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **Should `ItemsTab.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06052393857271906 - nodes in this community are weakly interconnected._
- **Should `Guild.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10745098039215686 - nodes in this community are weakly interconnected._