# Graph Report - front  (2026-12-08)

## Corpus Check
- 216 files · ~136,557 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 1102 nodes · 3812 edges · 37 communities (35 shown, 2 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 27 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b0581bb0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- entities.js
- TileCard.jsx
- Races.jsx
- MonsterDetails.jsx
- Guild.jsx
- Forum.jsx
- SidePanel.jsx
- rarities.js
- terrain
- creatures.js
- TopBar.jsx
- vitest
- SpellsTab.jsx
- ResourceMap.jsx
- index.jsx
- ItemsTab.jsx
- api
- Panels.jsx
- with
- PlayersTab.jsx
- relief.js
- terrain.js
- App.jsx
- ResourcesTab.jsx
- package.json
- world2.js
- react
- Empty
- password.js
- StatCostsTab.jsx
- ScrollsTab.jsx
- compressImage.js
- TilesTab.jsx
- AGENTS.md — ia_agent / front
- navOrder.js
- ChestGold.jsx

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
- `Races()` --indirect_call--> `groupDraft()`  [INFERRED]
  src/admin/Races.jsx → src/admin/building.js
- `Races()` --indirect_call--> `groupSummary()`  [INFERRED]
  src/admin/Races.jsx → src/admin/building.js
- `ResourcesTab()` --indirect_call--> `groupDraft()`  [INFERRED]
  src/admin/ResourcesTab.jsx → src/admin/building.js

## Import Cycles
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (37 total, 2 thin omitted)

### Community 0 - "entities.js"
Cohesion: 0.05
Nodes (65): HeroLookPick(), make(), Swatch(), Cosmetics(), draftOf(), EVENTS, ShopTab(), Slots() (+57 more)

### Community 1 - "TileCard.jsx"
Cohesion: 0.08
Nodes (46): GuildName(), GuildView(), RACE_FR, avatarUrl(), Identity(), RankBadge(), Avatar(), EMPTY (+38 more)

### Community 2 - "Races.jsx"
Cohesion: 0.09
Nodes (35): COMBAT_FIELDS, COMBAT_KEYS, combatBody(), CombatXp(), rankCombatValue(), FIELDS, jsonOr(), jsonText() (+27 more)

### Community 3 - "MonsterDetails.jsx"
Cohesion: 0.10
Nodes (42): structureRespawnBody(), structureRespawnDraft(), COLORS, MiniMap(), AI_FIELDS, AI_TYPE, aiBody(), aiTypeValue() (+34 more)

### Community 4 - "Guild.jsx"
Cohesion: 0.10
Nodes (43): Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), agoFr() (+35 more)

### Community 5 - "Forum.jsx"
Cohesion: 0.10
Nodes (42): History(), BugStatus(), BugThread(), fmtDate(), Img(), asChar(), AsPicker(), Author() (+34 more)

### Community 6 - "SidePanel.jsx"
Cohesion: 0.11
Nodes (43): Capital(), capTheme(), Empty(), itemStat(), THEME, Badge(), Info(), ItemFilters() (+35 more)

### Community 7 - "rarities.js"
Cohesion: 0.09
Nodes (24): Rarities(), newKey(), raritiesBody(), removedKeys(), REQUIRED, slug(), FACTION_FR, rulesBody() (+16 more)

### Community 8 - "terrain"
Cohesion: 0.11
Nodes (30): Backdrop(), FLY, FLY_Y, LEVEL_H, levelAt(), levelLabel(), memo, ring() (+22 more)

### Community 9 - "creatures.js"
Cohesion: 0.24
Nodes (37): three, anim(), batWing(), beastHead(), biped(), bird(), blob(), bug() (+29 more)

### Community 10 - "TopBar.jsx"
Cohesion: 0.12
Nodes (27): Appearance(), CreatureIcon(), Glyph(), L, Chip(), DirArrow(), DIRS, Gauge() (+19 more)

### Community 11 - "vitest"
Cohesion: 0.12
Nodes (26): vitest, activationBody(), activationsBody(), activationSummary(), buildingBody(), buildingDraft(), changedOnly(), ELEMENT_KIND (+18 more)

### Community 12 - "SpellsTab.jsx"
Cohesion: 0.15
Nodes (26): Conditions(), SpellEffects(), useSummonables(), blank(), numOr(), SpellsTab(), cellSpells(), AFFECTS_LABEL (+18 more)

### Community 13 - "ResourceMap.jsx"
Cohesion: 0.13
Nodes (24): KIND_COLOR, RES_COLOR, hex(), Hint(), LegendAngDem(), MapLegend(), Name(), COLORS (+16 more)

### Community 14 - "index.jsx"
Cohesion: 0.14
Nodes (22): ago(), Dashboard(), KPI, blessingCost(), faithBody(), STAT_LABEL, tierBody(), tierExample() (+14 more)

### Community 15 - "ItemsTab.jsx"
Cohesion: 0.15
Nodes (22): bonusesBody(), CORE_FAMILIES, Divine(), Families(), familyLabel(), ITEM_SLOT_LABEL, ITEM_SLOTS, ITEM_STATS (+14 more)

### Community 16 - "api"
Cohesion: 0.19
Nodes (23): URL_KIND, RuleForms(), RulesList(), Account(), RACE, raceName(), AccountSettings(), AdminLink() (+15 more)

### Community 17 - "Panels.jsx"
Cohesion: 0.14
Nodes (25): BugReport(), mo(), NewReport(), useRefreshMe(), ActionsPanel(), Bless(), blessCost(), BUILD (+17 more)

