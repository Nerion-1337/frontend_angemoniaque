# Graph Report - front  (2026-12-05)

## Corpus Check
- 205 files · ~131,812 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 1049 nodes · 3605 edges · 26 communities (25 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 27 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9547f8e8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Panels.jsx
- entities.js
- SidePanel.jsx
- Guild.jsx
- StructuresTab.jsx
- Forum.jsx
- vitest
- Races.jsx
- TileCard.jsx
- Empty
- creatures.js
- terrain
- api
- with
- ResourceMap.jsx
- relief.js
- SpellsTab.jsx
- index.jsx
- terrain.js
- ItemsTab.jsx
- ResourcesTab.jsx
- world2.js
- PactTab.jsx
- StatCostsTab.jsx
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

## Communities (26 total, 1 thin omitted)

### Community 0 - "Panels.jsx"
Cohesion: 0.06
Nodes (74): Admin, App(), Account(), RACE, raceName(), AccountSettings(), Backdrop(), BugReport() (+66 more)

### Community 1 - "entities.js"
Cohesion: 0.06
Nodes (63): three, Appearance(), Preview(), make(), RACE_TABS, StructureLook(), CreatureIcon(), Glyph() (+55 more)

### Community 2 - "SidePanel.jsx"
Cohesion: 0.06
Nodes (64): react-dom@^18, react-dom, Rarities(), newKey(), raritiesBody(), removedKeys(), REQUIRED, slug() (+56 more)

### Community 3 - "Guild.jsx"
Cohesion: 0.07
Nodes (63): Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), agoFr() (+55 more)

### Community 4 - "StructuresTab.jsx"
Cohesion: 0.07
Nodes (63): activationBody(), activationsBody(), activationSummary(), AFFECTS, buildingBody(), buildingDraft(), changedOnly(), ELEMENT_KIND (+55 more)

### Community 5 - "Forum.jsx"
Cohesion: 0.08
Nodes (52): History(), mo(), NewReport(), BugStatus(), BugThread(), fmtDate(), Img(), asChar() (+44 more)

### Community 6 - "vitest"
Cohesion: 0.06
Nodes (35): dependencies, lucide-react@^0.460.0, react@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies, vite@^5 (+27 more)

### Community 7 - "Races.jsx"
Cohesion: 0.09
Nodes (35): COMBAT_FIELDS, COMBAT_KEYS, combatBody(), CombatXp(), rankCombatValue(), RaceRules(), RULE_KEYS, rulesBody() (+27 more)

### Community 8 - "TileCard.jsx"
Cohesion: 0.08
Nodes (34): hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, SCOPE, StructureModal(), cache, cellCost() (+26 more)

### Community 9 - "Empty"
Cohesion: 0.13
Nodes (32): BuildingSpells(), ResQty(), Pick(), cleanRes(), PLACE_LABEL, posLabel(), qty(), sameRes() (+24 more)

### Community 10 - "creatures.js"
Cohesion: 0.28
Nodes (35): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+27 more)

### Community 11 - "terrain"
Cohesion: 0.12
Nodes (27): FLY, FLY_Y, LEVEL_H, levelAt(), levelLabel(), memo, ring(), ROCK (+19 more)

### Community 12 - "api"
Cohesion: 0.23
Nodes (14): lucide-react, react, react-redux, RuleForms(), RulesList(), FACTION_FR, rulesBody(), RulesTab() (+6 more)

### Community 13 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 14 - "ResourceMap.jsx"
Cohesion: 0.16
Nodes (19): KIND_COLOR, RES_COLOR, hex(), Hint(), LegendAngDem(), MapLegend(), Name(), RES2_BY_ID (+11 more)

### Community 15 - "relief.js"
Cohesion: 0.11
Nodes (26): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+18 more)

### Community 16 - "SpellsTab.jsx"
Cohesion: 0.21
Nodes (22): SpellEffects(), blank(), numOr(), SpellsTab(), AFFECTS_LABEL, capBody(), capLabel(), condBody() (+14 more)

### Community 17 - "index.jsx"
Cohesion: 0.14
Nodes (20): ago(), Dashboard(), KPI, Admin(), ICONS, SECTIONS, SUBS, RACE_LABEL (+12 more)

### Community 18 - "terrain.js"
Cohesion: 0.10
Nodes (21): CODES, FEATURES, H, ROWS, W, BURN_DAMAGE, BY_CODE, CELLS (+13 more)

### Community 19 - "ItemsTab.jsx"
Cohesion: 0.18
Nodes (20): bonusesBody(), CORE_FAMILIES, Divine(), Families(), familyLabel(), ITEM_SLOT_LABEL, ITEM_STATS, itemBody() (+12 more)

### Community 20 - "ResourcesTab.jsx"
Cohesion: 0.27
Nodes (19): area(), cellBody(), cellLabel(), cellResource(), cellRoll(), KIND_NAME, KINDS, naturalScan() (+11 more)

### Community 21 - "world2.js"
Cohesion: 0.13
Nodes (18): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+10 more)

### Community 22 - "PactTab.jsx"
Cohesion: 0.30
Nodes (9): blessingCost(), faithBody(), STAT_LABEL, tierBody(), tierExample(), FaithTab(), blank, FIELDS (+1 more)

### Community 23 - "StatCostsTab.jsx"
Cohesion: 0.44
Nodes (9): MAX_TIERS, multisOf(), newRule(), num(), preview(), ruleBody(), STAT_LABEL, upgradeCost() (+1 more)

### Community 24 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `Panels.jsx`, `SidePanel.jsx`, `Guild.jsx`, `StructuresTab.jsx`, `Forum.jsx`, `vitest`, `Races.jsx`, `TileCard.jsx`, `Empty`, `SpellsTab.jsx`, `index.jsx`, `ItemsTab.jsx`, `ResourcesTab.jsx`, `PactTab.jsx`, `StatCostsTab.jsx`?**
  _High betweenness centrality (0.183) - this node is a cross-community bridge._
- **Should `Panels.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05806858826004629 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `Panels.jsx`, `entities.js`, `SidePanel.jsx`, `Guild.jsx`, `StructuresTab.jsx`, `Forum.jsx`, `Races.jsx`, `TileCard.jsx`, `Empty`, `terrain`, `api`, `ResourceMap.jsx`, `SpellsTab.jsx`, `index.jsx`, `ItemsTab.jsx`, `ResourcesTab.jsx`, `PactTab.jsx`, `StatCostsTab.jsx`?**
  _High betweenness centrality (0.115) - this node is a cross-community bridge._
- **Should `entities.js` be split into smaller, more focused modules?**
  _Cohesion score 0.05690834473324213 - nodes in this community are weakly interconnected._
- **Why does `react` connect `api` to `Panels.jsx`, `entities.js`, `SidePanel.jsx`, `Guild.jsx`, `StructuresTab.jsx`, `Forum.jsx`, `vitest`, `Races.jsx`, `TileCard.jsx`, `Empty`, `ResourceMap.jsx`, `SpellsTab.jsx`, `index.jsx`, `ItemsTab.jsx`, `ResourcesTab.jsx`, `PactTab.jsx`, `StatCostsTab.jsx`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **Should `SidePanel.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05574229691876751 - nodes in this community are weakly interconnected._
- **Should `Guild.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06815968841285297 - nodes in this community are weakly interconnected._