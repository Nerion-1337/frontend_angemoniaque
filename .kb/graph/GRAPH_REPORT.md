# Graph Report - front  (2026-12-04)

## Corpus Check
- 205 files · ~131,100 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 1042 nodes · 3574 edges · 29 communities (28 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 27 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `06cb4377`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- api
- entities.js
- ItemsTab.jsx
- vitest
- TileCard.jsx
- Forum.jsx
- Guild.jsx
- Login.jsx
- MonsterDetails.jsx
- creatures.js
- App.jsx
- SidePanel.jsx
- Panels.jsx
- terrain.js
- with
- relief.js
- ResourcesTab.jsx
- createScene
- package.json
- MapLegend.jsx
- world2.js
- Capital.jsx
- ActionsPanel
- terrain
- ChatDock.jsx
- Rarities.jsx
- rarities.js
- AGENTS.md — ia_agent / front

## God Nodes (most connected - your core abstractions)
1. `api()` - 142 edges
2. `react` - 66 edges
3. `vitest` - 60 edges
4. `lucide-react` - 51 edges
5. `Empty()` - 46 edges
6. `react-redux` - 43 edges
7. `terrain()` - 34 edges
8. `Pick()` - 33 edges
9. `confirmDel()` - 29 edges
10. `createScene()` - 29 edges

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

## Communities (29 total, 1 thin omitted)

### Community 0 - "api"
Cohesion: 0.05
Nodes (105): lucide-react, react, react-redux, activationsBody(), AFFECTS, buildingBody(), buildingDraft(), changedOnly() (+97 more)

### Community 1 - "entities.js"
Cohesion: 0.06
Nodes (63): three, Appearance(), Preview(), make(), RACE_TABS, StructureLook(), CreatureIcon(), Glyph() (+55 more)

### Community 2 - "ItemsTab.jsx"
Cohesion: 0.08
Nodes (50): bonusesBody(), CORE_FAMILIES, Families(), familyLabel(), ITEM_SLOT_LABEL, ITEM_SLOTS, ITEM_STATS, itemBody() (+42 more)

### Community 3 - "vitest"
Cohesion: 0.07
Nodes (39): vitest, activationBody(), activationSummary(), groupDraft(), groupSummary(), ActivationEditor(), COMBAT_FIELDS, COMBAT_KEYS (+31 more)

### Community 4 - "TileCard.jsx"
Cohesion: 0.07
Nodes (47): hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, Badge(), GuildName(), GuildView(), RACE_FR (+39 more)

### Community 5 - "Forum.jsx"
Cohesion: 0.08
Nodes (52): BugReport(), History(), mo(), NewReport(), BugStatus(), BugThread(), fmtDate(), Img() (+44 more)

### Community 6 - "Guild.jsx"
Cohesion: 0.11
Nodes (40): FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), Arrows(), AV (+32 more)

### Community 7 - "Login.jsx"
Cohesion: 0.13
Nodes (31): Account(), RACE, raceName(), AccountSettings(), Backdrop(), CharManager(), AdminLink(), GameLinks() (+23 more)

### Community 8 - "MonsterDetails.jsx"
Cohesion: 0.12
Nodes (33): FIELDS, jsonOr(), jsonText(), URL_KIND, COLORS, MiniMap(), ATTACK_MODES, capLabel() (+25 more)

### Community 9 - "creatures.js"
Cohesion: 0.28
Nodes (35): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+27 more)

### Community 10 - "App.jsx"
Cohesion: 0.14
Nodes (22): Admin, App(), Compass(), GameCanvas(), useRefreshMe(), Location(), SidePanel(), Chip() (+14 more)

### Community 11 - "SidePanel.jsx"
Cohesion: 0.11
Nodes (25): react-dom, Info(), KIND, rarClass(), Rarity(), BONUS_LABEL, condText(), DLABEL (+17 more)

### Community 12 - "Panels.jsx"
Cohesion: 0.14
Nodes (25): Confirm(), Modal(), Bless(), blessCost(), BUILD, FaithPanel(), KV(), LOCO_FR (+17 more)

### Community 13 - "terrain.js"
Cohesion: 0.09
Nodes (24): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3 (+16 more)

### Community 14 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 15 - "relief.js"
Cohesion: 0.12
Nodes (23): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+15 more)