### Community 18 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 19 - "PlayersTab.jsx"
Cohesion: 0.16
Nodes (22): cleanRes(), PLACE_LABEL, posLabel(), qty(), sameRes(), STAT_GROUPS, STAT_KEYS, statDiff() (+14 more)

### Community 20 - "relief.js"
Cohesion: 0.11
Nodes (26): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+18 more)

### Community 21 - "terrain.js"
Cohesion: 0.10
Nodes (21): CODES, FEATURES, H, ROWS, W, BURN_DAMAGE, BY_CODE, CELLS (+13 more)

### Community 22 - "App.jsx"
Cohesion: 0.16
Nodes (15): react-redux, Admin, App(), Compass(), GameCanvas(), KIND, Location(), RankingPanel() (+7 more)

### Community 23 - "ResourcesTab.jsx"
Cohesion: 0.27
Nodes (19): area(), cellBody(), cellLabel(), cellResource(), cellRoll(), KIND_NAME, KINDS, naturalScan() (+11 more)

### Community 24 - "package.json"
Cohesion: 0.11
Nodes (20): dependencies, lucide-react@^0.460.0, react@^18, react-dom@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies (+12 more)

### Community 25 - "world2.js"
Cohesion: 0.13
Nodes (18): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+10 more)

### Community 26 - "react"
Cohesion: 0.20
Nodes (15): lucide-react, react, react-dom, CharCard(), CharManager(), RACES, Modal(), buy() (+7 more)

### Community 27 - "Empty"
Cohesion: 0.30
Nodes (12): AFFECTS, elementDraft(), ActivationEditor(), ActivationElements(), BuildingExtras(), BuildingSpells(), ResQty(), Pick() (+4 more)

### Community 28 - "password.js"
Cohesion: 0.32
Nodes (9): bits(), checklist(), classes(), COMMON, LEVELS, passwordOk(), strength(), solve() (+1 more)

### Community 29 - "StatCostsTab.jsx"
Cohesion: 0.44
Nodes (9): MAX_TIERS, multisOf(), newRule(), num(), preview(), ruleBody(), STAT_LABEL, upgradeCost() (+1 more)

### Community 30 - "ScrollsTab.jsx"
Cohesion: 0.36
Nodes (7): recipeBody(), recipeDraft(), resLabel(), TARGET_LABEL, RACE_FR, RACES, ScrollsTab()

### Community 31 - "compressImage.js"
Cohesion: 0.39
Nodes (7): ATTEMPTS, compressImage(), fitSize(), KEEP, MAX_BYTES, MAX_IMAGES, toBase64()

### Community 32 - "TilesTab.jsx"
Cohesion: 0.57
Nodes (6): hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, hex(), TilesTab()

### Community 33 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

### Community 34 - "navOrder.js"
Cohesion: 0.67
Nodes (4): moveKey(), orderKeys(), read(), useNavOrder()

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `entities.js`, `TileCard.jsx`, `Races.jsx`, `MonsterDetails.jsx`, `Guild.jsx`, `Forum.jsx`, `SidePanel.jsx`, `rarities.js`, `TopBar.jsx`, `vitest`, `SpellsTab.jsx`, `index.jsx`, `ItemsTab.jsx`, `Panels.jsx`, `PlayersTab.jsx`, `App.jsx`, `ResourcesTab.jsx`, `react`, `Empty`, `StatCostsTab.jsx`, `ScrollsTab.jsx`, `TilesTab.jsx`?**
  _High betweenness centrality (0.199) - this node is a cross-community bridge._
- **Should `entities.js` be split into smaller, more focused modules?**
  _Cohesion score 0.053728949478749 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `entities.js`, `TileCard.jsx`, `Races.jsx`, `MonsterDetails.jsx`, `Guild.jsx`, `Forum.jsx`, `rarities.js`, `terrain`, `TopBar.jsx`, `SpellsTab.jsx`, `ResourceMap.jsx`, `index.jsx`, `ItemsTab.jsx`, `PlayersTab.jsx`, `App.jsx`, `ResourcesTab.jsx`, `package.json`, `password.js`, `StatCostsTab.jsx`, `ScrollsTab.jsx`, `compressImage.js`, `navOrder.js`, `ChestGold.jsx`?**
  _High betweenness centrality (0.122) - this node is a cross-community bridge._
- **Should `TileCard.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07562136435748282 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `entities.js`, `TileCard.jsx`, `Races.jsx`, `MonsterDetails.jsx`, `Guild.jsx`, `Forum.jsx`, `SidePanel.jsx`, `rarities.js`, `terrain`, `creatures.js`, `TopBar.jsx`, `vitest`, `SpellsTab.jsx`, `ResourceMap.jsx`, `index.jsx`, `ItemsTab.jsx`, `api`, `Panels.jsx`, `PlayersTab.jsx`, `App.jsx`, `ResourcesTab.jsx`, `package.json`, `Empty`, `StatCostsTab.jsx`, `ScrollsTab.jsx`, `TilesTab.jsx`, `navOrder.js`, `ChestGold.jsx`?**
  _High betweenness centrality (0.118) - this node is a cross-community bridge._
- **Should `Races.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09154437456324249 - nodes in this community are weakly interconnected._
- **Should `MonsterDetails.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10087082728592163 - nodes in this community are weakly interconnected._