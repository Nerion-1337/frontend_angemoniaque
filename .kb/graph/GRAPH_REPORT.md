# Graph Report - front  (2026-12-10)

## Corpus Check
- 224 files · ~139,561 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 1126 nodes · 3951 edges · 41 communities (39 shown, 2 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 28 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a119c27d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- StructuresTab.jsx
- MonsterDetails.jsx
- vitest
- TileCard.jsx
- Guild.jsx
- Forum.jsx
- SidePanel.jsx
- scene.js
- SpellsTab.jsx
- creatures.js
- Shop.jsx
- Panels.jsx
- Races.jsx
- with
- Login.jsx
- App.jsx
- terrain
- terrain.js
- relief.js
- react-redux
- ResourcesTab.jsx
- CreatureIcon.jsx
- StructureLook.jsx
- package.json
- entities.js
- ui.jsx
- rarities.js
- StructureModal.jsx
- world2.js
- ItemsTab.jsx
- TopBar.jsx
- structures.js
- api
- RankReq.jsx
- StatCostsTab.jsx
- GameCanvas.jsx
- XpRank.jsx
- AGENTS.md — ia_agent / front
- spectre.js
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
- `scan()` --calls--> `terrain()`  [EXTRACTED]
  test/levels.test.js → src/lib/terrain.js
- `find()` --calls--> `terrain()`  [EXTRACTED]
  test/lib.test.js → src/lib/terrain.js
- `make()` --calls--> `person()`  [EXTRACTED]
  src/admin/HeroLook.jsx → src/three/entities.js
- `Races()` --indirect_call--> `groupDraft()`  [INFERRED]
  src/admin/Races.jsx → src/admin/building.js

## Import Cycles
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (41 total, 2 thin omitted)

### Community 0 - "StructuresTab.jsx"
Cohesion: 0.08
Nodes (56): activationBody(), activationsBody(), activationSummary(), AFFECTS, buildingBody(), buildingDraft(), changedOnly(), ELEMENT_KIND (+48 more)

### Community 1 - "MonsterDetails.jsx"
Cohesion: 0.09
Nodes (48): structureRespawnBody(), structureRespawnDraft(), FIELDS, jsonOr(), jsonText(), URL_KIND, COLORS, MiniMap() (+40 more)

### Community 2 - "vitest"
Cohesion: 0.06
Nodes (33): vitest, bonusesBody(), CORE_FAMILIES, ITEM_SLOT_LABEL, ITEM_SLOTS, ITEM_STATS, itemBody(), NUM (+25 more)

### Community 3 - "TileCard.jsx"
Cohesion: 0.09
Nodes (44): hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, hex(), TilesTab(), Badge(), GuildName() (+36 more)

### Community 4 - "Guild.jsx"
Cohesion: 0.10
Nodes (44): Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), agoFr() (+36 more)

### Community 5 - "Forum.jsx"
Cohesion: 0.10
Nodes (43): History(), BugStatus(), BugThread(), fmtDate(), Img(), asChar(), AsPicker(), Author() (+35 more)

### Community 6 - "SidePanel.jsx"
Cohesion: 0.12
Nodes (35): react-dom, Capital(), capTheme(), Empty(), itemStat(), THEME, Info(), ItemFilters() (+27 more)

### Community 7 - "scene.js"
Cohesion: 0.11
Nodes (29): FLY, FLY_Y, LEVEL_H, levelAt(), levelLabel(), memo, ring(), ROCK (+21 more)

### Community 8 - "SpellsTab.jsx"
Cohesion: 0.14
Nodes (27): Conditions(), ElementSpells(), SpellEffects(), useSummonables(), blank(), numOr(), SpellsTab(), cellSpells() (+19 more)

### Community 9 - "creatures.js"
Cohesion: 0.28
Nodes (35): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+27 more)

### Community 10 - "Shop.jsx"
Cohesion: 0.13
Nodes (28): HeroLookPick(), make(), Swatch(), Cosmetics(), draftOf(), EVENTS, ShopTab(), Slots() (+20 more)

