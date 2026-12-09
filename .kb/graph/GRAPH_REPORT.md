# Graph Report - front  (2026-12-09)

## Corpus Check
- 223 files · ~138,283 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 1120 nodes · 3919 edges · 38 communities (36 shown, 2 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 27 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `96fc4e74`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- App.jsx
- Forum.jsx
- TileCard.jsx
- MonsterDetails.jsx
- Guild.jsx
- vitest
- Races.jsx
- ResourcesTab.jsx
- SpellsTab.jsx
- creatures.js
- Panels.jsx
- Empty
- with
- index.jsx
- Capital.jsx
- MapLegend.jsx
- terrain.js
- SidePanel.jsx
- ShopTab.jsx
- createScene
- relief.js
- entities.js
- CreatureIcon.jsx
- api
- StructureModal.jsx
- StructureLook.jsx
- world2.js
- StructuresTab.jsx
- ui.jsx
- react
- TopBar.jsx
- terrain
- rarities.js
- structures.js
- Shop.jsx
- AGENTS.md — ia_agent / front
- Location.jsx

## God Nodes (most connected - your core abstractions)
1. `api()` - 156 edges
2. `react` - 73 edges
3. `vitest` - 65 edges
4. `lucide-react` - 56 edges
5. `react-redux` - 48 edges
6. `Empty()` - 48 edges
7. `terrain()` - 34 edges
8. `Pick()` - 33 edges
9. `confirmDel()` - 31 edges
10. `Ad` - 31 edges

## Surprising Connections (you probably didn't know these)
- `stepInto()` --calls--> `pathEnergy()`  [EXTRACTED]
  test/lib.test.js → src/lib/energy.js
- `find()` --calls--> `terrain()`  [EXTRACTED]
  test/lib.test.js → src/lib/terrain.js
- `make()` --calls--> `person()`  [EXTRACTED]
  src/admin/HeroLook.jsx → src/three/entities.js
- `Races()` --indirect_call--> `groupDraft()`  [INFERRED]
  src/admin/Races.jsx → src/admin/building.js
- `make()` --calls--> `building()`  [EXTRACTED]
  src/admin/StructureLook.jsx → src/three/entities.js

## Import Cycles
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (38 total, 2 thin omitted)

### Community 0 - "App.jsx"
Cohesion: 0.08
Nodes (51): Admin, App(), Account(), RACE, raceName(), AccountSettings(), Backdrop(), CharCard() (+43 more)

### Community 1 - "Forum.jsx"
Cohesion: 0.08
Nodes (53): BugReport(), History(), mo(), NewReport(), BugStatus(), BugThread(), fmtDate(), Img() (+45 more)

### Community 2 - "TileCard.jsx"
Cohesion: 0.07
Nodes (44): hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, Badge(), GuildName(), GuildView(), RACE_FR (+36 more)

### Community 3 - "MonsterDetails.jsx"
Cohesion: 0.10
Nodes (45): structureRespawnBody(), structureRespawnDraft(), FIELDS, jsonOr(), URL_KIND, AI_FIELDS, AI_TYPE, aiBody() (+37 more)

### Community 4 - "Guild.jsx"
Cohesion: 0.09
Nodes (45): Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), agoFr() (+37 more)

### Community 5 - "vitest"
Cohesion: 0.06
Nodes (36): dependencies, lucide-react@^0.460.0, react@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies, vite@^5 (+28 more)

### Community 6 - "Races.jsx"
Cohesion: 0.09
Nodes (36): groupSummary(), COMBAT_FIELDS, COMBAT_KEYS, combatBody(), CombatXp(), rankCombatValue(), RaceRules(), RULE_KEYS (+28 more)

### Community 7 - "ResourcesTab.jsx"
Cohesion: 0.12
Nodes (35): activationBody(), activationSummary(), AFFECTS, buildingBody(), buildingDraft(), changedOnly(), ELEMENT_KIND, FAM_KIND (+27 more)

