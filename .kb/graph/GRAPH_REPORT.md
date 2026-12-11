# Graph Report - front  (2026-12-11)

## Corpus Check
- 227 files · ~140,524 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 1145 nodes · 4026 edges · 42 communities (40 shown, 2 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 33 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `dc25a6fc`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Races.jsx
- entities.js
- MonsterDetails.jsx
- TileCard.jsx
- Guild.jsx
- App.jsx
- TopBar.jsx
- terrain
- api
- SidePanel.jsx
- creatures.js
- Shop.jsx
- ResourceMap.jsx
- SpellsTab.jsx
- PlayersTab.jsx
- Panels.jsx
- react-redux
- with
- ItemsTab.jsx
- relief.js
- terrain.js
- lucide-react
- ResourcesTab.jsx
- ui.jsx
- rarities.js
- world2.js
- Capital.jsx
- StructuresTab.jsx
- vitest
- package.json
- password.js
- StatCostsTab.jsx
- react
- TilesTab.jsx
- ChatDock.jsx
- compressImage.js
- dependencies
- GameCanvas.jsx
- AGENTS.md — ia_agent / front
- navOrder.js
- equipment.test.js

## God Nodes (most connected - your core abstractions)
1. `api()` - 159 edges
2. `react` - 76 edges
3. `vitest` - 66 edges
4. `lucide-react` - 57 edges
5. `Empty()` - 49 edges
6. `react-redux` - 46 edges
7. `Pick()` - 34 edges
8. `terrain()` - 34 edges
9. `MonsterDetails()` - 31 edges
10. `App()` - 29 edges

## Surprising Connections (you probably didn't know these)
- `find()` --calls--> `terrain()`  [EXTRACTED]
  test/lib.test.js → src/lib/terrain.js
- `stepInto()` --calls--> `pathEnergy()`  [EXTRACTED]
  test/lib.test.js → src/lib/energy.js
- `LegalEdit()` --calls--> `api()`  [EXTRACTED]
  src/admin/ForumAdmin.jsx → src/lib/api.js
- `make()` --calls--> `person()`  [EXTRACTED]
  src/admin/HeroLook.jsx → src/three/entities.js
- `ResourcesTab()` --indirect_call--> `groupDraft()`  [INFERRED]
  src/admin/ResourcesTab.jsx → src/admin/building.js

## Import Cycles
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (42 total, 2 thin omitted)

### Community 0 - "Races.jsx"
Cohesion: 0.07
Nodes (50): activationBody(), activationsBody(), activationSummary(), AFFECTS, buildingBody(), buildingDraft(), changedOnly(), ELEMENT_KIND (+42 more)

### Community 1 - "entities.js"
Cohesion: 0.07
Nodes (50): three, make(), RACE_TABS, StructureLook(), SGlyph(), StructureIcon(), hash(), FACTORY_GROUPS (+42 more)

### Community 2 - "MonsterDetails.jsx"
Cohesion: 0.09
Nodes (50): structureRespawnBody(), structureRespawnDraft(), FIELDS, jsonOr(), jsonText(), COLORS, MiniMap(), AI_FIELDS (+42 more)

### Community 3 - "TileCard.jsx"
Cohesion: 0.07
Nodes (42): GuildName(), RACE_FR, Identity(), RankBadge(), Avatar(), EMPTY, FilterRow(), PlayerCard() (+34 more)

### Community 4 - "Guild.jsx"
Cohesion: 0.10
Nodes (45): Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), agoFr() (+37 more)

### Community 5 - "App.jsx"
Cohesion: 0.10
Nodes (39): Admin, App(), Compass(), asChar(), AsPicker(), Author(), Badges(), Category() (+31 more)

### Community 6 - "TopBar.jsx"
Cohesion: 0.11
Nodes (31): Appearance(), CreatureIcon(), Glyph(), L, Preview(), read(), stats(), StatsDock() (+23 more)

### Community 7 - "terrain"
Cohesion: 0.11
Nodes (30): Backdrop(), FLY, FLY_Y, LEVEL_H, levelAt(), levelLabel(), memo, ring() (+22 more)

### Community 8 - "api"
Cohesion: 0.16
Nodes (28): URL_KIND, RuleForms(), RulesList(), Account(), raceName(), AccountSettings(), CharCard(), CharManager() (+20 more)

