# Graph Report - front  (2026-12-04)

## Corpus Check
- 197 files · ~125,302 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 1004 nodes · 3420 edges · 27 communities (26 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 27 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `68967c88`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- react
- entities.js
- StructuresTab.jsx
- vitest
- Guild.jsx
- Races.jsx
- SidePanel.jsx
- TileCard.jsx
- App.jsx
- creatures.js
- PlayersTab.jsx
- Panels.jsx
- api.js
- terrain.js
- with
- Forum.jsx
- ResourcesTab.jsx
- relief.js
- package.json
- api
- MapLegend.jsx
- world2.js
- createScene
- Ranking.jsx
- terrain
- AGENTS.md — ia_agent / front

## God Nodes (most connected - your core abstractions)
1. `api()` - 138 edges
2. `react` - 66 edges
3. `vitest` - 57 edges
4. `lucide-react` - 49 edges
5. `Empty()` - 46 edges
6. `react-redux` - 43 edges
7. `terrain()` - 34 edges
8. `Pick()` - 32 edges
9. `confirmDel()` - 29 edges
10. `Ad` - 28 edges

## Surprising Connections (you probably didn't know these)
- `stepInto()` --calls--> `pathEnergy()`  [EXTRACTED]
  test/lib.test.js → src/lib/energy.js
- `find()` --calls--> `terrain()`  [EXTRACTED]
  test/lib.test.js → src/lib/terrain.js
- `RuleForms()` --calls--> `api()`  [EXTRACTED]
  src/admin/EntityRules.jsx → src/lib/api.js
- `RulesList()` --calls--> `api()`  [EXTRACTED]
  src/admin/EntityRules.jsx → src/lib/api.js
- `Races()` --indirect_call--> `groupDraft()`  [INFERRED]
  src/admin/Races.jsx → src/admin/building.js

## Import Cycles
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (27 total, 1 thin omitted)

### Community 0 - "react"
Cohesion: 0.06
Nodes (76): lucide-react, react, react-redux, ago(), Dashboard(), KPI, Divine(), Families() (+68 more)

### Community 1 - "entities.js"
Cohesion: 0.06
Nodes (63): three, Appearance(), Preview(), make(), RACE_TABS, StructureLook(), CreatureIcon(), Glyph() (+55 more)

### Community 2 - "StructuresTab.jsx"
Cohesion: 0.08
Nodes (61): activationBody(), activationsBody(), AFFECTS, buildingBody(), buildingDraft(), changedOnly(), ELEMENT_KIND, elementDraft() (+53 more)

### Community 3 - "vitest"
Cohesion: 0.05
Nodes (36): vitest, bonusesBody(), CORE_FAMILIES, familyLabel(), ITEM_SLOT_LABEL, ITEM_SLOTS, ITEM_STATS, itemBody() (+28 more)

### Community 4 - "Guild.jsx"
Cohesion: 0.10
Nodes (44): Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), Arrows() (+36 more)

### Community 5 - "Races.jsx"
Cohesion: 0.09
Nodes (35): groupSummary(), COMBAT_FIELDS, COMBAT_KEYS, combatBody(), CombatXp(), rankCombatValue(), RaceRules(), RULE_KEYS (+27 more)

### Community 6 - "SidePanel.jsx"
Cohesion: 0.09
Nodes (43): Rarities(), newKey(), raritiesBody(), removedKeys(), REQUIRED, slug(), Info(), ItemFilters() (+35 more)

### Community 7 - "TileCard.jsx"
Cohesion: 0.08
Nodes (37): hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, hex(), TilesTab(), GuildName(), SCOPE (+29 more)

### Community 8 - "App.jsx"
Cohesion: 0.13
Nodes (27): Admin, App(), Capital(), capTheme(), Empty(), itemStat(), THEME, Compass() (+19 more)

### Community 9 - "creatures.js"
Cohesion: 0.28
Nodes (35): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+27 more)

### Community 10 - "PlayersTab.jsx"
Cohesion: 0.13
Nodes (26): cleanRes(), PLACE_LABEL, posLabel(), qty(), sameRes(), STAT_GROUPS, STAT_KEYS, statDiff() (+18 more)

