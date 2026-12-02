# Graph Report - front  (2026-12-02)

## Corpus Check
- 175 files · ~110,596 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 895 nodes · 3035 edges · 27 communities (26 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 25 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `49537544`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- react
- Guild.jsx
- Forum.jsx
- entities.js
- vitest
- MonsterDetails.jsx
- Races.jsx
- ResourcesTab.jsx
- TileCard.jsx
- SidePanel.jsx
- creatures.js
- Panels.jsx
- terrain.js
- with
- Login.jsx
- App.jsx
- relief.js
- MapLegend.jsx
- createScene
- package.json
- world2.js
- terrain
- StatCostsTab.jsx
- compressImage.js
- api
- AGENTS.md — ia_agent / front

## God Nodes (most connected - your core abstractions)
1. `api()` - 127 edges
2. `react` - 61 edges
3. `vitest` - 50 edges
4. `lucide-react` - 46 edges
5. `Empty()` - 42 edges
6. `react-redux` - 41 edges
7. `terrain()` - 34 edges
8. `confirmDel()` - 29 edges
9. `App()` - 27 edges
10. `Ad` - 27 edges

## Surprising Connections (you probably didn't know these)
- `find()` --calls--> `terrain()`  [EXTRACTED]
  test/lib.test.js → src/lib/terrain.js
- `stepInto()` --calls--> `pathEnergy()`  [EXTRACTED]
  test/lib.test.js → src/lib/energy.js
- `Races()` --indirect_call--> `groupDraft()`  [INFERRED]
  src/admin/Races.jsx → src/admin/building.js
- `Races()` --indirect_call--> `groupSummary()`  [INFERRED]
  src/admin/Races.jsx → src/admin/building.js
- `LegalEdit()` --calls--> `api()`  [EXTRACTED]
  src/components/ForumMod.jsx → src/lib/api.js

## Import Cycles
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (27 total, 1 thin omitted)

### Community 0 - "react"
Cohesion: 0.06
Nodes (92): lucide-react, react, react-redux, ActivationEditor(), ActivationElements(), BuildingExtras(), BuildingSpells(), ResQty() (+84 more)

### Community 1 - "Guild.jsx"
Cohesion: 0.10
Nodes (43): Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), Arrows() (+35 more)

### Community 2 - "Forum.jsx"
Cohesion: 0.09
Nodes (45): History(), BugStatus(), BugThread(), fmtDate(), Img(), Author(), Badges(), Category() (+37 more)

### Community 3 - "entities.js"
Cohesion: 0.10
Nodes (38): three, Appearance(), Preview(), CreatureIcon(), Glyph(), L, CREATURE, CREATURES (+30 more)

### Community 4 - "vitest"
Cohesion: 0.07
Nodes (25): vitest, bonusesBody(), CORE_FAMILIES, ITEM_SLOT_LABEL, ITEM_SLOTS, ITEM_STATS, itemBody(), NUM (+17 more)

### Community 5 - "MonsterDetails.jsx"
Cohesion: 0.12
Nodes (35): MODELS, structureRespawnBody(), structureRespawnDraft(), FIELDS, jsonOr(), URL_KIND, COLORS, MiniMap() (+27 more)

### Community 6 - "Races.jsx"
Cohesion: 0.10
Nodes (30): COMBAT_FIELDS, COMBAT_KEYS, combatBody(), CombatXp(), rankCombatValue(), jsonText(), RaceRules(), RULE_KEYS (+22 more)

### Community 7 - "ResourcesTab.jsx"
Cohesion: 0.13
Nodes (33): activationBody(), activationsBody(), activationSummary(), bonusUnused(), buildingBody(), buildingDraft(), changedOnly(), ELEMENT_KIND (+25 more)

### Community 8 - "TileCard.jsx"
Cohesion: 0.10
Nodes (31): hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, hex(), TilesTab(), StructureModal(), cache (+23 more)

### Community 9 - "SidePanel.jsx"
Cohesion: 0.11
Nodes (33): react-dom@^18, react-dom, Capital(), capTheme(), Empty(), Filters(), itemStat(), THEME (+25 more)