### Community 11 - "Panels.jsx"
Cohesion: 0.12
Nodes (28): CreatureIcon(), Bless(), blessCost(), BUILD, canToggleAir(), Craft(), KV(), LOCO_FR (+20 more)

### Community 12 - "Races.jsx"
Cohesion: 0.17
Nodes (19): COMBAT_FIELDS, COMBAT_KEYS, combatBody(), CombatXp(), rankCombatValue(), RaceRules(), RULE_KEYS, rulesBody() (+11 more)

### Community 13 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 14 - "Login.jsx"
Cohesion: 0.17
Nodes (20): AccountSettings(), Backdrop(), GIcon(), GoogleLogin(), HomeLinks(), LatestNews(), Login(), Logo() (+12 more)

### Community 15 - "App.jsx"
Cohesion: 0.20
Nodes (21): Admin, App(), Account(), raceName(), BugReport(), mo(), NewReport(), CharManager() (+13 more)

### Community 16 - "terrain"
Cohesion: 0.16
Nodes (20): hex(), Hint(), LegendAngDem(), MapLegend(), Name(), COLORS, pathEnergy(), water() (+12 more)

### Community 17 - "terrain.js"
Cohesion: 0.10
Nodes (22): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3 (+14 more)

### Community 18 - "relief.js"
Cohesion: 0.11
Nodes (26): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+18 more)

### Community 19 - "react-redux"
Cohesion: 0.16
Nodes (19): react-redux, blessingCost(), faithBody(), STAT_LABEL, tierBody(), tierExample(), FaithTab(), Admin() (+11 more)

### Community 20 - "ResourcesTab.jsx"
Cohesion: 0.23
Nodes (21): area(), cellBody(), cellLabel(), cellResource(), cellRoll(), KIND_NAME, KINDS, naturalScan() (+13 more)

### Community 21 - "CreatureIcon.jsx"
Cohesion: 0.18
Nodes (16): Appearance(), Glyph(), L, Preview(), CREATURE, CREATURES, designFor(), habitatOf() (+8 more)

### Community 22 - "StructureLook.jsx"
Cohesion: 0.21
Nodes (17): make(), RACE_TABS, StructureLook(), SGlyph(), StructureIcon(), FACTORY_GROUPS, FAMILIES, KIND_MODEL (+9 more)

### Community 23 - "package.json"
Cohesion: 0.11
Nodes (20): dependencies, lucide-react@^0.460.0, react@^18, react-dom@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies (+12 more)

### Community 24 - "entities.js"
Cohesion: 0.23
Nodes (18): buildCreature(), BAT_PTS, batWing(), building(), capital(), creature(), featherWing(), horn() (+10 more)

### Community 25 - "ui.jsx"
Cohesion: 0.20
Nodes (14): ago(), Dashboard(), KPI, RACE_LABEL, recipeBody(), recipeDraft(), resLabel(), TARGET_LABEL (+6 more)

### Community 26 - "rarities.js"
Cohesion: 0.20
Nodes (14): Rarities(), newKey(), raritiesBody(), removedKeys(), REQUIRED, slug(), USABLE_KINDS, USABLE_LABEL (+6 more)

### Community 27 - "StructureModal.jsx"
Cohesion: 0.24
Nodes (13): ActionsPanel(), SCOPE, StructureModal(), activeLine(), doorLines(), REALM_FR, canLevel(), levelUpBody() (+5 more)

### Community 28 - "world2.js"
Cohesion: 0.13
Nodes (18): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+10 more)

### Community 29 - "ItemsTab.jsx"
Cohesion: 0.23
Nodes (14): Divine(), Families(), familyLabel(), validFamilyKey(), blank, ItemsTab(), levelXpBody(), LevelTabs() (+6 more)

### Community 30 - "TopBar.jsx"
Cohesion: 0.24
Nodes (14): read(), stats(), StatsDock(), Chip(), DirArrow(), DIRS, Gauge(), TopBar() (+6 more)

