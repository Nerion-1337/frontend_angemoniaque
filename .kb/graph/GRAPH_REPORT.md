# Graph Report - front  (2026-12-02)

## Corpus Check
- 168 files · ~107,857 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 868 nodes · 2942 edges · 27 communities (26 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 24 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `fc4c9e1a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- MonsterDetails.jsx
- vitest
- relief.js
- Guild.jsx
- react
- index.jsx
- Forum.jsx
- creatures.js
- Panels.jsx
- with
- SidePanel.jsx
- terrain.js
- api
- Appearance.jsx
- ResourcesTab.jsx
- world2.js
- package.json
- Capital.jsx
- react-redux
- App.jsx
- terrain
- password.js
- MapLegend.jsx
- ChatDock.jsx
- XpRank.jsx
- AGENTS.md — ia_agent / front

## God Nodes (most connected - your core abstractions)
1. `api()` - 122 edges
2. `react` - 59 edges
3. `vitest` - 47 edges
4. `lucide-react` - 44 edges
5. `Empty()` - 42 edges
6. `react-redux` - 40 edges
7. `terrain()` - 34 edges
8. `confirmDel()` - 29 edges
9. `Ad` - 27 edges
10. `App()` - 26 edges

## Surprising Connections (you probably didn't know these)
- `stepInto()` --calls--> `pathEnergy()`  [EXTRACTED]
  test/lib.test.js → src/lib/energy.js
- `scan()` --calls--> `terrain()`  [EXTRACTED]
  test/levels.test.js → src/lib/terrain.js
- `find()` --calls--> `terrain()`  [EXTRACTED]
  test/lib.test.js → src/lib/terrain.js
- `ResourcesTab()` --indirect_call--> `groupDraft()`  [INFERRED]
  src/admin/ResourcesTab.jsx → src/admin/building.js
- `LegalEdit()` --calls--> `api()`  [EXTRACTED]
  src/components/ForumMod.jsx → src/lib/api.js

## Import Cycles
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (27 total, 1 thin omitted)

### Community 0 - "MonsterDetails.jsx"
Cohesion: 0.05
Nodes (91): activationBody(), activationsBody(), bonusUnused(), buildingBody(), buildingDraft(), changedOnly(), ELEMENT_KIND, elementDraft() (+83 more)

### Community 1 - "vitest"
Cohesion: 0.05
Nodes (65): vitest, ago(), Dashboard(), KPI, bonusesBody(), CORE_FAMILIES, Families(), familyLabel() (+57 more)

### Community 2 - "relief.js"
Cohesion: 0.05
Nodes (69): three, FLY, FLY_Y, LEVEL_H, levelAt(), levelLabel(), memo, ring() (+61 more)

### Community 3 - "Guild.jsx"
Cohesion: 0.11
Nodes (41): Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), Arrows() (+33 more)

### Community 4 - "react"
Cohesion: 0.10
Nodes (32): react, hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, hex(), TilesTab(), StructureModal() (+24 more)

### Community 5 - "index.jsx"
Cohesion: 0.11
Nodes (30): blessingCost(), faithBody(), STAT_LABEL, tierBody(), tierExample(), FaithTab(), Admin(), ICONS (+22 more)

### Community 6 - "Forum.jsx"
Cohesion: 0.13
Nodes (32): Author(), Badges(), Category(), Compose(), Forum(), go(), Home_(), Legal() (+24 more)

### Community 7 - "creatures.js"
Cohesion: 0.28
Nodes (35): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+27 more)

### Community 8 - "Panels.jsx"
Cohesion: 0.14
Nodes (26): Account(), RACE, raceName(), ActionsPanel(), Bless(), blessCost(), BUILD, FaithPanel() (+18 more)

### Community 9 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 10 - "SidePanel.jsx"
Cohesion: 0.12
Nodes (25): react-dom@^18, react-dom, Info(), BONUS_LABEL, condText(), DLABEL, FILTERS, fmtLock() (+17 more)

### Community 11 - "terrain.js"
Cohesion: 0.10
Nodes (22): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3 (+14 more)

### Community 12 - "api"
Cohesion: 0.21
Nodes (20): lucide-react, AccountSettings(), Backdrop(), CharCard(), CharManager(), RACES, CharSelect(), GIcon() (+12 more)

### Community 13 - "Appearance.jsx"
Cohesion: 0.20
Nodes (18): Appearance(), Preview(), CreatureIcon(), Glyph(), L, CREATURE, CREATURES, designFor() (+10 more)

### Community 14 - "ResourcesTab.jsx"
Cohesion: 0.23
Nodes (20): activationSummary(), area(), cellResource(), cellRoll(), KIND_NAME, KINDS, naturalScan(), newShare() (+12 more)

### Community 15 - "world2.js"
Cohesion: 0.13
Nodes (19): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+11 more)

### Community 16 - "package.json"
Cohesion: 0.11
Nodes (19): dependencies, lucide-react@^0.460.0, react@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies, vite@^5 (+11 more)

### Community 17 - "Capital.jsx"
Cohesion: 0.20
Nodes (15): Capital(), capTheme(), Empty(), Filters(), itemStat(), THEME, ChestGold(), rarClass() (+7 more)

### Community 18 - "react-redux"
Cohesion: 0.23
Nodes (12): react-redux, useRefreshMe(), Chip(), DIRS, Gauge(), TopBar(), Wheel(), pct() (+4 more)

### Community 19 - "App.jsx"
Cohesion: 0.23
Nodes (10): Admin, App(), Compass(), GameCanvas(), KIND, Location(), MountsPanel(), WorldPanel() (+2 more)

### Community 20 - "terrain"
Cohesion: 0.27
Nodes (11): pathEnergy(), water(), GROUPS, RES_BY_ID, RESOURCES, h0(), procNoise(), setWorld() (+3 more)

### Community 21 - "password.js"
Cohesion: 0.32
Nodes (9): bits(), checklist(), classes(), COMMON, LEVELS, passwordOk(), strength(), solve() (+1 more)

### Community 22 - "MapLegend.jsx"
Cohesion: 0.35
Nodes (7): hex(), LegendAngDem(), MapLegend(), RES2_BY_ID, RESOURCES2, SIDES, ZONES2

### Community 23 - "ChatDock.jsx"
Cohesion: 0.49
Nodes (7): Chat(), ChatDock(), Mail(), ago(), CHANNELS, groupChat(), reSubject()

### Community 24 - "XpRank.jsx"
Cohesion: 0.61
Nodes (5): diffLabel(), rankPercent(), rowsOf(), tableOf(), XpRank()

### Community 25 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `MonsterDetails.jsx`, `vitest`, `Guild.jsx`, `react`, `index.jsx`, `Forum.jsx`, `Panels.jsx`, `SidePanel.jsx`, `ResourcesTab.jsx`, `Capital.jsx`, `react-redux`, `App.jsx`, `ChatDock.jsx`, `XpRank.jsx`?**
  _High betweenness centrality (0.168) - this node is a cross-community bridge._
- **Should `MonsterDetails.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05104624816739971 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `MonsterDetails.jsx`, `relief.js`, `Guild.jsx`, `react`, `index.jsx`, `Forum.jsx`, `Appearance.jsx`, `ResourcesTab.jsx`, `package.json`, `Capital.jsx`, `react-redux`, `terrain`, `password.js`, `MapLegend.jsx`, `ChatDock.jsx`, `XpRank.jsx`?**
  _High betweenness centrality (0.136) - this node is a cross-community bridge._
- **Should `vitest` be split into smaller, more focused modules?**
  _Cohesion score 0.05168316831683168 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `MonsterDetails.jsx`, `vitest`, `relief.js`, `Guild.jsx`, `index.jsx`, `Forum.jsx`, `Panels.jsx`, `SidePanel.jsx`, `api`, `Appearance.jsx`, `ResourcesTab.jsx`, `package.json`, `Capital.jsx`, `react-redux`, `App.jsx`, `ChatDock.jsx`, `XpRank.jsx`?**
  _High betweenness centrality (0.117) - this node is a cross-community bridge._
- **Should `relief.js` be split into smaller, more focused modules?**
  _Cohesion score 0.052160493827160495 - nodes in this community are weakly interconnected._
- **Should `Guild.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11020408163265306 - nodes in this community are weakly interconnected._