# Graph Report - front  (2026-12-02)

## Corpus Check
- 179 files · ~113,050 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 917 nodes · 3107 edges · 34 communities (33 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 25 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `12b4fdcc`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Guild.jsx
- vitest
- entities.js
- ResourcesTab.jsx
- MonsterDetails.jsx
- Empty
- creatures.js
- TileCard.jsx
- Panels.jsx
- Forum.jsx
- App.jsx
- index.jsx
- terrain.js
- with
- api
- SidePanel.jsx
- PactTab.jsx
- relief.js
- package.json
- PlayersTab.jsx
- MapLegend.jsx
- world2.js
- createScene
- StatCostsTab.jsx
- Capital.jsx
- ChatDock.jsx
- SpellFx.jsx
- terrain
- ForumMod.jsx
- password.js
- ScrollsTab.jsx
- compressImage.js
- AGENTS.md — ia_agent / front

## God Nodes (most connected - your core abstractions)
1. `api()` - 131 edges
2. `react` - 62 edges
3. `vitest` - 52 edges
4. `lucide-react` - 47 edges
5. `Empty()` - 43 edges
6. `react-redux` - 42 edges
7. `terrain()` - 34 edges
8. `confirmDel()` - 29 edges
9. `App()` - 27 edges
10. `Pick()` - 27 edges

## Surprising Connections (you probably didn't know these)
- `stepInto()` --calls--> `pathEnergy()`  [EXTRACTED]
  test/lib.test.js → src/lib/energy.js
- `find()` --calls--> `terrain()`  [EXTRACTED]
  test/lib.test.js → src/lib/terrain.js
- `Races()` --indirect_call--> `groupDraft()`  [INFERRED]
  src/admin/Races.jsx → src/admin/building.js
- `LegalEdit()` --calls--> `api()`  [EXTRACTED]
  src/components/ForumMod.jsx → src/lib/api.js
- `scan()` --calls--> `levelAt()`  [EXTRACTED]
  test/levels.test.js → src/lib/levels.js

## Import Cycles
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (34 total, 1 thin omitted)

### Community 0 - "Guild.jsx"
Cohesion: 0.07
Nodes (61): Accounts(), Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard() (+53 more)

### Community 1 - "vitest"
Cohesion: 0.08
Nodes (37): vitest, groupSummary(), COMBAT_FIELDS, COMBAT_KEYS, combatBody(), CombatXp(), rankCombatValue(), FIELDS (+29 more)

### Community 2 - "entities.js"
Cohesion: 0.10
Nodes (38): three, Appearance(), Preview(), CreatureIcon(), Glyph(), L, CREATURE, CREATURES (+30 more)

### Community 3 - "ResourcesTab.jsx"
Cohesion: 0.11
Nodes (39): activationBody(), activationsBody(), activationSummary(), bonusUnused(), buildingBody(), buildingDraft(), changedOnly(), ELEMENT_KIND (+31 more)

### Community 4 - "MonsterDetails.jsx"
Cohesion: 0.15
Nodes (30): structureRespawnBody(), structureRespawnDraft(), capLabel(), capsToMaxCaps(), EMPTY(), equipLabel(), InstXp(), LIMIT_KIND (+22 more)

### Community 5 - "Empty"
Cohesion: 0.14
Nodes (28): react-redux, BuildingSpells(), bonusesBody(), CORE_FAMILIES, Divine(), Families(), familyLabel(), ITEM_SLOT_LABEL (+20 more)

### Community 6 - "creatures.js"
Cohesion: 0.28
Nodes (35): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+27 more)

### Community 7 - "TileCard.jsx"
Cohesion: 0.13
Nodes (27): hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, hex(), TilesTab(), cache, cellCost() (+19 more)

### Community 8 - "Panels.jsx"
Cohesion: 0.14
Nodes (28): Account(), RACE, raceName(), BugReport(), mo(), NewReport(), ActionsPanel(), Bless() (+20 more)

### Community 9 - "Forum.jsx"
Cohesion: 0.16
Nodes (26): Author(), Badges(), Category(), Compose(), Forum(), go(), Home_(), Legal() (+18 more)

### Community 10 - "App.jsx"
Cohesion: 0.14
Nodes (22): react-dom@^18, react-dom, Admin, App(), Compass(), GameCanvas(), useRefreshMe(), Location() (+14 more)

### Community 11 - "index.jsx"
Cohesion: 0.15
Nodes (22): ago(), Dashboard(), KPI, RuleForms(), RulesList(), Admin(), ICONS, SECTIONS (+14 more)

### Community 12 - "terrain.js"
Cohesion: 0.09
Nodes (24): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3 (+16 more)

### Community 13 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 14 - "api"
Cohesion: 0.20
Nodes (20): lucide-react, react, AccountSettings(), Backdrop(), CharCard(), CharManager(), RACES, CharSelect() (+12 more)

### Community 15 - "SidePanel.jsx"
Cohesion: 0.13
Nodes (25): Info(), rarClass(), Rarity(), RARITY_LABEL, BONUS_LABEL, condText(), DLABEL, FILTERS (+17 more)

### Community 16 - "PactTab.jsx"
Cohesion: 0.15
Nodes (17): blessingCost(), faithBody(), STAT_LABEL, tierBody(), tierExample(), FaithTab(), blank, FIELDS (+9 more)

