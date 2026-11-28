# Graph Report - front  (2026-11-28)

## Corpus Check
- 158 files · ~104,567 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 845 nodes · 2828 edges · 23 communities (22 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 22 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `237fc108`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- react
- api
- StructuresTab.jsx
- vitest
- Guild.jsx
- entities.js
- TileCard.jsx
- Forum.jsx
- MonsterDetails.jsx
- creatures.js
- terrain.js
- with
- Login.jsx
- relief.js
- package.json
- world2.js
- MapLegend.jsx
- ChatDock.jsx
- terrain
- createScene
- StatCostsTab.jsx
- AGENTS.md — ia_agent / front

## God Nodes (most connected - your core abstractions)
1. `api()` - 115 edges
2. `react` - 54 edges
3. `vitest` - 44 edges
4. `react-redux` - 40 edges
5. `Empty()` - 40 edges
6. `lucide-react` - 39 edges
7. `terrain()` - 34 edges
8. `confirmDel()` - 29 edges
9. `Ad` - 27 edges
10. `App()` - 26 edges

## Surprising Connections (you probably didn't know these)
- `find()` --calls--> `terrain()`  [EXTRACTED]
  test/lib.test.js → src/lib/terrain.js
- `stepInto()` --calls--> `pathEnergy()`  [EXTRACTED]
  test/lib.test.js → src/lib/energy.js
- `LegalEdit()` --calls--> `api()`  [EXTRACTED]
  src/components/ForumMod.jsx → src/lib/api.js
- `scan()` --calls--> `levelAt()`  [EXTRACTED]
  test/levels.test.js → src/lib/levels.js
- `scan()` --calls--> `terrain()`  [EXTRACTED]
  test/levels.test.js → src/lib/terrain.js

## Import Cycles
- None detected.

## Communities (23 total, 1 thin omitted)

### Community 0 - "react"
Cohesion: 0.06
Nodes (80): lucide-react, react, BuildingSpells(), ago(), Dashboard(), KPI, bonusesBody(), CORE_FAMILIES (+72 more)

### Community 1 - "api"
Cohesion: 0.06
Nodes (83): react-redux, Admin, App(), Account(), RACE, raceName(), Capital(), capTheme() (+75 more)

### Community 2 - "StructuresTab.jsx"
Cohesion: 0.08
Nodes (45): ActivationElements(), COMBAT_FIELDS, COMBAT_KEYS, combatBody(), CombatXp(), rankCombatValue(), FIELDS, jsonOr() (+37 more)

### Community 3 - "vitest"
Cohesion: 0.10
Nodes (39): vitest, activationBody(), activationsBody(), activationSummary(), bonusUnused(), buildingBody(), buildingDraft(), changedOnly() (+31 more)

### Community 4 - "Guild.jsx"
Cohesion: 0.11
Nodes (41): Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), Arrows() (+33 more)

### Community 5 - "entities.js"
Cohesion: 0.10
Nodes (38): three, Appearance(), Preview(), CreatureIcon(), Glyph(), L, CREATURE, CREATURES (+30 more)

### Community 6 - "TileCard.jsx"
Cohesion: 0.10
Nodes (33): hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, hex(), TilesTab(), StructureModal(), cache (+25 more)

### Community 7 - "Forum.jsx"
Cohesion: 0.11
Nodes (39): Author(), Badges(), Category(), Compose(), Forum(), go(), Home_(), Legal() (+31 more)

### Community 8 - "MonsterDetails.jsx"
Cohesion: 0.14
Nodes (31): structureRespawnBody(), structureRespawnDraft(), COLORS, MiniMap(), capLabel(), capsToMaxCaps(), EMPTY(), equipLabel() (+23 more)

### Community 9 - "creatures.js"
Cohesion: 0.28
Nodes (35): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+27 more)

### Community 10 - "terrain.js"
Cohesion: 0.09
Nodes (24): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3 (+16 more)

### Community 11 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 12 - "Login.jsx"
Cohesion: 0.17
Nodes (21): Backdrop(), CharSelect(), GIcon(), GoogleLogin(), HomeLinks(), LatestNews(), Login(), Logo() (+13 more)

### Community 13 - "relief.js"
Cohesion: 0.12
Nodes (23): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+15 more)

### Community 14 - "package.json"
Cohesion: 0.11
Nodes (21): dependencies, lucide-react@^0.460.0, react@^18, react-dom@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies (+13 more)

### Community 15 - "world2.js"
Cohesion: 0.12
Nodes (20): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+12 more)

### Community 16 - "MapLegend.jsx"
Cohesion: 0.22
Nodes (12): hex(), LegendAngDem(), MapLegend(), RES2_BY_ID, RESOURCES2, SIDES, ZONES2, GROUPS (+4 more)

### Community 17 - "ChatDock.jsx"
Cohesion: 0.21
Nodes (8): Chat(), ChatDock(), Mail(), ago(), CHANNELS, groupChat(), reSubject(), walk()

### Community 18 - "terrain"
Cohesion: 0.30
Nodes (13): FLY, FLY_Y, LEVEL_H, levelAt(), memo, ring(), ROCK, SKY (+5 more)

### Community 19 - "createScene"
Cohesion: 0.20
Nodes (12): ss(), cloudTex(), createScene(), animMotes(), applyTime(), buildGrid(), buildTerrain(), buildVegetation() (+4 more)

### Community 20 - "StatCostsTab.jsx"
Cohesion: 0.44
Nodes (9): MAX_TIERS, multisOf(), newRule(), num(), preview(), ruleBody(), STAT_LABEL, upgradeCost() (+1 more)

### Community 21 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `react`, `StructuresTab.jsx`, `vitest`, `Guild.jsx`, `TileCard.jsx`, `Forum.jsx`, `MonsterDetails.jsx`, `Login.jsx`, `ChatDock.jsx`, `StatCostsTab.jsx`?**
  _High betweenness centrality (0.168) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.05667485667485667 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `react`, `api`, `StructuresTab.jsx`, `Guild.jsx`, `entities.js`, `TileCard.jsx`, `Forum.jsx`, `MonsterDetails.jsx`, `Login.jsx`, `package.json`, `MapLegend.jsx`, `ChatDock.jsx`, `terrain`, `StatCostsTab.jsx`?**
  _High betweenness centrality (0.136) - this node is a cross-community bridge._
- **Should `api` be split into smaller, more focused modules?**
  _Cohesion score 0.05824175824175824 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `api`, `StructuresTab.jsx`, `vitest`, `Guild.jsx`, `entities.js`, `TileCard.jsx`, `Forum.jsx`, `MonsterDetails.jsx`, `Login.jsx`, `package.json`, `ChatDock.jsx`, `StatCostsTab.jsx`?**
  _High betweenness centrality (0.111) - this node is a cross-community bridge._
- **Should `StructuresTab.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07682177348551361 - nodes in this community are weakly interconnected._
- **Should `vitest` be split into smaller, more focused modules?**
  _Cohesion score 0.09696969696969697 - nodes in this community are weakly interconnected._