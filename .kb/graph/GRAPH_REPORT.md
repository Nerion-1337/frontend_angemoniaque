# Graph Report - front  (2026-12-04)

## Corpus Check
- 199 files · ~127,425 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 1020 nodes · 3480 edges · 31 communities (30 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 27 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8b37dcd6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Panels.jsx
- entities.js
- TileCard.jsx
- ResourcesTab.jsx
- Guild.jsx
- vitest
- Forum.jsx
- api
- SpellsTab.jsx
- Races
- MonsterDetails.jsx
- creatures.js
- terrain.js
- with
- Login.jsx
- Ranking.jsx
- relief.js
- StructuresTab.jsx
- package.json
- PlayersTab.jsx
- MapLegend.jsx
- world2.js
- ui.jsx
- createScene
- ItemsTab.jsx
- Rarities.jsx
- terrain
- StatCostsTab.jsx
- compressImage.js
- AGENTS.md — ia_agent / front

## God Nodes (most connected - your core abstractions)
1. `api()` - 139 edges
2. `react` - 66 edges
3. `vitest` - 58 edges
4. `lucide-react` - 50 edges
5. `Empty()` - 46 edges
6. `react-redux` - 43 edges
7. `terrain()` - 34 edges
8. `Pick()` - 33 edges
9. `confirmDel()` - 29 edges
10. `Ad` - 28 edges

## Surprising Connections (you probably didn't know these)
- `find()` --calls--> `terrain()`  [EXTRACTED]
  test/lib.test.js → src/lib/terrain.js
- `stepInto()` --calls--> `pathEnergy()`  [EXTRACTED]
  test/lib.test.js → src/lib/energy.js
- `Races()` --indirect_call--> `groupDraft()`  [INFERRED]
  src/admin/Races.jsx → src/admin/building.js
- `Races()` --indirect_call--> `groupSummary()`  [INFERRED]
  src/admin/Races.jsx → src/admin/building.js
- `LegalEdit()` --calls--> `api()`  [EXTRACTED]
  src/components/ForumMod.jsx → src/lib/api.js

## Import Cycles
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (31 total, 1 thin omitted)

### Community 0 - "Panels.jsx"
Cohesion: 0.05
Nodes (95): react-dom, Admin, App(), Account(), RACE, raceName(), BugReport(), mo() (+87 more)

### Community 1 - "entities.js"
Cohesion: 0.06
Nodes (63): three, Appearance(), Preview(), make(), RACE_TABS, StructureLook(), CreatureIcon(), Glyph() (+55 more)

### Community 2 - "TileCard.jsx"
Cohesion: 0.08
Nodes (37): activationsBody(), elementDraft(), hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, hex(), TilesTab() (+29 more)

### Community 3 - "ResourcesTab.jsx"
Cohesion: 0.10
Nodes (38): activationBody(), activationSummary(), AFFECTS, buildingBody(), buildingDraft(), changedOnly(), ELEMENT_KIND, FAM_KIND (+30 more)

### Community 4 - "Guild.jsx"
Cohesion: 0.11
Nodes (40): Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), Arrows() (+32 more)

### Community 5 - "vitest"
Cohesion: 0.08
Nodes (25): vitest, moveKey(), orderKeys(), read(), useNavOrder(), cleanRes(), qty(), sameRes() (+17 more)

### Community 6 - "Forum.jsx"
Cohesion: 0.10
Nodes (40): History(), BugStatus(), BugThread(), fmtDate(), Img(), Author(), Badges(), Category() (+32 more)

### Community 7 - "api"
Cohesion: 0.15
Nodes (28): lucide-react, react, react-redux, CombatXp(), RuleForms(), RulesList(), blessingCost(), faithBody() (+20 more)

### Community 8 - "SpellsTab.jsx"
Cohesion: 0.11
Nodes (32): bonusesBody(), CORE_FAMILIES, familyLabel(), ITEM_SLOT_LABEL, ITEM_SLOTS, ITEM_STATS, itemBody(), NUM (+24 more)

### Community 9 - "Races"
Cohesion: 0.09
Nodes (28): COMBAT_FIELDS, COMBAT_KEYS, combatBody(), rankCombatValue(), RaceRules(), RULE_KEYS, rulesBody(), rulesDraft() (+20 more)

### Community 10 - "MonsterDetails.jsx"
Cohesion: 0.15
Nodes (30): FIELDS, jsonOr(), URL_KIND, capLabel(), capsToMaxCaps(), EMPTY(), equipLabel(), InstXp() (+22 more)

### Community 11 - "creatures.js"
Cohesion: 0.28
Nodes (35): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+27 more)

### Community 12 - "terrain.js"
Cohesion: 0.09
Nodes (24): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3 (+16 more)

### Community 13 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 14 - "Login.jsx"
Cohesion: 0.17
Nodes (20): AccountSettings(), Backdrop(), GIcon(), GoogleLogin(), HomeLinks(), LatestNews(), Login(), Logo() (+12 more)

