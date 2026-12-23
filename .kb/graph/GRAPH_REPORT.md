# Graph Report - front  (2026-12-23)

## Corpus Check
- 234 files · ~143,511 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 1183 nodes · 4128 edges · 43 communities (40 shown, 3 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 33 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ab373023`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Guild.jsx
- vitest
- Races.jsx
- api
- MonsterDetails.jsx
- ItemsTab.jsx
- with
- TopBar.jsx
- Shop.jsx
- index.jsx
- creatures.js
- Panels.jsx
- PlayersTab.jsx
- Forum.jsx
- terrain.js
- relief.js
- Login.jsx
- TileCard.jsx
- entities.js
- ResourcesTab.jsx
- App.jsx
- BugReport.jsx
- SidePanel.jsx
- createScene
- StructureLook.jsx
- MapLegend.jsx
- package.json
- world2.js
- Capital.jsx
- terrain
- Modal
- password.js
- rarities.js
- structures.js
- index.js
- StatCostsTab.jsx
- ForumAdmin.jsx
- AGENTS.md — ia_agent / front
- adminTiles.test.js
- spectre.js
- ChestGold.jsx
- Story.jsx

## God Nodes (most connected - your core abstractions)
1. `api()` - 164 edges
2. `react` - 79 edges
3. `vitest` - 68 edges
4. `lucide-react` - 60 edges
5. `Empty()` - 51 edges
6. `react-redux` - 48 edges
7. `Pick()` - 34 edges
8. `terrain()` - 34 edges
9. `App()` - 32 edges
10. `MonsterDetails()` - 31 edges

## Surprising Connections (you probably didn't know these)
- `stepInto()` --calls--> `pathEnergy()`  [EXTRACTED]
  test/lib.test.js → src/lib/energy.js
- `find()` --calls--> `terrain()`  [EXTRACTED]
  test/lib.test.js → src/lib/terrain.js
- `LegalEdit()` --calls--> `api()`  [EXTRACTED]
  src/admin/ForumAdmin.jsx → src/lib/api.js
- `make()` --calls--> `person()`  [EXTRACTED]
  src/admin/HeroLook.jsx → src/three/entities.js
- `ItemsTab()` --indirect_call--> `itemBody()`  [INFERRED]
  src/admin/ItemsTab.jsx → src/admin/divine.js

## Import Cycles
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (43 total, 3 thin omitted)

### Community 0 - "Guild.jsx"
Cohesion: 0.06
Nodes (68): Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), agoFr() (+60 more)

### Community 1 - "vitest"
Cohesion: 0.05
Nodes (44): vitest, bonusesBody(), CORE_FAMILIES, ITEM_SLOT_LABEL, ITEM_SLOTS, ITEM_STATS, itemBody(), NUM (+36 more)

### Community 2 - "Races.jsx"
Cohesion: 0.07
Nodes (50): activationBody(), activationsBody(), activationSummary(), AFFECTS, buildingBody(), buildingDraft(), changedOnly(), ELEMENT_KIND (+42 more)

### Community 3 - "api"
Cohesion: 0.13
Nodes (42): lucide-react, react, react-redux, structureRespawnBody(), structureRespawnDraft(), ActivationElements(), BuildingExtras(), BuildingSpells() (+34 more)

### Community 4 - "MonsterDetails.jsx"
Cohesion: 0.10
Nodes (44): FIELDS, jsonOr(), jsonText(), AI_FIELDS, AI_MODES, AI_TYPE, aiBody(), aiTypeValue() (+36 more)

### Community 5 - "ItemsTab.jsx"
Cohesion: 0.13
Nodes (33): useCrud(), familyLabel(), blank, draft(), ItemsTab(), levelXpBody(), LevelTabs(), USABLE_KINDS (+25 more)

### Community 6 - "with"
Cohesion: 0.05
Nodes (41): cancel-in-progress, group, concurrency, environment, if, needs, runs-on, steps (+33 more)

### Community 7 - "TopBar.jsx"
Cohesion: 0.12
Nodes (29): Appearance(), CreatureIcon(), Glyph(), L, read(), stats(), StatsDock(), Chip() (+21 more)

### Community 8 - "Shop.jsx"
Cohesion: 0.13
Nodes (27): HeroLookPick(), make(), Swatch(), Cosmetics(), draftOf(), EVENTS, ShopTab(), Slots() (+19 more)

### Community 9 - "index.jsx"
Cohesion: 0.11
Nodes (27): AgentTab(), Finding(), KINDS, REPRO(), ST_LABEL, STATUS, Themes(), blessingCost() (+19 more)

### Community 10 - "creatures.js"
Cohesion: 0.28
Nodes (35): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+27 more)

### Community 11 - "Panels.jsx"
Cohesion: 0.14
Nodes (26): useRefreshMe(), ActionsPanel(), Bless(), blessCost(), BUILD, canToggleAir(), Craft(), KV() (+18 more)

### Community 12 - "PlayersTab.jsx"
Cohesion: 0.14
Nodes (25): ago(), Dashboard(), KPI, validFamilyKey(), cleanRes(), PLACE_LABEL, posLabel(), qty() (+17 more)

### Community 13 - "Forum.jsx"
Cohesion: 0.18
Nodes (27): asChar(), AsPicker(), Author(), Badges(), Category(), Compose(), Forum(), go() (+19 more)

### Community 14 - "terrain.js"
Cohesion: 0.09
Nodes (24): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3 (+16 more)

### Community 15 - "relief.js"
Cohesion: 0.11
Nodes (26): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+18 more)

### Community 16 - "Login.jsx"
Cohesion: 0.20
Nodes (21): Account(), raceName(), AccountSettings(), CharCard(), CharManager(), RACES, AdminLink(), GameLinks() (+13 more)

### Community 17 - "TileCard.jsx"
Cohesion: 0.15
Nodes (21): cache, cellCost(), divCost(), Entity(), HEALTH, KIND, TileCard(), TileInfo() (+13 more)

### Community 18 - "entities.js"
Cohesion: 0.18
Nodes (22): three, make(), makeLook(), hash(), buildCreature(), BAT_PTS, batWing(), building() (+14 more)

### Community 19 - "ResourcesTab.jsx"
Cohesion: 0.23
Nodes (21): area(), cellBody(), cellLabel(), cellResource(), cellRoll(), KIND_NAME, KINDS, naturalScan() (+13 more)

### Community 20 - "App.jsx"
Cohesion: 0.14
Nodes (17): Admin, App(), Compass(), KIND, Location(), read(), FaithPanel(), Panel() (+9 more)

### Community 21 - "BugReport.jsx"
Cohesion: 0.17
Nodes (21): BugReport(), History(), mo(), NewReport(), BugStatus(), BugThread(), fmtDate(), Img() (+13 more)

### Community 22 - "SidePanel.jsx"
Cohesion: 0.15
Nodes (20): Info(), BONUS_LABEL, condText(), DLABEL, FILTERS, fmtLock(), History(), Inventory() (+12 more)

### Community 23 - "createScene"
Cohesion: 0.14
Nodes (16): GameCanvas(), coalesce(), nextDraw(), lerpHex(), waterTint(), zoneEdges(), cloudTex(), createScene() (+8 more)

### Community 24 - "StructureLook.jsx"
Cohesion: 0.23
Nodes (16): RACE_TABS, StructureLook(), SGlyph(), StructureIcon(), FACTORY_GROUPS, FAMILIES, KIND_MODEL, LEGACY (+8 more)

### Community 25 - "MapLegend.jsx"
Cohesion: 0.19
Nodes (15): hex(), Hint(), LegendAngDem(), MapLegend(), Name(), RES2_BY_ID, RESOURCES2, SIDES (+7 more)

### Community 26 - "package.json"
Cohesion: 0.11
Nodes (19): dependencies, lucide-react@^0.460.0, react@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies, vite@^5 (+11 more)

### Community 27 - "world2.js"
Cohesion: 0.13
Nodes (18): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+10 more)

### Community 28 - "Capital.jsx"
Cohesion: 0.24
Nodes (16): Capital(), capTheme(), Empty(), itemStat(), THEME, ItemFilters(), toggle(), rarClass() (+8 more)

### Community 29 - "terrain"
Cohesion: 0.28
Nodes (14): FLY, FLY_Y, LEVEL_H, levelAt(), levelLabel(), memo, ring(), ROCK (+6 more)

### Community 30 - "Modal"
Cohesion: 0.21
Nodes (13): react-dom@^18, react-dom, GuildModal(), NoGuild(), Modal(), LEADERS, SLOTS, fmtLock() (+5 more)

### Community 31 - "password.js"
Cohesion: 0.26
Nodes (11): PasswordMeter(), usePow(), bits(), checklist(), classes(), COMMON, LEVELS, passwordOk() (+3 more)

### Community 32 - "rarities.js"
Cohesion: 0.28
Nodes (10): Rarities(), newKey(), raritiesBody(), removedKeys(), REQUIRED, slug(), applyRarities(), loadRarities() (+2 more)

### Community 33 - "structures.js"
Cohesion: 0.18
Nodes (8): buildStructure(), crenels(), FAM, gable(), hallRoof(), kit(), MACHINE, TH

### Community 34 - "index.js"
Cohesion: 0.26
Nodes (9): AuthLink(), leave(), Reset(), Verify(), Backdrop(), A, game, store (+1 more)

### Community 35 - "StatCostsTab.jsx"
Cohesion: 0.44
Nodes (9): MAX_TIERS, multisOf(), newRule(), num(), preview(), ruleBody(), STAT_LABEL, upgradeCost() (+1 more)

### Community 36 - "ForumAdmin.jsx"
Cohesion: 0.33
Nodes (6): BLANK, Categories(), CatRow(), LegalEdit(), RACES, lazyAdmin()

### Community 37 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

### Community 38 - "adminTiles.test.js"
Cohesion: 0.60
Nodes (4): hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL

### Community 39 - "spectre.js"
Cohesion: 0.80
Nodes (5): glow(), M(), mesh(), scythe(), spectreHero()

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `Guild.jsx`, `vitest`, `Races.jsx`, `MonsterDetails.jsx`, `ItemsTab.jsx`, `TopBar.jsx`, `Shop.jsx`, `index.jsx`, `Panels.jsx`, `PlayersTab.jsx`, `Forum.jsx`, `Login.jsx`, `TileCard.jsx`, `ResourcesTab.jsx`, `App.jsx`, `BugReport.jsx`, `SidePanel.jsx`, `createScene`, `Capital.jsx`, `Modal`, `password.js`, `rarities.js`, `index.js`, `StatCostsTab.jsx`, `ForumAdmin.jsx`?**
  _High betweenness centrality (0.201) - this node is a cross-community bridge._
- **Should `Guild.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.061213579256883185 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `Guild.jsx`, `Races.jsx`, `api`, `MonsterDetails.jsx`, `ItemsTab.jsx`, `TopBar.jsx`, `Shop.jsx`, `index.jsx`, `Panels.jsx`, `PlayersTab.jsx`, `Forum.jsx`, `TileCard.jsx`, `entities.js`, `ResourcesTab.jsx`, `App.jsx`, `BugReport.jsx`, `SidePanel.jsx`, `createScene`, `StructureLook.jsx`, `MapLegend.jsx`, `package.json`, `terrain`, `password.js`, `rarities.js`, `index.js`, `StatCostsTab.jsx`, `adminTiles.test.js`, `ChestGold.jsx`, `Story.jsx`?**
  _High betweenness centrality (0.130) - this node is a cross-community bridge._
- **Should `vitest` be split into smaller, more focused modules?**
  _Cohesion score 0.05086071987480438 - nodes in this community are weakly interconnected._
- **Why does `react` connect `api` to `Guild.jsx`, `vitest`, `Races.jsx`, `MonsterDetails.jsx`, `ItemsTab.jsx`, `TopBar.jsx`, `Shop.jsx`, `index.jsx`, `Panels.jsx`, `PlayersTab.jsx`, `Forum.jsx`, `Login.jsx`, `TileCard.jsx`, `ResourcesTab.jsx`, `App.jsx`, `BugReport.jsx`, `SidePanel.jsx`, `createScene`, `StructureLook.jsx`, `package.json`, `Capital.jsx`, `Modal`, `password.js`, `rarities.js`, `index.js`, `StatCostsTab.jsx`, `ForumAdmin.jsx`, `ChestGold.jsx`?**
  _High betweenness centrality (0.123) - this node is a cross-community bridge._
- **Should `Races.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06606990622335891 - nodes in this community are weakly interconnected._
- **Should `api` be split into smaller, more focused modules?**
  _Cohesion score 0.1271186440677966 - nodes in this community are weakly interconnected._