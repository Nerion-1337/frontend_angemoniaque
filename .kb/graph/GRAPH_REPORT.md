# Graph Report - front  (2026-12-04)

## Corpus Check
- 202 files · ~128,512 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 1027 nodes · 3507 edges · 36 communities (35 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 27 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1b601b48`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- entities.js
- vitest
- PlayersTab.jsx
- TileCard.jsx
- Guild.jsx
- Forum.jsx
- StructuresTab.jsx
- scene.js
- MonsterDetails.jsx
- SidePanel.jsx
- creatures.js
- react-redux
- SpellsTab.jsx
- Panels.jsx
- with
- react
- api
- terrain.js
- relief.js
- Login.jsx
- Races.jsx
- ResourcesTab.jsx
- Capital.jsx
- package.json
- world2.js
- rarities.js
- GameCanvas.jsx
- terrain
- RankReq.jsx
- MapLegend.jsx
- StatCostsTab.jsx
- ChatDock.jsx
- admin.js
- XpRank.jsx
- AGENTS.md — ia_agent / front

## God Nodes (most connected - your core abstractions)
1. `api()` - 139 edges
2. `react` - 66 edges
3. `vitest` - 59 edges
4. `lucide-react` - 50 edges
5. `Empty()` - 46 edges
6. `react-redux` - 43 edges
7. `terrain()` - 34 edges
8. `Pick()` - 33 edges
9. `confirmDel()` - 29 edges
10. `createScene()` - 29 edges

## Surprising Connections (you probably didn't know these)
- `stepInto()` --calls--> `pathEnergy()`  [EXTRACTED]
  test/lib.test.js → src/lib/energy.js
- `scan()` --calls--> `terrain()`  [EXTRACTED]
  test/levels.test.js → src/lib/terrain.js
- `find()` --calls--> `terrain()`  [EXTRACTED]
  test/lib.test.js → src/lib/terrain.js
- `Races()` --indirect_call--> `groupDraft()`  [INFERRED]
  src/admin/Races.jsx → src/admin/building.js
- `Races()` --indirect_call--> `groupSummary()`  [INFERRED]
  src/admin/Races.jsx → src/admin/building.js

## Import Cycles
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (36 total, 1 thin omitted)

### Community 0 - "entities.js"
Cohesion: 0.06
Nodes (63): three, Appearance(), Preview(), make(), RACE_TABS, StructureLook(), CreatureIcon(), Glyph() (+55 more)

### Community 1 - "vitest"
Cohesion: 0.06
Nodes (29): vitest, bonusesBody(), CORE_FAMILIES, familyLabel(), ITEM_SLOT_LABEL, ITEM_SLOTS, ITEM_STATS, itemBody() (+21 more)

### Community 2 - "PlayersTab.jsx"
Cohesion: 0.08
Nodes (39): cleanRes(), PLACE_LABEL, posLabel(), qty(), RACE_LABEL, sameRes(), STAT_GROUPS, STAT_KEYS (+31 more)

### Community 3 - "TileCard.jsx"
Cohesion: 0.09
Nodes (36): hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, hex(), TilesTab(), GuildName(), GuildView() (+28 more)

### Community 4 - "Guild.jsx"
Cohesion: 0.11
Nodes (40): Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), Arrows() (+32 more)

### Community 5 - "Forum.jsx"
Cohesion: 0.10
Nodes (39): History(), BugStatus(), BugThread(), fmtDate(), Img(), Author(), Badges(), Category() (+31 more)

### Community 6 - "StructuresTab.jsx"
Cohesion: 0.14
Nodes (32): activationBody(), activationsBody(), activationSummary(), AFFECTS, buildingBody(), buildingDraft(), changedOnly(), ELEMENT_KIND (+24 more)

### Community 7 - "scene.js"
Cohesion: 0.11
Nodes (29): FLY, FLY_Y, LEVEL_H, levelAt(), levelLabel(), memo, ring(), ROCK (+21 more)

### Community 8 - "MonsterDetails.jsx"
Cohesion: 0.15
Nodes (31): structureRespawnBody(), structureRespawnDraft(), jsonText(), MiniMap(), capLabel(), capsToMaxCaps(), EMPTY(), equipLabel() (+23 more)

### Community 9 - "SidePanel.jsx"
Cohesion: 0.12
Nodes (33): react-dom, Info(), KV(), MountsPanel(), rarClass(), Rarity(), BONUS_LABEL, condText() (+25 more)

### Community 10 - "creatures.js"
Cohesion: 0.28
Nodes (35): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+27 more)

### Community 11 - "react-redux"
Cohesion: 0.15
Nodes (23): react-redux, ago(), Dashboard(), KPI, Divine(), Families(), blank, ItemsTab() (+15 more)

### Community 12 - "SpellsTab.jsx"
Cohesion: 0.19
Nodes (24): Conditions(), SpellEffects(), useSummonables(), blank(), numOr(), SpellsTab(), AFFECTS_LABEL, capBody() (+16 more)

### Community 13 - "Panels.jsx"
Cohesion: 0.13
Nodes (22): Modal(), ActionsPanel(), Bless(), blessCost(), BUILD, Craft(), FaithPanel(), LOCO_FR (+14 more)

### Community 14 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 15 - "react"
Cohesion: 0.15
Nodes (20): lucide-react, react, blessingCost(), faithBody(), STAT_LABEL, tierBody(), tierExample(), FaithTab() (+12 more)

### Community 16 - "api"
Cohesion: 0.17
Nodes (20): RuleForms(), RulesList(), Admin, App(), Account(), RACE, raceName(), CharCard() (+12 more)

### Community 17 - "terrain.js"
Cohesion: 0.10
Nodes (22): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3 (+14 more)

### Community 18 - "relief.js"
Cohesion: 0.11
Nodes (26): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+18 more)

### Community 19 - "Login.jsx"
Cohesion: 0.18
Nodes (20): AccountSettings(), Backdrop(), GIcon(), GoogleLogin(), HomeLinks(), LatestNews(), Login(), Logo() (+12 more)

### Community 20 - "Races.jsx"
Cohesion: 0.19
Nodes (17): COMBAT_FIELDS, COMBAT_KEYS, combatBody(), CombatXp(), rankCombatValue(), RaceRules(), RULE_KEYS, rulesBody() (+9 more)

### Community 21 - "ResourcesTab.jsx"
Cohesion: 0.25
Nodes (19): area(), cellResource(), cellRoll(), KIND_NAME, KINDS, naturalScan(), newShare(), overLimit() (+11 more)

### Community 22 - "Capital.jsx"
Cohesion: 0.18
Nodes (18): BugReport(), mo(), NewReport(), Capital(), capTheme(), Empty(), itemStat(), THEME (+10 more)

### Community 23 - "package.json"
Cohesion: 0.11
Nodes (20): dependencies, lucide-react@^0.460.0, react@^18, react-dom@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies (+12 more)

### Community 24 - "world2.js"
Cohesion: 0.13
Nodes (18): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+10 more)

### Community 25 - "rarities.js"
Cohesion: 0.22
Nodes (14): Rarities(), newKey(), raritiesBody(), removedKeys(), REQUIRED, slug(), USABLE_KINDS, USABLE_LABEL (+6 more)

### Community 26 - "GameCanvas.jsx"
Cohesion: 0.20
Nodes (13): GameCanvas(), useRefreshMe(), Chip(), DirArrow(), DIRS, Gauge(), TopBar(), Wheel() (+5 more)

### Community 27 - "terrain"
Cohesion: 0.29
Nodes (10): pathEnergy(), water(), GROUPS, RES_BY_ID, RESOURCES, h0(), procNoise(), terrain() (+2 more)

### Community 28 - "RankReq.jsx"
Cohesion: 0.31
Nodes (9): condBody(), condDraft(), condSummary(), MODES, Path(), RankReq(), reqBody(), reqDraft() (+1 more)

### Community 29 - "MapLegend.jsx"
Cohesion: 0.32
Nodes (9): hex(), Hint(), LegendAngDem(), MapLegend(), Name(), RES2_BY_ID, RESOURCES2, SIDES (+1 more)

### Community 30 - "StatCostsTab.jsx"
Cohesion: 0.44
Nodes (9): MAX_TIERS, multisOf(), newRule(), num(), preview(), ruleBody(), STAT_LABEL, upgradeCost() (+1 more)

### Community 31 - "ChatDock.jsx"
Cohesion: 0.49
Nodes (7): Chat(), ChatDock(), Mail(), ago(), CHANNELS, groupChat(), reSubject()

### Community 32 - "admin.js"
Cohesion: 0.39
Nodes (5): FIELDS, jsonOr(), URL_KIND, Ad, admin

### Community 33 - "XpRank.jsx"
Cohesion: 0.61
Nodes (5): diffLabel(), rankPercent(), rowsOf(), tableOf(), XpRank()

### Community 34 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `PlayersTab.jsx`, `TileCard.jsx`, `Guild.jsx`, `Forum.jsx`, `StructuresTab.jsx`, `MonsterDetails.jsx`, `SidePanel.jsx`, `react-redux`, `SpellsTab.jsx`, `Panels.jsx`, `react`, `Login.jsx`, `Races.jsx`, `ResourcesTab.jsx`, `Capital.jsx`, `rarities.js`, `GameCanvas.jsx`, `RankReq.jsx`, `StatCostsTab.jsx`, `ChatDock.jsx`, `admin.js`, `XpRank.jsx`?**
  _High betweenness centrality (0.157) - this node is a cross-community bridge._
- **Should `entities.js` be split into smaller, more focused modules?**
  _Cohesion score 0.05690834473324213 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `entities.js`, `PlayersTab.jsx`, `TileCard.jsx`, `Guild.jsx`, `Forum.jsx`, `StructuresTab.jsx`, `scene.js`, `MonsterDetails.jsx`, `react-redux`, `SpellsTab.jsx`, `Panels.jsx`, `Login.jsx`, `Races.jsx`, `ResourcesTab.jsx`, `package.json`, `rarities.js`, `GameCanvas.jsx`, `terrain`, `RankReq.jsx`, `MapLegend.jsx`, `StatCostsTab.jsx`, `ChatDock.jsx`, `admin.js`, `XpRank.jsx`?**
  _High betweenness centrality (0.137) - this node is a cross-community bridge._
- **Should `vitest` be split into smaller, more focused modules?**
  _Cohesion score 0.061495457721872815 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `entities.js`, `vitest`, `PlayersTab.jsx`, `TileCard.jsx`, `Guild.jsx`, `Forum.jsx`, `StructuresTab.jsx`, `MonsterDetails.jsx`, `SidePanel.jsx`, `react-redux`, `SpellsTab.jsx`, `Panels.jsx`, `api`, `Login.jsx`, `Races.jsx`, `ResourcesTab.jsx`, `Capital.jsx`, `package.json`, `rarities.js`, `GameCanvas.jsx`, `RankReq.jsx`, `StatCostsTab.jsx`, `ChatDock.jsx`, `admin.js`, `XpRank.jsx`?**
  _High betweenness centrality (0.129) - this node is a cross-community bridge._
- **Should `PlayersTab.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08470588235294117 - nodes in this community are weakly interconnected._
- **Should `TileCard.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08549019607843138 - nodes in this community are weakly interconnected._