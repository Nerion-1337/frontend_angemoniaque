# Graph Report - front  (2026-12-10)

## Corpus Check
- 224 files · ~139,749 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 1127 nodes · 3954 edges · 40 communities (39 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 29 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `927c78ba`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- entities.js
- MonsterDetails.jsx
- vitest
- TileCard.jsx
- SidePanel.jsx
- Forum.jsx
- react
- StructuresTab.jsx
- api
- terrain
- index.jsx
- creatures.js
- Panels.jsx
- Forum
- lucide-react
- PlayersTab.jsx
- terrain.js
- with
- MapLegend.jsx
- relief.js
- ResourcesTab.jsx
- SpellsTab.jsx
- ShopTab.jsx
- package.json
- world2.js
- rarities.js
- react-redux
- TopBar.jsx
- password.js
- RankReq.jsx
- StatCostsTab.jsx
- ScrollsTab.jsx
- GameCanvas.jsx
- TilesTab.jsx
- compressImage.js
- XpRank.jsx
- raceColors.js
- AGENTS.md — ia_agent / front
- Location.jsx

## God Nodes (most connected - your core abstractions)
1. `api()` - 156 edges
2. `react` - 74 edges
3. `vitest` - 65 edges
4. `lucide-react` - 56 edges
5. `react-redux` - 48 edges
6. `Empty()` - 48 edges
7. `terrain()` - 34 edges
8. `Pick()` - 33 edges
9. `confirmDel()` - 31 edges
10. `Ad` - 31 edges

## Surprising Connections (you probably didn't know these)
- `find()` --calls--> `terrain()`  [EXTRACTED]
  test/lib.test.js → src/lib/terrain.js
- `stepInto()` --calls--> `pathEnergy()`  [EXTRACTED]
  test/lib.test.js → src/lib/energy.js
- `make()` --calls--> `person()`  [EXTRACTED]
  src/admin/HeroLook.jsx → src/three/entities.js
- `Races()` --indirect_call--> `groupDraft()`  [INFERRED]
  src/admin/Races.jsx → src/admin/building.js
- `ResourcesTab()` --indirect_call--> `groupDraft()`  [INFERRED]
  src/admin/ResourcesTab.jsx → src/admin/building.js

## Import Cycles
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (40 total, 1 thin omitted)

### Community 0 - "entities.js"
Cohesion: 0.05
Nodes (68): three, Appearance(), make(), RACE_TABS, StructureLook(), CreatureIcon(), Glyph(), L (+60 more)

### Community 1 - "MonsterDetails.jsx"
Cohesion: 0.09
Nodes (47): structureRespawnBody(), structureRespawnDraft(), FIELDS, jsonOr(), jsonText(), COLORS, MiniMap(), AI_FIELDS (+39 more)

### Community 2 - "vitest"
Cohesion: 0.06
Nodes (30): vitest, bonusesBody(), CORE_FAMILIES, familyLabel(), ITEM_SLOT_LABEL, ITEM_SLOTS, ITEM_STATS, itemBody() (+22 more)

### Community 3 - "TileCard.jsx"
Cohesion: 0.08
Nodes (40): Post(), GuildName(), RACE_FR, avatarUrl(), Identity(), RankBadge(), Avatar(), EMPTY (+32 more)

### Community 4 - "SidePanel.jsx"
Cohesion: 0.10
Nodes (43): Capital(), capTheme(), Empty(), itemStat(), THEME, Badge(), GuildView(), Info() (+35 more)

### Community 5 - "Forum.jsx"
Cohesion: 0.10
Nodes (42): History(), BugStatus(), BugThread(), fmtDate(), Img(), asChar(), AsPicker(), Author() (+34 more)

### Community 6 - "react"
Cohesion: 0.14
Nodes (33): react, Admin, App(), Account(), raceName(), AccountSettings(), Backdrop(), BugReport() (+25 more)

### Community 7 - "StructuresTab.jsx"
Cohesion: 0.15
Nodes (31): activationBody(), activationsBody(), AFFECTS, buildingBody(), buildingDraft(), changedOnly(), ELEMENT_KIND, elementDraft() (+23 more)

### Community 8 - "api"
Cohesion: 0.12
Nodes (30): URL_KIND, RuleForms(), RulesList(), CharCard(), CharManager(), RACES, AV, GuildModal() (+22 more)

### Community 9 - "terrain"
Cohesion: 0.12
Nodes (28): FLY, FLY_Y, LEVEL_H, levelAt(), memo, ring(), ROCK, SKY (+20 more)

### Community 10 - "index.jsx"
Cohesion: 0.13
Nodes (24): ago(), Dashboard(), KPI, blessingCost(), faithBody(), STAT_LABEL, tierBody(), tierExample() (+16 more)

### Community 11 - "creatures.js"
Cohesion: 0.28
Nodes (35): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+27 more)

