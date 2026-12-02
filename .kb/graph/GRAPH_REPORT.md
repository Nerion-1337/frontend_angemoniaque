# Graph Report - front  (2026-12-02)

## Corpus Check
- 175 files · ~110,696 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 895 nodes · 3038 edges · 28 communities (27 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 25 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6d1a08c0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- lucide-react
- Forum.jsx
- Guild.jsx
- entities.js
- vitest
- Races.jsx
- MonsterDetails.jsx
- react
- ResourcesTab.jsx
- TileCard.jsx
- creatures.js
- Panels.jsx
- terrain.js
- with
- relief.js
- MapLegend.jsx
- package.json
- api
- world2.js
- createScene
- GameCanvas.jsx
- AccountSettings.jsx
- terrain
- StatCostsTab.jsx
- App.jsx
- compressImage.js
- AGENTS.md — ia_agent / front

## God Nodes (most connected - your core abstractions)
1. `api()` - 127 edges
2. `react` - 61 edges
3. `vitest` - 50 edges
4. `lucide-react` - 46 edges
5. `Empty()` - 42 edges
6. `react-redux` - 41 edges
7. `terrain()` - 34 edges
8. `confirmDel()` - 29 edges
9. `App()` - 27 edges
10. `Ad` - 27 edges

## Surprising Connections (you probably didn't know these)
- `find()` --calls--> `terrain()`  [EXTRACTED]
  test/lib.test.js → src/lib/terrain.js
- `stepInto()` --calls--> `pathEnergy()`  [EXTRACTED]
  test/lib.test.js → src/lib/energy.js
- `Races()` --indirect_call--> `groupDraft()`  [INFERRED]
  src/admin/Races.jsx → src/admin/building.js
- `LegalEdit()` --calls--> `api()`  [EXTRACTED]
  src/components/ForumMod.jsx → src/lib/api.js
- `scan()` --calls--> `levelAt()`  [EXTRACTED]
  test/levels.test.js → src/lib/levels.js

## Import Cycles
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (28 total, 1 thin omitted)

### Community 0 - "lucide-react"
Cohesion: 0.06
Nodes (92): lucide-react, react-redux, elementDraft(), ActivationEditor(), ActivationElements(), BuildingExtras(), BuildingSpells(), ResQty() (+84 more)

### Community 1 - "Forum.jsx"
Cohesion: 0.09
Nodes (45): History(), BugStatus(), BugThread(), fmtDate(), Img(), Author(), Badges(), Category() (+37 more)

### Community 2 - "Guild.jsx"
Cohesion: 0.10
Nodes (42): Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), Arrows() (+34 more)

### Community 3 - "entities.js"
Cohesion: 0.10
Nodes (38): three, Appearance(), Preview(), CreatureIcon(), Glyph(), L, CREATURE, CREATURES (+30 more)

### Community 4 - "vitest"
Cohesion: 0.07
Nodes (25): vitest, bonusesBody(), CORE_FAMILIES, ITEM_SLOT_LABEL, ITEM_SLOTS, ITEM_STATS, itemBody(), NUM (+17 more)

### Community 5 - "Races.jsx"
Cohesion: 0.10
Nodes (31): groupSummary(), COMBAT_FIELDS, COMBAT_KEYS, combatBody(), CombatXp(), rankCombatValue(), jsonText(), RaceRules() (+23 more)

### Community 6 - "MonsterDetails.jsx"
Cohesion: 0.12
Nodes (35): MODELS, structureRespawnBody(), structureRespawnDraft(), FIELDS, jsonOr(), URL_KIND, COLORS, MiniMap() (+27 more)

### Community 7 - "react"
Cohesion: 0.10
Nodes (37): react, react-dom, Capital(), Empty(), Filters(), itemStat(), THEME, Info() (+29 more)

### Community 8 - "ResourcesTab.jsx"
Cohesion: 0.14
Nodes (30): activationBody(), activationSummary(), bonusUnused(), buildingBody(), buildingDraft(), changedOnly(), ELEMENT_KIND, groupDraft() (+22 more)

### Community 9 - "TileCard.jsx"
Cohesion: 0.11
Nodes (29): activationsBody(), hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, hex(), TilesTab(), StructureModal() (+21 more)

### Community 10 - "creatures.js"
Cohesion: 0.28
Nodes (35): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+27 more)

