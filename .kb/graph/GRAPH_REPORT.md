# Graph Report - front  (2026-12-07)

## Corpus Check
- 216 files · ~136,305 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 1100 nodes · 3806 edges · 34 communities (33 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 27 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `85f4edee`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- api
- Guild.jsx
- index.jsx
- vitest
- ItemsTab.jsx
- MonsterDetails.jsx
- StructuresTab.jsx
- Shop.jsx
- creatures.js
- Races.jsx
- SidePanel.jsx
- MapLegend.jsx
- terrain.js
- with
- relief.js
- ResourcesTab.jsx
- TileCard.jsx
- entities.js
- admin.js
- StructureLook.jsx
- createScene
- Appearance.jsx
- Panels.jsx
- package.json
- Capital.jsx
- world2.js
- react-redux
- rarities.js
- terrain
- structures.js
- RankReq.jsx
- StructureModal.jsx
- AGENTS.md — ia_agent / front

## God Nodes (most connected - your core abstractions)
1. `api()` - 152 edges
2. `react` - 71 edges
3. `vitest` - 63 edges
4. `lucide-react` - 55 edges
5. `Empty()` - 48 edges
6. `react-redux` - 46 edges
7. `terrain()` - 34 edges
8. `Pick()` - 33 edges
9. `confirmDel()` - 31 edges
10. `Ad` - 30 edges

## Surprising Connections (you probably didn't know these)
- `find()` --calls--> `terrain()`  [EXTRACTED]
  test/lib.test.js → src/lib/terrain.js
- `stepInto()` --calls--> `pathEnergy()`  [EXTRACTED]
  test/lib.test.js → src/lib/energy.js
- `make()` --calls--> `person()`  [EXTRACTED]
  src/admin/HeroLook.jsx → src/three/entities.js
- `Races()` --indirect_call--> `groupDraft()`  [INFERRED]
  src/admin/Races.jsx → src/admin/building.js
- `ResourcesTab()` --indirect_call--> `groupDraft()`  [INFERRED]
  src/admin/ResourcesTab.jsx → src/admin/building.js

## Import Cycles
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (34 total, 1 thin omitted)

### Community 0 - "api"
Cohesion: 0.06
Nodes (68): lucide-react, react, URL_KIND, RuleForms(), RulesList(), diffLabel(), rankPercent(), rowsOf() (+60 more)

### Community 1 - "Guild.jsx"
Cohesion: 0.06
Nodes (68): Accounts(), Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard() (+60 more)

### Community 2 - "index.jsx"
Cohesion: 0.06
Nodes (59): blessingCost(), faithBody(), STAT_LABEL, tierBody(), tierExample(), FaithTab(), Admin(), ICONS (+51 more)

### Community 3 - "vitest"
Cohesion: 0.06
Nodes (52): vitest, Admin, App(), Chat(), ChatDock(), Mail(), Compass(), asChar() (+44 more)

### Community 4 - "ItemsTab.jsx"
Cohesion: 0.09
Nodes (45): bonusesBody(), CORE_FAMILIES, Families(), familyLabel(), ITEM_SLOT_LABEL, ITEM_SLOTS, ITEM_STATS, itemBody() (+37 more)

### Community 5 - "MonsterDetails.jsx"
Cohesion: 0.11
Nodes (39): structureRespawnBody(), structureRespawnDraft(), AI_FIELDS, AI_TYPE, aiBody(), aiTypeValue(), instAiBody(), MAX (+31 more)

### Community 6 - "StructuresTab.jsx"
Cohesion: 0.13
Nodes (35): activationBody(), activationsBody(), AFFECTS, buildingBody(), buildingDraft(), changedOnly(), ELEMENT_KIND, elementDraft() (+27 more)

### Community 7 - "Shop.jsx"
Cohesion: 0.13
Nodes (29): HeroLookPick(), make(), Swatch(), Cosmetics(), draftOf(), EVENTS, ShopTab(), Slots() (+21 more)

### Community 8 - "creatures.js"
Cohesion: 0.28
Nodes (35): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+27 more)

### Community 9 - "Races.jsx"
Cohesion: 0.15
Nodes (22): groupSummary(), COMBAT_FIELDS, COMBAT_KEYS, combatBody(), CombatXp(), rankCombatValue(), FIELDS, jsonOr() (+14 more)

### Community 10 - "SidePanel.jsx"
Cohesion: 0.12
Nodes (29): react-dom@^18, react-dom, Info(), rarClass(), Rarity(), BONUS_LABEL, condText(), DLABEL (+21 more)

### Community 11 - "MapLegend.jsx"
Cohesion: 0.14
Nodes (22): hex(), Hint(), LegendAngDem(), MapLegend(), Name(), mapResources(), WorldPanel(), COLORS (+14 more)

### Community 12 - "terrain.js"
Cohesion: 0.09
Nodes (24): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3 (+16 more)

### Community 13 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 14 - "relief.js"
Cohesion: 0.11
Nodes (26): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+18 more)

### Community 15 - "ResourcesTab.jsx"
Cohesion: 0.22
Nodes (22): activationSummary(), area(), cellBody(), cellLabel(), cellResource(), cellRoll(), KIND_NAME, KINDS (+14 more)

### Community 16 - "TileCard.jsx"
Cohesion: 0.14
Nodes (18): cache, cellCost(), divCost(), Entity(), HEALTH, KIND, TileCard(), TileInfo() (+10 more)