### Community 8 - "SpellsTab.jsx"
Cohesion: 0.11
Nodes (32): bonusesBody(), CORE_FAMILIES, familyLabel(), ITEM_SLOT_LABEL, ITEM_SLOTS, ITEM_STATS, itemBody(), NUM (+24 more)

### Community 9 - "creatures.js"
Cohesion: 0.28
Nodes (35): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+27 more)

### Community 10 - "Panels.jsx"
Cohesion: 0.15
Nodes (26): CreatureIcon(), Modal(), Bless(), blessCost(), BUILD, canToggleAir(), Craft(), FaithPanel() (+18 more)

### Community 11 - "Empty"
Cohesion: 0.17
Nodes (24): cleanRes(), PLACE_LABEL, posLabel(), qty(), sameRes(), STAT_GROUPS, STAT_KEYS, statDiff() (+16 more)

### Community 12 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 13 - "index.jsx"
Cohesion: 0.15
Nodes (19): blessingCost(), faithBody(), STAT_LABEL, tierBody(), tierExample(), FaithTab(), Admin(), ICONS (+11 more)

### Community 14 - "Capital.jsx"
Cohesion: 0.18
Nodes (18): Capital(), capTheme(), Empty(), itemStat(), THEME, ChestGold(), ItemFilters(), toggle() (+10 more)

### Community 15 - "MapLegend.jsx"
Cohesion: 0.15
Nodes (18): hex(), Hint(), LegendAngDem(), MapLegend(), Name(), COLORS, RES2_BY_ID, RESOURCES2 (+10 more)

### Community 16 - "terrain.js"
Cohesion: 0.10
Nodes (21): CODES, FEATURES, H, ROWS, W, BURN_DAMAGE, BY_CODE, CELLS (+13 more)

### Community 17 - "SidePanel.jsx"
Cohesion: 0.12
Nodes (23): react-dom@^18, react-dom, Info(), BONUS_LABEL, condText(), DLABEL, FILTERS, fmtLock() (+15 more)

### Community 18 - "ShopTab.jsx"
Cohesion: 0.18
Nodes (19): HeroLookPick(), make(), Swatch(), Cosmetics(), draftOf(), EVENTS, ShopTab(), Slots() (+11 more)

### Community 19 - "createScene"
Cohesion: 0.13
Nodes (18): GameCanvas(), coalesce(), nextDraw(), ss(), setWorld(), zoneEdges(), cloudTex(), createScene() (+10 more)

### Community 20 - "relief.js"
Cohesion: 0.12
Nodes (23): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+15 more)

### Community 21 - "entities.js"
Cohesion: 0.20
Nodes (20): three, hash(), buildCreature(), BAT_PTS, batWing(), building(), capital(), creature() (+12 more)

### Community 22 - "CreatureIcon.jsx"
Cohesion: 0.18
Nodes (16): Appearance(), Glyph(), L, Preview(), CREATURE, CREATURES, designFor(), habitatOf() (+8 more)

### Community 23 - "api"
Cohesion: 0.20
Nodes (20): Divine(), Families(), RuleForms(), RulesList(), blank, ItemsTab(), LevelTabs(), USABLE_KINDS (+12 more)

### Community 24 - "StructureModal.jsx"
Cohesion: 0.21
Nodes (15): activationsBody(), elementDraft(), ActionsPanel(), SCOPE, StructureModal(), activeLine(), doorLines(), REALM_FR (+7 more)

### Community 25 - "StructureLook.jsx"
Cohesion: 0.21
Nodes (17): make(), RACE_TABS, StructureLook(), SGlyph(), StructureIcon(), FACTORY_GROUPS, FAMILIES, KIND_MODEL (+9 more)

### Community 26 - "world2.js"
Cohesion: 0.12
Nodes (20): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+12 more)

