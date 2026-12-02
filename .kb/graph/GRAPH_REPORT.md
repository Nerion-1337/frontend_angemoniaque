# Graph Report - front  (2026-12-02)

## Corpus Check
- 179 files · ~112,492 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 910 nodes · 3090 edges · 33 communities (32 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 25 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0d8ecf21`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Races.jsx
- Guild.jsx
- vitest
- entities.js
- Forum.jsx
- TileCard.jsx
- SidePanel.jsx
- MonsterDetails.jsx
- creatures.js
- react
- terrain.js
- with
- Login.jsx
- Panels.jsx
- relief.js
- SpellFx.jsx
- ResourcesTab.jsx
- index.jsx
- package.json
- api
- MapLegend.jsx
- world2.js
- createScene
- PlayersTab.jsx
- GameCanvas.jsx
- terrain
- ItemsTab.jsx
- StatCostsTab.jsx
- ChatDock.jsx
- ScrollsTab.jsx
- api.js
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
- `ResourcesTab()` --indirect_call--> `groupDraft()`  [INFERRED]
  src/admin/ResourcesTab.jsx → src/admin/building.js
- `LegalEdit()` --calls--> `api()`  [EXTRACTED]
  src/components/ForumMod.jsx → src/lib/api.js
- `scan()` --calls--> `levelAt()`  [EXTRACTED]
  test/levels.test.js → src/lib/levels.js

## Import Cycles
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (33 total, 1 thin omitted)

### Community 0 - "Races.jsx"
Cohesion: 0.07
Nodes (52): activationBody(), activationsBody(), activationSummary(), bonusUnused(), buildingBody(), buildingDraft(), changedOnly(), ELEMENT_KIND (+44 more)

### Community 1 - "Guild.jsx"
Cohesion: 0.08
Nodes (51): Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), Arrows() (+43 more)

### Community 2 - "vitest"
Cohesion: 0.07
Nodes (27): vitest, bonusesBody(), CORE_FAMILIES, familyLabel(), ITEM_SLOT_LABEL, ITEM_SLOTS, ITEM_STATS, itemBody() (+19 more)

### Community 3 - "entities.js"
Cohesion: 0.11
Nodes (37): three, Appearance(), Preview(), CreatureIcon(), Glyph(), L, CREATURE, CREATURES (+29 more)

### Community 4 - "Forum.jsx"
Cohesion: 0.10
Nodes (39): History(), BugStatus(), BugThread(), fmtDate(), Img(), Author(), Badges(), Category() (+31 more)

### Community 5 - "TileCard.jsx"
Cohesion: 0.11
Nodes (32): hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, hex(), TilesTab(), StructureModal(), cache (+24 more)

### Community 6 - "SidePanel.jsx"
Cohesion: 0.11
Nodes (35): Capital(), capTheme(), Empty(), Filters(), itemStat(), THEME, Info(), rarClass() (+27 more)

### Community 7 - "MonsterDetails.jsx"
Cohesion: 0.14
Nodes (31): structureRespawnBody(), structureRespawnDraft(), COLORS, MiniMap(), capLabel(), capsToMaxCaps(), EMPTY(), equipLabel() (+23 more)

### Community 8 - "creatures.js"
Cohesion: 0.28
Nodes (35): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+27 more)

### Community 9 - "react"
Cohesion: 0.20
Nodes (22): lucide-react, react, react-redux, ActivationElements(), BuildingSpells(), ResQty(), ago(), Dashboard() (+14 more)

### Community 10 - "terrain.js"
Cohesion: 0.09
Nodes (24): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3 (+16 more)

### Community 11 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 12 - "Login.jsx"
Cohesion: 0.19
Nodes (21): AccountSettings(), CharSelect(), GIcon(), GoogleLogin(), HomeLinks(), LatestNews(), Login(), Logo() (+13 more)

### Community 13 - "Panels.jsx"
Cohesion: 0.15
Nodes (22): Account(), RACE, raceName(), BugReport(), mo(), NewReport(), Bless(), blessCost() (+14 more)

### Community 14 - "relief.js"
Cohesion: 0.11
Nodes (24): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+16 more)

### Community 15 - "SpellFx.jsx"
Cohesion: 0.19
Nodes (19): RARITIES, RARITY_LABEL, USABLE_KINDS, USABLE_LABEL, usableBadge(), SpellEffects(), useSummonables(), blank (+11 more)

### Community 16 - "ResourcesTab.jsx"
Cohesion: 0.25
Nodes (19): area(), cellResource(), cellRoll(), KIND_NAME, KINDS, naturalScan(), newShare(), overLimit() (+11 more)

### Community 17 - "index.jsx"
Cohesion: 0.17
Nodes (17): blessingCost(), faithBody(), STAT_LABEL, tierBody(), tierExample(), FaithTab(), Admin(), ICONS (+9 more)

### Community 18 - "package.json"
Cohesion: 0.11
Nodes (21): dependencies, lucide-react@^0.460.0, react@^18, react-dom@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies (+13 more)

### Community 19 - "api"
Cohesion: 0.21
Nodes (18): Admin, App(), Compass(), GameCanvas(), useRefreshMe(), GuildModal(), NoGuild(), Location() (+10 more)

### Community 20 - "MapLegend.jsx"
Cohesion: 0.19
Nodes (15): hex(), Hint(), LegendAngDem(), MapLegend(), Name(), RES2_BY_ID, RESOURCES2, SIDES (+7 more)

### Community 21 - "world2.js"
Cohesion: 0.13
Nodes (19): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+11 more)

### Community 22 - "createScene"
Cohesion: 0.14
Nodes (16): Backdrop(), coalesce(), nextDraw(), ss(), waterTint(), cloudTex(), createScene(), animMotes() (+8 more)

### Community 23 - "PlayersTab.jsx"
Cohesion: 0.22
Nodes (16): PLACE_LABEL, posLabel(), RACE_LABEL, STAT_GROUPS, STAT_KEYS, statDiff(), SUMMON_FIELDS, summonDiff() (+8 more)

### Community 24 - "GameCanvas.jsx"
Cohesion: 0.22
Nodes (11): Chip(), DirArrow(), DIRS, Gauge(), TopBar(), Wheel(), pct(), A (+3 more)

### Community 25 - "terrain"
Cohesion: 0.30
Nodes (13): FLY, FLY_Y, LEVEL_H, levelAt(), memo, ring(), ROCK, SKY (+5 more)

### Community 26 - "ItemsTab.jsx"
Cohesion: 0.29
Nodes (10): Divine(), Families(), blank, ItemsTab(), ShopFields(), shopLabel(), ElementSpells(), confirmDel() (+2 more)

### Community 27 - "StatCostsTab.jsx"
Cohesion: 0.44
Nodes (9): MAX_TIERS, multisOf(), newRule(), num(), preview(), ruleBody(), STAT_LABEL, upgradeCost() (+1 more)

### Community 28 - "ChatDock.jsx"
Cohesion: 0.49
Nodes (7): Chat(), ChatDock(), Mail(), ago(), CHANNELS, groupChat(), reSubject()

### Community 29 - "ScrollsTab.jsx"
Cohesion: 0.50
Nodes (5): recipeBody(), recipeDraft(), resLabel(), TARGET_LABEL, ScrollsTab()

### Community 30 - "api.js"
Cohesion: 0.43
Nodes (4): CharCard(), CharManager(), RACES, token

### Community 31 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `Races.jsx`, `Guild.jsx`, `Forum.jsx`, `TileCard.jsx`, `SidePanel.jsx`, `MonsterDetails.jsx`, `react`, `Login.jsx`, `Panels.jsx`, `SpellFx.jsx`, `ResourcesTab.jsx`, `index.jsx`, `PlayersTab.jsx`, `GameCanvas.jsx`, `ItemsTab.jsx`, `StatCostsTab.jsx`, `ChatDock.jsx`, `ScrollsTab.jsx`, `api.js`?**
  _High betweenness centrality (0.175) - this node is a cross-community bridge._
- **Should `Races.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06627175120325805 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `Races.jsx`, `Guild.jsx`, `entities.js`, `Forum.jsx`, `TileCard.jsx`, `MonsterDetails.jsx`, `react`, `Login.jsx`, `SpellFx.jsx`, `ResourcesTab.jsx`, `package.json`, `MapLegend.jsx`, `createScene`, `PlayersTab.jsx`, `GameCanvas.jsx`, `terrain`, `StatCostsTab.jsx`, `ChatDock.jsx`, `ScrollsTab.jsx`?**
  _High betweenness centrality (0.142) - this node is a cross-community bridge._
- **Should `Guild.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07824513794663049 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Races.jsx`, `Guild.jsx`, `vitest`, `entities.js`, `Forum.jsx`, `TileCard.jsx`, `SidePanel.jsx`, `MonsterDetails.jsx`, `Login.jsx`, `Panels.jsx`, `SpellFx.jsx`, `ResourcesTab.jsx`, `index.jsx`, `package.json`, `api`, `createScene`, `PlayersTab.jsx`, `GameCanvas.jsx`, `ItemsTab.jsx`, `StatCostsTab.jsx`, `ChatDock.jsx`, `ScrollsTab.jsx`, `api.js`?**
  _High betweenness centrality (0.116) - this node is a cross-community bridge._
- **Should `vitest` be split into smaller, more focused modules?**
  _Cohesion score 0.06612244897959184 - nodes in this community are weakly interconnected._
- **Should `entities.js` be split into smaller, more focused modules?**
  _Cohesion score 0.10549645390070922 - nodes in this community are weakly interconnected._