### Community 9 - "SidePanel.jsx"
Cohesion: 0.13
Nodes (32): Info(), FaithPanel(), rarClass(), Rarity(), BONUS_LABEL, condText(), DLABEL, FILTERS (+24 more)

### Community 10 - "creatures.js"
Cohesion: 0.28
Nodes (35): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+27 more)

### Community 11 - "Shop.jsx"
Cohesion: 0.14
Nodes (27): HeroLookPick(), make(), Swatch(), Cosmetics(), draftOf(), EVENTS, ShopTab(), Slots() (+19 more)

### Community 12 - "ResourceMap.jsx"
Cohesion: 0.13
Nodes (24): KIND_COLOR, RES_COLOR, hex(), Hint(), LegendAngDem(), MapLegend(), Name(), COLORS (+16 more)

### Community 13 - "SpellsTab.jsx"
Cohesion: 0.17
Nodes (28): Conditions(), ElementSpells(), SpellEffects(), useSummonables(), blank(), draft(), numOr(), SpellsTab() (+20 more)

### Community 14 - "PlayersTab.jsx"
Cohesion: 0.15
Nodes (25): cleanRes(), PLACE_LABEL, posLabel(), qty(), RACE_LABEL, sameRes(), STAT_GROUPS, STAT_KEYS (+17 more)

### Community 15 - "Panels.jsx"
Cohesion: 0.14
Nodes (26): useRefreshMe(), ActionsPanel(), Bless(), blessCost(), BUILD, canToggleAir(), Craft(), KV() (+18 more)

### Community 16 - "react-redux"
Cohesion: 0.14
Nodes (20): react-redux, blessingCost(), faithBody(), STAT_LABEL, tierBody(), tierExample(), FaithTab(), Admin() (+12 more)

### Community 17 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 18 - "ItemsTab.jsx"
Cohesion: 0.16
Nodes (20): bonusesBody(), CORE_FAMILIES, Families(), familyLabel(), ITEM_SLOT_LABEL, ITEM_STATS, itemBody(), NUM (+12 more)

### Community 19 - "relief.js"
Cohesion: 0.11
Nodes (26): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+18 more)

### Community 20 - "terrain.js"
Cohesion: 0.10
Nodes (21): CODES, FEATURES, H, ROWS, W, BURN_DAMAGE, BY_CODE, CELLS (+13 more)

### Community 21 - "lucide-react"
Cohesion: 0.17
Nodes (20): lucide-react, BLANK, Categories(), CatRow(), LegalEdit(), RACES, BugReport(), History() (+12 more)

### Community 22 - "ResourcesTab.jsx"
Cohesion: 0.27
Nodes (19): area(), cellBody(), cellLabel(), cellResource(), cellRoll(), KIND_NAME, KINDS, naturalScan() (+11 more)

### Community 23 - "ui.jsx"
Cohesion: 0.19
Nodes (16): useCrud(), ago(), Dashboard(), KPI, recipeBody(), recipeDraft(), resLabel(), TARGET_LABEL (+8 more)

### Community 24 - "rarities.js"
Cohesion: 0.21
Nodes (13): Rarities(), newKey(), raritiesBody(), removedKeys(), REQUIRED, slug(), FACTION_FR, rulesBody() (+5 more)

### Community 25 - "world2.js"
Cohesion: 0.13
Nodes (18): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+10 more)

### Community 26 - "Capital.jsx"
Cohesion: 0.21
Nodes (14): Capital(), capTheme(), Empty(), itemStat(), THEME, ChestGold(), ItemFilters(), toggle() (+6 more)

### Community 27 - "StructuresTab.jsx"
Cohesion: 0.29
Nodes (17): ActivationElements(), BuildingExtras(), BuildingSpells(), linkPending(), ResQty(), Divine(), Pick(), blank() (+9 more)

### Community 28 - "vitest"
Cohesion: 0.15
Nodes (4): vitest, PANELS, html, walk()

### Community 29 - "package.json"
Cohesion: 0.18
Nodes (12): devDependencies, vite@^5, @vitejs/plugin-react@^4, vitest@^2, name, scripts, build, dev (+4 more)

