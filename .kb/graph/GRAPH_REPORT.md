# Graph Report - front  (2026-12-23)

## Corpus Check
- 237 files · ~144,080 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 1189 nodes · 4153 edges · 34 communities (33 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 33 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d7ae1c27`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Panels.jsx
- App.jsx
- Races.jsx
- MonsterDetails.jsx
- TileCard.jsx
- Guild.jsx
- Login.jsx
- api
- vitest
- with
- TopBar.jsx
- creatures.js
- PlayersTab.jsx
- index.jsx
- ItemsTab.jsx
- SpellsTab.jsx
- terrain.js
- relief.js
- entities.js
- ResourcesTab.jsx
- ShopTab.jsx
- package.json
- ui.jsx
- StructureLook.jsx
- createScene
- MapLegend.jsx
- world2.js
- terrain
- structures.js
- StatCostsTab.jsx
- Shop.jsx
- AGENTS.md — ia_agent / front
- spectre.js

## God Nodes (most connected - your core abstractions)
1. `api()` - 167 edges
2. `react` - 80 edges
3. `vitest` - 69 edges
4. `lucide-react` - 61 edges
5. `Empty()` - 51 edges
6. `react-redux` - 49 edges
7. `Pick()` - 34 edges
8. `terrain()` - 34 edges
9. `App()` - 32 edges
10. `MonsterDetails()` - 31 edges

## Surprising Connections (you probably didn't know these)
- `find()` --calls--> `terrain()`  [EXTRACTED]
  test/lib.test.js → src/lib/terrain.js
- `stepInto()` --calls--> `pathEnergy()`  [EXTRACTED]
  test/lib.test.js → src/lib/energy.js
- `ResourcesTab()` --indirect_call--> `groupDraft()`  [INFERRED]
  src/admin/ResourcesTab.jsx → src/admin/building.js
- `scan()` --calls--> `levelAt()`  [EXTRACTED]
  test/levels.test.js → src/lib/levels.js
- `scan()` --calls--> `terrain()`  [EXTRACTED]
  test/levels.test.js → src/lib/terrain.js

## Import Cycles
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (34 total, 1 thin omitted)

### Community 0 - "Panels.jsx"
Cohesion: 0.06
Nodes (80): react-dom, Capital(), capTheme(), Empty(), itemStat(), THEME, ChestGold(), useRefreshMe() (+72 more)

### Community 1 - "App.jsx"
Cohesion: 0.06
Nodes (66): Admin, App(), BugReport(), History(), mo(), NewReport(), BugStatus(), BugThread() (+58 more)

### Community 2 - "Races.jsx"
Cohesion: 0.07
Nodes (48): activationBody(), activationsBody(), activationSummary(), AFFECTS, buildingBody(), buildingDraft(), changedOnly(), ELEMENT_KIND (+40 more)

### Community 3 - "MonsterDetails.jsx"
Cohesion: 0.08
Nodes (51): structureRespawnBody(), structureRespawnDraft(), FIELDS, jsonOr(), jsonText(), URL_KIND, COLORS, MiniMap() (+43 more)

### Community 4 - "TileCard.jsx"
Cohesion: 0.08
Nodes (45): hpPerHour(), spellSummary(), WORLD_LABEL, Badge(), GuildName(), GuildView(), RACE_FR, avatarUrl() (+37 more)

### Community 5 - "Guild.jsx"
Cohesion: 0.09
Nodes (45): Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), agoFr() (+37 more)

### Community 6 - "Login.jsx"
Cohesion: 0.10
Nodes (41): Account(), raceName(), AccountSettings(), AuthLink(), leave(), Reset(), Verify(), Backdrop() (+33 more)

### Community 7 - "api"
Cohesion: 0.13
Nodes (38): lucide-react, react, react-redux, ActivationEditor(), ActivationElements(), BuildingExtras(), BuildingSpells(), linkPending() (+30 more)

### Community 8 - "vitest"
Cohesion: 0.07
Nodes (28): vitest, ITEM_SLOTS, moveKey(), orderKeys(), read(), useNavOrder(), Rarities(), newKey() (+20 more)

### Community 9 - "with"
Cohesion: 0.05
Nodes (41): cancel-in-progress, group, concurrency, environment, if, needs, runs-on, steps (+33 more)

### Community 10 - "TopBar.jsx"
Cohesion: 0.13
Nodes (29): Appearance(), CreatureIcon(), Glyph(), L, read(), stats(), StatsDock(), Chip() (+21 more)

### Community 11 - "creatures.js"
Cohesion: 0.25
Nodes (37): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), buildCreature() (+29 more)

### Community 12 - "PlayersTab.jsx"
Cohesion: 0.12
Nodes (27): AccountCard(), day(), mailState(), ago(), Dashboard(), KPI, cleanRes(), PLACE_LABEL (+19 more)

### Community 13 - "index.jsx"
Cohesion: 0.12
Nodes (25): AgentTab(), Finding(), KINDS, REPRO(), ST_LABEL, STATUS, Themes(), blessingCost() (+17 more)

### Community 14 - "ItemsTab.jsx"
Cohesion: 0.14
Nodes (25): useCrud(), bonusesBody(), CORE_FAMILIES, Divine(), Families(), familyLabel(), ITEM_SLOT_LABEL, ITEM_STATS (+17 more)

### Community 15 - "SpellsTab.jsx"
Cohesion: 0.17
Nodes (27): Conditions(), SpellEffects(), useSummonables(), blank(), draft(), numOr(), SpellsTab(), toBody() (+19 more)

### Community 16 - "terrain.js"
Cohesion: 0.09
Nodes (24): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3 (+16 more)

### Community 17 - "relief.js"
Cohesion: 0.11
Nodes (26): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+18 more)

### Community 18 - "entities.js"
Cohesion: 0.17
Nodes (22): three, make(), make(), makeLook(), hash(), BAT_PTS, batWing(), building() (+14 more)

### Community 19 - "ResourcesTab.jsx"
Cohesion: 0.23
Nodes (21): area(), cellBody(), cellLabel(), cellResource(), cellRoll(), KIND_NAME, KINDS, naturalScan() (+13 more)

### Community 20 - "ShopTab.jsx"
Cohesion: 0.19
Nodes (17): HeroLookPick(), Swatch(), Cosmetics(), draftOf(), EVENTS, ShopTab(), Slots(), squareImage() (+9 more)

### Community 21 - "package.json"
Cohesion: 0.11
Nodes (20): dependencies, lucide-react@^0.460.0, react@^18, react-dom@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies (+12 more)

### Community 22 - "ui.jsx"
Cohesion: 0.19
Nodes (15): recipeBody(), recipeDraft(), resLabel(), TARGET_LABEL, RACE_FR, RACES, ScrollsTab(), tileBody() (+7 more)

### Community 23 - "StructureLook.jsx"
Cohesion: 0.23
Nodes (16): RACE_TABS, StructureLook(), SGlyph(), StructureIcon(), FACTORY_GROUPS, FAMILIES, KIND_MODEL, LEGACY (+8 more)

### Community 24 - "createScene"
Cohesion: 0.15
Nodes (15): GameCanvas(), coalesce(), nextDraw(), lerpHex(), waterTint(), zoneEdges(), cloudTex(), createScene() (+7 more)

### Community 25 - "MapLegend.jsx"
Cohesion: 0.19
Nodes (15): hex(), Hint(), LegendAngDem(), MapLegend(), Name(), COLORS, RES2_BY_ID, RESOURCES2 (+7 more)

### Community 26 - "world2.js"
Cohesion: 0.13
Nodes (18): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+10 more)

### Community 27 - "terrain"
Cohesion: 0.28
Nodes (14): FLY, FLY_Y, LEVEL_H, levelAt(), levelLabel(), memo, ring(), ROCK (+6 more)

### Community 28 - "structures.js"
Cohesion: 0.18
Nodes (8): buildStructure(), crenels(), FAM, gable(), hallRoof(), kit(), MACHINE, TH

### Community 29 - "StatCostsTab.jsx"
Cohesion: 0.44
Nodes (9): MAX_TIERS, multisOf(), newRule(), num(), preview(), ruleBody(), STAT_LABEL, upgradeCost() (+1 more)

### Community 30 - "Shop.jsx"
Cohesion: 0.30
Nodes (9): Preview(), buy(), BuySlot(), CosmeticPicker(), rankNo(), TITLE, money(), PAY_STATUS (+1 more)

### Community 31 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

### Community 32 - "spectre.js"
Cohesion: 0.80
Nodes (5): glow(), M(), mesh(), scythe(), spectreHero()

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `api` to `Panels.jsx`, `App.jsx`, `Races.jsx`, `MonsterDetails.jsx`, `TileCard.jsx`, `Guild.jsx`, `Login.jsx`, `vitest`, `TopBar.jsx`, `PlayersTab.jsx`, `index.jsx`, `ItemsTab.jsx`, `SpellsTab.jsx`, `ResourcesTab.jsx`, `ShopTab.jsx`, `package.json`, `ui.jsx`, `StructureLook.jsx`, `createScene`, `StatCostsTab.jsx`, `Shop.jsx`?**
  _High betweenness centrality (0.153) - this node is a cross-community bridge._
- **Should `Panels.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.055345911949685536 - nodes in this community are weakly interconnected._
- **Why does `api()` connect `api` to `Panels.jsx`, `App.jsx`, `Races.jsx`, `MonsterDetails.jsx`, `TileCard.jsx`, `Guild.jsx`, `Login.jsx`, `vitest`, `TopBar.jsx`, `PlayersTab.jsx`, `index.jsx`, `ItemsTab.jsx`, `SpellsTab.jsx`, `ResourcesTab.jsx`, `ShopTab.jsx`, `ui.jsx`, `createScene`, `StatCostsTab.jsx`, `Shop.jsx`?**
  _High betweenness centrality (0.143) - this node is a cross-community bridge._
- **Should `App.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05742296918767507 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `Panels.jsx`, `App.jsx`, `Races.jsx`, `MonsterDetails.jsx`, `TileCard.jsx`, `Guild.jsx`, `Login.jsx`, `TopBar.jsx`, `PlayersTab.jsx`, `index.jsx`, `ItemsTab.jsx`, `SpellsTab.jsx`, `entities.js`, `ResourcesTab.jsx`, `ShopTab.jsx`, `package.json`, `ui.jsx`, `StructureLook.jsx`, `createScene`, `MapLegend.jsx`, `terrain`, `StatCostsTab.jsx`?**
  _High betweenness centrality (0.136) - this node is a cross-community bridge._
- **Should `Races.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06784260515603799 - nodes in this community are weakly interconnected._
- **Should `MonsterDetails.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08432539682539683 - nodes in this community are weakly interconnected._