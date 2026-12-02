# Graph Report - front  (2026-12-02)

## Corpus Check
- 176 files · ~111,907 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 903 nodes · 3059 edges · 33 communities (32 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 25 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4e29d434`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- vitest
- Guild.jsx
- entities.js
- TileCard.jsx
- Forum.jsx
- ItemsTab.jsx
- creatures.js
- MonsterDetails.jsx
- terrain
- react
- terrain.js
- Panels.jsx
- BugReport.jsx
- with
- relief.js
- index.jsx
- SidePanel.jsx
- ResourcesTab.jsx
- package.json
- MapLegend.jsx
- api
- world2.js
- api.js
- SpellFx.jsx
- AccountSettings.jsx
- Empty
- Capital.jsx
- App.jsx
- StatCostsTab.jsx
- navOrder.js
- ChatDock.jsx
- AGENTS.md — ia_agent / front

## God Nodes (most connected - your core abstractions)
1. `api()` - 129 edges
2. `react` - 61 edges
3. `vitest` - 51 edges
4. `lucide-react` - 46 edges
5. `Empty()` - 43 edges
6. `react-redux` - 41 edges
7. `terrain()` - 34 edges
8. `confirmDel()` - 29 edges
9. `App()` - 27 edges
10. `Pick()` - 27 edges

## Surprising Connections (you probably didn't know these)
- `stepInto()` --calls--> `pathEnergy()`  [EXTRACTED]
  test/lib.test.js → src/lib/energy.js
- `find()` --calls--> `terrain()`  [EXTRACTED]
  test/lib.test.js → src/lib/terrain.js
- `ResourcesTab()` --indirect_call--> `groupDraft()`  [INFERRED]
  src/admin/ResourcesTab.jsx → src/admin/building.js
- `LegalEdit()` --calls--> `api()`  [EXTRACTED]
  src/components/ForumMod.jsx → src/lib/api.js
- `scan()` --calls--> `levelAt()`  [EXTRACTED]
  test/levels.test.js → src/lib/levels.js

## Import Cycles
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (33 total, 1 thin omitted)

### Community 0 - "vitest"
Cohesion: 0.05
Nodes (62): vitest, activationBody(), activationsBody(), activationSummary(), bonusUnused(), buildingBody(), buildingDraft(), changedOnly() (+54 more)

### Community 1 - "Guild.jsx"
Cohesion: 0.09
Nodes (42): FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), Arrows(), AV (+34 more)

### Community 2 - "entities.js"
Cohesion: 0.11
Nodes (37): three, Appearance(), Preview(), CreatureIcon(), Glyph(), L, CREATURE, CREATURES (+29 more)

### Community 3 - "TileCard.jsx"
Cohesion: 0.10
Nodes (34): hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, hex(), TilesTab(), StructureModal(), cache (+26 more)

### Community 4 - "Forum.jsx"
Cohesion: 0.13
Nodes (32): Author(), Badges(), Category(), Compose(), Forum(), go(), Home_(), Legal() (+24 more)

### Community 5 - "ItemsTab.jsx"
Cohesion: 0.13
Nodes (25): bonusesBody(), CORE_FAMILIES, Divine(), Families(), familyLabel(), ITEM_SLOT_LABEL, ITEM_SLOTS, ITEM_STATS (+17 more)

### Community 6 - "creatures.js"
Cohesion: 0.28
Nodes (35): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+27 more)

### Community 7 - "MonsterDetails.jsx"
Cohesion: 0.16
Nodes (29): structureRespawnBody(), structureRespawnDraft(), capLabel(), capsToMaxCaps(), EMPTY(), equipLabel(), InstXp(), LIMIT_KIND (+21 more)

### Community 8 - "terrain"
Cohesion: 0.13
Nodes (27): FLY, FLY_Y, LEVEL_H, levelAt(), memo, ring(), ROCK, SKY (+19 more)

### Community 9 - "react"
Cohesion: 0.15
Nodes (22): lucide-react, react, react-redux, ActivationElements(), BuildingSpells(), ResQty(), blessingCost(), faithBody() (+14 more)

### Community 10 - "terrain.js"
Cohesion: 0.09
Nodes (24): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3 (+16 more)

### Community 11 - "Panels.jsx"
Cohesion: 0.14
Nodes (24): Account(), RACE, raceName(), Confirm(), Modal(), ActionsPanel(), Bless(), blessCost() (+16 more)

### Community 12 - "BugReport.jsx"
Cohesion: 0.14
Nodes (24): BugReport(), History(), mo(), NewReport(), BugStatus(), BugThread(), fmtDate(), Img() (+16 more)

### Community 13 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 14 - "relief.js"
Cohesion: 0.11
Nodes (26): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+18 more)

### Community 15 - "index.jsx"
Cohesion: 0.17
Nodes (18): ago(), Dashboard(), KPI, Admin(), ICONS, SECTIONS, SUBS, Accounts() (+10 more)

### Community 16 - "SidePanel.jsx"
Cohesion: 0.14
Nodes (23): react-dom, Info(), BONUS_LABEL, condText(), DLABEL, FILTERS, fmtLock(), History() (+15 more)

### Community 17 - "ResourcesTab.jsx"
Cohesion: 0.25
Nodes (19): area(), cellResource(), cellRoll(), KIND_NAME, KINDS, naturalScan(), newShare(), overLimit() (+11 more)

### Community 18 - "package.json"
Cohesion: 0.11
Nodes (20): dependencies, lucide-react@^0.460.0, react@^18, react-dom@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies (+12 more)

### Community 19 - "MapLegend.jsx"
Cohesion: 0.19
Nodes (15): hex(), Hint(), LegendAngDem(), MapLegend(), Name(), RES2_BY_ID, RESOURCES2, SIDES (+7 more)

### Community 20 - "api"
Cohesion: 0.23
Nodes (16): Backdrop(), CharCard(), CharManager(), RACES, CharSelect(), GIcon(), GoogleLogin(), HomeLinks() (+8 more)

### Community 21 - "world2.js"
Cohesion: 0.13
Nodes (18): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+10 more)

### Community 22 - "api.js"
Cohesion: 0.19
Nodes (13): useRefreshMe(), Chip(), DirArrow(), DIRS, Gauge(), TopBar(), Wheel(), token (+5 more)

### Community 23 - "SpellFx.jsx"
Cohesion: 0.25
Nodes (14): ElementSpells(), SpellEffects(), useSummonables(), SpellsTab(), AFFECTS_LABEL, fxBody(), fxDraft(), fxSummary() (+6 more)

### Community 24 - "AccountSettings.jsx"
Cohesion: 0.28
Nodes (11): AccountSettings(), PasswordMeter(), bits(), checklist(), classes(), COMMON, LEVELS, passwordOk() (+3 more)

### Community 25 - "Empty"
Cohesion: 0.28
Nodes (13): PLACE_LABEL, posLabel(), RACE_LABEL, STAT_GROUPS, statDiff(), SUMMON_FIELDS, summonDiff(), Characters() (+5 more)

### Community 26 - "Capital.jsx"
Cohesion: 0.26
Nodes (13): Capital(), capTheme(), Empty(), Filters(), itemStat(), THEME, rarClass(), Rarity() (+5 more)

### Community 27 - "App.jsx"
Cohesion: 0.24
Nodes (9): Admin, App(), Compass(), GameCanvas(), KIND, Location(), MountsPanel(), RankingPanel() (+1 more)

### Community 28 - "StatCostsTab.jsx"
Cohesion: 0.44
Nodes (9): MAX_TIERS, multisOf(), newRule(), num(), preview(), ruleBody(), STAT_LABEL, upgradeCost() (+1 more)

### Community 29 - "navOrder.js"
Cohesion: 0.31
Nodes (6): moveKey(), orderKeys(), read(), useNavOrder(), ChestGold(), goldMoves()

### Community 30 - "ChatDock.jsx"
Cohesion: 0.49
Nodes (7): Chat(), ChatDock(), Mail(), ago(), CHANNELS, groupChat(), reSubject()

### Community 31 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `vitest`, `Guild.jsx`, `TileCard.jsx`, `Forum.jsx`, `ItemsTab.jsx`, `MonsterDetails.jsx`, `react`, `Panels.jsx`, `BugReport.jsx`, `index.jsx`, `SidePanel.jsx`, `ResourcesTab.jsx`, `api.js`, `SpellFx.jsx`, `AccountSettings.jsx`, `Empty`, `Capital.jsx`, `App.jsx`, `StatCostsTab.jsx`, `ChatDock.jsx`?**
  _High betweenness centrality (0.174) - this node is a cross-community bridge._
- **Should `vitest` be split into smaller, more focused modules?**
  _Cohesion score 0.054706163401815576 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `Guild.jsx`, `entities.js`, `TileCard.jsx`, `Forum.jsx`, `ItemsTab.jsx`, `MonsterDetails.jsx`, `terrain`, `BugReport.jsx`, `index.jsx`, `ResourcesTab.jsx`, `package.json`, `MapLegend.jsx`, `api.js`, `SpellFx.jsx`, `AccountSettings.jsx`, `Empty`, `StatCostsTab.jsx`, `navOrder.js`, `ChatDock.jsx`?**
  _High betweenness centrality (0.141) - this node is a cross-community bridge._
- **Should `Guild.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08959899749373433 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `vitest`, `Guild.jsx`, `entities.js`, `TileCard.jsx`, `Forum.jsx`, `ItemsTab.jsx`, `MonsterDetails.jsx`, `Panels.jsx`, `BugReport.jsx`, `index.jsx`, `SidePanel.jsx`, `ResourcesTab.jsx`, `package.json`, `api`, `api.js`, `SpellFx.jsx`, `AccountSettings.jsx`, `Empty`, `Capital.jsx`, `App.jsx`, `StatCostsTab.jsx`, `navOrder.js`, `ChatDock.jsx`?**
  _High betweenness centrality (0.116) - this node is a cross-community bridge._
- **Should `entities.js` be split into smaller, more focused modules?**
  _Cohesion score 0.10549645390070922 - nodes in this community are weakly interconnected._
- **Should `TileCard.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09805735430157261 - nodes in this community are weakly interconnected._