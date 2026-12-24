# Graph Report - front  (2026-12-24)

## Corpus Check
- 238 files · ~146,792 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 1221 nodes · 4255 edges · 37 communities (36 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 33 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `91b6ac31`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Guild.jsx
- entities.js
- Panels.jsx
- ItemsTab.jsx
- StructuresTab.jsx
- lucide-react
- MonsterDetails.jsx
- vitest
- with
- TopBar.jsx
- creatures.js
- Forum.jsx
- MapLegend.jsx
- gear.js
- terrain.js
- api
- App.jsx
- relief.js
- react-redux
- createScene
- Login.jsx
- AuthLink.jsx
- world2.js
- terrain
- rarities.js
- BugReport.jsx
- PactTab.jsx
- StatCostsTab.jsx
- index.jsx
- ChatDock.jsx
- Tutorial.jsx
- AgentTab.jsx
- TilesTab.jsx
- compressImage.js
- AGENTS.md — ia_agent / front
- navOrder.js

## God Nodes (most connected - your core abstractions)
1. `api()` - 168 edges
2. `react` - 80 edges
3. `vitest` - 69 edges
4. `lucide-react` - 61 edges
5. `Empty()` - 51 edges
6. `react-redux` - 50 edges
7. `Pick()` - 34 edges
8. `terrain()` - 34 edges
9. `App()` - 32 edges
10. `MonsterDetails()` - 31 edges

## Surprising Connections (you probably didn't know these)
- `find()` --calls--> `terrain()`  [EXTRACTED]
  test/lib.test.js → src/lib/terrain.js
- `stepInto()` --calls--> `pathEnergy()`  [EXTRACTED]
  test/lib.test.js → src/lib/energy.js
- `ResourcesTab()` --indirect_call--> `groupDraft()`  [INFERRED]
  src/admin/ResourcesTab.jsx → src/admin/building.js
- `scan()` --calls--> `levelAt()`  [EXTRACTED]
  test/levels.test.js → src/lib/levels.js
- `scan()` --calls--> `terrain()`  [EXTRACTED]
  test/levels.test.js → src/lib/terrain.js

## Import Cycles
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (37 total, 1 thin omitted)

### Community 0 - "Guild.jsx"
Cohesion: 0.05
Nodes (81): Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), agoFr() (+73 more)

### Community 1 - "entities.js"
Cohesion: 0.05
Nodes (74): three, HeroLookPick(), make(), Swatch(), Cosmetics(), draftOf(), EVENTS, ShopTab() (+66 more)

### Community 2 - "Panels.jsx"
Cohesion: 0.06
Nodes (74): Capital(), capTheme(), Empty(), itemStat(), THEME, ChestGold(), useRefreshMe(), Info() (+66 more)

### Community 3 - "ItemsTab.jsx"
Cohesion: 0.06
Nodes (68): useCrud(), bonusesBody(), CORE_FAMILIES, Divine(), Families(), familyLabel(), ITEM_SLOT_LABEL, ITEM_SLOTS (+60 more)

### Community 4 - "StructuresTab.jsx"
Cohesion: 0.07
Nodes (60): activationBody(), activationsBody(), AFFECTS, buildingBody(), buildingDraft(), changedOnly(), ELEMENT_KIND, elementDraft() (+52 more)

### Community 5 - "lucide-react"
Cohesion: 0.07
Nodes (54): lucide-react, AccountCard(), DEVICE, Logins(), when(), day(), flag(), mailState() (+46 more)

### Community 6 - "MonsterDetails.jsx"
Cohesion: 0.09
Nodes (47): structureRespawnBody(), structureRespawnDraft(), COLORS, MiniMap(), AI_FIELDS, AI_MODES, AI_TYPE, aiBody() (+39 more)

### Community 7 - "vitest"
Cohesion: 0.10
Nodes (26): vitest, activationSummary(), area(), cellBody(), cellLabel(), cellResource(), cellRoll(), KIND_NAME (+18 more)

### Community 8 - "with"
Cohesion: 0.05
Nodes (41): cancel-in-progress, group, concurrency, environment, if, needs, runs-on, steps (+33 more)

### Community 9 - "TopBar.jsx"
Cohesion: 0.13
Nodes (29): Appearance(), CreatureIcon(), Glyph(), L, read(), stats(), StatsDock(), Chip() (+21 more)

### Community 10 - "creatures.js"
Cohesion: 0.28
Nodes (35): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+27 more)

### Community 11 - "Forum.jsx"
Cohesion: 0.16
Nodes (28): asChar(), AsPicker(), Author(), Badges(), Category(), Compose(), Forum(), go() (+20 more)

### Community 12 - "MapLegend.jsx"
Cohesion: 0.14
Nodes (23): hex(), Hint(), LegendAngDem(), MapLegend(), Name(), COLORS, pathEnergy(), water() (+15 more)

### Community 13 - "gear.js"
Cohesion: 0.20
Nodes (25): axe(), bow(), GEAR, glow(), gold(), HAND, lantern(), M() (+17 more)

### Community 14 - "terrain.js"
Cohesion: 0.10
Nodes (21): CODES, FEATURES, H, ROWS, W, BURN_DAMAGE, BY_CODE, CELLS (+13 more)

### Community 15 - "api"
Cohesion: 0.15
Nodes (19): react, URL_KIND, RuleForms(), RulesList(), BLANK, Categories(), CatRow(), LegalEdit() (+11 more)

### Community 16 - "App.jsx"
Cohesion: 0.16
Nodes (15): Admin, App(), raceName(), Compass(), GameCanvas(), FaithPanel(), Panel(), RankingPanel() (+7 more)

### Community 17 - "relief.js"
Cohesion: 0.12
Nodes (23): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+15 more)

