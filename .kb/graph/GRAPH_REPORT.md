# Graph Report - front  (2026-12-04)

## Corpus Check
- 197 files · ~125,581 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 1005 nodes · 3423 edges · 33 communities (30 shown, 3 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 27 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8f0566c4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- api
- Panels.jsx
- creatures.js
- react
- TileCard.jsx
- StructureLook.jsx
- MonsterDetails.jsx
- terrain
- terrain.js
- Races.jsx
- with
- vitest
- relief.js
- StructuresTab.jsx
- Rarities.jsx
- index.jsx
- SpellFx.jsx
- ResourcesTab.jsx
- PlayersTab.jsx
- package.json
- Ranking.jsx
- MapLegend.jsx
- world2.js
- ChatDock.jsx
- building.js
- RankReq.jsx
- StatCostsTab.jsx
- admin.js
- ScrollsTab.jsx
- AGENTS.md — ia_agent / front
- entityFields.js
- adminEffects.test.js

## God Nodes (most connected - your core abstractions)
1. `api()` - 138 edges
2. `react` - 66 edges
3. `vitest` - 57 edges
4. `lucide-react` - 50 edges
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
- `Races()` --indirect_call--> `groupDraft()`  [INFERRED]
  src/admin/Races.jsx → src/admin/building.js
- `ResourcesTab()` --indirect_call--> `groupDraft()`  [INFERRED]
  src/admin/ResourcesTab.jsx → src/admin/building.js
- `scan()` --calls--> `levelAt()`  [EXTRACTED]
  test/levels.test.js → src/lib/levels.js

## Import Cycles
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (33 total, 3 thin omitted)

### Community 0 - "api"
Cohesion: 0.05
Nodes (88): lucide-react, URL_KIND, RuleForms(), RulesList(), Admin, App(), AccountSettings(), Backdrop() (+80 more)

### Community 1 - "Panels.jsx"
Cohesion: 0.06
Nodes (82): react-dom, react-redux, Account(), RACE, raceName(), Capital(), capTheme(), Empty() (+74 more)

### Community 2 - "creatures.js"
Cohesion: 0.09
Nodes (65): three, make(), hash(), anim(), batWing(), beastHead(), biped(), bird() (+57 more)

### Community 3 - "react"
Cohesion: 0.08
Nodes (48): react, diffLabel(), rankPercent(), rowsOf(), tableOf(), XpRank(), Confirm(), FmtBar() (+40 more)

### Community 4 - "TileCard.jsx"
Cohesion: 0.08
Nodes (37): hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, hex(), TilesTab(), SCOPE, StructureModal() (+29 more)

### Community 5 - "StructureLook.jsx"
Cohesion: 0.11
Nodes (33): Appearance(), Preview(), RACE_TABS, StructureLook(), CreatureIcon(), Glyph(), L, SGlyph() (+25 more)

### Community 6 - "MonsterDetails.jsx"
Cohesion: 0.14
Nodes (31): structureRespawnBody(), structureRespawnDraft(), COLORS, MiniMap(), capLabel(), capsToMaxCaps(), EMPTY(), equipLabel() (+23 more)

### Community 7 - "terrain"
Cohesion: 0.12
Nodes (28): mapResources(), FLY, FLY_Y, LEVEL_H, levelAt(), levelLabel(), memo, ring() (+20 more)

### Community 8 - "terrain.js"
Cohesion: 0.09
Nodes (24): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3 (+16 more)

### Community 9 - "Races.jsx"
Cohesion: 0.17
Nodes (19): groupSummary(), ActivationEditor(), COMBAT_FIELDS, COMBAT_KEYS, combatBody(), CombatXp(), rankCombatValue(), RaceRules() (+11 more)

### Community 10 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 11 - "vitest"
Cohesion: 0.16
Nodes (17): vitest, bonusesBody(), CORE_FAMILIES, Families(), familyLabel(), ITEM_SLOT_LABEL, ITEM_SLOTS, ITEM_STATS (+9 more)

### Community 12 - "relief.js"
Cohesion: 0.11
Nodes (26): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+18 more)

### Community 13 - "StructuresTab.jsx"
Cohesion: 0.19
Nodes (24): AFFECTS, ELEMENT_KIND, elementDraft(), isTypeRow(), ActivationElements(), BuildingExtras(), BuildingSpells(), ResQty() (+16 more)

### Community 14 - "Rarities.jsx"
Cohesion: 0.16
Nodes (17): Rarities(), newKey(), raritiesBody(), removedKeys(), REQUIRED, slug(), FACTION_FR, rulesBody() (+9 more)

### Community 15 - "index.jsx"
Cohesion: 0.15
Nodes (19): blessingCost(), faithBody(), STAT_LABEL, tierBody(), tierExample(), FaithTab(), Admin(), ICONS (+11 more)