### Community 15 - "Ranking.jsx"
Cohesion: 0.15
Nodes (21): Badge(), GuildName(), GuildView(), RACE_FR, Avatar(), EMPTY, FilterRow(), PlayerCard() (+13 more)

### Community 16 - "relief.js"
Cohesion: 0.12
Nodes (23): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+15 more)

### Community 17 - "StructuresTab.jsx"
Cohesion: 0.21
Nodes (21): ActivationEditor(), ActivationElements(), BuildingExtras(), BuildingSpells(), ResQty(), jsonText(), COLORS, MiniMap() (+13 more)

### Community 18 - "package.json"
Cohesion: 0.11
Nodes (20): dependencies, lucide-react@^0.460.0, react@^18, react-dom@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies (+12 more)

### Community 19 - "PlayersTab.jsx"
Cohesion: 0.17
Nodes (16): PLACE_LABEL, posLabel(), RACE_LABEL, statDiff(), Accounts(), Characters(), PlayerSheet(), PlayersTab() (+8 more)

### Community 20 - "MapLegend.jsx"
Cohesion: 0.21
Nodes (14): hex(), Hint(), LegendAngDem(), MapLegend(), Name(), RES2_BY_ID, RESOURCES2, SIDES (+6 more)

### Community 21 - "world2.js"
Cohesion: 0.13
Nodes (18): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+10 more)

### Community 22 - "ui.jsx"
Cohesion: 0.21
Nodes (13): ago(), Dashboard(), KPI, recipeBody(), recipeDraft(), resLabel(), TARGET_LABEL, RACE_FR (+5 more)

### Community 23 - "createScene"
Cohesion: 0.15
Nodes (16): coalesce(), nextDraw(), ss(), lerpHex(), waterTint(), cloudTex(), createScene(), animMotes() (+8 more)

### Community 24 - "ItemsTab.jsx"
Cohesion: 0.24
Nodes (15): Divine(), Families(), blank, ItemsTab(), USABLE_KINDS, USABLE_LABEL, usableBadge(), ShopFields() (+7 more)

### Community 25 - "Rarities.jsx"
Cohesion: 0.28
Nodes (11): Rarities(), newKey(), raritiesBody(), removedKeys(), REQUIRED, slug(), applyRarities(), loadRarities() (+3 more)

### Community 26 - "terrain"
Cohesion: 0.30
Nodes (13): FLY, FLY_Y, LEVEL_H, levelAt(), memo, ring(), ROCK, SKY (+5 more)

### Community 27 - "StatCostsTab.jsx"
Cohesion: 0.44
Nodes (9): MAX_TIERS, multisOf(), newRule(), num(), preview(), ruleBody(), STAT_LABEL, upgradeCost() (+1 more)

### Community 28 - "compressImage.js"
Cohesion: 0.39
Nodes (7): ATTEMPTS, compressImage(), fitSize(), KEEP, MAX_BYTES, MAX_IMAGES, toBase64()

### Community 29 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `Panels.jsx`, `TileCard.jsx`, `ResourcesTab.jsx`, `Guild.jsx`, `vitest`, `Forum.jsx`, `SpellsTab.jsx`, `Races`, `MonsterDetails.jsx`, `Login.jsx`, `Ranking.jsx`, `StructuresTab.jsx`, `PlayersTab.jsx`, `ui.jsx`, `ItemsTab.jsx`, `Rarities.jsx`, `StatCostsTab.jsx`?**
  _High betweenness centrality (0.166) - this node is a cross-community bridge._
- **Should `Panels.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05112044817927171 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `Panels.jsx`, `entities.js`, `TileCard.jsx`, `ResourcesTab.jsx`, `Guild.jsx`, `Forum.jsx`, `api`, `SpellsTab.jsx`, `Races`, `MonsterDetails.jsx`, `Login.jsx`, `Ranking.jsx`, `package.json`, `MapLegend.jsx`, `ui.jsx`, `createScene`, `Rarities.jsx`, `terrain`, `StatCostsTab.jsx`, `compressImage.js`?**
  _High betweenness centrality (0.128) - this node is a cross-community bridge._
- **Should `entities.js` be split into smaller, more focused modules?**
  _Cohesion score 0.05690834473324213 - nodes in this community are weakly interconnected._
- **Why does `react` connect `api` to `Panels.jsx`, `entities.js`, `TileCard.jsx`, `ResourcesTab.jsx`, `Guild.jsx`, `vitest`, `Forum.jsx`, `SpellsTab.jsx`, `Races`, `MonsterDetails.jsx`, `Login.jsx`, `Ranking.jsx`, `StructuresTab.jsx`, `package.json`, `PlayersTab.jsx`, `ui.jsx`, `ItemsTab.jsx`, `Rarities.jsx`, `StatCostsTab.jsx`?**
  _High betweenness centrality (0.121) - this node is a cross-community bridge._
- **Should `TileCard.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08392156862745098 - nodes in this community are weakly interconnected._
- **Should `ResourcesTab.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10040816326530612 - nodes in this community are weakly interconnected._