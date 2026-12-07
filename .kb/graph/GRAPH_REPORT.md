# Graph Report - front  (2026-12-07)

## Corpus Check
- 216 files · ~135,932 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 1098 nodes · 3798 edges · 37 communities (35 shown, 2 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 27 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f75b3e10`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- vitest
- entities.js
- Guild.jsx
- Forum.jsx
- TileCard.jsx
- StructuresTab.jsx
- MonsterDetails.jsx
- react
- Shop.jsx
- terrain
- creatures.js
- Login.jsx
- Empty
- SidePanel.jsx
- Races.jsx
- App.jsx
- with
- ResourceMap.jsx
- relief.js
- terrain.js
- api
- Capital.jsx
- ResourcesTab.jsx
- world2.js
- package.json
- ChatDock.jsx
- TilesTab.jsx
- TopBar.jsx
- rarities.js
- RankReq.jsx
- Modal
- StatCostsTab.jsx
- compressImage.js
- XpRank.jsx
- AGENTS.md — ia_agent / front
- ChestGold.jsx

## God Nodes (most connected - your core abstractions)
1. `api()` - 151 edges
2. `react` - 71 edges
3. `vitest` - 63 edges
4. `lucide-react` - 55 edges
5. `Empty()` - 48 edges
6. `react-redux` - 46 edges
7. `terrain()` - 34 edges
8. `Pick()` - 33 edges
9. `confirmDel()` - 31 edges
10. `Ad` - 30 edges

## Surprising Connections (you probably didn't know these)
- `stepInto()` --calls--> `pathEnergy()`  [EXTRACTED]
  test/lib.test.js → src/lib/energy.js
- `find()` --calls--> `terrain()`  [EXTRACTED]
  test/lib.test.js → src/lib/terrain.js
- `make()` --calls--> `person()`  [EXTRACTED]
  src/admin/HeroLook.jsx → src/three/entities.js
- `Races()` --indirect_call--> `groupDraft()`  [INFERRED]
  src/admin/Races.jsx → src/admin/building.js
- `Races()` --indirect_call--> `groupSummary()`  [INFERRED]
  src/admin/Races.jsx → src/admin/building.js

## Import Cycles
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (37 total, 2 thin omitted)

### Community 0 - "vitest"
Cohesion: 0.05
Nodes (70): vitest, ago(), Dashboard(), bonusesBody(), CORE_FAMILIES, Families(), familyLabel(), ITEM_SLOT_LABEL (+62 more)

### Community 1 - "entities.js"
Cohesion: 0.06
Nodes (62): three, Appearance(), make(), RACE_TABS, StructureLook(), CreatureIcon(), Glyph(), L (+54 more)

### Community 2 - "Guild.jsx"
Cohesion: 0.10
Nodes (43): Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), agoFr() (+35 more)

### Community 3 - "Forum.jsx"
Cohesion: 0.10
Nodes (43): History(), BugStatus(), BugThread(), fmtDate(), Img(), asChar(), AsPicker(), Author() (+35 more)

### Community 4 - "TileCard.jsx"
Cohesion: 0.10
Nodes (38): Badge(), GuildName(), GuildView(), RACE_FR, avatarUrl(), Identity(), RankBadge(), Avatar() (+30 more)

### Community 5 - "StructuresTab.jsx"
Cohesion: 0.12
Nodes (36): activationBody(), activationsBody(), activationSummary(), AFFECTS, buildingBody(), buildingDraft(), changedOnly(), ELEMENT_KIND (+28 more)

### Community 6 - "MonsterDetails.jsx"
Cohesion: 0.11
Nodes (34): AI_FIELDS, AI_TYPE, aiBody(), aiTypeValue(), MAX, MIN, MonsterAi(), ATTACK_MODES (+26 more)

### Community 7 - "react"
Cohesion: 0.14
Nodes (23): lucide-react, react, react-redux, KPI, Divine(), URL_KIND, blessingCost(), faithBody() (+15 more)

### Community 8 - "Shop.jsx"
Cohesion: 0.12
Nodes (31): HeroLookPick(), make(), Swatch(), Cosmetics(), draftOf(), EVENTS, ShopTab(), Slots() (+23 more)

### Community 9 - "terrain"
Cohesion: 0.12
Nodes (27): FLY, FLY_Y, LEVEL_H, levelAt(), levelLabel(), memo, ring(), ROCK (+19 more)

### Community 10 - "creatures.js"
Cohesion: 0.28
Nodes (35): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+27 more)

### Community 11 - "Login.jsx"
Cohesion: 0.15
Nodes (25): AccountSettings(), Backdrop(), AdminLink(), GameLinks(), Logout(), CharSelect(), GIcon(), GoogleLogin() (+17 more)

### Community 12 - "Empty"
Cohesion: 0.15
Nodes (26): cleanRes(), PLACE_LABEL, posLabel(), qty(), RACE_LABEL, sameRes(), STAT_GROUPS, STAT_KEYS (+18 more)

### Community 13 - "SidePanel.jsx"
Cohesion: 0.13
Nodes (29): react-dom, Info(), rarClass(), Rarity(), BONUS_LABEL, condText(), DLABEL, FILTERS (+21 more)

### Community 14 - "Races.jsx"
Cohesion: 0.15
Nodes (21): COMBAT_FIELDS, COMBAT_KEYS, combatBody(), CombatXp(), rankCombatValue(), FIELDS, jsonOr(), jsonText() (+13 more)

### Community 15 - "App.jsx"
Cohesion: 0.14
Nodes (19): Admin, App(), Account(), RACE, raceName(), Compass(), GameCanvas(), useRefreshMe() (+11 more)

### Community 16 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 17 - "ResourceMap.jsx"
Cohesion: 0.15
Nodes (19): KIND_COLOR, RES_COLOR, hex(), Hint(), LegendAngDem(), MapLegend(), Name(), RES2_BY_ID (+11 more)

### Community 18 - "relief.js"
Cohesion: 0.11
Nodes (26): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+18 more)

### Community 19 - "terrain.js"
Cohesion: 0.10
Nodes (21): CODES, FEATURES, H, ROWS, W, BURN_DAMAGE, BY_CODE, CELLS (+13 more)

### Community 20 - "api"
Cohesion: 0.15
Nodes (23): RuleForms(), RulesList(), ActionsPanel(), Bless(), blessCost(), BUILD, Craft(), FaithPanel() (+15 more)

### Community 21 - "Capital.jsx"
Cohesion: 0.17
Nodes (19): BugReport(), mo(), NewReport(), Capital(), capTheme(), Empty(), itemStat(), THEME (+11 more)

### Community 22 - "ResourcesTab.jsx"
Cohesion: 0.27
Nodes (19): area(), cellBody(), cellLabel(), cellResource(), cellRoll(), KIND_NAME, KINDS, naturalScan() (+11 more)

### Community 23 - "world2.js"
Cohesion: 0.12
Nodes (20): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+12 more)

### Community 24 - "package.json"
Cohesion: 0.11
Nodes (20): dependencies, lucide-react@^0.460.0, react@^18, react-dom@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies (+12 more)

### Community 25 - "ChatDock.jsx"
Cohesion: 0.18
Nodes (9): Chat(), ChatDock(), Mail(), ago(), CHANNELS, groupChat(), reSubject(), html (+1 more)

### Community 26 - "TilesTab.jsx"
Cohesion: 0.26
Nodes (12): hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, hex(), TilesTab(), COLORS, pathEnergy() (+4 more)

### Community 27 - "TopBar.jsx"
Cohesion: 0.27
Nodes (11): Chip(), DirArrow(), DIRS, Gauge(), TopBar(), Wheel(), dotChip(), leftLabel() (+3 more)

### Community 28 - "rarities.js"
Cohesion: 0.30
Nodes (10): Rarities(), newKey(), raritiesBody(), removedKeys(), REQUIRED, slug(), applyRarities(), loadRarities() (+2 more)

### Community 29 - "RankReq.jsx"
Cohesion: 0.31
Nodes (9): condBody(), condDraft(), condSummary(), MODES, Path(), RankReq(), reqBody(), reqDraft() (+1 more)

### Community 30 - "Modal"
Cohesion: 0.33
Nodes (7): Modal(), SCOPE, StructureModal(), activeLine(), doorLines(), REALM_FR, fmtWait()

### Community 31 - "StatCostsTab.jsx"
Cohesion: 0.44
Nodes (9): MAX_TIERS, multisOf(), newRule(), num(), preview(), ruleBody(), STAT_LABEL, upgradeCost() (+1 more)

### Community 32 - "compressImage.js"
Cohesion: 0.39
Nodes (7): ATTEMPTS, compressImage(), fitSize(), KEEP, MAX_BYTES, MAX_IMAGES, toBase64()

### Community 33 - "XpRank.jsx"
Cohesion: 0.61
Nodes (5): diffLabel(), rankPercent(), rowsOf(), tableOf(), XpRank()

### Community 34 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `vitest`, `Guild.jsx`, `Forum.jsx`, `TileCard.jsx`, `StructuresTab.jsx`, `MonsterDetails.jsx`, `react`, `Shop.jsx`, `Login.jsx`, `Empty`, `SidePanel.jsx`, `Races.jsx`, `App.jsx`, `Capital.jsx`, `ResourcesTab.jsx`, `ChatDock.jsx`, `TilesTab.jsx`, `TopBar.jsx`, `rarities.js`, `RankReq.jsx`, `Modal`, `StatCostsTab.jsx`, `XpRank.jsx`?**
  _High betweenness centrality (0.193) - this node is a cross-community bridge._
- **Should `vitest` be split into smaller, more focused modules?**
  _Cohesion score 0.05133599831685252 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `vitest`, `entities.js`, `Guild.jsx`, `Forum.jsx`, `TileCard.jsx`, `StructuresTab.jsx`, `MonsterDetails.jsx`, `Shop.jsx`, `Login.jsx`, `Empty`, `SidePanel.jsx`, `Races.jsx`, `App.jsx`, `ResourceMap.jsx`, `api`, `Capital.jsx`, `ResourcesTab.jsx`, `package.json`, `ChatDock.jsx`, `TilesTab.jsx`, `rarities.js`, `RankReq.jsx`, `Modal`, `StatCostsTab.jsx`, `XpRank.jsx`, `ChestGold.jsx`?**
  _High betweenness centrality (0.123) - this node is a cross-community bridge._
- **Should `entities.js` be split into smaller, more focused modules?**
  _Cohesion score 0.057181942544459644 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `entities.js`, `Guild.jsx`, `Forum.jsx`, `TileCard.jsx`, `StructuresTab.jsx`, `MonsterDetails.jsx`, `react`, `Shop.jsx`, `terrain`, `Login.jsx`, `Empty`, `Races.jsx`, `App.jsx`, `ResourceMap.jsx`, `ResourcesTab.jsx`, `package.json`, `ChatDock.jsx`, `TilesTab.jsx`, `TopBar.jsx`, `rarities.js`, `RankReq.jsx`, `Modal`, `StatCostsTab.jsx`, `compressImage.js`, `XpRank.jsx`, `ChestGold.jsx`?**
  _High betweenness centrality (0.123) - this node is a cross-community bridge._
- **Should `Guild.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10159651669085631 - nodes in this community are weakly interconnected._
- **Should `Forum.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09714285714285714 - nodes in this community are weakly interconnected._