### Community 27 - "StructuresTab.jsx"
Cohesion: 0.22
Nodes (18): ActivationEditor(), ActivationElements(), BuildingExtras(), BuildingSpells(), linkPending(), ResQty(), jsonText(), COLORS (+10 more)

### Community 28 - "ui.jsx"
Cohesion: 0.20
Nodes (14): ago(), Dashboard(), KPI, RACE_LABEL, recipeBody(), recipeDraft(), resLabel(), TARGET_LABEL (+6 more)

### Community 29 - "react"
Cohesion: 0.31
Nodes (7): lucide-react, react, react-redux, levelXpBody(), token, Ad, admin

### Community 30 - "TopBar.jsx"
Cohesion: 0.23
Nodes (14): useRefreshMe(), base(), StatsDock(), Chip(), DirArrow(), DIRS, Gauge(), TopBar() (+6 more)

### Community 31 - "terrain"
Cohesion: 0.28
Nodes (14): FLY, FLY_Y, LEVEL_H, levelAt(), levelLabel(), memo, ring(), ROCK (+6 more)

### Community 32 - "rarities.js"
Cohesion: 0.28
Nodes (10): Rarities(), newKey(), raritiesBody(), removedKeys(), REQUIRED, slug(), applyRarities(), loadRarities() (+2 more)

### Community 33 - "structures.js"
Cohesion: 0.18
Nodes (8): buildStructure(), crenels(), FAM, gable(), hallRoof(), kit(), MACHINE, TH

### Community 34 - "Shop.jsx"
Cohesion: 0.33
Nodes (9): buy(), BuySlot(), CosmeticPicker(), makeLook(), rankNo(), TITLE, usePayReturn(), money() (+1 more)

### Community 35 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `App.jsx`, `Forum.jsx`, `TileCard.jsx`, `MonsterDetails.jsx`, `Guild.jsx`, `vitest`, `Races.jsx`, `ResourcesTab.jsx`, `SpellsTab.jsx`, `Panels.jsx`, `Empty`, `index.jsx`, `Capital.jsx`, `SidePanel.jsx`, `ShopTab.jsx`, `createScene`, `StructureModal.jsx`, `StructuresTab.jsx`, `ui.jsx`, `react`, `TopBar.jsx`, `rarities.js`, `Shop.jsx`?**
  _High betweenness centrality (0.198) - this node is a cross-community bridge._
- **Should `App.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07525150905432595 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `App.jsx`, `Forum.jsx`, `TileCard.jsx`, `MonsterDetails.jsx`, `Guild.jsx`, `Races.jsx`, `ResourcesTab.jsx`, `SpellsTab.jsx`, `Empty`, `index.jsx`, `Capital.jsx`, `MapLegend.jsx`, `ShopTab.jsx`, `createScene`, `entities.js`, `CreatureIcon.jsx`, `StructureModal.jsx`, `StructureLook.jsx`, `ui.jsx`, `TopBar.jsx`, `terrain`, `rarities.js`?**
  _High betweenness centrality (0.122) - this node is a cross-community bridge._
- **Should `Forum.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07578084997439836 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `App.jsx`, `Forum.jsx`, `TileCard.jsx`, `MonsterDetails.jsx`, `Guild.jsx`, `vitest`, `Races.jsx`, `ResourcesTab.jsx`, `SpellsTab.jsx`, `Panels.jsx`, `Empty`, `index.jsx`, `Capital.jsx`, `SidePanel.jsx`, `ShopTab.jsx`, `createScene`, `CreatureIcon.jsx`, `api`, `StructureModal.jsx`, `StructureLook.jsx`, `StructuresTab.jsx`, `ui.jsx`, `TopBar.jsx`, `rarities.js`, `Shop.jsx`?**
  _High betweenness centrality (0.118) - this node is a cross-community bridge._
- **Should `TileCard.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07364114552893045 - nodes in this community are weakly interconnected._
- **Should `MonsterDetails.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09649122807017543 - nodes in this community are weakly interconnected._