# Graph Report - front  (2026-12-09)

## Corpus Check
- 218 files · ~137,086 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 1108 nodes · 3839 edges · 34 communities (33 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 27 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a82f1f22`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- entities.js
- SidePanel.jsx
- index.jsx
- Guild.jsx
- vitest
- MonsterDetails.jsx
- react-redux
- Shop.jsx
- PlayersTab.jsx
- creatures.js
- Forum.jsx
- terrain.js
- Panels.jsx
- with
- TileCard.jsx
- StructuresTab.jsx
- api
- SpellsTab.jsx
- createScene
- MapLegend.jsx
- relief.js
- Login.jsx
- world2.js
- BugReport.jsx
- api.js
- terrain
- react
- Account.jsx
- ScrollsTab.jsx
- ChatDock.jsx
- StructureModal.jsx
- compressImage.js
- AGENTS.md — ia_agent / front

## God Nodes (most connected - your core abstractions)
1. `api()` - 152 edges
2. `react` - 72 edges
3. `vitest` - 64 edges
4. `lucide-react` - 56 edges
5. `Empty()` - 48 edges
6. `react-redux` - 47 edges
7. `terrain()` - 34 edges
8. `Pick()` - 33 edges
9. `confirmDel()` - 31 edges
10. `Ad` - 30 edges

## Surprising Connections (you probably didn't know these)
- `find()` --calls--> `terrain()`  [EXTRACTED]
  test/lib.test.js → src/lib/terrain.js
- `stepInto()` --calls--> `pathEnergy()`  [EXTRACTED]
  test/lib.test.js → src/lib/energy.js
- `RuleForms()` --calls--> `api()`  [EXTRACTED]
  src/admin/EntityRules.jsx → src/lib/api.js
- `RulesList()` --calls--> `api()`  [EXTRACTED]
  src/admin/EntityRules.jsx → src/lib/api.js
- `make()` --calls--> `person()`  [EXTRACTED]
  src/admin/HeroLook.jsx → src/three/entities.js

## Import Cycles
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (34 total, 1 thin omitted)

### Community 0 - "entities.js"
Cohesion: 0.05
Nodes (65): three, Appearance(), make(), RACE_TABS, StructureLook(), CreatureIcon(), Glyph(), L (+57 more)

### Community 1 - "SidePanel.jsx"
Cohesion: 0.05
Nodes (67): react-dom@^18, react-dom, ITEM_SLOTS, Rarities(), newKey(), raritiesBody(), removedKeys(), REQUIRED (+59 more)

### Community 2 - "index.jsx"
Cohesion: 0.06
Nodes (60): activationSummary(), area(), cellBody(), cellLabel(), cellResource(), cellRoll(), KIND_NAME, KINDS (+52 more)

### Community 3 - "Guild.jsx"
Cohesion: 0.07
Nodes (63): Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), agoFr() (+55 more)

### Community 4 - "vitest"
Cohesion: 0.06
Nodes (47): vitest, activationBody(), activationsBody(), AFFECTS, buildingBody(), ELEMENT_KIND, FAM_KIND, groupDraft() (+39 more)

### Community 5 - "MonsterDetails.jsx"
Cohesion: 0.09
Nodes (47): structureRespawnBody(), structureRespawnDraft(), FIELDS, jsonOr(), URL_KIND, RuleForms(), RulesList(), AI_FIELDS (+39 more)

### Community 6 - "react-redux"
Cohesion: 0.08
Nodes (33): dependencies, lucide-react@^0.460.0, react@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies, vite@^5 (+25 more)

### Community 7 - "Shop.jsx"
Cohesion: 0.12
Nodes (29): HeroLookPick(), make(), Swatch(), Cosmetics(), draftOf(), EVENTS, ShopTab(), Slots() (+21 more)

### Community 8 - "PlayersTab.jsx"
Cohesion: 0.14
Nodes (25): cleanRes(), PLACE_LABEL, posLabel(), qty(), sameRes(), STAT_GROUPS, STAT_KEYS, statDiff() (+17 more)

### Community 9 - "creatures.js"
Cohesion: 0.30
Nodes (33): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+25 more)

### Community 10 - "Forum.jsx"
Cohesion: 0.16
Nodes (28): asChar(), AsPicker(), Author(), Badges(), Category(), Compose(), Forum(), go() (+20 more)

### Community 11 - "terrain.js"
Cohesion: 0.09
Nodes (24): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3 (+16 more)

### Community 12 - "Panels.jsx"
Cohesion: 0.14
Nodes (25): Admin, App(), Compass(), Location(), ActionsPanel(), Bless(), blessCost(), BUILD (+17 more)

### Community 13 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 14 - "TileCard.jsx"
Cohesion: 0.13
Nodes (19): cache, cellCost(), divCost(), Entity(), HEALTH, KIND, TileCard(), TileInfo() (+11 more)

### Community 15 - "StructuresTab.jsx"
Cohesion: 0.19
Nodes (23): buildingDraft(), changedOnly(), elementDraft(), isTypeRow(), slotTierPrices(), structKind(), ActivationElements(), BuildingExtras() (+15 more)

### Community 16 - "api"
Cohesion: 0.19
Nodes (21): bonusesBody(), CORE_FAMILIES, Divine(), Families(), familyLabel(), ITEM_SLOT_LABEL, ITEM_STATS, itemBody() (+13 more)

### Community 17 - "SpellsTab.jsx"
Cohesion: 0.21
Nodes (22): SpellEffects(), blank(), numOr(), SpellsTab(), AFFECTS_LABEL, capBody(), capLabel(), condBody() (+14 more)

### Community 18 - "createScene"
Cohesion: 0.13
Nodes (19): Backdrop(), GameCanvas(), useRefreshMe(), coalesce(), nextDraw(), ss(), setWorld(), zoneEdges() (+11 more)

### Community 19 - "MapLegend.jsx"
Cohesion: 0.17
Nodes (18): hex(), Hint(), LegendAngDem(), MapLegend(), Name(), COLORS, pathEnergy(), water() (+10 more)

### Community 20 - "relief.js"
Cohesion: 0.12
Nodes (23): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+15 more)

### Community 21 - "Login.jsx"
Cohesion: 0.21
Nodes (18): AccountSettings(), GIcon(), GoogleLogin(), HomeLinks(), LatestNews(), Login(), Logo(), PasswordMeter() (+10 more)

### Community 22 - "world2.js"
Cohesion: 0.12
Nodes (20): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+12 more)

### Community 23 - "BugReport.jsx"
Cohesion: 0.21
Nodes (17): BugReport(), History(), mo(), NewReport(), BugStatus(), BugThread(), fmtDate(), Img() (+9 more)

### Community 24 - "api.js"
Cohesion: 0.19
Nodes (11): setToken(), token, postAuth(), applyRaceColors(), loadRaceColors(), raceCss(), rgb(), A (+3 more)

### Community 25 - "terrain"
Cohesion: 0.28
Nodes (14): FLY, FLY_Y, LEVEL_H, levelAt(), levelLabel(), memo, ring(), ROCK (+6 more)

### Community 26 - "react"
Cohesion: 0.25
Nodes (10): lucide-react, react, ago(), Dashboard(), KPI, RACE_LABEL, matches(), norm() (+2 more)

### Community 27 - "Account.jsx"
Cohesion: 0.37
Nodes (10): Account(), RACE, raceName(), CharManager(), AdminLink(), GameLinks(), Logout(), CharSelect() (+2 more)

### Community 28 - "ScrollsTab.jsx"
Cohesion: 0.36
Nodes (7): recipeBody(), recipeDraft(), resLabel(), TARGET_LABEL, RACE_FR, RACES, ScrollsTab()

### Community 29 - "ChatDock.jsx"
Cohesion: 0.49
Nodes (7): Chat(), ChatDock(), Mail(), ago(), CHANNELS, groupChat(), reSubject()

### Community 30 - "StructureModal.jsx"
Cohesion: 0.42
Nodes (6): SCOPE, StructureModal(), activeLine(), doorLines(), REALM_FR, fmtWait()

### Community 31 - "compressImage.js"
Cohesion: 0.39
Nodes (7): ATTEMPTS, compressImage(), fitSize(), KEEP, MAX_BYTES, MAX_IMAGES, toBase64()

### Community 32 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `SidePanel.jsx`, `index.jsx`, `Guild.jsx`, `vitest`, `MonsterDetails.jsx`, `react-redux`, `Shop.jsx`, `PlayersTab.jsx`, `Forum.jsx`, `Panels.jsx`, `TileCard.jsx`, `StructuresTab.jsx`, `SpellsTab.jsx`, `createScene`, `Login.jsx`, `BugReport.jsx`, `api.js`, `react`, `Account.jsx`, `ScrollsTab.jsx`, `ChatDock.jsx`, `StructureModal.jsx`?**
  _High betweenness centrality (0.202) - this node is a cross-community bridge._
- **Should `entities.js` be split into smaller, more focused modules?**
  _Cohesion score 0.054136874361593465 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `entities.js`, `SidePanel.jsx`, `index.jsx`, `Guild.jsx`, `vitest`, `MonsterDetails.jsx`, `react-redux`, `Shop.jsx`, `PlayersTab.jsx`, `Forum.jsx`, `Panels.jsx`, `TileCard.jsx`, `StructuresTab.jsx`, `api`, `SpellsTab.jsx`, `createScene`, `Login.jsx`, `BugReport.jsx`, `Account.jsx`, `ScrollsTab.jsx`, `ChatDock.jsx`, `StructureModal.jsx`?**
  _High betweenness centrality (0.120) - this node is a cross-community bridge._
- **Should `SidePanel.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05479818230419674 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `entities.js`, `SidePanel.jsx`, `index.jsx`, `Guild.jsx`, `MonsterDetails.jsx`, `react-redux`, `Shop.jsx`, `PlayersTab.jsx`, `Forum.jsx`, `TileCard.jsx`, `StructuresTab.jsx`, `api`, `SpellsTab.jsx`, `createScene`, `MapLegend.jsx`, `Login.jsx`, `api.js`, `terrain`, `ScrollsTab.jsx`, `ChatDock.jsx`, `StructureModal.jsx`, `compressImage.js`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **Should `index.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06397016637980493 - nodes in this community are weakly interconnected._
- **Should `Guild.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06815968841285297 - nodes in this community are weakly interconnected._