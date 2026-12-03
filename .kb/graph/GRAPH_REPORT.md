# Graph Report - front  (2026-12-03)

## Corpus Check
- 182 files · ~113,880 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 929 nodes · 3161 edges · 27 communities (25 shown, 2 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 26 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `500f72f4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- react
- vitest
- index.jsx
- Guild.jsx
- SidePanel.jsx
- entities.js
- api.js
- TileCard.jsx
- terrain
- creatures.js
- Forum.jsx
- api
- Panels.jsx
- terrain.js
- with
- App.jsx
- relief.js
- Ranking.jsx
- MapLegend.jsx
- ResourcesTab.jsx
- package.json
- world2.js
- ChatDock.jsx
- XpRank.jsx
- AGENTS.md — ia_agent / front
- Location.jsx

## God Nodes (most connected - your core abstractions)
1. `api()` - 131 edges
2. `react` - 62 edges
3. `vitest` - 53 edges
4. `lucide-react` - 47 edges
5. `Empty()` - 43 edges
6. `react-redux` - 42 edges
7. `terrain()` - 34 edges
8. `confirmDel()` - 29 edges
9. `App()` - 27 edges
10. `Pick()` - 27 edges

## Surprising Connections (you probably didn't know these)
- `find()` --calls--> `terrain()`  [EXTRACTED]
  test/lib.test.js → src/lib/terrain.js
- `stepInto()` --calls--> `pathEnergy()`  [EXTRACTED]
  test/lib.test.js → src/lib/energy.js
- `ResourcesTab()` --indirect_call--> `groupDraft()`  [INFERRED]
  src/admin/ResourcesTab.jsx → src/admin/building.js
- `LegalEdit()` --calls--> `api()`  [EXTRACTED]
  src/components/ForumMod.jsx → src/lib/api.js
- `scan()` --calls--> `levelAt()`  [EXTRACTED]
  test/levels.test.js → src/lib/levels.js

## Import Cycles
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (27 total, 2 thin omitted)

### Community 0 - "react"
Cohesion: 0.05
Nodes (96): react, activationBody(), activationsBody(), activationSummary(), bonusUnused(), buildingBody(), buildingDraft(), changedOnly() (+88 more)

### Community 1 - "vitest"
Cohesion: 0.06
Nodes (47): vitest, bonusesBody(), CORE_FAMILIES, Families(), familyLabel(), ITEM_SLOT_LABEL, ITEM_SLOTS, ITEM_STATS (+39 more)

### Community 2 - "index.jsx"
Cohesion: 0.07
Nodes (47): ago(), Dashboard(), KPI, blessingCost(), faithBody(), STAT_LABEL, tierBody(), tierExample() (+39 more)

### Community 3 - "Guild.jsx"
Cohesion: 0.10
Nodes (43): Accounts(), Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard() (+35 more)

### Community 4 - "SidePanel.jsx"
Cohesion: 0.10
Nodes (42): react-dom, Capital(), capTheme(), Empty(), itemStat(), THEME, Info(), ItemFilters() (+34 more)

### Community 5 - "entities.js"
Cohesion: 0.10
Nodes (37): three@^0.170.0, three, Appearance(), Preview(), CreatureIcon(), Glyph(), L, CREATURE (+29 more)

### Community 6 - "api.js"
Cohesion: 0.10
Nodes (29): lucide-react, History(), mo(), NewReport(), BugStatus(), BugThread(), fmtDate(), Img() (+21 more)

### Community 7 - "TileCard.jsx"
Cohesion: 0.11
Nodes (29): hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, hex(), TilesTab(), StructureModal(), cache (+21 more)

### Community 8 - "terrain"
Cohesion: 0.12
Nodes (29): FLY, FLY_Y, LEVEL_H, levelAt(), memo, ring(), ROCK, SKY (+21 more)

### Community 9 - "creatures.js"
Cohesion: 0.28
Nodes (35): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+27 more)

### Community 10 - "Forum.jsx"
Cohesion: 0.15
Nodes (27): Backdrop(), Author(), Badges(), Category(), Compose(), Forum(), go(), Home_() (+19 more)

### Community 11 - "api"
Cohesion: 0.19
Nodes (23): AccountSettings(), CharManager(), CharSelect(), GIcon(), GoogleLogin(), HomeLinks(), LatestNews(), Login() (+15 more)

### Community 12 - "Panels.jsx"
Cohesion: 0.14
Nodes (26): Account(), RACE, raceName(), BugReport(), ActionsPanel(), Bless(), blessCost(), BUILD (+18 more)

### Community 13 - "terrain.js"
Cohesion: 0.09
Nodes (24): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3 (+16 more)

### Community 14 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 15 - "App.jsx"
Cohesion: 0.16
Nodes (19): react-redux, Admin, App(), Compass(), GameCanvas(), useRefreshMe(), Location(), RankingPanel() (+11 more)

### Community 16 - "relief.js"
Cohesion: 0.11
Nodes (26): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+18 more)

### Community 17 - "Ranking.jsx"
Cohesion: 0.15
Nodes (21): Badge(), GuildName(), GuildView(), RACE_FR, Avatar(), EMPTY, FilterRow(), PlayerCard() (+13 more)

### Community 18 - "MapLegend.jsx"
Cohesion: 0.17
Nodes (17): hex(), Hint(), LegendAngDem(), MapLegend(), Name(), COLORS, pathEnergy(), water() (+9 more)

### Community 19 - "ResourcesTab.jsx"
Cohesion: 0.25
Nodes (19): area(), cellResource(), cellRoll(), KIND_NAME, KINDS, naturalScan(), newShare(), overLimit() (+11 more)

### Community 20 - "package.json"
Cohesion: 0.11
Nodes (19): dependencies, lucide-react@^0.460.0, react@^18, react-dom@^18, react-redux@^9, @reduxjs/toolkit@^2, devDependencies, vite@^5 (+11 more)

### Community 21 - "world2.js"
Cohesion: 0.13
Nodes (18): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+10 more)

### Community 22 - "ChatDock.jsx"
Cohesion: 0.49
Nodes (7): Chat(), ChatDock(), Mail(), ago(), CHANNELS, groupChat(), reSubject()

### Community 23 - "XpRank.jsx"
Cohesion: 0.61
Nodes (5): diffLabel(), rankPercent(), rowsOf(), tableOf(), XpRank()

### Community 24 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `react`, `vitest`, `index.jsx`, `Guild.jsx`, `SidePanel.jsx`, `api.js`, `TileCard.jsx`, `Forum.jsx`, `Panels.jsx`, `App.jsx`, `Ranking.jsx`, `ResourcesTab.jsx`, `ChatDock.jsx`, `XpRank.jsx`?**
  _High betweenness centrality (0.173) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.05100624566273421 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `react`, `index.jsx`, `Guild.jsx`, `entities.js`, `api.js`, `TileCard.jsx`, `terrain`, `Forum.jsx`, `api`, `App.jsx`, `Ranking.jsx`, `MapLegend.jsx`, `ResourcesTab.jsx`, `package.json`, `ChatDock.jsx`, `XpRank.jsx`?**
  _High betweenness centrality (0.141) - this node is a cross-community bridge._
- **Should `vitest` be split into smaller, more focused modules?**
  _Cohesion score 0.06306306306306306 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `vitest`, `index.jsx`, `Guild.jsx`, `SidePanel.jsx`, `entities.js`, `api.js`, `TileCard.jsx`, `Forum.jsx`, `api`, `Panels.jsx`, `App.jsx`, `Ranking.jsx`, `ResourcesTab.jsx`, `package.json`, `ChatDock.jsx`, `XpRank.jsx`?**
  _High betweenness centrality (0.115) - this node is a cross-community bridge._
- **Should `index.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0706605222734255 - nodes in this community are weakly interconnected._
- **Should `Guild.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09853249475890985 - nodes in this community are weakly interconnected._