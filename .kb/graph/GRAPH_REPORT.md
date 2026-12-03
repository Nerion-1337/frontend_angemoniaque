# Graph Report - front  (2026-12-03)

## Corpus Check
- 180 files · ~113,408 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 923 nodes · 3138 edges · 28 communities (27 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 25 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3af335d3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- MonsterDetails.jsx
- Guild.jsx
- react
- ResourcesTab.jsx
- react-redux
- entities.js
- SidePanel.jsx
- vitest
- TileCard.jsx
- creatures.js
- api
- Login.jsx
- terrain.js
- with
- PactTab.jsx
- relief.js
- world2.js
- createScene
- Forum.jsx
- GameCanvas.jsx
- terrain
- Capital.jsx
- lib.test.js
- MapLegend.jsx
- StatCostsTab.jsx
- ChatDock.jsx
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
- `LegalEdit()` --calls--> `api()`  [EXTRACTED]
  src/components/ForumMod.jsx → src/lib/api.js
- `scan()` --calls--> `levelAt()`  [EXTRACTED]
  test/levels.test.js → src/lib/levels.js

## Import Cycles
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (28 total, 1 thin omitted)

### Community 0 - "MonsterDetails.jsx"
Cohesion: 0.05
Nodes (96): structureRespawnBody(), structureRespawnDraft(), BuildingSpells(), ago(), Dashboard(), KPI, CORE_FAMILIES, Divine() (+88 more)

### Community 1 - "Guild.jsx"
Cohesion: 0.07
Nodes (60): Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), Arrows() (+52 more)

### Community 2 - "react"
Cohesion: 0.06
Nodes (52): dependencies, lucide-react@^0.460.0, react@^18, react-dom@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies (+44 more)

### Community 3 - "ResourcesTab.jsx"
Cohesion: 0.09
Nodes (50): activationBody(), activationsBody(), activationSummary(), bonusUnused(), buildingBody(), buildingDraft(), changedOnly(), ELEMENT_KIND (+42 more)

### Community 4 - "react-redux"
Cohesion: 0.10
Nodes (33): react-redux, groupSummary(), COMBAT_FIELDS, COMBAT_KEYS, combatBody(), CombatXp(), rankCombatValue(), jsonText() (+25 more)

### Community 5 - "entities.js"
Cohesion: 0.10
Nodes (38): three, Appearance(), Preview(), CreatureIcon(), Glyph(), L, CREATURE, CREATURES (+30 more)

### Community 6 - "SidePanel.jsx"
Cohesion: 0.11
Nodes (35): ItemFilters(), toggle(), rarClass(), Rarity(), RARITY_COLOR, RARITY_LABEL, BONUS_LABEL, condText() (+27 more)

### Community 7 - "vitest"
Cohesion: 0.08
Nodes (18): vitest, bonusesBody(), familyLabel(), ITEM_SLOT_LABEL, ITEM_SLOTS, ITEM_STATS, itemBody(), NUM (+10 more)

### Community 8 - "TileCard.jsx"
Cohesion: 0.12
Nodes (27): hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, hex(), TilesTab(), StructureModal(), cache (+19 more)

### Community 9 - "creatures.js"
Cohesion: 0.28
Nodes (35): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+27 more)

### Community 10 - "api"
Cohesion: 0.14
Nodes (27): Admin, App(), BugReport(), Compass(), Location(), ActionsPanel(), Bless(), blessCost() (+19 more)

### Community 11 - "Login.jsx"
Cohesion: 0.17
Nodes (22): AccountSettings(), Backdrop(), CharSelect(), GIcon(), GoogleLogin(), HomeLinks(), LatestNews(), Login() (+14 more)

### Community 12 - "terrain.js"
Cohesion: 0.09
Nodes (24): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3 (+16 more)

### Community 13 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 14 - "PactTab.jsx"
Cohesion: 0.15
Nodes (18): blessingCost(), faithBody(), STAT_LABEL, tierBody(), tierExample(), FaithTab(), blank, FIELDS (+10 more)

