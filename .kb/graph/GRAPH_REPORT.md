# Graph Report - front  (2026-12-04)

## Corpus Check
- 202 files · ~129,346 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 1029 nodes · 3516 edges · 29 communities (28 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 27 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `be529a69`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- StructuresTab.jsx
- Races.jsx
- vitest
- entities.js
- TileCard.jsx
- Guild.jsx
- api
- scene.js
- creatures.js
- Forum.jsx
- SidePanel.jsx
- with
- terrain.js
- relief.js
- react-redux
- ResourcesTab.jsx
- Panels.jsx
- Login.jsx
- Capital.jsx
- package.json
- rarities.js
- world2.js
- terrain
- password.js
- MapLegend.jsx
- ChatDock.jsx
- compressImage.js
- AGENTS.md — ia_agent / front

## God Nodes (most connected - your core abstractions)
1. `api()` - 140 edges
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
- `ResourcesTab()` --indirect_call--> `groupDraft()`  [INFERRED]
  src/admin/ResourcesTab.jsx → src/admin/building.js

## Import Cycles
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (29 total, 1 thin omitted)

### Community 0 - "StructuresTab.jsx"
Cohesion: 0.05
Nodes (94): activationBody(), activationsBody(), AFFECTS, buildingBody(), buildingDraft(), changedOnly(), ELEMENT_KIND, elementDraft() (+86 more)

### Community 1 - "Races.jsx"
Cohesion: 0.05
Nodes (68): groupSummary(), COMBAT_FIELDS, COMBAT_KEYS, combatBody(), CombatXp(), rankCombatValue(), blessingCost(), faithBody() (+60 more)

### Community 2 - "vitest"
Cohesion: 0.05
Nodes (59): vitest, bonusesBody(), CORE_FAMILIES, Families(), familyLabel(), ITEM_SLOT_LABEL, ITEM_SLOTS, ITEM_STATS (+51 more)

### Community 3 - "entities.js"
Cohesion: 0.06
Nodes (63): three, Appearance(), Preview(), make(), RACE_TABS, StructureLook(), CreatureIcon(), Glyph() (+55 more)

### Community 4 - "TileCard.jsx"
Cohesion: 0.07
Nodes (47): Badge(), GuildName(), GuildView(), RACE_FR, avatarUrl(), Identity(), RankBadge(), Avatar() (+39 more)

### Community 5 - "Guild.jsx"
Cohesion: 0.10
Nodes (43): Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), Arrows() (+35 more)

### Community 6 - "api"
Cohesion: 0.13
Nodes (29): lucide-react, react, URL_KIND, RuleForms(), RulesList(), BugReport(), History(), mo() (+21 more)

### Community 7 - "scene.js"
Cohesion: 0.11
Nodes (29): FLY, FLY_Y, LEVEL_H, levelAt(), levelLabel(), memo, ring(), ROCK (+21 more)

### Community 8 - "creatures.js"
Cohesion: 0.28
Nodes (35): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+27 more)

### Community 9 - "Forum.jsx"
Cohesion: 0.16
Nodes (26): Author(), Badges(), Category(), Compose(), Forum(), go(), Home_(), Legal() (+18 more)

### Community 10 - "SidePanel.jsx"
Cohesion: 0.15
Nodes (28): ActionsPanel(), rarClass(), Rarity(), BONUS_LABEL, condText(), DLABEL, FILTERS, fmtLock() (+20 more)

### Community 11 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 12 - "terrain.js"
Cohesion: 0.10
Nodes (22): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3 (+14 more)

### Community 13 - "relief.js"
Cohesion: 0.11
Nodes (26): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+18 more)

### Community 14 - "react-redux"
Cohesion: 0.15
Nodes (18): react-dom@^18, react-dom, react-redux, GameCanvas(), useRefreshMe(), Chip(), DirArrow(), DIRS (+10 more)

### Community 15 - "ResourcesTab.jsx"
Cohesion: 0.23
Nodes (20): activationSummary(), area(), cellResource(), cellRoll(), KIND_NAME, KINDS, naturalScan(), newShare() (+12 more)