### Community 11 - "Panels.jsx"
Cohesion: 0.14
Nodes (28): Account(), RACE, raceName(), BugReport(), mo(), NewReport(), ActionsPanel(), Bless() (+20 more)

### Community 12 - "api.js"
Cohesion: 0.16
Nodes (23): AccountSettings(), Backdrop(), CharSelect(), GIcon(), GoogleLogin(), HomeLinks(), LatestNews(), Login() (+15 more)

### Community 13 - "terrain.js"
Cohesion: 0.09
Nodes (24): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3 (+16 more)

### Community 14 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 15 - "Forum.jsx"
Cohesion: 0.21
Nodes (23): Author(), Badges(), Category(), Compose(), Forum(), go(), Home_(), Legal() (+15 more)

### Community 16 - "ResourcesTab.jsx"
Cohesion: 0.23
Nodes (20): activationSummary(), area(), cellResource(), cellRoll(), KIND_NAME, KINDS, naturalScan(), newShare() (+12 more)

### Community 17 - "relief.js"
Cohesion: 0.12
Nodes (23): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+15 more)

### Community 18 - "package.json"
Cohesion: 0.11
Nodes (21): dependencies, lucide-react@^0.460.0, react@^18, react-dom@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies (+13 more)

### Community 19 - "api"
Cohesion: 0.20
Nodes (18): History(), BugStatus(), BugThread(), fmtDate(), Img(), CharCard(), CharManager(), RACES (+10 more)

### Community 20 - "MapLegend.jsx"
Cohesion: 0.19
Nodes (15): hex(), Hint(), LegendAngDem(), MapLegend(), Name(), RES2_BY_ID, RESOURCES2, SIDES (+7 more)

### Community 21 - "world2.js"
Cohesion: 0.13
Nodes (18): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+10 more)

### Community 22 - "createScene"
Cohesion: 0.15
Nodes (16): coalesce(), nextDraw(), ss(), lerpHex(), waterTint(), cloudTex(), createScene(), animMotes() (+8 more)

### Community 23 - "Ranking.jsx"
Cohesion: 0.24
Nodes (13): Avatar(), EMPTY, FilterRow(), PlayerCard(), portraitUrl(), RACE_NAME, raceOf(), RankingTable() (+5 more)

### Community 24 - "terrain"
Cohesion: 0.30
Nodes (13): FLY, FLY_Y, LEVEL_H, levelAt(), memo, ring(), ROCK, SKY (+5 more)

### Community 25 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `react`, `StructuresTab.jsx`, `vitest`, `Guild.jsx`, `Races.jsx`, `SidePanel.jsx`, `TileCard.jsx`, `App.jsx`, `PlayersTab.jsx`, `Panels.jsx`, `api.js`, `Forum.jsx`, `ResourcesTab.jsx`, `Ranking.jsx`?**
  _High betweenness centrality (0.163) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.06307277628032346 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `react`, `entities.js`, `StructuresTab.jsx`, `Guild.jsx`, `Races.jsx`, `SidePanel.jsx`, `TileCard.jsx`, `App.jsx`, `PlayersTab.jsx`, `api.js`, `Forum.jsx`, `ResourcesTab.jsx`, `package.json`, `MapLegend.jsx`, `createScene`, `Ranking.jsx`, `terrain`?**
  _High betweenness centrality (0.129) - this node is a cross-community bridge._
- **Should `entities.js` be split into smaller, more focused modules?**
  _Cohesion score 0.05690834473324213 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `entities.js`, `StructuresTab.jsx`, `vitest`, `Guild.jsx`, `Races.jsx`, `SidePanel.jsx`, `TileCard.jsx`, `App.jsx`, `PlayersTab.jsx`, `Panels.jsx`, `api.js`, `Forum.jsx`, `ResourcesTab.jsx`, `package.json`, `api`, `Ranking.jsx`?**
  _High betweenness centrality (0.114) - this node is a cross-community bridge._
- **Should `StructuresTab.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07592407592407592 - nodes in this community are weakly interconnected._
- **Should `vitest` be split into smaller, more focused modules?**
  _Cohesion score 0.054563492063492064 - nodes in this community are weakly interconnected._