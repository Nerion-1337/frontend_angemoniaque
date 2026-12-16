# Graph Report - front  (2026-12-16)

## Corpus Check
- 231 files · ~141,808 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 1161 nodes · 4090 edges · 36 communities (35 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 33 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `61b5580e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- creatures.js
- MonsterDetails.jsx
- vitest
- SidePanel.jsx
- Forum.jsx
- Guild.jsx
- api.js
- ResourcesTab.jsx
- TileCard.jsx
- Races.jsx
- Panels.jsx
- StructureLook.jsx
- Shop.jsx
- api
- lucide-react
- SpellsTab.jsx
- Empty
- ItemsTab.jsx
- with
- terrain.js
- relief.js
- MapLegend.jsx
- App.jsx
- world2.js
- package.json
- TopBar.jsx
- createScene
- scene.js
- rarities.js
- ScrollsTab.jsx
- ui.jsx
- StatCostsTab.jsx
- TilesTab.jsx
- terrain
- AGENTS.md — ia_agent / front

## God Nodes (most connected - your core abstractions)
1. `api()` - 164 edges
2. `react` - 78 edges
3. `vitest` - 67 edges
4. `lucide-react` - 59 edges
5. `Empty()` - 51 edges
6. `react-redux` - 48 edges
7. `Pick()` - 34 edges
8. `terrain()` - 34 edges
9. `App()` - 31 edges
10. `MonsterDetails()` - 31 edges

## Surprising Connections (you probably didn't know these)
- `stepInto()` --calls--> `pathEnergy()`  [EXTRACTED]
  test/lib.test.js → src/lib/energy.js
- `scan()` --calls--> `terrain()`  [EXTRACTED]
  test/levels.test.js → src/lib/terrain.js
- `find()` --calls--> `terrain()`  [EXTRACTED]
  test/lib.test.js → src/lib/terrain.js
- `LegalEdit()` --calls--> `api()`  [EXTRACTED]
  src/admin/ForumAdmin.jsx → src/lib/api.js
- `Races()` --indirect_call--> `groupDraft()`  [INFERRED]
  src/admin/Races.jsx → src/admin/building.js

## Import Cycles
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (36 total, 1 thin omitted)

### Community 0 - "creatures.js"
Cohesion: 0.08
Nodes (71): three, make(), make(), makeLook(), hash(), anim(), batWing(), beastHead() (+63 more)

### Community 1 - "MonsterDetails.jsx"
Cohesion: 0.08
Nodes (51): structureRespawnBody(), structureRespawnDraft(), FIELDS, jsonOr(), jsonText(), URL_KIND, COLORS, MiniMap() (+43 more)

### Community 2 - "vitest"
Cohesion: 0.06
Nodes (27): vitest, ITEM_SLOTS, moveKey(), orderKeys(), read(), useNavOrder(), Chat(), ChatDock() (+19 more)

### Community 3 - "SidePanel.jsx"
Cohesion: 0.10
Nodes (43): react-dom, Capital(), capTheme(), Empty(), itemStat(), THEME, Info(), ItemFilters() (+35 more)

### Community 4 - "Forum.jsx"
Cohesion: 0.09
Nodes (45): BLANK, Categories(), CatRow(), LegalEdit(), RACES, History(), BugStatus(), BugThread() (+37 more)

### Community 5 - "Guild.jsx"
Cohesion: 0.10
Nodes (42): FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), agoFr(), Arrows() (+34 more)

### Community 6 - "api.js"
Cohesion: 0.11
Nodes (38): Account(), raceName(), AccountSettings(), AuthLink(), leave(), Reset(), Verify(), Backdrop() (+30 more)

### Community 7 - "ResourcesTab.jsx"
Cohesion: 0.11
Nodes (38): activationBody(), activationsBody(), activationSummary(), AFFECTS, buildingBody(), buildingDraft(), changedOnly(), ELEMENT_KIND (+30 more)

### Community 8 - "TileCard.jsx"
Cohesion: 0.10
Nodes (38): Badge(), GuildName(), GuildView(), RACE_FR, avatarUrl(), Identity(), RankBadge(), Avatar() (+30 more)

### Community 9 - "Races.jsx"
Cohesion: 0.10
Nodes (32): COMBAT_FIELDS, COMBAT_KEYS, combatBody(), CombatXp(), rankCombatValue(), RaceRules(), RULE_KEYS, rulesBody() (+24 more)

### Community 10 - "Panels.jsx"
Cohesion: 0.11
Nodes (34): Confirm(), Modal(), ActionsPanel(), Bless(), blessCost(), BUILD, canToggleAir(), Craft() (+26 more)

### Community 11 - "StructureLook.jsx"
Cohesion: 0.11
Nodes (32): Appearance(), RACE_TABS, StructureLook(), CreatureIcon(), Glyph(), L, SGlyph(), StructureIcon() (+24 more)

### Community 12 - "Shop.jsx"
Cohesion: 0.12
Nodes (32): HeroLookPick(), Swatch(), Cosmetics(), draftOf(), EVENTS, ShopTab(), Slots(), squareImage() (+24 more)

### Community 13 - "api"
Cohesion: 0.17
Nodes (26): react, react-redux, ActivationEditor(), ActivationElements(), BuildingExtras(), BuildingSpells(), linkPending(), ResQty() (+18 more)

### Community 14 - "lucide-react"
Cohesion: 0.12
Nodes (26): lucide-react, AgentTab(), Finding(), KINDS, REPRO(), ST_LABEL, STATUS, Themes() (+18 more)

### Community 15 - "SpellsTab.jsx"
Cohesion: 0.18
Nodes (25): SpellEffects(), blank(), draft(), numOr(), SpellsTab(), toBody(), cellSpells(), AFFECTS_LABEL (+17 more)

### Community 16 - "Empty"
Cohesion: 0.17
Nodes (25): cleanRes(), PLACE_LABEL, posLabel(), qty(), RACE_LABEL, sameRes(), STAT_GROUPS, STAT_KEYS (+17 more)

### Community 17 - "ItemsTab.jsx"
Cohesion: 0.16
Nodes (22): bonusesBody(), CORE_FAMILIES, Divine(), Families(), familyLabel(), ITEM_SLOT_LABEL, ITEM_STATS, itemBody() (+14 more)

### Community 18 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 19 - "terrain.js"
Cohesion: 0.10
Nodes (22): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3 (+14 more)

### Community 20 - "relief.js"
Cohesion: 0.12
Nodes (24): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+16 more)

### Community 21 - "MapLegend.jsx"
Cohesion: 0.18
Nodes (17): hex(), Hint(), LegendAngDem(), MapLegend(), Name(), COLORS, pathEnergy(), water() (+9 more)

### Community 22 - "App.jsx"
Cohesion: 0.17
Nodes (14): Admin, App(), Compass(), GameCanvas(), useRefreshMe(), RankingPanel(), usePayReturn(), SidePanel() (+6 more)

### Community 23 - "world2.js"
Cohesion: 0.12
Nodes (20): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+12 more)

### Community 24 - "package.json"
Cohesion: 0.11
Nodes (20): dependencies, lucide-react@^0.460.0, react@^18, react-dom@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies (+12 more)

### Community 25 - "TopBar.jsx"
Cohesion: 0.24
Nodes (14): read(), stats(), StatsDock(), Chip(), DirArrow(), DIRS, Gauge(), TopBar() (+6 more)

### Community 26 - "createScene"
Cohesion: 0.14
Nodes (14): coalesce(), nextDraw(), zoneEdges(), cloudTex(), createScene(), animMotes(), applyTime(), buildGrid() (+6 more)

### Community 27 - "scene.js"
Cohesion: 0.27
Nodes (13): FLY, FLY_Y, LEVEL_H, levelAt(), levelLabel(), memo, ring(), ROCK (+5 more)

### Community 28 - "rarities.js"
Cohesion: 0.30
Nodes (10): Rarities(), newKey(), raritiesBody(), removedKeys(), REQUIRED, slug(), applyRarities(), loadRarities() (+2 more)

### Community 29 - "ScrollsTab.jsx"
Cohesion: 0.29
Nodes (10): useCrud(), recipeBody(), recipeDraft(), resLabel(), TARGET_LABEL, RACE_FR, RACES, ScrollsTab() (+2 more)

### Community 30 - "ui.jsx"
Cohesion: 0.26
Nodes (9): ago(), Dashboard(), KPI, USABLE_KINDS, USABLE_LABEL, matches(), norm(), RARITIES (+1 more)

### Community 31 - "StatCostsTab.jsx"
Cohesion: 0.44
Nodes (9): MAX_TIERS, multisOf(), newRule(), num(), preview(), ruleBody(), STAT_LABEL, upgradeCost() (+1 more)

### Community 32 - "TilesTab.jsx"
Cohesion: 0.50
Nodes (7): hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, hex(), TilesTab(), Editor()

### Community 33 - "terrain"
Cohesion: 0.31
Nodes (8): KIND, Location(), read(), h0(), procNoise(), terrain(), buildVegetation(), find()

### Community 34 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `MonsterDetails.jsx`, `vitest`, `SidePanel.jsx`, `Forum.jsx`, `Guild.jsx`, `api.js`, `ResourcesTab.jsx`, `TileCard.jsx`, `Races.jsx`, `Panels.jsx`, `Shop.jsx`, `lucide-react`, `SpellsTab.jsx`, `Empty`, `ItemsTab.jsx`, `App.jsx`, `TopBar.jsx`, `rarities.js`, `ScrollsTab.jsx`, `ui.jsx`, `StatCostsTab.jsx`, `TilesTab.jsx`?**
  _High betweenness centrality (0.217) - this node is a cross-community bridge._
- **Should `creatures.js` be split into smaller, more focused modules?**
  _Cohesion score 0.07946069994262765 - nodes in this community are weakly interconnected._
- **Why does `react` connect `api` to `creatures.js`, `MonsterDetails.jsx`, `vitest`, `SidePanel.jsx`, `Forum.jsx`, `Guild.jsx`, `api.js`, `ResourcesTab.jsx`, `TileCard.jsx`, `Races.jsx`, `Panels.jsx`, `StructureLook.jsx`, `Shop.jsx`, `lucide-react`, `SpellsTab.jsx`, `Empty`, `ItemsTab.jsx`, `App.jsx`, `package.json`, `TopBar.jsx`, `rarities.js`, `ScrollsTab.jsx`, `ui.jsx`, `StatCostsTab.jsx`, `TilesTab.jsx`, `terrain`?**
  _High betweenness centrality (0.140) - this node is a cross-community bridge._
- **Should `MonsterDetails.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08413461538461539 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `creatures.js`, `MonsterDetails.jsx`, `Forum.jsx`, `Guild.jsx`, `api.js`, `ResourcesTab.jsx`, `TileCard.jsx`, `Races.jsx`, `Panels.jsx`, `StructureLook.jsx`, `Shop.jsx`, `api`, `lucide-react`, `SpellsTab.jsx`, `Empty`, `ItemsTab.jsx`, `MapLegend.jsx`, `App.jsx`, `package.json`, `TopBar.jsx`, `createScene`, `scene.js`, `rarities.js`, `ScrollsTab.jsx`, `StatCostsTab.jsx`?**
  _High betweenness centrality (0.119) - this node is a cross-community bridge._
- **Should `vitest` be split into smaller, more focused modules?**
  _Cohesion score 0.06079664570230608 - nodes in this community are weakly interconnected._
- **Should `SidePanel.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09869375907111756 - nodes in this community are weakly interconnected._