### Community 12 - "Panels.jsx"
Cohesion: 0.12
Nodes (28): Confirm(), ActionsPanel(), Bless(), blessCost(), BUILD, canToggleAir(), Craft(), KV() (+20 more)

### Community 13 - "Forum"
Cohesion: 0.14
Nodes (26): FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), agoFr(), Arrows() (+18 more)

### Community 14 - "lucide-react"
Cohesion: 0.17
Nodes (20): lucide-react, groupSummary(), COMBAT_FIELDS, COMBAT_KEYS, combatBody(), CombatXp(), rankCombatValue(), RaceRules() (+12 more)

### Community 15 - "PlayersTab.jsx"
Cohesion: 0.16
Nodes (25): cleanRes(), PLACE_LABEL, posLabel(), qty(), RACE_LABEL, sameRes(), STAT_GROUPS, STAT_KEYS (+17 more)

### Community 16 - "terrain.js"
Cohesion: 0.09
Nodes (24): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3 (+16 more)

### Community 17 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 18 - "MapLegend.jsx"
Cohesion: 0.16
Nodes (19): hex(), Hint(), LegendAngDem(), MapLegend(), Name(), pathEnergy(), water(), RES2_BY_ID (+11 more)

### Community 19 - "relief.js"
Cohesion: 0.11
Nodes (26): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+18 more)

### Community 20 - "ResourcesTab.jsx"
Cohesion: 0.22
Nodes (22): activationSummary(), area(), cellBody(), cellLabel(), cellResource(), cellRoll(), KIND_NAME, KINDS (+14 more)

### Community 21 - "SpellsTab.jsx"
Cohesion: 0.21
Nodes (22): SpellEffects(), blank(), numOr(), SpellsTab(), AFFECTS_LABEL, capBody(), capLabel(), condBody() (+14 more)

### Community 22 - "ShopTab.jsx"
Cohesion: 0.18
Nodes (20): HeroLookPick(), make(), Swatch(), Cosmetics(), draftOf(), EVENTS, ShopTab(), Slots() (+12 more)

### Community 23 - "package.json"
Cohesion: 0.11
Nodes (21): dependencies, lucide-react@^0.460.0, react@^18, react-dom@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies (+13 more)

### Community 24 - "world2.js"
Cohesion: 0.13
Nodes (18): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+10 more)

### Community 25 - "rarities.js"
Cohesion: 0.22
Nodes (14): Rarities(), newKey(), raritiesBody(), removedKeys(), REQUIRED, slug(), USABLE_KINDS, USABLE_LABEL (+6 more)

### Community 26 - "react-redux"
Cohesion: 0.24
Nodes (14): react-redux, Divine(), Families(), blank, ItemsTab(), levelXpBody(), LevelTabs(), usableBadge() (+6 more)

### Community 27 - "TopBar.jsx"
Cohesion: 0.27
Nodes (12): read(), stats(), StatsDock(), Chip(), DirArrow(), DIRS, Gauge(), dotChip() (+4 more)

### Community 28 - "password.js"
Cohesion: 0.32
Nodes (9): bits(), checklist(), classes(), COMMON, LEVELS, passwordOk(), strength(), solve() (+1 more)

### Community 29 - "RankReq.jsx"
Cohesion: 0.31
Nodes (9): condBody(), condDraft(), condSummary(), MODES, Path(), RankReq(), reqBody(), reqDraft() (+1 more)