### Community 17 - "relief.js"
Cohesion: 0.12
Nodes (23): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+15 more)

### Community 18 - "package.json"
Cohesion: 0.11
Nodes (19): dependencies, lucide-react@^0.460.0, react@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies, vite@^5 (+11 more)

### Community 19 - "PlayersTab.jsx"
Cohesion: 0.20
Nodes (15): PLACE_LABEL, posLabel(), RACE_LABEL, STAT_GROUPS, STAT_KEYS, statDiff(), SUMMON_FIELDS, summonDiff() (+7 more)

### Community 20 - "MapLegend.jsx"
Cohesion: 0.20
Nodes (14): hex(), Hint(), LegendAngDem(), MapLegend(), Name(), RES2_BY_ID, RESOURCES2, SIDES (+6 more)

### Community 21 - "world2.js"
Cohesion: 0.13
Nodes (18): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+10 more)

### Community 22 - "createScene"
Cohesion: 0.15
Nodes (16): coalesce(), nextDraw(), ss(), lerpHex(), waterTint(), cloudTex(), createScene(), animMotes() (+8 more)

### Community 23 - "StatCostsTab.jsx"
Cohesion: 0.25
Nodes (13): moveKey(), orderKeys(), read(), useNavOrder(), MAX_TIERS, multisOf(), newRule(), num() (+5 more)

### Community 24 - "Capital.jsx"
Cohesion: 0.23
Nodes (12): Capital(), capTheme(), Empty(), Filters(), itemStat(), THEME, ChestGold(), goldMoves() (+4 more)

### Community 25 - "ChatDock.jsx"
Cohesion: 0.21
Nodes (8): Chat(), ChatDock(), Mail(), ago(), CHANNELS, groupChat(), reSubject(), walk()

### Community 26 - "SpellFx.jsx"
Cohesion: 0.26
Nodes (13): SpellEffects(), useSummonables(), SpellsTab(), AFFECTS_LABEL, fxBody(), fxDraft(), fxSummary(), LINK_MODES (+5 more)

### Community 27 - "terrain"
Cohesion: 0.28
Nodes (14): FLY, FLY_Y, LEVEL_H, levelAt(), levelLabel(), memo, ring(), ROCK (+6 more)

### Community 28 - "ForumMod.jsx"
Cohesion: 0.27
Nodes (13): History(), BugStatus(), BugThread(), fmtDate(), Img(), BLANK, Bugs(), Categories() (+5 more)

### Community 29 - "password.js"
Cohesion: 0.32
Nodes (9): bits(), checklist(), classes(), COMMON, LEVELS, passwordOk(), strength(), solve() (+1 more)

### Community 30 - "ScrollsTab.jsx"
Cohesion: 0.50
Nodes (5): recipeBody(), recipeDraft(), resLabel(), TARGET_LABEL, ScrollsTab()

### Community 31 - "compressImage.js"
Cohesion: 0.39
Nodes (7): ATTEMPTS, compressImage(), fitSize(), KEEP, MAX_BYTES, MAX_IMAGES, toBase64()

### Community 32 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `Guild.jsx`, `vitest`, `ResourcesTab.jsx`, `MonsterDetails.jsx`, `Empty`, `TileCard.jsx`, `Panels.jsx`, `Forum.jsx`, `App.jsx`, `index.jsx`, `SidePanel.jsx`, `PactTab.jsx`, `PlayersTab.jsx`, `StatCostsTab.jsx`, `Capital.jsx`, `ChatDock.jsx`, `SpellFx.jsx`, `ForumMod.jsx`, `ScrollsTab.jsx`?**
  _High betweenness centrality (0.176) - this node is a cross-community bridge._
- **Should `Guild.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0683526999316473 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `Guild.jsx`, `entities.js`, `ResourcesTab.jsx`, `MonsterDetails.jsx`, `Empty`, `TileCard.jsx`, `Forum.jsx`, `App.jsx`, `index.jsx`, `SidePanel.jsx`, `PactTab.jsx`, `package.json`, `PlayersTab.jsx`, `MapLegend.jsx`, `createScene`, `StatCostsTab.jsx`, `Capital.jsx`, `ChatDock.jsx`, `SpellFx.jsx`, `terrain`, `password.js`, `ScrollsTab.jsx`, `compressImage.js`?**
  _High betweenness centrality (0.141) - this node is a cross-community bridge._
- **Should `vitest` be split into smaller, more focused modules?**
  _Cohesion score 0.07923497267759563 - nodes in this community are weakly interconnected._
- **Why does `react` connect `api` to `Guild.jsx`, `vitest`, `entities.js`, `ResourcesTab.jsx`, `MonsterDetails.jsx`, `Empty`, `TileCard.jsx`, `Panels.jsx`, `Forum.jsx`, `App.jsx`, `index.jsx`, `SidePanel.jsx`, `PactTab.jsx`, `package.json`, `PlayersTab.jsx`, `StatCostsTab.jsx`, `Capital.jsx`, `ChatDock.jsx`, `SpellFx.jsx`, `ForumMod.jsx`, `ScrollsTab.jsx`?**
  _High betweenness centrality (0.116) - this node is a cross-community bridge._
- **Should `entities.js` be split into smaller, more focused modules?**
  _Cohesion score 0.10289115646258504 - nodes in this community are weakly interconnected._
- **Should `ResourcesTab.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1130952380952381 - nodes in this community are weakly interconnected._