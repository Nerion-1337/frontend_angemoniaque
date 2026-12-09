# Graph Report - front  (2026-12-09)

## Corpus Check
- 219 files · ~137,457 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 1111 nodes · 3861 edges · 35 communities (34 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 27 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7a9a025a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Panels.jsx
- MonsterDetails.jsx
- Guild.jsx
- vitest
- App.jsx
- TileCard.jsx
- terrain
- creatures.js
- Login.jsx
- Empty
- react
- terrain.js
- with
- Races.jsx
- relief.js
- ResourcesTab.jsx
- api
- entities.js
- world2.js
- package.json
- CreatureIcon.jsx
- StructureLook.jsx
- MapLegend.jsx
- Shop.jsx
- HeroLook.jsx
- PactTab.jsx
- structures.js
- RankReq.jsx
- Rarities.jsx
- StatCostsTab.jsx
- compressImage.js
- XpRank.jsx
- AGENTS.md — ia_agent / front
- navOrder.js

## God Nodes (most connected - your core abstractions)
1. `api()` - 154 edges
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
- `make()` --calls--> `person()`  [EXTRACTED]
  src/admin/HeroLook.jsx → src/three/entities.js
- `Races()` --indirect_call--> `groupDraft()`  [INFERRED]
  src/admin/Races.jsx → src/admin/building.js
- `Races()` --indirect_call--> `groupSummary()`  [INFERRED]
  src/admin/Races.jsx → src/admin/building.js

## Import Cycles
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (35 total, 1 thin omitted)

### Community 0 - "Panels.jsx"
Cohesion: 0.05
Nodes (92): react-dom, Account(), RACE, raceName(), BugReport(), mo(), NewReport(), Capital() (+84 more)

### Community 1 - "MonsterDetails.jsx"
Cohesion: 0.06
Nodes (78): activationBody(), activationsBody(), activationSummary(), AFFECTS, buildingBody(), buildingDraft(), changedOnly(), ELEMENT_KIND (+70 more)

### Community 2 - "Guild.jsx"
Cohesion: 0.06
Nodes (70): Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), agoFr() (+62 more)

### Community 3 - "vitest"
Cohesion: 0.06
Nodes (53): vitest, bonusesBody(), CORE_FAMILIES, Families(), familyLabel(), ITEM_SLOT_LABEL, ITEM_SLOTS, ITEM_STATS (+45 more)

### Community 4 - "App.jsx"
Cohesion: 0.07
Nodes (58): Admin, App(), History(), BugStatus(), BugThread(), fmtDate(), Img(), Chat() (+50 more)

### Community 5 - "TileCard.jsx"
Cohesion: 0.07
Nodes (38): hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, SCOPE, StructureModal(), cache, cellCost() (+30 more)

### Community 6 - "terrain"
Cohesion: 0.12
Nodes (27): FLY, FLY_Y, LEVEL_H, levelAt(), memo, ring(), ROCK, SKY (+19 more)

### Community 7 - "creatures.js"
Cohesion: 0.28
Nodes (35): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+27 more)

### Community 8 - "Login.jsx"
Cohesion: 0.15
Nodes (25): AccountSettings(), Backdrop(), AdminLink(), GameLinks(), Logout(), CharSelect(), GIcon(), GoogleLogin() (+17 more)

### Community 9 - "Empty"
Cohesion: 0.17
Nodes (25): Pick(), cleanRes(), PLACE_LABEL, posLabel(), qty(), RACE_LABEL, sameRes(), STAT_GROUPS (+17 more)

### Community 10 - "react"
Cohesion: 0.17
Nodes (21): lucide-react, react, ago(), Dashboard(), KPI, Admin(), ICONS, SECTIONS (+13 more)

### Community 11 - "terrain.js"
Cohesion: 0.09
Nodes (23): CODES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3, BURN_DAMAGE (+15 more)

### Community 12 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 13 - "Races.jsx"
Cohesion: 0.18
Nodes (18): COMBAT_FIELDS, COMBAT_KEYS, combatBody(), CombatXp(), rankCombatValue(), RaceRules(), RULE_KEYS, rulesBody() (+10 more)

### Community 14 - "relief.js"
Cohesion: 0.11
Nodes (26): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+18 more)

### Community 15 - "ResourcesTab.jsx"
Cohesion: 0.23
Nodes (21): area(), cellBody(), cellLabel(), cellResource(), cellRoll(), KIND_NAME, KINDS, naturalScan() (+13 more)

### Community 16 - "api"
Cohesion: 0.18
Nodes (20): react-redux, Divine(), RuleForms(), RulesList(), Cosmetics(), draftOf(), EVENTS, ShopTab() (+12 more)

### Community 17 - "entities.js"
Cohesion: 0.19
Nodes (21): three, make(), makeLook(), buildCreature(), BAT_PTS, batWing(), building(), capital() (+13 more)

### Community 18 - "world2.js"
Cohesion: 0.12
Nodes (20): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+12 more)

### Community 19 - "package.json"
Cohesion: 0.11
Nodes (20): dependencies, lucide-react@^0.460.0, react@^18, react-dom@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies (+12 more)