### Community 15 - "relief.js"
Cohesion: 0.12
Nodes (23): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+15 more)

### Community 16 - "world2.js"
Cohesion: 0.13
Nodes (18): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+10 more)

### Community 17 - "createScene"
Cohesion: 0.15
Nodes (16): coalesce(), nextDraw(), ss(), lerpHex(), waterTint(), cloudTex(), createScene(), animMotes() (+8 more)

### Community 18 - "Forum.jsx"
Cohesion: 0.30
Nodes (18): Author(), Badges(), Category(), Compose(), Forum(), go(), Home_(), Legal() (+10 more)

### Community 19 - "GameCanvas.jsx"
Cohesion: 0.20
Nodes (13): GameCanvas(), useRefreshMe(), Chip(), DirArrow(), DIRS, Gauge(), TopBar(), Wheel() (+5 more)

### Community 20 - "terrain"
Cohesion: 0.30
Nodes (13): FLY, FLY_Y, LEVEL_H, levelAt(), memo, ring(), ROCK, SKY (+5 more)

### Community 21 - "Capital.jsx"
Cohesion: 0.29
Nodes (12): Account(), RACE, raceName(), Capital(), capTheme(), Empty(), itemStat(), THEME (+4 more)

### Community 22 - "lib.test.js"
Cohesion: 0.25
Nodes (10): COLORS, pathEnergy(), water(), GROUPS, RES_BY_ID, RESOURCES, setWorld(), costOf() (+2 more)

### Community 23 - "MapLegend.jsx"
Cohesion: 0.32
Nodes (9): hex(), Hint(), LegendAngDem(), MapLegend(), Name(), RES2_BY_ID, RESOURCES2, SIDES (+1 more)

### Community 24 - "StatCostsTab.jsx"
Cohesion: 0.44
Nodes (9): MAX_TIERS, multisOf(), newRule(), num(), preview(), ruleBody(), STAT_LABEL, upgradeCost() (+1 more)

### Community 25 - "ChatDock.jsx"
Cohesion: 0.49
Nodes (7): Chat(), ChatDock(), Mail(), ago(), CHANNELS, groupChat(), reSubject()

### Community 26 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `MonsterDetails.jsx`, `Guild.jsx`, `react`, `ResourcesTab.jsx`, `react-redux`, `SidePanel.jsx`, `TileCard.jsx`, `Login.jsx`, `PactTab.jsx`, `Forum.jsx`, `GameCanvas.jsx`, `Capital.jsx`, `StatCostsTab.jsx`, `ChatDock.jsx`?**
  _High betweenness centrality (0.175) - this node is a cross-community bridge._
- **Should `MonsterDetails.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.051555555555555556 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `MonsterDetails.jsx`, `Guild.jsx`, `react`, `ResourcesTab.jsx`, `react-redux`, `entities.js`, `SidePanel.jsx`, `TileCard.jsx`, `Login.jsx`, `PactTab.jsx`, `createScene`, `GameCanvas.jsx`, `terrain`, `lib.test.js`, `MapLegend.jsx`, `StatCostsTab.jsx`, `ChatDock.jsx`?**
  _High betweenness centrality (0.140) - this node is a cross-community bridge._
- **Should `Guild.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06869446343130553 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `MonsterDetails.jsx`, `Guild.jsx`, `ResourcesTab.jsx`, `react-redux`, `entities.js`, `SidePanel.jsx`, `vitest`, `TileCard.jsx`, `api`, `Login.jsx`, `PactTab.jsx`, `Forum.jsx`, `GameCanvas.jsx`, `Capital.jsx`, `StatCostsTab.jsx`, `ChatDock.jsx`?**
  _High betweenness centrality (0.116) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.055944055944055944 - nodes in this community are weakly interconnected._
- **Should `ResourcesTab.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08624708624708624 - nodes in this community are weakly interconnected._