### Community 31 - "structures.js"
Cohesion: 0.16
Nodes (9): three, buildStructure(), crenels(), FAM, gable(), hallRoof(), kit(), MACHINE (+1 more)

### Community 32 - "api"
Cohesion: 0.30
Nodes (9): lucide-react, react, RuleForms(), RulesList(), Placed(), CharCard(), RACES, api() (+1 more)

### Community 33 - "RankReq.jsx"
Cohesion: 0.33
Nodes (8): condBody(), condDraft(), condSummary(), MODES, RankReq(), reqBody(), reqDraft(), reqSummary()

### Community 34 - "StatCostsTab.jsx"
Cohesion: 0.44
Nodes (9): MAX_TIERS, multisOf(), newRule(), num(), preview(), ruleBody(), STAT_LABEL, upgradeCost() (+1 more)

### Community 35 - "GameCanvas.jsx"
Cohesion: 0.31
Nodes (7): GameCanvas(), useRefreshMe(), setWorld(), A, game, store, backing

### Community 36 - "XpRank.jsx"
Cohesion: 0.61
Nodes (5): diffLabel(), rankPercent(), rowsOf(), tableOf(), XpRank()

### Community 37 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

### Community 38 - "spectre.js"
Cohesion: 0.80
Nodes (5): glow(), M(), mesh(), scythe(), spectreHero()

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `StructuresTab.jsx`, `MonsterDetails.jsx`, `vitest`, `TileCard.jsx`, `Guild.jsx`, `Forum.jsx`, `SidePanel.jsx`, `SpellsTab.jsx`, `Shop.jsx`, `Panels.jsx`, `Races.jsx`, `Login.jsx`, `App.jsx`, `react-redux`, `ResourcesTab.jsx`, `ui.jsx`, `rarities.js`, `StructureModal.jsx`, `ItemsTab.jsx`, `TopBar.jsx`, `RankReq.jsx`, `StatCostsTab.jsx`, `GameCanvas.jsx`, `XpRank.jsx`?**
  _High betweenness centrality (0.204) - this node is a cross-community bridge._
- **Should `StructuresTab.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0782472613458529 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `StructuresTab.jsx`, `MonsterDetails.jsx`, `TileCard.jsx`, `Guild.jsx`, `Forum.jsx`, `scene.js`, `SpellsTab.jsx`, `Shop.jsx`, `Races.jsx`, `Login.jsx`, `terrain`, `react-redux`, `ResourcesTab.jsx`, `CreatureIcon.jsx`, `StructureLook.jsx`, `package.json`, `entities.js`, `ui.jsx`, `rarities.js`, `StructureModal.jsx`, `TopBar.jsx`, `RankReq.jsx`, `StatCostsTab.jsx`, `GameCanvas.jsx`, `XpRank.jsx`?**
  _High betweenness centrality (0.132) - this node is a cross-community bridge._
- **Should `MonsterDetails.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08852459016393442 - nodes in this community are weakly interconnected._
- **Why does `react` connect `api` to `StructuresTab.jsx`, `MonsterDetails.jsx`, `vitest`, `TileCard.jsx`, `Guild.jsx`, `Forum.jsx`, `SidePanel.jsx`, `SpellsTab.jsx`, `Shop.jsx`, `Panels.jsx`, `Races.jsx`, `Login.jsx`, `App.jsx`, `react-redux`, `ResourcesTab.jsx`, `CreatureIcon.jsx`, `StructureLook.jsx`, `package.json`, `ui.jsx`, `rarities.js`, `StructureModal.jsx`, `ItemsTab.jsx`, `TopBar.jsx`, `RankReq.jsx`, `StatCostsTab.jsx`, `GameCanvas.jsx`, `XpRank.jsx`?**
  _High betweenness centrality (0.116) - this node is a cross-community bridge._
- **Should `vitest` be split into smaller, more focused modules?**
  _Cohesion score 0.05902980713033314 - nodes in this community are weakly interconnected._
- **Should `TileCard.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08636363636363636 - nodes in this community are weakly interconnected._