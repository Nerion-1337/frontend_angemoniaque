# Graph Report - front  (2026-12-24)

## Corpus Check
- 237 files · ~145,363 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 1198 nodes · 4181 edges · 27 communities (26 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 33 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f3bb7a1c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- api
- ItemsTab.jsx
- MonsterDetails.jsx
- Panels.jsx
- creatures.js
- TileCard.jsx
- vitest
- TopBar.jsx
- Guild.jsx
- PlayersTab.jsx
- with
- terrain
- Shop.jsx
- terrain.js
- relief.js
- ResourcesTab.jsx
- MapLegend.jsx
- package.json
- world2.js
- lucide-react
- react
- PactTab.jsx
- StatCostsTab.jsx
- TilesTab.jsx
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
- `RuleForms()` --calls--> `api()`  [EXTRACTED]
  src/admin/EntityRules.jsx → src/lib/api.js
- `RulesList()` --calls--> `api()`  [EXTRACTED]
  src/admin/EntityRules.jsx → src/lib/api.js
- `Races()` --indirect_call--> `groupDraft()`  [INFERRED]
  src/admin/Races.jsx → src/admin/building.js

## Import Cycles
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (27 total, 1 thin omitted)

### Community 0 - "api"
Cohesion: 0.05
Nodes (84): BLANK, Categories(), CatRow(), LegalEdit(), RACES, Admin, App(), Account() (+76 more)

### Community 1 - "ItemsTab.jsx"
Cohesion: 0.05
Nodes (80): useCrud(), bonusesBody(), CORE_FAMILIES, Divine(), Families(), familyLabel(), ITEM_SLOT_LABEL, ITEM_SLOTS (+72 more)

### Community 2 - "MonsterDetails.jsx"
Cohesion: 0.06
Nodes (82): activationBody(), activationsBody(), AFFECTS, buildingBody(), buildingDraft(), changedOnly(), ELEMENT_KIND, elementDraft() (+74 more)

### Community 3 - "Panels.jsx"
Cohesion: 0.06
Nodes (81): react-dom, Capital(), capTheme(), Empty(), itemStat(), THEME, ChestGold(), useRefreshMe() (+73 more)

### Community 4 - "creatures.js"
Cohesion: 0.08
Nodes (70): three, make(), make(), makeLook(), anim(), batWing(), beastHead(), biped() (+62 more)

### Community 5 - "TileCard.jsx"
Cohesion: 0.06
Nodes (66): asChar(), AsPicker(), Author(), Badges(), Category(), Compose(), Forum(), go() (+58 more)

### Community 6 - "vitest"
Cohesion: 0.06
Nodes (44): vitest, groupSummary(), COMBAT_FIELDS, COMBAT_KEYS, combatBody(), CombatXp(), rankCombatValue(), RaceRules() (+36 more)

### Community 7 - "TopBar.jsx"
Cohesion: 0.08
Nodes (46): Appearance(), RACE_TABS, StructureLook(), CreatureIcon(), Glyph(), L, read(), stats() (+38 more)

### Community 8 - "Guild.jsx"
Cohesion: 0.10
Nodes (44): Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), agoFr() (+36 more)

### Community 9 - "PlayersTab.jsx"
Cohesion: 0.09
Nodes (37): AccountCard(), DEVICE, Logins(), when(), day(), flag(), mailState(), placeOf() (+29 more)

### Community 10 - "with"
Cohesion: 0.05
Nodes (41): cancel-in-progress, group, concurrency, environment, if, needs, runs-on, steps (+33 more)

### Community 11 - "terrain"
Cohesion: 0.11
Nodes (30): FLY, FLY_Y, LEVEL_H, levelAt(), levelLabel(), memo, ring(), ROCK (+22 more)

### Community 12 - "Shop.jsx"
Cohesion: 0.15
Nodes (26): HeroLookPick(), Swatch(), Cosmetics(), draftOf(), EVENTS, ShopTab(), Slots(), squareImage() (+18 more)