### Community 18 - "react-redux"
Cohesion: 0.11
Nodes (22): dependencies, lucide-react@^0.460.0, react@^18, react-dom@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies (+14 more)

### Community 19 - "createScene"
Cohesion: 0.12
Nodes (18): coalesce(), nextDraw(), ss(), lerpHex(), waterTint(), zoneEdges(), cloudTex(), createScene() (+10 more)

### Community 20 - "Login.jsx"
Cohesion: 0.21
Nodes (18): Account(), Backdrop(), CharManager(), AdminLink(), GameLinks(), Logout(), CharSelect(), GIcon() (+10 more)

### Community 21 - "AuthLink.jsx"
Cohesion: 0.21
Nodes (15): AccountSettings(), AuthLink(), leave(), Reset(), Verify(), PasswordMeter(), bits(), checklist() (+7 more)

### Community 22 - "world2.js"
Cohesion: 0.13
Nodes (18): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+10 more)

### Community 23 - "terrain"
Cohesion: 0.28
Nodes (14): FLY, FLY_Y, LEVEL_H, levelAt(), levelLabel(), memo, ring(), ROCK (+6 more)

### Community 24 - "rarities.js"
Cohesion: 0.28
Nodes (11): Rarities(), newKey(), raritiesBody(), removedKeys(), REQUIRED, slug(), applyRarities(), loadRarities() (+3 more)

### Community 25 - "BugReport.jsx"
Cohesion: 0.29
Nodes (13): BugReport(), History(), mo(), NewReport(), BugStatus(), BugThread(), fmtDate(), Img() (+5 more)

### Community 26 - "PactTab.jsx"
Cohesion: 0.30
Nodes (9): blessingCost(), faithBody(), STAT_LABEL, tierBody(), tierExample(), FaithTab(), blank, FIELDS (+1 more)

### Community 27 - "StatCostsTab.jsx"
Cohesion: 0.44
Nodes (9): MAX_TIERS, multisOf(), newRule(), num(), preview(), ruleBody(), STAT_LABEL, upgradeCost() (+1 more)

### Community 28 - "index.jsx"
Cohesion: 0.29
Nodes (8): Admin(), ICONS, SECTIONS, SUBS, FACTION_FR, rulesBody(), RulesTab(), Toast()

### Community 29 - "ChatDock.jsx"
Cohesion: 0.49
Nodes (7): Chat(), ChatDock(), Mail(), ago(), CHANNELS, groupChat(), reSubject()

### Community 30 - "Tutorial.jsx"
Cohesion: 0.42
Nodes (7): ICONS, project(), spotRect(), Tutorial(), capitalOf(), cardPos(), STEPS

### Community 31 - "AgentTab.jsx"
Cohesion: 0.33
Nodes (8): AgentTab(), Finding(), KINDS, REPRO(), ST_LABEL, STATUS, Themes(), SubTabs()

### Community 32 - "TilesTab.jsx"
Cohesion: 0.56
Nodes (6): hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, hex(), TilesTab()

### Community 33 - "compressImage.js"
Cohesion: 0.39
Nodes (7): ATTEMPTS, compressImage(), fitSize(), KEEP, MAX_BYTES, MAX_IMAGES, toBase64()

### Community 34 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

### Community 35 - "navOrder.js"
Cohesion: 0.67
Nodes (4): moveKey(), orderKeys(), read(), useNavOrder()

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `Guild.jsx`, `entities.js`, `Panels.jsx`, `ItemsTab.jsx`, `StructuresTab.jsx`, `lucide-react`, `MonsterDetails.jsx`, `vitest`, `TopBar.jsx`, `Forum.jsx`, `App.jsx`, `Login.jsx`, `AuthLink.jsx`, `rarities.js`, `BugReport.jsx`, `PactTab.jsx`, `StatCostsTab.jsx`, `index.jsx`, `ChatDock.jsx`, `AgentTab.jsx`, `TilesTab.jsx`?**
  _High betweenness centrality (0.197) - this node is a cross-community bridge._
- **Should `Guild.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05386138613861386 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `Guild.jsx`, `entities.js`, `Panels.jsx`, `ItemsTab.jsx`, `StructuresTab.jsx`, `lucide-react`, `MonsterDetails.jsx`, `TopBar.jsx`, `Forum.jsx`, `MapLegend.jsx`, `App.jsx`, `react-redux`, `createScene`, `AuthLink.jsx`, `terrain`, `rarities.js`, `PactTab.jsx`, `StatCostsTab.jsx`, `ChatDock.jsx`, `Tutorial.jsx`, `TilesTab.jsx`, `compressImage.js`, `navOrder.js`?**
  _High betweenness centrality (0.137) - this node is a cross-community bridge._
- **Should `entities.js` be split into smaller, more focused modules?**
  _Cohesion score 0.050284031138228484 - nodes in this community are weakly interconnected._
- **Why does `react` connect `api` to `Guild.jsx`, `entities.js`, `Panels.jsx`, `ItemsTab.jsx`, `StructuresTab.jsx`, `lucide-react`, `MonsterDetails.jsx`, `vitest`, `TopBar.jsx`, `Forum.jsx`, `App.jsx`, `react-redux`, `Login.jsx`, `AuthLink.jsx`, `rarities.js`, `BugReport.jsx`, `PactTab.jsx`, `StatCostsTab.jsx`, `index.jsx`, `ChatDock.jsx`, `Tutorial.jsx`, `AgentTab.jsx`, `TilesTab.jsx`, `navOrder.js`?**
  _High betweenness centrality (0.129) - this node is a cross-community bridge._
- **Should `Panels.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.058419243986254296 - nodes in this community are weakly interconnected._
- **Should `ItemsTab.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06091825307950728 - nodes in this community are weakly interconnected._