### Community 17 - "entities.js"
Cohesion: 0.19
Nodes (20): three, hash(), buildCreature(), BAT_PTS, batWing(), building(), capital(), creature() (+12 more)

### Community 18 - "admin.js"
Cohesion: 0.18
Nodes (16): ago(), Dashboard(), KPI, RACE_LABEL, recipeBody(), recipeDraft(), resLabel(), TARGET_LABEL (+8 more)

### Community 19 - "StructureLook.jsx"
Cohesion: 0.20
Nodes (18): make(), RACE_TABS, StructureLook(), SGlyph(), StructureIcon(), initials(), FACTORY_GROUPS, FAMILIES (+10 more)

### Community 20 - "createScene"
Cohesion: 0.13
Nodes (17): GameCanvas(), coalesce(), nextDraw(), setWorld(), lerpHex(), waterTint(), zoneEdges(), cloudTex() (+9 more)

### Community 21 - "Appearance.jsx"
Cohesion: 0.22
Nodes (15): Appearance(), CreatureIcon(), Glyph(), L, CREATURE, CREATURES, designFor(), habitatOf() (+7 more)

### Community 22 - "Panels.jsx"
Cohesion: 0.18
Nodes (20): useRefreshMe(), ActionsPanel(), Bless(), blessCost(), BUILD, Craft(), FaithPanel(), KV() (+12 more)

### Community 23 - "package.json"
Cohesion: 0.11
Nodes (19): dependencies, lucide-react@^0.460.0, react@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies, vite@^5 (+11 more)

### Community 24 - "Capital.jsx"
Cohesion: 0.19
Nodes (15): Capital(), capTheme(), Empty(), itemStat(), THEME, ChestGold(), ItemFilters(), toggle() (+7 more)

### Community 25 - "world2.js"
Cohesion: 0.13
Nodes (18): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+10 more)

### Community 26 - "react-redux"
Cohesion: 0.24
Nodes (12): react-redux, Chip(), DirArrow(), DIRS, Gauge(), TopBar(), Wheel(), dotChip() (+4 more)

### Community 27 - "rarities.js"
Cohesion: 0.27
Nodes (12): Rarities(), newKey(), raritiesBody(), removedKeys(), REQUIRED, slug(), applyRarities(), loadRarities() (+4 more)

### Community 28 - "terrain"
Cohesion: 0.28
Nodes (14): FLY, FLY_Y, LEVEL_H, levelAt(), levelLabel(), memo, ring(), ROCK (+6 more)

### Community 29 - "structures.js"
Cohesion: 0.18
Nodes (8): buildStructure(), crenels(), FAM, gable(), hallRoof(), kit(), MACHINE, TH

### Community 30 - "RankReq.jsx"
Cohesion: 0.31
Nodes (9): condBody(), condDraft(), condSummary(), MODES, Path(), RankReq(), reqBody(), reqDraft() (+1 more)

### Community 31 - "StructureModal.jsx"
Cohesion: 0.42
Nodes (6): SCOPE, StructureModal(), activeLine(), doorLines(), REALM_FR, fmtWait()

### Community 32 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `Guild.jsx`, `index.jsx`, `vitest`, `ItemsTab.jsx`, `MonsterDetails.jsx`, `StructuresTab.jsx`, `Shop.jsx`, `Races.jsx`, `SidePanel.jsx`, `MapLegend.jsx`, `ResourcesTab.jsx`, `TileCard.jsx`, `admin.js`, `createScene`, `Panels.jsx`, `Capital.jsx`, `react-redux`, `rarities.js`, `RankReq.jsx`, `StructureModal.jsx`?**
  _High betweenness centrality (0.210) - this node is a cross-community bridge._
- **Should `api` be split into smaller, more focused modules?**
  _Cohesion score 0.06392009987515605 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `api`, `Guild.jsx`, `index.jsx`, `ItemsTab.jsx`, `MonsterDetails.jsx`, `StructuresTab.jsx`, `Shop.jsx`, `Races.jsx`, `MapLegend.jsx`, `ResourcesTab.jsx`, `TileCard.jsx`, `entities.js`, `admin.js`, `StructureLook.jsx`, `createScene`, `Appearance.jsx`, `package.json`, `Capital.jsx`, `react-redux`, `rarities.js`, `terrain`, `RankReq.jsx`, `StructureModal.jsx`?**
  _High betweenness centrality (0.126) - this node is a cross-community bridge._
- **Should `Guild.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06347469220246238 - nodes in this community are weakly interconnected._
- **Why does `react` connect `api` to `Guild.jsx`, `index.jsx`, `vitest`, `ItemsTab.jsx`, `MonsterDetails.jsx`, `StructuresTab.jsx`, `Shop.jsx`, `Races.jsx`, `SidePanel.jsx`, `ResourcesTab.jsx`, `TileCard.jsx`, `entities.js`, `admin.js`, `StructureLook.jsx`, `createScene`, `Appearance.jsx`, `Panels.jsx`, `package.json`, `Capital.jsx`, `react-redux`, `rarities.js`, `RankReq.jsx`, `StructureModal.jsx`?**
  _High betweenness centrality (0.120) - this node is a cross-community bridge._
- **Should `index.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05600722673893405 - nodes in this community are weakly interconnected._
- **Should `vitest` be split into smaller, more focused modules?**
  _Cohesion score 0.05822784810126582 - nodes in this community are weakly interconnected._