### Community 16 - "SpellFx.jsx"
Cohesion: 0.18
Nodes (20): USABLE_KINDS, USABLE_LABEL, usableBadge(), ElementSpells(), SpellEffects(), useSummonables(), blank, SpellsTab() (+12 more)

### Community 17 - "ResourcesTab.jsx"
Cohesion: 0.23
Nodes (20): activationSummary(), area(), cellResource(), cellRoll(), KIND_NAME, KINDS, naturalScan(), newShare() (+12 more)

### Community 18 - "PlayersTab.jsx"
Cohesion: 0.18
Nodes (20): cleanRes(), PLACE_LABEL, posLabel(), qty(), sameRes(), STAT_GROUPS, STAT_KEYS, statDiff() (+12 more)

### Community 19 - "package.json"
Cohesion: 0.11
Nodes (20): dependencies, lucide-react@^0.460.0, react@^18, react-dom@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies (+12 more)

### Community 20 - "Ranking.jsx"
Cohesion: 0.20
Nodes (17): Badge(), GuildName(), GuildView(), RACE_FR, Avatar(), EMPTY, FilterRow(), PlayerCard() (+9 more)

### Community 21 - "MapLegend.jsx"
Cohesion: 0.20
Nodes (14): hex(), Hint(), LegendAngDem(), MapLegend(), Name(), RES2_BY_ID, RESOURCES2, SIDES (+6 more)

### Community 22 - "world2.js"
Cohesion: 0.13
Nodes (18): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+10 more)

### Community 23 - "ChatDock.jsx"
Cohesion: 0.21
Nodes (8): Chat(), ChatDock(), Mail(), ago(), CHANNELS, groupChat(), reSubject(), walk()

### Community 24 - "building.js"
Cohesion: 0.27
Nodes (11): activationBody(), activationsBody(), buildingBody(), buildingDraft(), changedOnly(), FAM_KIND, groupDraft(), same() (+3 more)

### Community 25 - "RankReq.jsx"
Cohesion: 0.31
Nodes (9): condBody(), condDraft(), condSummary(), MODES, Path(), RankReq(), reqBody(), reqDraft() (+1 more)

### Community 26 - "StatCostsTab.jsx"
Cohesion: 0.44
Nodes (9): MAX_TIERS, multisOf(), newRule(), num(), preview(), ruleBody(), STAT_LABEL, upgradeCost() (+1 more)

### Community 27 - "admin.js"
Cohesion: 0.33
Nodes (7): ago(), Dashboard(), KPI, matches(), norm(), Ad, admin

### Community 28 - "ScrollsTab.jsx"
Cohesion: 0.50
Nodes (5): recipeBody(), recipeDraft(), resLabel(), TARGET_LABEL, ScrollsTab()

### Community 29 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `Panels.jsx`, `react`, `TileCard.jsx`, `MonsterDetails.jsx`, `Races.jsx`, `vitest`, `StructuresTab.jsx`, `Rarities.jsx`, `index.jsx`, `SpellFx.jsx`, `ResourcesTab.jsx`, `PlayersTab.jsx`, `Ranking.jsx`, `ChatDock.jsx`, `RankReq.jsx`, `StatCostsTab.jsx`, `admin.js`, `ScrollsTab.jsx`?**
  _High betweenness centrality (0.170) - this node is a cross-community bridge._
- **Should `api` be split into smaller, more focused modules?**
  _Cohesion score 0.05107902499611861 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `api`, `Panels.jsx`, `creatures.js`, `react`, `TileCard.jsx`, `StructureLook.jsx`, `MonsterDetails.jsx`, `terrain`, `Races.jsx`, `Rarities.jsx`, `index.jsx`, `SpellFx.jsx`, `ResourcesTab.jsx`, `PlayersTab.jsx`, `package.json`, `Ranking.jsx`, `MapLegend.jsx`, `ChatDock.jsx`, `building.js`, `RankReq.jsx`, `StatCostsTab.jsx`, `admin.js`, `ScrollsTab.jsx`, `entityFields.js`, `adminEffects.test.js`?**
  _High betweenness centrality (0.126) - this node is a cross-community bridge._
- **Should `Panels.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05558728345707215 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `api`, `Panels.jsx`, `TileCard.jsx`, `StructureLook.jsx`, `MonsterDetails.jsx`, `Races.jsx`, `vitest`, `StructuresTab.jsx`, `Rarities.jsx`, `index.jsx`, `SpellFx.jsx`, `ResourcesTab.jsx`, `PlayersTab.jsx`, `package.json`, `Ranking.jsx`, `ChatDock.jsx`, `RankReq.jsx`, `StatCostsTab.jsx`, `admin.js`, `ScrollsTab.jsx`?**
  _High betweenness centrality (0.119) - this node is a cross-community bridge._
- **Should `creatures.js` be split into smaller, more focused modules?**
  _Cohesion score 0.09017543859649123 - nodes in this community are weakly interconnected._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.08448540706605223 - nodes in this community are weakly interconnected._