### Community 16 - "Panels.jsx"
Cohesion: 0.15
Nodes (21): Admin, App(), Compass(), Location(), Bless(), blessCost(), BUILD, FaithPanel() (+13 more)

### Community 17 - "Login.jsx"
Cohesion: 0.21
Nodes (19): Account(), RACE, raceName(), AccountSettings(), Backdrop(), CharManager(), CharSelect(), GIcon() (+11 more)

### Community 18 - "Capital.jsx"
Cohesion: 0.16
Nodes (17): Capital(), capTheme(), Empty(), itemStat(), THEME, ChestGold(), ItemFilters(), toggle() (+9 more)

### Community 19 - "package.json"
Cohesion: 0.11
Nodes (19): dependencies, lucide-react@^0.460.0, react@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies, vite@^5 (+11 more)

### Community 20 - "rarities.js"
Cohesion: 0.20
Nodes (14): Rarities(), newKey(), raritiesBody(), removedKeys(), REQUIRED, slug(), FACTION_FR, rulesBody() (+6 more)

### Community 21 - "world2.js"
Cohesion: 0.13
Nodes (18): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+10 more)

### Community 22 - "terrain"
Cohesion: 0.26
Nodes (11): COLORS, pathEnergy(), water(), GROUPS, RES_BY_ID, RESOURCES, h0(), procNoise() (+3 more)

### Community 23 - "password.js"
Cohesion: 0.32
Nodes (9): bits(), checklist(), classes(), COMMON, LEVELS, passwordOk(), strength(), solve() (+1 more)

### Community 24 - "MapLegend.jsx"
Cohesion: 0.32
Nodes (9): hex(), Hint(), LegendAngDem(), MapLegend(), Name(), RES2_BY_ID, RESOURCES2, SIDES (+1 more)

### Community 25 - "ChatDock.jsx"
Cohesion: 0.49
Nodes (7): Chat(), ChatDock(), Mail(), ago(), CHANNELS, groupChat(), reSubject()

### Community 26 - "compressImage.js"
Cohesion: 0.39
Nodes (7): ATTEMPTS, compressImage(), fitSize(), KEEP, MAX_BYTES, MAX_IMAGES, toBase64()

### Community 27 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `StructuresTab.jsx`, `Races.jsx`, `vitest`, `TileCard.jsx`, `Guild.jsx`, `Forum.jsx`, `SidePanel.jsx`, `react-redux`, `ResourcesTab.jsx`, `Panels.jsx`, `Login.jsx`, `Capital.jsx`, `rarities.js`, `ChatDock.jsx`?**
  _High betweenness centrality (0.155) - this node is a cross-community bridge._
- **Should `StructuresTab.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05275567344532862 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `StructuresTab.jsx`, `Races.jsx`, `entities.js`, `TileCard.jsx`, `Guild.jsx`, `scene.js`, `Forum.jsx`, `react-redux`, `ResourcesTab.jsx`, `Capital.jsx`, `package.json`, `rarities.js`, `terrain`, `password.js`, `MapLegend.jsx`, `ChatDock.jsx`, `compressImage.js`?**
  _High betweenness centrality (0.154) - this node is a cross-community bridge._
- **Should `Races.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.051329622758194186 - nodes in this community are weakly interconnected._
- **Why does `react` connect `api` to `StructuresTab.jsx`, `Races.jsx`, `vitest`, `entities.js`, `TileCard.jsx`, `Guild.jsx`, `Forum.jsx`, `SidePanel.jsx`, `react-redux`, `ResourcesTab.jsx`, `Panels.jsx`, `Login.jsx`, `Capital.jsx`, `package.json`, `rarities.js`, `ChatDock.jsx`?**
  _High betweenness centrality (0.125) - this node is a cross-community bridge._
- **Should `vitest` be split into smaller, more focused modules?**
  _Cohesion score 0.053305879661404716 - nodes in this community are weakly interconnected._
- **Should `entities.js` be split into smaller, more focused modules?**
  _Cohesion score 0.05690834473324213 - nodes in this community are weakly interconnected._