### Community 11 - "Panels.jsx"
Cohesion: 0.15
Nodes (26): Account(), RACE, raceName(), BugReport(), mo(), NewReport(), useRefreshMe(), ActionsPanel() (+18 more)

### Community 12 - "terrain.js"
Cohesion: 0.09
Nodes (24): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3 (+16 more)

### Community 13 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 14 - "relief.js"
Cohesion: 0.12
Nodes (23): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+15 more)

### Community 15 - "MapLegend.jsx"
Cohesion: 0.17
Nodes (16): hex(), LegendAngDem(), MapLegend(), COLORS, pathEnergy(), water(), RES2_BY_ID, RESOURCES2 (+8 more)

### Community 16 - "package.json"
Cohesion: 0.11
Nodes (20): dependencies, lucide-react@^0.460.0, react@^18, react-dom@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies (+12 more)

### Community 17 - "api"
Cohesion: 0.24
Nodes (16): Backdrop(), CharCard(), CharManager(), RACES, CharSelect(), GIcon(), GoogleLogin(), HomeLinks() (+8 more)

### Community 18 - "world2.js"
Cohesion: 0.13
Nodes (18): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+10 more)

### Community 19 - "createScene"
Cohesion: 0.14
Nodes (17): coalesce(), nextDraw(), ss(), setWorld(), lerpHex(), waterTint(), cloudTex(), createScene() (+9 more)

### Community 20 - "GameCanvas.jsx"
Cohesion: 0.21
Nodes (12): capTheme(), Chip(), DirArrow(), DIRS, Gauge(), TopBar(), Wheel(), pct() (+4 more)

### Community 21 - "AccountSettings.jsx"
Cohesion: 0.28
Nodes (11): AccountSettings(), PasswordMeter(), bits(), checklist(), classes(), COMMON, LEVELS, passwordOk() (+3 more)

### Community 22 - "terrain"
Cohesion: 0.30
Nodes (13): FLY, FLY_Y, LEVEL_H, levelAt(), memo, ring(), ROCK, SKY (+5 more)

### Community 23 - "StatCostsTab.jsx"
Cohesion: 0.44
Nodes (9): MAX_TIERS, multisOf(), newRule(), num(), preview(), ruleBody(), STAT_LABEL, upgradeCost() (+1 more)

### Community 24 - "App.jsx"
Cohesion: 0.29
Nodes (9): Admin, App(), Compass(), GameCanvas(), Location(), mapResources(), RankingPanel(), WorldPanel() (+1 more)

### Community 25 - "compressImage.js"
Cohesion: 0.39
Nodes (7): ATTEMPTS, compressImage(), fitSize(), KEEP, MAX_BYTES, MAX_IMAGES, toBase64()

### Community 26 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `lucide-react`, `Forum.jsx`, `Guild.jsx`, `vitest`, `Races.jsx`, `MonsterDetails.jsx`, `react`, `ResourcesTab.jsx`, `TileCard.jsx`, `Panels.jsx`, `GameCanvas.jsx`, `AccountSettings.jsx`, `StatCostsTab.jsx`, `App.jsx`?**
  _High betweenness centrality (0.172) - this node is a cross-community bridge._
- **Should `lucide-react` be split into smaller, more focused modules?**
  _Cohesion score 0.05511811023622047 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `lucide-react`, `Forum.jsx`, `Guild.jsx`, `entities.js`, `Races.jsx`, `MonsterDetails.jsx`, `ResourcesTab.jsx`, `TileCard.jsx`, `MapLegend.jsx`, `package.json`, `createScene`, `GameCanvas.jsx`, `AccountSettings.jsx`, `terrain`, `StatCostsTab.jsx`, `compressImage.js`?**
  _High betweenness centrality (0.141) - this node is a cross-community bridge._
- **Should `Forum.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08874912648497554 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `lucide-react`, `Forum.jsx`, `Guild.jsx`, `entities.js`, `vitest`, `Races.jsx`, `MonsterDetails.jsx`, `ResourcesTab.jsx`, `TileCard.jsx`, `Panels.jsx`, `package.json`, `api`, `GameCanvas.jsx`, `AccountSettings.jsx`, `StatCostsTab.jsx`, `App.jsx`?**
  _High betweenness centrality (0.116) - this node is a cross-community bridge._
- **Should `Guild.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10159651669085631 - nodes in this community are weakly interconnected._
- **Should `entities.js` be split into smaller, more focused modules?**
  _Cohesion score 0.10289115646258504 - nodes in this community are weakly interconnected._