### Community 16 - "ResourcesTab.jsx"
Cohesion: 0.25
Nodes (19): area(), cellResource(), cellRoll(), KIND_NAME, KINDS, naturalScan(), newShare(), overLimit() (+11 more)

### Community 17 - "createScene"
Cohesion: 0.12
Nodes (18): coalesce(), nextDraw(), ss(), lerpHex(), waterTint(), zoneEdges(), cloudTex(), createScene() (+10 more)

### Community 18 - "package.json"
Cohesion: 0.11
Nodes (20): dependencies, lucide-react@^0.460.0, react@^18, react-dom@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies (+12 more)

### Community 19 - "MapLegend.jsx"
Cohesion: 0.19
Nodes (15): hex(), Hint(), LegendAngDem(), MapLegend(), Name(), RES2_BY_ID, RESOURCES2, SIDES (+7 more)

### Community 20 - "world2.js"
Cohesion: 0.13
Nodes (18): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+10 more)

### Community 21 - "Capital.jsx"
Cohesion: 0.21
Nodes (14): Capital(), capTheme(), Empty(), itemStat(), THEME, ChestGold(), ItemFilters(), toggle() (+6 more)

### Community 22 - "ActionsPanel"
Cohesion: 0.26
Nodes (11): ActionsPanel(), Craft(), SCOPE, StructureModal(), activeLine(), doorLines(), REALM_FR, harmfulFx() (+3 more)

### Community 23 - "terrain"
Cohesion: 0.28
Nodes (14): FLY, FLY_Y, LEVEL_H, levelAt(), levelLabel(), memo, ring(), ROCK (+6 more)

### Community 24 - "ChatDock.jsx"
Cohesion: 0.27
Nodes (11): moveKey(), orderKeys(), read(), useNavOrder(), Chat(), ChatDock(), Mail(), ago() (+3 more)

### Community 25 - "Rarities.jsx"
Cohesion: 0.44
Nodes (6): Rarities(), newKey(), raritiesBody(), removedKeys(), REQUIRED, slug()

### Community 26 - "rarities.js"
Cohesion: 0.39
Nodes (7): applyRarities(), loadRarities(), norm(), RARITY_COLOR, RARITY_LABEL, rarityCss(), rarKey()

### Community 27 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `ItemsTab.jsx`, `vitest`, `TileCard.jsx`, `Forum.jsx`, `Guild.jsx`, `Login.jsx`, `MonsterDetails.jsx`, `App.jsx`, `SidePanel.jsx`, `Panels.jsx`, `ResourcesTab.jsx`, `Capital.jsx`, `ActionsPanel`, `ChatDock.jsx`, `Rarities.jsx`?**
  _High betweenness centrality (0.184) - this node is a cross-community bridge._
- **Should `api` be split into smaller, more focused modules?**
  _Cohesion score 0.05367871565054664 - nodes in this community are weakly interconnected._
- **Why does `react` connect `api` to `entities.js`, `ItemsTab.jsx`, `vitest`, `TileCard.jsx`, `Forum.jsx`, `Guild.jsx`, `Login.jsx`, `MonsterDetails.jsx`, `App.jsx`, `SidePanel.jsx`, `Panels.jsx`, `ResourcesTab.jsx`, `package.json`, `Capital.jsx`, `ActionsPanel`, `ChatDock.jsx`, `Rarities.jsx`?**
  _High betweenness centrality (0.133) - this node is a cross-community bridge._
- **Should `entities.js` be split into smaller, more focused modules?**
  _Cohesion score 0.05690834473324213 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `api`, `entities.js`, `ItemsTab.jsx`, `TileCard.jsx`, `Forum.jsx`, `Guild.jsx`, `Login.jsx`, `MonsterDetails.jsx`, `App.jsx`, `SidePanel.jsx`, `ResourcesTab.jsx`, `createScene`, `package.json`, `MapLegend.jsx`, `Capital.jsx`, `ActionsPanel`, `terrain`, `ChatDock.jsx`, `Rarities.jsx`?**
  _High betweenness centrality (0.129) - this node is a cross-community bridge._
- **Should `ItemsTab.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07785547785547786 - nodes in this community are weakly interconnected._
- **Should `vitest` be split into smaller, more focused modules?**
  _Cohesion score 0.06634615384615385 - nodes in this community are weakly interconnected._