### Community 30 - "StatCostsTab.jsx"
Cohesion: 0.44
Nodes (9): MAX_TIERS, multisOf(), newRule(), num(), preview(), ruleBody(), STAT_LABEL, upgradeCost() (+1 more)

### Community 31 - "ScrollsTab.jsx"
Cohesion: 0.36
Nodes (7): recipeBody(), recipeDraft(), resLabel(), TARGET_LABEL, RACE_FR, RACES, ScrollsTab()

### Community 32 - "GameCanvas.jsx"
Cohesion: 0.27
Nodes (7): GameCanvas(), useRefreshMe(), Wheel(), A, game, store, backing

### Community 33 - "TilesTab.jsx"
Cohesion: 0.47
Nodes (7): hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, hex(), TilesTab(), COLORS

### Community 34 - "compressImage.js"
Cohesion: 0.39
Nodes (7): ATTEMPTS, compressImage(), fitSize(), KEEP, MAX_BYTES, MAX_IMAGES, toBase64()

### Community 35 - "XpRank.jsx"
Cohesion: 0.61
Nodes (5): diffLabel(), rankPercent(), rowsOf(), tableOf(), XpRank()

### Community 36 - "raceColors.js"
Cohesion: 0.43
Nodes (5): applyRaceColors(), loadRaceColors(), RACE_NAME, raceCss(), rgb()

### Community 37 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

### Community 38 - "Location.jsx"
Cohesion: 0.47
Nodes (4): KIND, Location(), read(), WORLDS

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `MonsterDetails.jsx`, `vitest`, `TileCard.jsx`, `SidePanel.jsx`, `Forum.jsx`, `react`, `StructuresTab.jsx`, `index.jsx`, `Panels.jsx`, `Forum`, `lucide-react`, `PlayersTab.jsx`, `ResourcesTab.jsx`, `SpellsTab.jsx`, `ShopTab.jsx`, `rarities.js`, `react-redux`, `TopBar.jsx`, `RankReq.jsx`, `StatCostsTab.jsx`, `ScrollsTab.jsx`, `GameCanvas.jsx`, `TilesTab.jsx`, `XpRank.jsx`?**
  _High betweenness centrality (0.199) - this node is a cross-community bridge._
- **Should `entities.js` be split into smaller, more focused modules?**
  _Cohesion score 0.05282842449742871 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `entities.js`, `MonsterDetails.jsx`, `TileCard.jsx`, `Forum.jsx`, `StructuresTab.jsx`, `terrain`, `index.jsx`, `Panels.jsx`, `Forum`, `lucide-react`, `PlayersTab.jsx`, `MapLegend.jsx`, `ResourcesTab.jsx`, `SpellsTab.jsx`, `ShopTab.jsx`, `package.json`, `rarities.js`, `TopBar.jsx`, `password.js`, `RankReq.jsx`, `StatCostsTab.jsx`, `ScrollsTab.jsx`, `GameCanvas.jsx`, `TilesTab.jsx`, `compressImage.js`, `XpRank.jsx`, `raceColors.js`?**
  _High betweenness centrality (0.130) - this node is a cross-community bridge._
- **Should `MonsterDetails.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0907103825136612 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `entities.js`, `MonsterDetails.jsx`, `vitest`, `TileCard.jsx`, `SidePanel.jsx`, `Forum.jsx`, `StructuresTab.jsx`, `api`, `index.jsx`, `Panels.jsx`, `Forum`, `lucide-react`, `PlayersTab.jsx`, `ResourcesTab.jsx`, `SpellsTab.jsx`, `ShopTab.jsx`, `package.json`, `rarities.js`, `react-redux`, `TopBar.jsx`, `RankReq.jsx`, `StatCostsTab.jsx`, `ScrollsTab.jsx`, `GameCanvas.jsx`, `TilesTab.jsx`, `XpRank.jsx`, `Location.jsx`?**
  _High betweenness centrality (0.107) - this node is a cross-community bridge._
- **Should `vitest` be split into smaller, more focused modules?**
  _Cohesion score 0.06265664160401002 - nodes in this community are weakly interconnected._
- **Should `TileCard.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07966457023060797 - nodes in this community are weakly interconnected._