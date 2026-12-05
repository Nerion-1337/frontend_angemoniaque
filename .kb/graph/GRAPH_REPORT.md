# Graph Report - front  (2026-12-05)

## Corpus Check
- 212 files · ~135,045 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 1085 nodes · 3758 edges · 36 communities (35 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 27 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e4da8814`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- entities.js
- Guild.jsx
- lucide-react
- vitest
- SpellsTab.jsx
- StructuresTab.jsx
- PlayersTab.jsx
- MonsterDetails.jsx
- TileCard.jsx
- terrain
- api
- StructureModal.jsx
- creatures.js
- Races.jsx
- ShopTab.jsx
- Panels.jsx
- index.jsx
- Capital.jsx
- terrain.js
- with
- relief.js
- ResourcesTab.jsx
- SidePanel.jsx
- MapLegend.jsx
- react-redux
- world2.js
- ItemsTab.jsx
- App.jsx
- password.js
- RankReq.jsx
- StatCostsTab.jsx
- ChatDock.jsx
- compressImage.js
- Shop.jsx
- AGENTS.md — ia_agent / front

## God Nodes (most connected - your core abstractions)
1. `api()` - 149 edges
2. `react` - 70 edges
3. `vitest` - 61 edges
4. `lucide-react` - 54 edges
5. `Empty()` - 48 edges
6. `react-redux` - 45 edges
7. `terrain()` - 34 edges
8. `Pick()` - 33 edges
9. `confirmDel()` - 31 edges
10. `Ad` - 29 edges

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

## Communities (36 total, 1 thin omitted)

### Community 0 - "entities.js"
Cohesion: 0.05
Nodes (66): three, Appearance(), make(), make(), RACE_TABS, StructureLook(), CreatureIcon(), Glyph() (+58 more)

### Community 1 - "Guild.jsx"
Cohesion: 0.06
Nodes (66): FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), agoFr(), Arrows() (+58 more)

### Community 2 - "lucide-react"
Cohesion: 0.06
Nodes (42): dependencies, lucide-react@^0.460.0, react@^18, react-dom@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies (+34 more)

### Community 3 - "vitest"
Cohesion: 0.10
Nodes (35): vitest, moveKey(), orderKeys(), read(), useNavOrder(), Backdrop(), asChar(), AsPicker() (+27 more)

### Community 4 - "SpellsTab.jsx"
Cohesion: 0.12
Nodes (33): bonusesBody(), CORE_FAMILIES, ITEM_SLOT_LABEL, ITEM_SLOTS, ITEM_STATS, itemBody(), NUM, statsLine() (+25 more)

### Community 5 - "StructuresTab.jsx"
Cohesion: 0.14
Nodes (33): activationBody(), activationsBody(), activationSummary(), AFFECTS, buildingBody(), buildingDraft(), changedOnly(), ELEMENT_KIND (+25 more)

### Community 6 - "PlayersTab.jsx"
Cohesion: 0.11
Nodes (30): blessingCost(), faithBody(), STAT_LABEL, tierBody(), tierExample(), FaithTab(), blank, FIELDS (+22 more)

### Community 7 - "MonsterDetails.jsx"
Cohesion: 0.14
Nodes (32): structureRespawnBody(), structureRespawnDraft(), COLORS, MiniMap(), ATTACK_MODES, capLabel(), capsToMaxCaps(), EMPTY() (+24 more)

### Community 8 - "TileCard.jsx"
Cohesion: 0.11
Nodes (27): hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, hex(), TilesTab(), cache, cellCost() (+19 more)

### Community 9 - "terrain"
Cohesion: 0.12
Nodes (28): FLY, FLY_Y, LEVEL_H, levelAt(), memo, ring(), ROCK, SKY (+20 more)

### Community 10 - "api"
Cohesion: 0.17
Nodes (27): react, URL_KIND, RuleForms(), RulesList(), Account(), RACE, raceName(), AccountSettings() (+19 more)

### Community 11 - "StructureModal.jsx"
Cohesion: 0.12
Nodes (23): Rarities(), newKey(), raritiesBody(), removedKeys(), REQUIRED, slug(), FACTION_FR, rulesBody() (+15 more)

### Community 12 - "creatures.js"
Cohesion: 0.30
Nodes (33): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+25 more)

### Community 13 - "Races.jsx"
Cohesion: 0.15
Nodes (21): ActivationEditor(), COMBAT_FIELDS, COMBAT_KEYS, combatBody(), CombatXp(), rankCombatValue(), FIELDS, jsonOr() (+13 more)

### Community 14 - "ShopTab.jsx"
Cohesion: 0.13
Nodes (20): HeroLookPick(), Swatch(), Cosmetics(), draftOf(), EVENTS, ShopTab(), Slots(), squareImage() (+12 more)

### Community 15 - "Panels.jsx"
Cohesion: 0.13
Nodes (27): BugReport(), mo(), NewReport(), Confirm(), ActionsPanel(), Bless(), blessCost(), BUILD (+19 more)

### Community 16 - "index.jsx"
Cohesion: 0.15
Nodes (22): ago(), Dashboard(), KPI, Admin(), ICONS, SECTIONS, SUBS, Accounts() (+14 more)

### Community 17 - "Capital.jsx"
Cohesion: 0.16
Nodes (23): Capital(), capTheme(), Empty(), itemStat(), THEME, ItemFilters(), toggle(), Modal() (+15 more)

### Community 18 - "terrain.js"
Cohesion: 0.09
Nodes (24): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3 (+16 more)

### Community 19 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 20 - "relief.js"
Cohesion: 0.11
Nodes (26): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+18 more)

### Community 21 - "ResourcesTab.jsx"
Cohesion: 0.23
Nodes (21): area(), cellBody(), cellLabel(), cellResource(), cellRoll(), KIND_NAME, KINDS, naturalScan() (+13 more)

### Community 22 - "SidePanel.jsx"
Cohesion: 0.14
Nodes (22): Info(), useOnPaid(), BONUS_LABEL, condText(), DLABEL, FILTERS, fmtLock(), History() (+14 more)

### Community 23 - "MapLegend.jsx"
Cohesion: 0.18
Nodes (16): hex(), Hint(), LegendAngDem(), MapLegend(), Name(), COLORS, RES2_BY_ID, RESOURCES2 (+8 more)

### Community 24 - "react-redux"
Cohesion: 0.19
Nodes (15): react-dom, react-redux, GameCanvas(), useRefreshMe(), Chip(), DirArrow(), DIRS, Gauge() (+7 more)

### Community 25 - "world2.js"
Cohesion: 0.13
Nodes (18): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+10 more)

### Community 26 - "ItemsTab.jsx"
Cohesion: 0.26
Nodes (13): Divine(), Families(), familyLabel(), validFamilyKey(), blank, ItemsTab(), USABLE_KINDS, USABLE_LABEL (+5 more)

### Community 27 - "App.jsx"
Cohesion: 0.20
Nodes (11): Admin, App(), Compass(), GuildModal(), NoGuild(), Pres(), KIND, Location() (+3 more)

### Community 28 - "password.js"
Cohesion: 0.32
Nodes (9): bits(), checklist(), classes(), COMMON, LEVELS, passwordOk(), strength(), solve() (+1 more)

### Community 29 - "RankReq.jsx"
Cohesion: 0.31
Nodes (9): condBody(), condDraft(), condSummary(), MODES, Path(), RankReq(), reqBody(), reqDraft() (+1 more)

### Community 30 - "StatCostsTab.jsx"
Cohesion: 0.44
Nodes (9): MAX_TIERS, multisOf(), newRule(), num(), preview(), ruleBody(), STAT_LABEL, upgradeCost() (+1 more)

### Community 31 - "ChatDock.jsx"
Cohesion: 0.49
Nodes (7): Chat(), ChatDock(), Mail(), ago(), CHANNELS, groupChat(), reSubject()

### Community 32 - "compressImage.js"
Cohesion: 0.39
Nodes (7): ATTEMPTS, compressImage(), fitSize(), KEEP, MAX_BYTES, MAX_IMAGES, toBase64()

### Community 33 - "Shop.jsx"
Cohesion: 0.39
Nodes (7): buy(), BuySlot(), CosmeticPicker(), rankNo(), TITLE, usePayReturn(), payReturn()

### Community 34 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `Guild.jsx`, `lucide-react`, `vitest`, `SpellsTab.jsx`, `StructuresTab.jsx`, `PlayersTab.jsx`, `MonsterDetails.jsx`, `TileCard.jsx`, `StructureModal.jsx`, `Races.jsx`, `ShopTab.jsx`, `Panels.jsx`, `index.jsx`, `Capital.jsx`, `ResourcesTab.jsx`, `SidePanel.jsx`, `react-redux`, `ItemsTab.jsx`, `App.jsx`, `RankReq.jsx`, `StatCostsTab.jsx`, `ChatDock.jsx`, `Shop.jsx`?**
  _High betweenness centrality (0.189) - this node is a cross-community bridge._
- **Should `entities.js` be split into smaller, more focused modules?**
  _Cohesion score 0.05293383270911361 - nodes in this community are weakly interconnected._
- **Why does `react` connect `api` to `entities.js`, `Guild.jsx`, `lucide-react`, `vitest`, `SpellsTab.jsx`, `StructuresTab.jsx`, `PlayersTab.jsx`, `MonsterDetails.jsx`, `TileCard.jsx`, `StructureModal.jsx`, `Races.jsx`, `ShopTab.jsx`, `Panels.jsx`, `index.jsx`, `Capital.jsx`, `ResourcesTab.jsx`, `SidePanel.jsx`, `react-redux`, `ItemsTab.jsx`, `App.jsx`, `RankReq.jsx`, `StatCostsTab.jsx`, `ChatDock.jsx`, `Shop.jsx`?**
  _High betweenness centrality (0.125) - this node is a cross-community bridge._
- **Should `Guild.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06224899598393574 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `entities.js`, `Guild.jsx`, `lucide-react`, `SpellsTab.jsx`, `StructuresTab.jsx`, `PlayersTab.jsx`, `MonsterDetails.jsx`, `TileCard.jsx`, `terrain`, `StructureModal.jsx`, `Races.jsx`, `ShopTab.jsx`, `index.jsx`, `Capital.jsx`, `ResourcesTab.jsx`, `SidePanel.jsx`, `MapLegend.jsx`, `react-redux`, `password.js`, `RankReq.jsx`, `StatCostsTab.jsx`, `ChatDock.jsx`, `compressImage.js`?**
  _High betweenness centrality (0.115) - this node is a cross-community bridge._
- **Should `lucide-react` be split into smaller, more focused modules?**
  _Cohesion score 0.06334841628959276 - nodes in this community are weakly interconnected._
- **Should `vitest` be split into smaller, more focused modules?**
  _Cohesion score 0.09663120567375887 - nodes in this community are weakly interconnected._