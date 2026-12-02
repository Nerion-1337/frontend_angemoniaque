# Graph Report - front  (2026-12-02)

## Corpus Check
- 173 files · ~109,956 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 891 nodes · 3022 edges · 28 communities (27 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 25 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3f0ea670`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- api
- Panels.jsx
- ItemsTab.jsx
- Guild.jsx
- entities.js
- SidePanel.jsx
- index.jsx
- MonsterDetails.jsx
- creatures.js
- Forum.jsx
- terrain.js
- with
- Races.jsx
- vitest
- Empty
- relief.js
- ResourcesTab.jsx
- package.json
- world2.js
- createScene
- MapLegend.jsx
- admin.js
- terrain
- RankReq.jsx
- compressImage.js
- XpRank.jsx
- AGENTS.md — ia_agent / front

## God Nodes (most connected - your core abstractions)
1. `api()` - 127 edges
2. `react` - 61 edges
3. `vitest` - 49 edges
4. `lucide-react` - 46 edges
5. `Empty()` - 42 edges
6. `react-redux` - 41 edges
7. `terrain()` - 34 edges
8. `confirmDel()` - 29 edges
9. `App()` - 27 edges
10. `Ad` - 27 edges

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

## Communities (28 total, 1 thin omitted)

### Community 0 - "api"
Cohesion: 0.07
Nodes (72): lucide-react, react, react-redux, KPI, App(), Account(), RACE, raceName() (+64 more)

### Community 1 - "Panels.jsx"
Cohesion: 0.06
Nodes (59): hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, hex(), TilesTab(), Confirm(), ActionsPanel() (+51 more)

### Community 2 - "ItemsTab.jsx"
Cohesion: 0.07
Nodes (51): bonusesBody(), CORE_FAMILIES, Families(), familyLabel(), ITEM_SLOT_LABEL, ITEM_SLOTS, ITEM_STATS, itemBody() (+43 more)

### Community 3 - "Guild.jsx"
Cohesion: 0.09
Nodes (43): FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), Arrows(), AV (+35 more)

### Community 4 - "entities.js"
Cohesion: 0.10
Nodes (38): three, Appearance(), Preview(), CreatureIcon(), Glyph(), L, CREATURE, CREATURES (+30 more)

### Community 5 - "SidePanel.jsx"
Cohesion: 0.09
Nodes (38): Capital(), capTheme(), Empty(), Filters(), itemStat(), THEME, ChestGold(), Info() (+30 more)

### Community 6 - "index.jsx"
Cohesion: 0.10
Nodes (33): ago(), Dashboard(), blessingCost(), faithBody(), STAT_LABEL, tierBody(), tierExample(), FaithTab() (+25 more)

### Community 7 - "MonsterDetails.jsx"
Cohesion: 0.14
Nodes (31): structureRespawnBody(), structureRespawnDraft(), COLORS, MiniMap(), capLabel(), capsToMaxCaps(), EMPTY(), equipLabel() (+23 more)

### Community 8 - "creatures.js"
Cohesion: 0.28
Nodes (35): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+27 more)

### Community 9 - "Forum.jsx"
Cohesion: 0.15
Nodes (27): Author(), Badges(), Category(), Compose(), Forum(), go(), Home_(), Legal() (+19 more)

### Community 10 - "terrain.js"
Cohesion: 0.09
Nodes (24): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3 (+16 more)

### Community 11 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 12 - "Races.jsx"
Cohesion: 0.18
Nodes (18): ActivationEditor(), COMBAT_FIELDS, COMBAT_KEYS, combatBody(), CombatXp(), rankCombatValue(), jsonText(), RaceRules() (+10 more)

### Community 13 - "vitest"
Cohesion: 0.15
Nodes (15): vitest, activationBody(), activationsBody(), activationSummary(), buildingBody(), buildingDraft(), changedOnly(), groupDraft() (+7 more)

### Community 14 - "Empty"
Cohesion: 0.20
Nodes (21): bonusUnused(), ELEMENT_KIND, elementDraft(), isTypeRow(), slotTierPrices(), ActivationElements(), BuildingExtras(), BuildingSpells() (+13 more)

### Community 15 - "relief.js"
Cohesion: 0.12
Nodes (23): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+15 more)

### Community 16 - "ResourcesTab.jsx"
Cohesion: 0.25
Nodes (19): area(), cellResource(), cellRoll(), KIND_NAME, KINDS, naturalScan(), newShare(), overLimit() (+11 more)

### Community 17 - "package.json"
Cohesion: 0.11
Nodes (21): dependencies, lucide-react@^0.460.0, react@^18, react-dom@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies (+13 more)

### Community 18 - "world2.js"
Cohesion: 0.13
Nodes (18): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+10 more)

### Community 19 - "createScene"
Cohesion: 0.15
Nodes (17): GameCanvas(), useRefreshMe(), ss(), setWorld(), lerpHex(), waterTint(), cloudTex(), createScene() (+9 more)

### Community 20 - "MapLegend.jsx"
Cohesion: 0.21
Nodes (12): hex(), LegendAngDem(), MapLegend(), RES2_BY_ID, RESOURCES2, SIDES, ZONES2, GROUPS (+4 more)

### Community 21 - "admin.js"
Cohesion: 0.27
Nodes (9): recipeBody(), recipeDraft(), resLabel(), TARGET_LABEL, ScrollsTab(), matches(), norm(), Ad (+1 more)

### Community 22 - "terrain"
Cohesion: 0.30
Nodes (13): FLY, FLY_Y, LEVEL_H, levelAt(), memo, ring(), ROCK, SKY (+5 more)

### Community 23 - "RankReq.jsx"
Cohesion: 0.31
Nodes (9): condBody(), condDraft(), condSummary(), MODES, Path(), RankReq(), reqBody(), reqDraft() (+1 more)

### Community 24 - "compressImage.js"
Cohesion: 0.39
Nodes (7): ATTEMPTS, compressImage(), fitSize(), KEEP, MAX_BYTES, MAX_IMAGES, toBase64()

### Community 25 - "XpRank.jsx"
Cohesion: 0.61
Nodes (5): diffLabel(), rankPercent(), rowsOf(), tableOf(), XpRank()

### Community 26 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `Panels.jsx`, `ItemsTab.jsx`, `Guild.jsx`, `SidePanel.jsx`, `index.jsx`, `MonsterDetails.jsx`, `Forum.jsx`, `Races.jsx`, `Empty`, `ResourcesTab.jsx`, `createScene`, `admin.js`, `RankReq.jsx`, `XpRank.jsx`?**
  _High betweenness centrality (0.172) - this node is a cross-community bridge._
- **Should `api` be split into smaller, more focused modules?**
  _Cohesion score 0.06505050505050505 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `api`, `Panels.jsx`, `ItemsTab.jsx`, `Guild.jsx`, `entities.js`, `SidePanel.jsx`, `index.jsx`, `MonsterDetails.jsx`, `Forum.jsx`, `Races.jsx`, `ResourcesTab.jsx`, `package.json`, `MapLegend.jsx`, `admin.js`, `terrain`, `RankReq.jsx`, `compressImage.js`, `XpRank.jsx`?**
  _High betweenness centrality (0.139) - this node is a cross-community bridge._
- **Should `Panels.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06342342342342343 - nodes in this community are weakly interconnected._
- **Why does `react` connect `api` to `Panels.jsx`, `ItemsTab.jsx`, `Guild.jsx`, `entities.js`, `SidePanel.jsx`, `index.jsx`, `MonsterDetails.jsx`, `Forum.jsx`, `Races.jsx`, `Empty`, `ResourcesTab.jsx`, `package.json`, `createScene`, `admin.js`, `RankReq.jsx`, `XpRank.jsx`?**
  _High betweenness centrality (0.117) - this node is a cross-community bridge._
- **Should `ItemsTab.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07155399473222125 - nodes in this community are weakly interconnected._
- **Should `Guild.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08825248392752776 - nodes in this community are weakly interconnected._