### Community 13 - "terrain.js"
Cohesion: 0.09
Nodes (24): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3 (+16 more)

### Community 14 - "relief.js"
Cohesion: 0.11
Nodes (26): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+18 more)

### Community 15 - "ResourcesTab.jsx"
Cohesion: 0.22
Nodes (22): activationSummary(), area(), cellBody(), cellLabel(), cellResource(), cellRoll(), KIND_NAME, KINDS (+14 more)

### Community 16 - "MapLegend.jsx"
Cohesion: 0.17
Nodes (19): hex(), Hint(), LegendAngDem(), MapLegend(), Name(), COLORS, pathEnergy(), water() (+11 more)

### Community 17 - "package.json"
Cohesion: 0.11
Nodes (20): dependencies, lucide-react@^0.460.0, react@^18, react-dom@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies (+12 more)

### Community 18 - "world2.js"
Cohesion: 0.13
Nodes (18): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+10 more)

### Community 19 - "lucide-react"
Cohesion: 0.16
Nodes (17): lucide-react, AgentTab(), Finding(), KINDS, REPRO(), ST_LABEL, STATUS, Themes() (+9 more)

### Community 20 - "react"
Cohesion: 0.22
Nodes (10): react, react-redux, RuleForms(), RulesList(), levelXpBody(), FACTION_FR, rulesBody(), RulesTab() (+2 more)

### Community 21 - "PactTab.jsx"
Cohesion: 0.28
Nodes (10): blessingCost(), faithBody(), STAT_LABEL, tierBody(), tierExample(), FaithTab(), blank, FIELDS (+2 more)

### Community 22 - "StatCostsTab.jsx"
Cohesion: 0.44
Nodes (9): MAX_TIERS, multisOf(), newRule(), num(), preview(), ruleBody(), STAT_LABEL, upgradeCost() (+1 more)

### Community 23 - "TilesTab.jsx"
Cohesion: 0.56
Nodes (6): hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, hex(), TilesTab()

### Community 24 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

### Community 25 - "navOrder.js"
Cohesion: 0.67
Nodes (4): moveKey(), orderKeys(), read(), useNavOrder()

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `ItemsTab.jsx`, `MonsterDetails.jsx`, `Panels.jsx`, `TileCard.jsx`, `vitest`, `TopBar.jsx`, `Guild.jsx`, `PlayersTab.jsx`, `Shop.jsx`, `ResourcesTab.jsx`, `lucide-react`, `react`, `PactTab.jsx`, `StatCostsTab.jsx`, `TilesTab.jsx`?**
  _High betweenness centrality (0.201) - this node is a cross-community bridge._
- **Should `api` be split into smaller, more focused modules?**
  _Cohesion score 0.05215123859191656 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `api`, `ItemsTab.jsx`, `MonsterDetails.jsx`, `Panels.jsx`, `creatures.js`, `TileCard.jsx`, `TopBar.jsx`, `Guild.jsx`, `PlayersTab.jsx`, `terrain`, `Shop.jsx`, `ResourcesTab.jsx`, `MapLegend.jsx`, `package.json`, `PactTab.jsx`, `StatCostsTab.jsx`, `TilesTab.jsx`, `navOrder.js`?**
  _High betweenness centrality (0.136) - this node is a cross-community bridge._
- **Should `ItemsTab.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05254378648874062 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `api`, `ItemsTab.jsx`, `MonsterDetails.jsx`, `Panels.jsx`, `TileCard.jsx`, `vitest`, `TopBar.jsx`, `Guild.jsx`, `PlayersTab.jsx`, `Shop.jsx`, `ResourcesTab.jsx`, `package.json`, `lucide-react`, `PactTab.jsx`, `StatCostsTab.jsx`, `TilesTab.jsx`, `navOrder.js`?**
  _High betweenness centrality (0.128) - this node is a cross-community bridge._
- **Should `MonsterDetails.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05862584017923824 - nodes in this community are weakly interconnected._
- **Should `Panels.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.057692307692307696 - nodes in this community are weakly interconnected._