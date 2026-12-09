# Graph Report - front  (2026-12-09)

## Corpus Check
- 223 files · ~138,470 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 1122 nodes · 3920 edges · 37 communities (36 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 27 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `889d0621`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- entities.js
- SidePanel.jsx
- Guild.jsx
- Panels.jsx
- MonsterDetails.jsx
- Races.jsx
- Shop.jsx
- vitest
- creatures.js
- SpellsTab.jsx
- Login.jsx
- with
- ResourceMap.jsx
- react
- terrain.js
- PlayersTab.jsx
- Forum.jsx
- createScene
- relief.js
- ResourcesTab.jsx
- StructuresTab.jsx
- world2.js
- api
- package.json
- App.jsx
- building.js
- index.jsx
- terrain
- AccountSettings.jsx
- ScrollsTab.jsx
- PactTab.jsx
- TopBar.jsx
- StatCostsTab.jsx
- ChatDock.jsx
- compressImage.js
- AGENTS.md — ia_agent / front

## God Nodes (most connected - your core abstractions)
1. `api()` - 156 edges
2. `react` - 73 edges
3. `vitest` - 65 edges
4. `lucide-react` - 56 edges
5. `react-redux` - 48 edges
6. `Empty()` - 48 edges
7. `terrain()` - 34 edges
8. `Pick()` - 33 edges
9. `confirmDel()` - 31 edges
10. `Ad` - 31 edges

## Surprising Connections (you probably didn't know these)
- `stepInto()` --calls--> `pathEnergy()`  [EXTRACTED]
  test/lib.test.js → src/lib/energy.js
- `find()` --calls--> `terrain()`  [EXTRACTED]
  test/lib.test.js → src/lib/terrain.js
- `make()` --calls--> `person()`  [EXTRACTED]
  src/admin/HeroLook.jsx → src/three/entities.js
- `Races()` --indirect_call--> `groupDraft()`  [INFERRED]
  src/admin/Races.jsx → src/admin/building.js
- `ResourcesTab()` --indirect_call--> `groupDraft()`  [INFERRED]
  src/admin/ResourcesTab.jsx → src/admin/building.js

## Import Cycles
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (37 total, 1 thin omitted)

### Community 0 - "entities.js"
Cohesion: 0.05
Nodes (69): three, Appearance(), make(), RACE_TABS, StructureLook(), CreatureIcon(), Glyph(), L (+61 more)

### Community 1 - "SidePanel.jsx"
Cohesion: 0.06
Nodes (64): react-dom@^18, react-dom, Rarities(), newKey(), raritiesBody(), removedKeys(), REQUIRED, slug() (+56 more)

### Community 2 - "Guild.jsx"
Cohesion: 0.07
Nodes (66): Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), agoFr() (+58 more)

### Community 3 - "Panels.jsx"
Cohesion: 0.06
Nodes (56): levelXpBody(), hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, hex(), TilesTab(), ActionsPanel() (+48 more)

### Community 4 - "MonsterDetails.jsx"
Cohesion: 0.09
Nodes (48): structureRespawnBody(), structureRespawnDraft(), FIELDS, jsonOr(), jsonText(), URL_KIND, COLORS, MiniMap() (+40 more)

### Community 5 - "Races.jsx"
Cohesion: 0.08
Nodes (36): groupSummary(), COMBAT_FIELDS, COMBAT_KEYS, combatBody(), CombatXp(), rankCombatValue(), RaceRules(), RULE_KEYS (+28 more)

### Community 6 - "Shop.jsx"
Cohesion: 0.10
Nodes (30): HeroLookPick(), make(), Swatch(), Cosmetics(), draftOf(), EVENTS, ShopTab(), Slots() (+22 more)

### Community 7 - "vitest"
Cohesion: 0.11
Nodes (23): vitest, bonusesBody(), CORE_FAMILIES, Families(), familyLabel(), ITEM_SLOT_LABEL, ITEM_SLOTS, ITEM_STATS (+15 more)

