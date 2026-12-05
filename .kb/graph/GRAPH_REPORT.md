# Graph Report - front  (2026-12-05)

## Corpus Check
- 205 files · ~131,384 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 1046 nodes · 3591 edges · 31 communities (30 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 27 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `98dc2f9a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- react
- entities.js
- TileCard.jsx
- Forum.jsx
- vitest
- Guild.jsx
- SidePanel.jsx
- MonsterDetails.jsx
- terrain
- creatures.js
- StructuresTab.jsx
- App.jsx
- terrain.js
- with
- Races.jsx
- relief.js
- Panels.jsx
- Login.jsx
- ResourcesTab.jsx
- package.json
- world2.js
- rarities.js
- api
- MapLegend.jsx
- Pick
- RankReq.jsx
- ChatDock.jsx
- compressImage.js
- XpRank.jsx
- AGENTS.md — ia_agent / front

## God Nodes (most connected - your core abstractions)
1. `api()` - 142 edges
2. `react` - 66 edges
3. `vitest` - 60 edges
4. `lucide-react` - 52 edges
5. `Empty()` - 46 edges
6. `react-redux` - 43 edges
7. `terrain()` - 34 edges
8. `Pick()` - 33 edges
9. `confirmDel()` - 29 edges
10. `createScene()` - 29 edges

## Surprising Connections (you probably didn't know these)
- `find()` --calls--> `terrain()`  [EXTRACTED]
  test/lib.test.js → src/lib/terrain.js
- `stepInto()` --calls--> `pathEnergy()`  [EXTRACTED]
  test/lib.test.js → src/lib/energy.js
- `RuleForms()` --calls--> `api()`  [EXTRACTED]
  src/admin/EntityRules.jsx → src/lib/api.js
- `RulesList()` --calls--> `api()`  [EXTRACTED]
  src/admin/EntityRules.jsx → src/lib/api.js
- `Races()` --indirect_call--> `groupSummary()`  [INFERRED]
  src/admin/Races.jsx → src/admin/building.js

## Import Cycles
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (31 total, 1 thin omitted)

### Community 0 - "react"
Cohesion: 0.05
Nodes (95): lucide-react, react, react-redux, ago(), Dashboard(), KPI, Divine(), Families() (+87 more)

### Community 1 - "entities.js"
Cohesion: 0.06
Nodes (63): three, Appearance(), Preview(), make(), RACE_TABS, StructureLook(), CreatureIcon(), Glyph() (+55 more)

### Community 2 - "TileCard.jsx"
Cohesion: 0.07
Nodes (47): hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, hex(), TilesTab(), GuildName(), GuildView() (+39 more)

### Community 3 - "Forum.jsx"
Cohesion: 0.07
Nodes (54): History(), BugStatus(), BugThread(), fmtDate(), Img(), asChar(), AsPicker(), Author() (+46 more)

### Community 4 - "vitest"
Cohesion: 0.06
Nodes (31): vitest, bonusesBody(), CORE_FAMILIES, familyLabel(), ITEM_SLOT_LABEL, ITEM_SLOTS, ITEM_STATS, itemBody() (+23 more)

### Community 5 - "Guild.jsx"
Cohesion: 0.09
Nodes (46): Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), agoFr() (+38 more)

### Community 6 - "SidePanel.jsx"
Cohesion: 0.11
Nodes (41): Capital(), capTheme(), Empty(), itemStat(), THEME, Badge(), Info(), ItemFilters() (+33 more)

### Community 7 - "MonsterDetails.jsx"
Cohesion: 0.14
Nodes (32): structureRespawnBody(), structureRespawnDraft(), COLORS, MiniMap(), ATTACK_MODES, capLabel(), capsToMaxCaps(), EMPTY() (+24 more)

### Community 8 - "terrain"
Cohesion: 0.12
Nodes (27): FLY, FLY_Y, LEVEL_H, levelAt(), levelLabel(), memo, ring(), ROCK (+19 more)

### Community 9 - "creatures.js"
Cohesion: 0.28
Nodes (35): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+27 more)

### Community 10 - "StructuresTab.jsx"
Cohesion: 0.15
Nodes (23): activationBody(), activationsBody(), activationSummary(), buildingBody(), buildingDraft(), changedOnly(), FAM_KIND, groupSummary() (+15 more)

### Community 11 - "App.jsx"
Cohesion: 0.14
Nodes (21): Admin, App(), Compass(), GameCanvas(), useRefreshMe(), Location(), RankingPanel(), SidePanel() (+13 more)

### Community 12 - "terrain.js"
Cohesion: 0.09
Nodes (24): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3 (+16 more)

### Community 13 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 14 - "Races.jsx"
Cohesion: 0.17
Nodes (20): groupDraft(), ActivationEditor(), COMBAT_FIELDS, COMBAT_KEYS, combatBody(), CombatXp(), rankCombatValue(), RaceRules() (+12 more)

### Community 15 - "relief.js"
Cohesion: 0.11
Nodes (26): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+18 more)

### Community 16 - "Panels.jsx"
Cohesion: 0.15
Nodes (23): BugReport(), mo(), NewReport(), ActionsPanel(), Bless(), blessCost(), BUILD, FaithPanel() (+15 more)

### Community 17 - "Login.jsx"
Cohesion: 0.19
Nodes (19): AccountSettings(), Backdrop(), GIcon(), GoogleLogin(), HomeLinks(), LatestNews(), Login(), Logo() (+11 more)

### Community 18 - "ResourcesTab.jsx"
Cohesion: 0.25
Nodes (19): area(), cellResource(), cellRoll(), KIND_NAME, KINDS, naturalScan(), newShare(), overLimit() (+11 more)

### Community 19 - "package.json"
Cohesion: 0.11
Nodes (21): dependencies, lucide-react@^0.460.0, react@^18, react-dom@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies (+13 more)

### Community 20 - "world2.js"
Cohesion: 0.12
Nodes (20): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+12 more)

### Community 21 - "rarities.js"
Cohesion: 0.20
Nodes (15): Rarities(), newKey(), raritiesBody(), removedKeys(), REQUIRED, slug(), USABLE_KINDS, USABLE_LABEL (+7 more)

### Community 22 - "api"
Cohesion: 0.23
Nodes (15): Account(), RACE, raceName(), CharCard(), CharManager(), RACES, AdminLink(), GameLinks() (+7 more)

### Community 23 - "MapLegend.jsx"
Cohesion: 0.21
Nodes (14): hex(), Hint(), LegendAngDem(), MapLegend(), Name(), RES2_BY_ID, RESOURCES2, SIDES (+6 more)

### Community 24 - "Pick"
Cohesion: 0.24
Nodes (12): AFFECTS, ELEMENT_KIND, elementDraft(), slotTierPrices(), ActivationElements(), BuildingExtras(), BuildingSpells(), ResQty() (+4 more)

### Community 25 - "RankReq.jsx"
Cohesion: 0.31
Nodes (9): condBody(), condDraft(), condSummary(), MODES, Path(), RankReq(), reqBody(), reqDraft() (+1 more)

### Community 26 - "ChatDock.jsx"
Cohesion: 0.49
Nodes (7): Chat(), ChatDock(), Mail(), ago(), CHANNELS, groupChat(), reSubject()

### Community 27 - "compressImage.js"
Cohesion: 0.39
Nodes (7): ATTEMPTS, compressImage(), fitSize(), KEEP, MAX_BYTES, MAX_IMAGES, toBase64()

### Community 28 - "XpRank.jsx"
Cohesion: 0.61
Nodes (5): diffLabel(), rankPercent(), rowsOf(), tableOf(), XpRank()

### Community 29 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `react`, `TileCard.jsx`, `Forum.jsx`, `Guild.jsx`, `SidePanel.jsx`, `MonsterDetails.jsx`, `StructuresTab.jsx`, `App.jsx`, `Races.jsx`, `Panels.jsx`, `Login.jsx`, `ResourcesTab.jsx`, `rarities.js`, `Pick`, `RankReq.jsx`, `ChatDock.jsx`, `XpRank.jsx`?**
  _High betweenness centrality (0.193) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.05232558139534884 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `react`, `entities.js`, `TileCard.jsx`, `Forum.jsx`, `Guild.jsx`, `MonsterDetails.jsx`, `terrain`, `StructuresTab.jsx`, `App.jsx`, `Races.jsx`, `Login.jsx`, `ResourcesTab.jsx`, `package.json`, `rarities.js`, `MapLegend.jsx`, `RankReq.jsx`, `ChatDock.jsx`, `compressImage.js`, `XpRank.jsx`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **Should `entities.js` be split into smaller, more focused modules?**
  _Cohesion score 0.05690834473324213 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `entities.js`, `TileCard.jsx`, `Forum.jsx`, `vitest`, `Guild.jsx`, `SidePanel.jsx`, `MonsterDetails.jsx`, `StructuresTab.jsx`, `App.jsx`, `Races.jsx`, `Panels.jsx`, `Login.jsx`, `ResourcesTab.jsx`, `package.json`, `rarities.js`, `api`, `Pick`, `RankReq.jsx`, `ChatDock.jsx`, `XpRank.jsx`?**
  _High betweenness centrality (0.107) - this node is a cross-community bridge._
- **Should `TileCard.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07365967365967366 - nodes in this community are weakly interconnected._
- **Should `Forum.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07390873015873016 - nodes in this community are weakly interconnected._