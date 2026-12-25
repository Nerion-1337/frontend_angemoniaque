# Graph Report - front  (2026-12-25)

## Corpus Check
- 255 files · ~159,891 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 1342 nodes · 4612 edges · 41 communities (40 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 41 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3e2e3b57`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ItemsTab.jsx
- Guild.jsx
- Forum.jsx
- Races.jsx
- MonsterDetails.jsx
- StructureLook.jsx
- vitest
- Login.jsx
- sols.py
- Panels.jsx
- with
- SidePanel.jsx
- creatures.js
- PlayersTab.jsx
- scene.js
- ShopTab.jsx
- terrain.js
- relief.js
- gear.js
- react
- StructuresTab.jsx
- ResourcesTab.jsx
- MapLegend.jsx
- App.jsx
- terrain
- RulesTab.jsx
- entities.js
- world2.js
- index.jsx
- TopBar.jsx
- api
- graphics.test.js
- banc.js
- SummonGear.jsx
- AccountCard.jsx
- StatCostsTab.jsx
- hd.js
- AgentTab.jsx
- TilesTab.jsx
- AGENTS.md — ia_agent / front

## God Nodes (most connected - your core abstractions)
1. `api()` - 173 edges
2. `react` - 82 edges
3. `vitest` - 71 edges
4. `lucide-react` - 63 edges
5. `Empty()` - 52 edges
6. `react-redux` - 51 edges
7. `terrain()` - 37 edges
8. `createScene()` - 36 edges
9. `Pick()` - 34 edges
10. `App()` - 33 edges

## Surprising Connections (you probably didn't know these)
- `jeu()` --calls--> `createScene()`  [EXTRACTED]
  modeles/banc/banc.js → src/three/scene.js
- `stepInto()` --calls--> `pathEnergy()`  [EXTRACTED]
  test/lib.test.js → src/lib/energy.js
- `find()` --calls--> `terrain()`  [EXTRACTED]
  test/lib.test.js → src/lib/terrain.js
- `pret()` --calls--> `hdProgress()`  [EXTRACTED]
  modeles/banc/banc.js → src/three/hd.js
- `galerie()` --calls--> `makeEntity()`  [EXTRACTED]
  modeles/banc/banc.js → src/three/entities.js

## Import Cycles
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (41 total, 1 thin omitted)

### Community 0 - "ItemsTab.jsx"
Cohesion: 0.06
Nodes (71): useCrud(), bonusesBody(), CORE_FAMILIES, Families(), familyLabel(), ITEM_SLOT_LABEL, ITEM_SLOTS, ITEM_STATS (+63 more)

### Community 1 - "Guild.jsx"
Cohesion: 0.05
Nodes (75): FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), agoFr(), Arrows() (+67 more)

### Community 2 - "Forum.jsx"
Cohesion: 0.07
Nodes (57): BLANK, Categories(), CatRow(), LegalEdit(), RACES, Backdrop(), BugReport(), History() (+49 more)

### Community 3 - "Races.jsx"
Cohesion: 0.07
Nodes (49): activationBody(), activationsBody(), activationSummary(), AFFECTS, buildingBody(), buildingDraft(), changedOnly(), ELEMENT_KIND (+41 more)

### Community 4 - "MonsterDetails.jsx"
Cohesion: 0.09
Nodes (49): structureRespawnBody(), structureRespawnDraft(), FIELDS, jsonOr(), jsonText(), URL_KIND, AI_FIELDS, AI_MODES (+41 more)

### Community 5 - "StructureLook.jsx"
Cohesion: 0.07
Nodes (44): Appearance(), make(), RACE_TABS, StructureLook(), CreatureIcon(), Glyph(), L, Preview() (+36 more)

### Community 6 - "vitest"
Cohesion: 0.05
Nodes (37): dependencies, lucide-react@^0.460.0, react@^18, react-dom@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies (+29 more)

### Community 7 - "Login.jsx"
Cohesion: 0.09
Nodes (45): Account(), raceName(), AccountSettings(), AuthLink(), leave(), Reset(), Verify(), CharCard() (+37 more)

### Community 8 - "sols.py"
Cohesion: 0.06
Nodes (16): F(), merlons_line(), bake_parts(), blob(), export(), organic(), tube(), branch() (+8 more)

### Community 9 - "Panels.jsx"
Cohesion: 0.10
Nodes (35): levelXpBody(), Confirm(), ActionsPanel(), Bless(), blessCost(), BUILD, canToggleAir(), Craft() (+27 more)

### Community 10 - "with"
Cohesion: 0.05
Nodes (41): cancel-in-progress, group, concurrency, environment, if, needs, runs-on, steps (+33 more)

### Community 11 - "SidePanel.jsx"
Cohesion: 0.12
Nodes (32): react-dom, Capital(), capTheme(), Empty(), itemStat(), THEME, Info(), ItemFilters() (+24 more)

### Community 12 - "creatures.js"
Cohesion: 0.28
Nodes (35): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+27 more)

### Community 13 - "PlayersTab.jsx"
Cohesion: 0.15
Nodes (25): cleanRes(), PLACE_LABEL, posLabel(), qty(), sameRes(), STAT_GROUPS, STAT_KEYS, statDiff() (+17 more)

### Community 14 - "scene.js"
Cohesion: 0.13
Nodes (21): three, coalesce(), nextDraw(), waterTint(), zoneEdges(), freeTree(), withHD(), groundShader() (+13 more)

### Community 15 - "ShopTab.jsx"
Cohesion: 0.17
Nodes (23): HeroLookPick(), Swatch(), Cosmetics(), draftOf(), EVENTS, Payments(), ShopTab(), Slots() (+15 more)

### Community 16 - "terrain.js"
Cohesion: 0.09
Nodes (23): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3 (+15 more)

### Community 17 - "relief.js"
Cohesion: 0.10
Nodes (27): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+19 more)

### Community 18 - "gear.js"
Cohesion: 0.22
Nodes (24): axe(), bow(), glow(), gold(), HAND, lantern(), M(), mesh() (+16 more)

### Community 19 - "react"
Cohesion: 0.22
Nodes (13): lucide-react, react, react-redux, ago(), Dashboard(), KPI, RuleForms(), RulesList() (+5 more)

### Community 20 - "StructuresTab.jsx"
Cohesion: 0.21
Nodes (23): ActivationEditor(), ActivationElements(), BuildingExtras(), BuildingSpells(), DeathPlace(), linkPending(), ResQty(), Divine() (+15 more)

### Community 21 - "ResourcesTab.jsx"
Cohesion: 0.23
Nodes (21): area(), cellBody(), cellLabel(), cellResource(), cellRoll(), KIND_NAME, KINDS, naturalScan() (+13 more)

### Community 22 - "MapLegend.jsx"
Cohesion: 0.18
Nodes (17): hex(), Hint(), LegendAngDem(), MapLegend(), Name(), COLORS, pathEnergy(), water() (+9 more)

### Community 23 - "App.jsx"
Cohesion: 0.16
Nodes (15): Admin, App(), Compass(), GameCanvas(), HdProgress(), mapResources(), RankingPanel(), WorldPanel() (+7 more)

### Community 24 - "terrain"
Cohesion: 0.15
Nodes (21): KIND, Location(), read(), FLY, FLY_Y, LEVEL_H, levelAt(), levelLabel() (+13 more)

### Community 25 - "RulesTab.jsx"
Cohesion: 0.20
Nodes (16): Rarities(), newKey(), raritiesBody(), removedKeys(), REQUIRED, slug(), FACTION_FR, pairKey() (+8 more)

### Community 26 - "entities.js"
Cohesion: 0.20
Nodes (19): make(), makeLook(), hash(), BAT_PTS, batWing(), capital(), classic(), featherWing() (+11 more)

### Community 27 - "world2.js"
Cohesion: 0.13
Nodes (19): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+11 more)

### Community 28 - "index.jsx"
Cohesion: 0.19
Nodes (15): blessingCost(), faithBody(), STAT_LABEL, tierBody(), tierExample(), FaithTab(), Admin(), ICONS (+7 more)

### Community 29 - "TopBar.jsx"
Cohesion: 0.26
Nodes (13): read(), stats(), StatsDock(), Chip(), DirArrow(), DIRS, Gauge(), Wheel() (+5 more)

### Community 30 - "api"
Cohesion: 0.26
Nodes (15): useRefreshMe(), GuildModal(), NoGuild(), Pres(), Modal(), buy(), CosmeticPicker(), rankNo() (+7 more)

### Community 31 - "graphics.test.js"
Cohesion: 0.28
Nodes (10): ICON, GFX, gfx(), GFX_EVENT, hdFile(), setGfx(), sub(), useGfx() (+2 more)

### Community 32 - "banc.js"
Cohesion: 0.23
Nodes (11): el, galerie(), jeu(), pret(), stop(), buildCreature(), creature(), label() (+3 more)

### Community 33 - "SummonGear.jsx"
Cohesion: 0.29
Nodes (10): LEADERS, RankUp(), SLOTS, fmtLock(), line(), SummonGear(), LABEL, SummonUpgrades() (+2 more)

### Community 34 - "AccountCard.jsx"
Cohesion: 0.41
Nodes (9): AccountCard(), DEVICE, Logins(), when(), day(), flag(), mailState(), placeOf() (+1 more)

### Community 35 - "StatCostsTab.jsx"
Cohesion: 0.44
Nodes (9): MAX_TIERS, multisOf(), newRule(), num(), preview(), ruleBody(), STAT_LABEL, upgradeCost() (+1 more)

### Community 36 - "hd.js"
Cohesion: 0.22
Nodes (7): ANIM, loadHD(), pending, progress(), ready, draco, loader

### Community 37 - "AgentTab.jsx"
Cohesion: 0.33
Nodes (8): AgentTab(), Finding(), KINDS, REPRO(), ST_LABEL, STATUS, Themes(), SubTabs()

### Community 38 - "TilesTab.jsx"
Cohesion: 0.57
Nodes (6): hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, hex(), TilesTab()

### Community 39 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `ItemsTab.jsx`, `Guild.jsx`, `Forum.jsx`, `Races.jsx`, `MonsterDetails.jsx`, `vitest`, `Login.jsx`, `Panels.jsx`, `SidePanel.jsx`, `PlayersTab.jsx`, `ShopTab.jsx`, `react`, `StructuresTab.jsx`, `ResourcesTab.jsx`, `App.jsx`, `RulesTab.jsx`, `index.jsx`, `TopBar.jsx`, `SummonGear.jsx`, `AccountCard.jsx`, `StatCostsTab.jsx`, `AgentTab.jsx`, `TilesTab.jsx`?**
  _High betweenness centrality (0.177) - this node is a cross-community bridge._
- **Should `ItemsTab.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05845464725643897 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `ItemsTab.jsx`, `Guild.jsx`, `Forum.jsx`, `Races.jsx`, `MonsterDetails.jsx`, `StructureLook.jsx`, `Login.jsx`, `Panels.jsx`, `PlayersTab.jsx`, `scene.js`, `ShopTab.jsx`, `react`, `ResourcesTab.jsx`, `MapLegend.jsx`, `App.jsx`, `terrain`, `RulesTab.jsx`, `entities.js`, `index.jsx`, `TopBar.jsx`, `graphics.test.js`, `banc.js`, `AccountCard.jsx`, `StatCostsTab.jsx`?**
  _High betweenness centrality (0.135) - this node is a cross-community bridge._
- **Should `Guild.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05467856325783574 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `ItemsTab.jsx`, `Guild.jsx`, `Forum.jsx`, `Races.jsx`, `MonsterDetails.jsx`, `StructureLook.jsx`, `vitest`, `Login.jsx`, `Panels.jsx`, `SidePanel.jsx`, `PlayersTab.jsx`, `ShopTab.jsx`, `StructuresTab.jsx`, `ResourcesTab.jsx`, `App.jsx`, `terrain`, `RulesTab.jsx`, `index.jsx`, `TopBar.jsx`, `api`, `graphics.test.js`, `banc.js`, `SummonGear.jsx`, `AccountCard.jsx`, `StatCostsTab.jsx`, `AgentTab.jsx`, `TilesTab.jsx`?**
  _High betweenness centrality (0.098) - this node is a cross-community bridge._
- **Should `Forum.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06692242114236999 - nodes in this community are weakly interconnected._
- **Should `Races.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06672519754170325 - nodes in this community are weakly interconnected._