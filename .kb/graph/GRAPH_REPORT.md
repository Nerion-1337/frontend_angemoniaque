# Graph Report - front  (2026-12-02)

## Corpus Check
- 175 files · ~111,013 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 897 nodes · 3041 edges · 40 communities (39 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 25 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `73c5c701`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- lucide-react
- Guild.jsx
- entities.js
- TileCard.jsx
- MonsterDetails.jsx
- creatures.js
- Panels.jsx
- terrain.js
- with
- index.jsx
- Races.jsx
- MapLegend.jsx
- api
- relief.js
- vitest
- ResourcesTab.jsx
- SidePanel.jsx
- react-redux
- package.json
- Empty
- Capital.jsx
- world2.js
- createScene
- ui.jsx
- SpellFx.jsx
- ChatDock.jsx
- divine.js
- terrain
- ItemsTab.jsx
- App.jsx
- password.js
- PlayersTab.jsx
- RankReq.jsx
- StatCostsTab.jsx
- compressImage.js
- XpRank.jsx
- AGENTS.md — ia_agent / front
- entityFields.js
- navOrder.js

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
- `ResourcesTab()` --indirect_call--> `groupDraft()`  [INFERRED]
  src/admin/ResourcesTab.jsx → src/admin/building.js

## Import Cycles
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (40 total, 1 thin omitted)

### Community 0 - "lucide-react"
Cohesion: 0.09
Nodes (46): lucide-react, History(), BugStatus(), BugThread(), fmtDate(), Img(), Author(), Badges() (+38 more)

### Community 1 - "Guild.jsx"
Cohesion: 0.10
Nodes (43): Accounts(), Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard() (+35 more)

### Community 2 - "entities.js"
Cohesion: 0.10
Nodes (38): three, Appearance(), Preview(), CreatureIcon(), Glyph(), L, CREATURE, CREATURES (+30 more)

### Community 3 - "TileCard.jsx"
Cohesion: 0.11
Nodes (29): hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, hex(), TilesTab(), StructureModal(), cache (+21 more)

### Community 4 - "MonsterDetails.jsx"
Cohesion: 0.14
Nodes (31): structureRespawnBody(), structureRespawnDraft(), COLORS, MiniMap(), capLabel(), capsToMaxCaps(), EMPTY(), equipLabel() (+23 more)

### Community 5 - "creatures.js"
Cohesion: 0.28
Nodes (35): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+27 more)

### Community 6 - "Panels.jsx"
Cohesion: 0.14
Nodes (25): react, react-dom, BugReport(), mo(), NewReport(), Modal(), ActionsPanel(), Bless() (+17 more)

### Community 7 - "terrain.js"
Cohesion: 0.09
Nodes (24): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3 (+16 more)

### Community 8 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 9 - "index.jsx"
Cohesion: 0.15
Nodes (20): blessingCost(), faithBody(), STAT_LABEL, tierBody(), tierExample(), FaithTab(), Admin(), ICONS (+12 more)

### Community 10 - "Races.jsx"
Cohesion: 0.19
Nodes (17): ActivationEditor(), COMBAT_FIELDS, COMBAT_KEYS, combatBody(), CombatXp(), rankCombatValue(), RaceRules(), RULE_KEYS (+9 more)

### Community 11 - "MapLegend.jsx"
Cohesion: 0.17
Nodes (18): hex(), Hint(), LegendAngDem(), MapLegend(), Name(), COLORS, pathEnergy(), water() (+10 more)

### Community 12 - "api"
Cohesion: 0.22
Nodes (18): AccountSettings(), Backdrop(), CharCard(), CharManager(), RACES, CharSelect(), GIcon(), GoogleLogin() (+10 more)

### Community 13 - "relief.js"
Cohesion: 0.12
Nodes (23): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+15 more)

### Community 14 - "vitest"
Cohesion: 0.17
Nodes (15): vitest, activationBody(), activationsBody(), activationSummary(), bonusUnused(), buildingBody(), buildingDraft(), changedOnly() (+7 more)

### Community 15 - "ResourcesTab.jsx"
Cohesion: 0.25
Nodes (19): area(), cellResource(), cellRoll(), KIND_NAME, KINDS, naturalScan(), newShare(), overLimit() (+11 more)

### Community 16 - "SidePanel.jsx"
Cohesion: 0.15
Nodes (23): Info(), BONUS_LABEL, condText(), DLABEL, FILTERS, fmtLock(), History(), Inventory() (+15 more)

### Community 17 - "react-redux"
Cohesion: 0.19
Nodes (16): react-redux, Account(), RACE, raceName(), useRefreshMe(), Chip(), DirArrow(), DIRS (+8 more)

### Community 18 - "package.json"
Cohesion: 0.11
Nodes (20): dependencies, lucide-react@^0.460.0, react@^18, react-dom@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies (+12 more)

### Community 19 - "Empty"
Cohesion: 0.23
Nodes (18): elementDraft(), ActivationElements(), BuildingExtras(), BuildingSpells(), ResQty(), Divine(), jsonText(), RuleForms() (+10 more)

### Community 20 - "Capital.jsx"
Cohesion: 0.20
Nodes (15): Capital(), capTheme(), Empty(), Filters(), itemStat(), THEME, ChestGold(), rarClass() (+7 more)

### Community 21 - "world2.js"
Cohesion: 0.13
Nodes (18): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+10 more)

### Community 22 - "createScene"
Cohesion: 0.15
Nodes (16): coalesce(), nextDraw(), ss(), lerpHex(), waterTint(), cloudTex(), createScene(), animMotes() (+8 more)