### Community 8 - "creatures.js"
Cohesion: 0.30
Nodes (33): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+25 more)

### Community 9 - "SpellsTab.jsx"
Cohesion: 0.18
Nodes (26): LevelTabs(), Conditions(), ElementSpells(), SpellEffects(), useSummonables(), blank(), numOr(), SpellsTab() (+18 more)

### Community 10 - "Login.jsx"
Cohesion: 0.17
Nodes (22): Account(), RACE, raceName(), AccountSettings(), Backdrop(), CharCard(), CharManager(), RACES (+14 more)

### Community 11 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 12 - "ResourceMap.jsx"
Cohesion: 0.15
Nodes (19): KIND_COLOR, RES_COLOR, hex(), Hint(), LegendAngDem(), MapLegend(), Name(), RES2_BY_ID (+11 more)

### Community 13 - "react"
Cohesion: 0.25
Nodes (9): lucide-react, react, react-redux, KPI, PLACES, clampPage(), token, Ad (+1 more)

### Community 14 - "terrain.js"
Cohesion: 0.10
Nodes (21): CODES, FEATURES, H, ROWS, W, BURN_DAMAGE, BY_CODE, CELLS (+13 more)

### Community 15 - "PlayersTab.jsx"
Cohesion: 0.17
Nodes (21): cleanRes(), PLACE_LABEL, posLabel(), qty(), RACE_LABEL, sameRes(), STAT_GROUPS, STAT_KEYS (+13 more)

### Community 16 - "Forum.jsx"
Cohesion: 0.21
Nodes (22): asChar(), AsPicker(), Author(), Badges(), Category(), Compose(), Forum(), go() (+14 more)

### Community 17 - "createScene"
Cohesion: 0.14
Nodes (18): GameCanvas(), useRefreshMe(), coalesce(), nextDraw(), ss(), setWorld(), zoneEdges(), cloudTex() (+10 more)

### Community 18 - "relief.js"
Cohesion: 0.12
Nodes (23): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+15 more)

### Community 19 - "ResourcesTab.jsx"
Cohesion: 0.25
Nodes (20): activationSummary(), area(), cellBody(), cellLabel(), cellResource(), cellRoll(), KIND_NAME, KINDS (+12 more)

### Community 20 - "StructuresTab.jsx"
Cohesion: 0.23
Nodes (22): elementDraft(), ActivationEditor(), ActivationElements(), BuildingExtras(), BuildingSpells(), linkPending(), ResQty(), Divine() (+14 more)

### Community 21 - "world2.js"
Cohesion: 0.12
Nodes (20): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+12 more)

### Community 22 - "api"
Cohesion: 0.21
Nodes (19): RuleForms(), RulesList(), History(), mo(), NewReport(), BugStatus(), BugThread(), fmtDate() (+11 more)

### Community 23 - "package.json"
Cohesion: 0.11
Nodes (19): dependencies, lucide-react@^0.460.0, react@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies, vite@^5 (+11 more)

### Community 24 - "App.jsx"
Cohesion: 0.19
Nodes (16): Admin, App(), BugReport(), Compass(), Location(), FaithPanel(), Panel(), RankingPanel() (+8 more)

### Community 25 - "building.js"
Cohesion: 0.21
Nodes (14): activationBody(), activationsBody(), AFFECTS, buildingBody(), buildingDraft(), changedOnly(), ELEMENT_KIND, FAM_KIND (+6 more)

### Community 26 - "index.jsx"
Cohesion: 0.21
Nodes (12): Admin(), ICONS, SECTIONS, SUBS, moveKey(), orderKeys(), read(), useNavOrder() (+4 more)

### Community 27 - "terrain"
Cohesion: 0.28
Nodes (14): FLY, FLY_Y, LEVEL_H, levelAt(), levelLabel(), memo, ring(), ROCK (+6 more)