### Community 20 - "CreatureIcon.jsx"
Cohesion: 0.20
Nodes (15): Appearance(), Glyph(), L, CREATURE, CREATURES, designFor(), habitatOf(), HABITATS (+7 more)

### Community 21 - "StructureLook.jsx"
Cohesion: 0.23
Nodes (16): RACE_TABS, StructureLook(), SGlyph(), StructureIcon(), FACTORY_GROUPS, FAMILIES, KIND_MODEL, LEGACY (+8 more)

### Community 22 - "MapLegend.jsx"
Cohesion: 0.20
Nodes (14): hex(), Hint(), LegendAngDem(), MapLegend(), Name(), COLORS, FEATURES, RES2_BY_ID (+6 more)

### Community 23 - "Shop.jsx"
Cohesion: 0.19
Nodes (15): CharCard(), CharManager(), RACES, Preview(), buy(), BuySlot(), CosmeticPicker(), rankNo() (+7 more)

### Community 24 - "HeroLook.jsx"
Cohesion: 0.25
Nodes (9): HeroLookPick(), make(), Swatch(), BODIES, HERO_LOOKS, hex(), LOOK_BY_KEY, lookFor() (+1 more)

### Community 25 - "PactTab.jsx"
Cohesion: 0.30
Nodes (9): blessingCost(), faithBody(), STAT_LABEL, tierBody(), tierExample(), FaithTab(), blank, FIELDS (+1 more)

### Community 26 - "structures.js"
Cohesion: 0.18
Nodes (8): buildStructure(), crenels(), FAM, gable(), hallRoof(), kit(), MACHINE, TH

### Community 27 - "RankReq.jsx"
Cohesion: 0.31
Nodes (9): condBody(), condDraft(), condSummary(), MODES, Path(), RankReq(), reqBody(), reqDraft() (+1 more)

### Community 28 - "Rarities.jsx"
Cohesion: 0.32
Nodes (9): Rarities(), newKey(), raritiesBody(), removedKeys(), REQUIRED, slug(), FACTION_FR, rulesBody() (+1 more)

### Community 29 - "StatCostsTab.jsx"
Cohesion: 0.44
Nodes (9): MAX_TIERS, multisOf(), newRule(), num(), preview(), ruleBody(), STAT_LABEL, upgradeCost() (+1 more)

### Community 30 - "compressImage.js"
Cohesion: 0.39
Nodes (7): ATTEMPTS, compressImage(), fitSize(), KEEP, MAX_BYTES, MAX_IMAGES, toBase64()

### Community 31 - "XpRank.jsx"
Cohesion: 0.61
Nodes (5): diffLabel(), rankPercent(), rowsOf(), tableOf(), XpRank()

### Community 32 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

### Community 33 - "navOrder.js"
Cohesion: 0.67
Nodes (4): moveKey(), orderKeys(), read(), useNavOrder()

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `Panels.jsx`, `MonsterDetails.jsx`, `Guild.jsx`, `vitest`, `App.jsx`, `TileCard.jsx`, `Login.jsx`, `Empty`, `react`, `Races.jsx`, `ResourcesTab.jsx`, `Shop.jsx`, `PactTab.jsx`, `RankReq.jsx`, `Rarities.jsx`, `StatCostsTab.jsx`, `XpRank.jsx`?**
  _High betweenness centrality (0.193) - this node is a cross-community bridge._
- **Should `Panels.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05069260241674035 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Panels.jsx`, `MonsterDetails.jsx`, `Guild.jsx`, `vitest`, `App.jsx`, `TileCard.jsx`, `Login.jsx`, `Empty`, `Races.jsx`, `ResourcesTab.jsx`, `api`, `package.json`, `CreatureIcon.jsx`, `StructureLook.jsx`, `Shop.jsx`, `HeroLook.jsx`, `PactTab.jsx`, `RankReq.jsx`, `Rarities.jsx`, `StatCostsTab.jsx`, `XpRank.jsx`, `navOrder.js`?**
  _High betweenness centrality (0.124) - this node is a cross-community bridge._
- **Should `MonsterDetails.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05701662108142226 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `Panels.jsx`, `MonsterDetails.jsx`, `Guild.jsx`, `App.jsx`, `TileCard.jsx`, `terrain`, `Login.jsx`, `Empty`, `react`, `Races.jsx`, `ResourcesTab.jsx`, `entities.js`, `package.json`, `CreatureIcon.jsx`, `StructureLook.jsx`, `MapLegend.jsx`, `HeroLook.jsx`, `PactTab.jsx`, `RankReq.jsx`, `StatCostsTab.jsx`, `compressImage.js`, `XpRank.jsx`, `navOrder.js`?**
  _High betweenness centrality (0.122) - this node is a cross-community bridge._
- **Should `Guild.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.057631257631257635 - nodes in this community are weakly interconnected._
- **Should `vitest` be split into smaller, more focused modules?**
  _Cohesion score 0.05664556962025316 - nodes in this community are weakly interconnected._