### Community 23 - "ui.jsx"
Cohesion: 0.25
Nodes (11): ago(), Dashboard(), KPI, recipeBody(), recipeDraft(), resLabel(), TARGET_LABEL, ScrollsTab() (+3 more)

### Community 24 - "SpellFx.jsx"
Cohesion: 0.25
Nodes (14): ElementSpells(), SpellEffects(), useSummonables(), SpellsTab(), AFFECTS_LABEL, fxBody(), fxDraft(), fxSummary() (+6 more)

### Community 25 - "ChatDock.jsx"
Cohesion: 0.21
Nodes (8): Chat(), ChatDock(), Mail(), ago(), CHANNELS, groupChat(), reSubject(), walk()

### Community 26 - "divine.js"
Cohesion: 0.21
Nodes (11): bonusesBody(), CORE_FAMILIES, Families(), ITEM_SLOT_LABEL, ITEM_SLOTS, ITEM_STATS, itemBody(), NUM (+3 more)

### Community 27 - "terrain"
Cohesion: 0.30
Nodes (13): FLY, FLY_Y, LEVEL_H, levelAt(), memo, ring(), ROCK, SKY (+5 more)

### Community 28 - "ItemsTab.jsx"
Cohesion: 0.29
Nodes (11): familyLabel(), blank, ItemsTab(), RARITIES, RARITY_LABEL, USABLE_KINDS, USABLE_LABEL, usableBadge() (+3 more)

### Community 29 - "App.jsx"
Cohesion: 0.23
Nodes (10): Admin, App(), Compass(), GameCanvas(), KIND, Location(), MountsPanel(), RankingPanel() (+2 more)

### Community 30 - "password.js"
Cohesion: 0.32
Nodes (9): bits(), checklist(), classes(), COMMON, LEVELS, passwordOk(), strength(), solve() (+1 more)

### Community 31 - "PlayersTab.jsx"
Cohesion: 0.31
Nodes (10): PLACE_LABEL, posLabel(), RACE_LABEL, STAT_GROUPS, STAT_KEYS, statDiff(), Characters(), PlayerSheet() (+2 more)

### Community 32 - "RankReq.jsx"
Cohesion: 0.31
Nodes (9): condBody(), condDraft(), condSummary(), MODES, Path(), RankReq(), reqBody(), reqDraft() (+1 more)

### Community 33 - "StatCostsTab.jsx"
Cohesion: 0.44
Nodes (9): MAX_TIERS, multisOf(), newRule(), num(), preview(), ruleBody(), STAT_LABEL, upgradeCost() (+1 more)

### Community 34 - "compressImage.js"
Cohesion: 0.39
Nodes (7): ATTEMPTS, compressImage(), fitSize(), KEEP, MAX_BYTES, MAX_IMAGES, toBase64()

### Community 35 - "XpRank.jsx"
Cohesion: 0.61
Nodes (5): diffLabel(), rankPercent(), rowsOf(), tableOf(), XpRank()

### Community 36 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

### Community 37 - "entityFields.js"
Cohesion: 0.47
Nodes (4): MODELS, FIELDS, jsonOr(), URL_KIND

### Community 38 - "navOrder.js"
Cohesion: 0.67
Nodes (4): moveKey(), orderKeys(), read(), useNavOrder()

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `lucide-react`, `Guild.jsx`, `TileCard.jsx`, `MonsterDetails.jsx`, `Panels.jsx`, `index.jsx`, `Races.jsx`, `ResourcesTab.jsx`, `SidePanel.jsx`, `react-redux`, `Empty`, `Capital.jsx`, `ui.jsx`, `SpellFx.jsx`, `ChatDock.jsx`, `divine.js`, `ItemsTab.jsx`, `App.jsx`, `PlayersTab.jsx`, `RankReq.jsx`, `StatCostsTab.jsx`, `XpRank.jsx`?**
  _High betweenness centrality (0.172) - this node is a cross-community bridge._
- **Should `lucide-react` be split into smaller, more focused modules?**
  _Cohesion score 0.08888888888888889 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `lucide-react`, `Guild.jsx`, `entities.js`, `TileCard.jsx`, `MonsterDetails.jsx`, `Races.jsx`, `MapLegend.jsx`, `ResourcesTab.jsx`, `react-redux`, `package.json`, `Capital.jsx`, `createScene`, `ui.jsx`, `SpellFx.jsx`, `ChatDock.jsx`, `divine.js`, `terrain`, `password.js`, `PlayersTab.jsx`, `RankReq.jsx`, `StatCostsTab.jsx`, `compressImage.js`, `XpRank.jsx`, `entityFields.js`, `navOrder.js`?**
  _High betweenness centrality (0.140) - this node is a cross-community bridge._
- **Should `Guild.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09853249475890985 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Panels.jsx` to `lucide-react`, `Guild.jsx`, `entities.js`, `TileCard.jsx`, `MonsterDetails.jsx`, `index.jsx`, `Races.jsx`, `api`, `ResourcesTab.jsx`, `SidePanel.jsx`, `react-redux`, `package.json`, `Empty`, `Capital.jsx`, `ui.jsx`, `SpellFx.jsx`, `ChatDock.jsx`, `divine.js`, `ItemsTab.jsx`, `App.jsx`, `PlayersTab.jsx`, `RankReq.jsx`, `StatCostsTab.jsx`, `XpRank.jsx`, `navOrder.js`?**
  _High betweenness centrality (0.116) - this node is a cross-community bridge._
- **Should `entities.js` be split into smaller, more focused modules?**
  _Cohesion score 0.10289115646258504 - nodes in this community are weakly interconnected._
- **Should `TileCard.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1141025641025641 - nodes in this community are weakly interconnected._