### Community 28 - "AccountSettings.jsx"
Cohesion: 0.26
Nodes (11): PasswordMeter(), usePow(), bits(), checklist(), classes(), COMMON, LEVELS, passwordOk() (+3 more)

### Community 29 - "ScrollsTab.jsx"
Cohesion: 0.23
Nodes (12): ago(), Dashboard(), recipeBody(), recipeDraft(), resLabel(), TARGET_LABEL, RACE_FR, RACES (+4 more)

### Community 30 - "PactTab.jsx"
Cohesion: 0.30
Nodes (9): blessingCost(), faithBody(), STAT_LABEL, tierBody(), tierExample(), FaithTab(), blank, FIELDS (+1 more)

### Community 31 - "TopBar.jsx"
Cohesion: 0.33
Nodes (10): Chip(), DirArrow(), DIRS, Gauge(), TopBar(), Wheel(), dotChip(), leftLabel() (+2 more)

### Community 32 - "StatCostsTab.jsx"
Cohesion: 0.44
Nodes (9): MAX_TIERS, multisOf(), newRule(), num(), preview(), ruleBody(), STAT_LABEL, upgradeCost() (+1 more)

### Community 33 - "ChatDock.jsx"
Cohesion: 0.49
Nodes (7): Chat(), ChatDock(), Mail(), ago(), CHANNELS, groupChat(), reSubject()

### Community 34 - "compressImage.js"
Cohesion: 0.39
Nodes (7): ATTEMPTS, compressImage(), fitSize(), KEEP, MAX_BYTES, MAX_IMAGES, toBase64()

### Community 35 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `SidePanel.jsx`, `Guild.jsx`, `Panels.jsx`, `MonsterDetails.jsx`, `Races.jsx`, `Shop.jsx`, `vitest`, `SpellsTab.jsx`, `Login.jsx`, `react`, `PlayersTab.jsx`, `Forum.jsx`, `createScene`, `ResourcesTab.jsx`, `StructuresTab.jsx`, `App.jsx`, `index.jsx`, `AccountSettings.jsx`, `ScrollsTab.jsx`, `PactTab.jsx`, `TopBar.jsx`, `StatCostsTab.jsx`, `ChatDock.jsx`?**
  _High betweenness centrality (0.196) - this node is a cross-community bridge._
- **Should `entities.js` be split into smaller, more focused modules?**
  _Cohesion score 0.05101807366735301 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `entities.js`, `SidePanel.jsx`, `Guild.jsx`, `Panels.jsx`, `MonsterDetails.jsx`, `Races.jsx`, `Shop.jsx`, `SpellsTab.jsx`, `ResourceMap.jsx`, `react`, `PlayersTab.jsx`, `Forum.jsx`, `createScene`, `ResourcesTab.jsx`, `package.json`, `App.jsx`, `building.js`, `index.jsx`, `terrain`, `AccountSettings.jsx`, `ScrollsTab.jsx`, `PactTab.jsx`, `TopBar.jsx`, `StatCostsTab.jsx`, `ChatDock.jsx`, `compressImage.js`?**
  _High betweenness centrality (0.133) - this node is a cross-community bridge._
- **Should `SidePanel.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05616509926854754 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `entities.js`, `SidePanel.jsx`, `Guild.jsx`, `Panels.jsx`, `MonsterDetails.jsx`, `Races.jsx`, `Shop.jsx`, `vitest`, `SpellsTab.jsx`, `Login.jsx`, `ResourceMap.jsx`, `PlayersTab.jsx`, `Forum.jsx`, `createScene`, `ResourcesTab.jsx`, `StructuresTab.jsx`, `api`, `package.json`, `App.jsx`, `index.jsx`, `AccountSettings.jsx`, `ScrollsTab.jsx`, `PactTab.jsx`, `StatCostsTab.jsx`, `ChatDock.jsx`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **Should `Guild.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06594399277326106 - nodes in this community are weakly interconnected._
- **Should `Panels.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06220095693779904 - nodes in this community are weakly interconnected._