### Community 30 - "password.js"
Cohesion: 0.32
Nodes (9): bits(), checklist(), classes(), COMMON, LEVELS, passwordOk(), strength(), solve() (+1 more)

### Community 31 - "StatCostsTab.jsx"
Cohesion: 0.44
Nodes (9): MAX_TIERS, multisOf(), newRule(), num(), preview(), ruleBody(), STAT_LABEL, upgradeCost() (+1 more)

### Community 32 - "react"
Cohesion: 0.33
Nodes (7): react, react-dom, Badge(), GuildView(), Modal(), isDark(), RACE_NAME

### Community 33 - "TilesTab.jsx"
Cohesion: 0.49
Nodes (7): hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, hex(), TilesTab(), Editor()

### Community 34 - "ChatDock.jsx"
Cohesion: 0.49
Nodes (7): Chat(), ChatDock(), Mail(), ago(), CHANNELS, groupChat(), reSubject()

### Community 35 - "compressImage.js"
Cohesion: 0.39
Nodes (7): ATTEMPTS, compressImage(), fitSize(), KEEP, MAX_BYTES, MAX_IMAGES, toBase64()

### Community 36 - "dependencies"
Cohesion: 0.25
Nodes (8): dependencies, lucide-react@^0.460.0, react@^18, react-dom@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, @reduxjs/toolkit

### Community 37 - "GameCanvas.jsx"
Cohesion: 0.43
Nodes (4): A, game, store, backing

### Community 38 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

### Community 39 - "navOrder.js"
Cohesion: 0.67
Nodes (4): moveKey(), orderKeys(), read(), useNavOrder()

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `Races.jsx`, `MonsterDetails.jsx`, `TileCard.jsx`, `Guild.jsx`, `App.jsx`, `TopBar.jsx`, `SidePanel.jsx`, `Shop.jsx`, `SpellsTab.jsx`, `PlayersTab.jsx`, `Panels.jsx`, `react-redux`, `ItemsTab.jsx`, `lucide-react`, `ResourcesTab.jsx`, `ui.jsx`, `rarities.js`, `Capital.jsx`, `StructuresTab.jsx`, `StatCostsTab.jsx`, `react`, `TilesTab.jsx`, `ChatDock.jsx`, `GameCanvas.jsx`?**
  _High betweenness centrality (0.185) - this node is a cross-community bridge._
- **Should `Races.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06729264475743349 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Races.jsx`, `entities.js`, `MonsterDetails.jsx`, `TileCard.jsx`, `Guild.jsx`, `App.jsx`, `TopBar.jsx`, `terrain`, `api`, `SidePanel.jsx`, `Shop.jsx`, `ResourceMap.jsx`, `SpellsTab.jsx`, `PlayersTab.jsx`, `Panels.jsx`, `react-redux`, `ItemsTab.jsx`, `lucide-react`, `ResourcesTab.jsx`, `ui.jsx`, `rarities.js`, `Capital.jsx`, `StructuresTab.jsx`, `package.json`, `StatCostsTab.jsx`, `TilesTab.jsx`, `ChatDock.jsx`, `dependencies`, `GameCanvas.jsx`, `navOrder.js`?**
  _High betweenness centrality (0.138) - this node is a cross-community bridge._
- **Should `entities.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06965174129353234 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `Races.jsx`, `entities.js`, `MonsterDetails.jsx`, `TileCard.jsx`, `Guild.jsx`, `App.jsx`, `TopBar.jsx`, `terrain`, `Shop.jsx`, `ResourceMap.jsx`, `SpellsTab.jsx`, `PlayersTab.jsx`, `Panels.jsx`, `react-redux`, `ItemsTab.jsx`, `ResourcesTab.jsx`, `ui.jsx`, `rarities.js`, `Capital.jsx`, `package.json`, `password.js`, `StatCostsTab.jsx`, `TilesTab.jsx`, `ChatDock.jsx`, `compressImage.js`, `GameCanvas.jsx`, `navOrder.js`, `equipment.test.js`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **Should `MonsterDetails.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08630952380952381 - nodes in this community are weakly interconnected._
- **Should `TileCard.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07188778492109878 - nodes in this community are weakly interconnected._