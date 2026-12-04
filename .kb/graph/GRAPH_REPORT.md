# Graph Report - front  (2026-12-04)

## Corpus Check
- 197 files · ~126,984 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 1016 nodes · 3470 edges · 31 communities (30 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 27 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `01ac9bb3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Panels.jsx
- entities.js
- Forum.jsx
- Guild.jsx
- vitest
- TileCard.jsx
- Races.jsx
- ResourcesTab.jsx
- MonsterDetails.jsx
- creatures.js
- PlayersTab.jsx
- terrain.js
- with
- Login.jsx
- index.jsx
- relief.js
- StructuresTab.jsx
- package.json
- react
- MapLegend.jsx
- world2.js
- ui.jsx
- api
- Ranking.jsx
- createScene
- terrain
- Rarities.jsx
- StatCostsTab.jsx
- ChatDock.jsx
- AGENTS.md — ia_agent / front

## God Nodes (most connected - your core abstractions)
1. `api()` - 139 edges
2. `react` - 66 edges
3. `vitest` - 57 edges
4. `lucide-react` - 50 edges
5. `Empty()` - 46 edges
6. `react-redux` - 43 edges
7. `terrain()` - 34 edges
8. `Pick()` - 33 edges
9. `confirmDel()` - 29 edges
10. `Ad` - 28 edges

## Surprising Connections (you probably didn't know these)
- `stepInto()` --calls--> `pathEnergy()`  [EXTRACTED]
  test/lib.test.js → src/lib/energy.js
- `find()` --calls--> `terrain()`  [EXTRACTED]
  test/lib.test.js → src/lib/terrain.js
- `RuleForms()` --calls--> `api()`  [EXTRACTED]
  src/admin/EntityRules.jsx → src/lib/api.js
- `RulesList()` --calls--> `api()`  [EXTRACTED]
  src/admin/EntityRules.jsx → src/lib/api.js
- `Races()` --indirect_call--> `groupDraft()`  [INFERRED]
  src/admin/Races.jsx → src/admin/building.js

## Import Cycles
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (31 total, 1 thin omitted)

### Community 0 - "Panels.jsx"
Cohesion: 0.05
Nodes (91): react-dom, Admin, App(), Account(), RACE, raceName(), BugReport(), Capital() (+83 more)

### Community 1 - "entities.js"
Cohesion: 0.06
Nodes (63): three, Appearance(), Preview(), make(), RACE_TABS, StructureLook(), CreatureIcon(), Glyph() (+55 more)

### Community 2 - "Forum.jsx"
Cohesion: 0.08
Nodes (49): History(), mo(), NewReport(), BugStatus(), BugThread(), fmtDate(), Img(), Author() (+41 more)

### Community 3 - "Guild.jsx"
Cohesion: 0.09
Nodes (42): FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), Arrows(), AV (+34 more)

### Community 4 - "vitest"
Cohesion: 0.08
Nodes (38): vitest, bonusesBody(), CORE_FAMILIES, familyLabel(), ITEM_SLOT_LABEL, ITEM_SLOTS, ITEM_STATS, itemBody() (+30 more)

### Community 5 - "TileCard.jsx"
Cohesion: 0.08
Nodes (36): hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, hex(), TilesTab(), SCOPE, StructureModal() (+28 more)

### Community 6 - "Races.jsx"
Cohesion: 0.09
Nodes (35): COMBAT_FIELDS, COMBAT_KEYS, combatBody(), CombatXp(), rankCombatValue(), RaceRules(), RULE_KEYS, rulesBody() (+27 more)

### Community 7 - "ResourcesTab.jsx"
Cohesion: 0.11
Nodes (37): activationBody(), activationsBody(), activationSummary(), AFFECTS, buildingBody(), buildingDraft(), changedOnly(), ELEMENT_KIND (+29 more)

### Community 8 - "MonsterDetails.jsx"
Cohesion: 0.15
Nodes (30): structureRespawnBody(), structureRespawnDraft(), jsonText(), capLabel(), capsToMaxCaps(), EMPTY(), equipLabel(), InstXp() (+22 more)

### Community 9 - "creatures.js"
Cohesion: 0.28
Nodes (35): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+27 more)

### Community 10 - "PlayersTab.jsx"
Cohesion: 0.14
Nodes (24): cleanRes(), PLACE_LABEL, posLabel(), qty(), sameRes(), STAT_GROUPS, STAT_KEYS, statDiff() (+16 more)

### Community 11 - "terrain.js"
Cohesion: 0.09
Nodes (24): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3 (+16 more)

### Community 12 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 13 - "Login.jsx"
Cohesion: 0.17
Nodes (20): AccountSettings(), Backdrop(), GIcon(), GoogleLogin(), HomeLinks(), LatestNews(), Login(), Logo() (+12 more)

### Community 14 - "index.jsx"
Cohesion: 0.17
Nodes (17): blessingCost(), faithBody(), STAT_LABEL, tierBody(), tierExample(), FaithTab(), Admin(), ICONS (+9 more)

### Community 15 - "relief.js"
Cohesion: 0.12
Nodes (23): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+15 more)

### Community 16 - "StructuresTab.jsx"
Cohesion: 0.16
Nodes (17): FIELDS, jsonOr(), URL_KIND, RuleForms(), RulesList(), COLORS, MiniMap(), blank() (+9 more)

### Community 17 - "package.json"
Cohesion: 0.11
Nodes (20): dependencies, lucide-react@^0.460.0, react@^18, react-dom@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies (+12 more)

### Community 18 - "react"
Cohesion: 0.25
Nodes (13): lucide-react, react, react-redux, ActivationElements(), BuildingExtras(), BuildingSpells(), ResQty(), Pick() (+5 more)

### Community 19 - "MapLegend.jsx"
Cohesion: 0.19
Nodes (15): hex(), Hint(), LegendAngDem(), MapLegend(), Name(), RES2_BY_ID, RESOURCES2, SIDES (+7 more)

### Community 20 - "world2.js"
Cohesion: 0.13
Nodes (18): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+10 more)

### Community 21 - "ui.jsx"
Cohesion: 0.21
Nodes (14): ago(), Dashboard(), KPI, RACE_LABEL, recipeBody(), recipeDraft(), resLabel(), TARGET_LABEL (+6 more)

### Community 22 - "api"
Cohesion: 0.26
Nodes (16): Divine(), Families(), blank, ItemsTab(), USABLE_KINDS, USABLE_LABEL, usableBadge(), ShopFields() (+8 more)

### Community 23 - "Ranking.jsx"
Cohesion: 0.21
Nodes (16): Badge(), GuildName(), GuildView(), RACE_FR, Avatar(), EMPTY, FilterRow(), PlayerCard() (+8 more)

### Community 24 - "createScene"
Cohesion: 0.15
Nodes (16): coalesce(), nextDraw(), ss(), lerpHex(), waterTint(), cloudTex(), createScene(), animMotes() (+8 more)

### Community 25 - "terrain"
Cohesion: 0.28
Nodes (14): FLY, FLY_Y, LEVEL_H, levelAt(), levelLabel(), memo, ring(), ROCK (+6 more)

### Community 26 - "Rarities.jsx"
Cohesion: 0.28
Nodes (11): Rarities(), newKey(), raritiesBody(), removedKeys(), REQUIRED, slug(), applyRarities(), loadRarities() (+3 more)

### Community 27 - "StatCostsTab.jsx"
Cohesion: 0.44
Nodes (9): MAX_TIERS, multisOf(), newRule(), num(), preview(), ruleBody(), STAT_LABEL, upgradeCost() (+1 more)

### Community 28 - "ChatDock.jsx"
Cohesion: 0.49
Nodes (7): Chat(), ChatDock(), Mail(), ago(), CHANNELS, groupChat(), reSubject()

### Community 29 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `Panels.jsx`, `Forum.jsx`, `Guild.jsx`, `vitest`, `TileCard.jsx`, `Races.jsx`, `ResourcesTab.jsx`, `MonsterDetails.jsx`, `PlayersTab.jsx`, `Login.jsx`, `index.jsx`, `StructuresTab.jsx`, `react`, `ui.jsx`, `Ranking.jsx`, `Rarities.jsx`, `StatCostsTab.jsx`, `ChatDock.jsx`?**
  _High betweenness centrality (0.167) - this node is a cross-community bridge._
- **Should `Panels.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05308924485125858 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `Panels.jsx`, `entities.js`, `Forum.jsx`, `Guild.jsx`, `TileCard.jsx`, `Races.jsx`, `ResourcesTab.jsx`, `MonsterDetails.jsx`, `PlayersTab.jsx`, `Login.jsx`, `index.jsx`, `StructuresTab.jsx`, `package.json`, `MapLegend.jsx`, `ui.jsx`, `Ranking.jsx`, `createScene`, `terrain`, `Rarities.jsx`, `StatCostsTab.jsx`, `ChatDock.jsx`?**
  _High betweenness centrality (0.126) - this node is a cross-community bridge._
- **Should `entities.js` be split into smaller, more focused modules?**
  _Cohesion score 0.05690834473324213 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Panels.jsx`, `entities.js`, `Forum.jsx`, `Guild.jsx`, `vitest`, `TileCard.jsx`, `Races.jsx`, `ResourcesTab.jsx`, `MonsterDetails.jsx`, `PlayersTab.jsx`, `Login.jsx`, `index.jsx`, `StructuresTab.jsx`, `package.json`, `ui.jsx`, `api`, `Ranking.jsx`, `Rarities.jsx`, `StatCostsTab.jsx`, `ChatDock.jsx`?**
  _High betweenness centrality (0.118) - this node is a cross-community bridge._
- **Should `Forum.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08007013442431327 - nodes in this community are weakly interconnected._
- **Should `Guild.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08959899749373433 - nodes in this community are weakly interconnected._