### Community 10 - "creatures.js"
Cohesion: 0.28
Nodes (35): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+27 more)

### Community 11 - "Panels.jsx"
Cohesion: 0.14
Nodes (28): Account(), RACE, raceName(), BugReport(), mo(), NewReport(), ActionsPanel(), Bless() (+20 more)

### Community 12 - "terrain.js"
Cohesion: 0.09
Nodes (24): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3 (+16 more)

### Community 13 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 14 - "Login.jsx"
Cohesion: 0.19
Nodes (21): AccountSettings(), CharSelect(), GIcon(), GoogleLogin(), HomeLinks(), LatestNews(), Login(), Logo() (+13 more)

### Community 15 - "App.jsx"
Cohesion: 0.16
Nodes (19): Admin, App(), Compass(), GameCanvas(), useRefreshMe(), Location(), RankingPanel(), Chip() (+11 more)

### Community 16 - "relief.js"
Cohesion: 0.12
Nodes (23): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+15 more)

### Community 17 - "MapLegend.jsx"
Cohesion: 0.17
Nodes (16): hex(), LegendAngDem(), MapLegend(), COLORS, pathEnergy(), water(), RES2_BY_ID, RESOURCES2 (+8 more)

### Community 18 - "createScene"
Cohesion: 0.13
Nodes (18): Backdrop(), coalesce(), nextDraw(), ss(), setWorld(), lerpHex(), waterTint(), cloudTex() (+10 more)

### Community 19 - "package.json"
Cohesion: 0.11
Nodes (19): dependencies, lucide-react@^0.460.0, react@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies, vite@^5 (+11 more)

### Community 20 - "world2.js"
Cohesion: 0.13
Nodes (18): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+10 more)

### Community 21 - "terrain"
Cohesion: 0.30
Nodes (13): FLY, FLY_Y, LEVEL_H, levelAt(), memo, ring(), ROCK, SKY (+5 more)

### Community 22 - "StatCostsTab.jsx"
Cohesion: 0.44
Nodes (9): MAX_TIERS, multisOf(), newRule(), num(), preview(), ruleBody(), STAT_LABEL, upgradeCost() (+1 more)

### Community 23 - "compressImage.js"
Cohesion: 0.39
Nodes (7): ATTEMPTS, compressImage(), fitSize(), KEEP, MAX_BYTES, MAX_IMAGES, toBase64()

### Community 24 - "api"
Cohesion: 0.50
Nodes (5): CharCard(), CharManager(), RACES, api(), token

### Community 25 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `react`, `Guild.jsx`, `Forum.jsx`, `vitest`, `MonsterDetails.jsx`, `Races.jsx`, `ResourcesTab.jsx`, `TileCard.jsx`, `SidePanel.jsx`, `Panels.jsx`, `Login.jsx`, `App.jsx`, `StatCostsTab.jsx`?**
  _High betweenness centrality (0.172) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.056840551181102365 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `react`, `Guild.jsx`, `Forum.jsx`, `entities.js`, `MonsterDetails.jsx`, `Races.jsx`, `ResourcesTab.jsx`, `TileCard.jsx`, `Login.jsx`, `App.jsx`, `MapLegend.jsx`, `createScene`, `package.json`, `terrain`, `StatCostsTab.jsx`, `compressImage.js`?**
  _High betweenness centrality (0.141) - this node is a cross-community bridge._
- **Should `Guild.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09966329966329966 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Guild.jsx`, `Forum.jsx`, `entities.js`, `vitest`, `MonsterDetails.jsx`, `Races.jsx`, `ResourcesTab.jsx`, `TileCard.jsx`, `SidePanel.jsx`, `Panels.jsx`, `Login.jsx`, `App.jsx`, `createScene`, `package.json`, `StatCostsTab.jsx`, `api`?**
  _High betweenness centrality (0.116) - this node is a cross-community bridge._
- **Should `Forum.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08874912648497554 - nodes in this community are weakly interconnected._
- **Should `entities.js` be split into smaller, more focused modules?**
  _Cohesion score 0.10289115646258504 - nodes in this community are weakly interconnected._