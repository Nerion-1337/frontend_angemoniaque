# Graph Report - front  (2026-12-10)

## Corpus Check
- 224 files · ~139,453 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 1125 nodes · 3946 edges · 45 communities (42 shown, 3 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 28 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7a02ef72`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- MonsterDetails.jsx
- Empty
- Forum.jsx
- Guild.jsx
- TileCard.jsx
- SidePanel.jsx
- Panels.jsx
- scene.js
- creatures.js
- Login.jsx
- Shop.jsx
- vitest
- SpellsTab.jsx
- terrain.js
- with
- relief.js
- react
- terrain
- ResourcesTab.jsx
- index.jsx
- App.jsx
- CreatureIcon.jsx
- api.js
- StructureLook.jsx
- entities.js
- api
- Races.jsx
- TopBar.jsx
- world2.js
- ItemsTab.jsx
- Modal
- structures.js
- RankReq.jsx
- StatCostsTab.jsx
- ChatDock.jsx
- Rarities.jsx
- compressImage.js
- StartKit.jsx
- XpRank.jsx
- AGENTS.md — ia_agent / front
- navOrder.js
- cellSpells.test.js
- spectre.js
- ChestGold.jsx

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
- `scan()` --calls--> `terrain()`  [EXTRACTED]
  test/levels.test.js → src/lib/terrain.js
- `find()` --calls--> `terrain()`  [EXTRACTED]
  test/lib.test.js → src/lib/terrain.js
- `RuleForms()` --calls--> `api()`  [EXTRACTED]
  src/admin/EntityRules.jsx → src/lib/api.js
- `RulesList()` --calls--> `api()`  [EXTRACTED]
  src/admin/EntityRules.jsx → src/lib/api.js

## Import Cycles
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (45 total, 3 thin omitted)

### Community 0 - "MonsterDetails.jsx"
Cohesion: 0.06
Nodes (79): activationBody(), activationsBody(), activationSummary(), AFFECTS, buildingBody(), buildingDraft(), changedOnly(), ELEMENT_KIND (+71 more)

### Community 1 - "Empty"
Cohesion: 0.09
Nodes (43): ResQty(), Pick(), cleanRes(), PLACE_LABEL, posLabel(), qty(), sameRes(), STAT_GROUPS (+35 more)

### Community 2 - "Forum.jsx"
Cohesion: 0.10
Nodes (42): History(), BugStatus(), BugThread(), fmtDate(), Img(), asChar(), AsPicker(), Author() (+34 more)

### Community 3 - "Guild.jsx"
Cohesion: 0.11
Nodes (37): Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), agoFr() (+29 more)

### Community 4 - "TileCard.jsx"
Cohesion: 0.10
Nodes (37): Badge(), GuildName(), GuildView(), RACE_FR, avatarUrl(), Identity(), RankBadge(), Avatar() (+29 more)

### Community 5 - "SidePanel.jsx"
Cohesion: 0.13
Nodes (35): Capital(), capTheme(), Empty(), itemStat(), THEME, Info(), ItemFilters(), toggle() (+27 more)

### Community 6 - "Panels.jsx"
Cohesion: 0.12
Nodes (28): ActionsPanel(), Bless(), blessCost(), BUILD, Craft(), LOCO_FR, mapResources(), OFFS (+20 more)

### Community 7 - "scene.js"
Cohesion: 0.11
Nodes (28): FLY, FLY_Y, LEVEL_H, levelAt(), levelLabel(), memo, ring(), ROCK (+20 more)

### Community 8 - "creatures.js"
Cohesion: 0.28
Nodes (35): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+27 more)

### Community 9 - "Login.jsx"
Cohesion: 0.15
Nodes (25): AccountSettings(), Backdrop(), AdminLink(), GameLinks(), Logout(), CharSelect(), GIcon(), GoogleLogin() (+17 more)

### Community 10 - "Shop.jsx"
Cohesion: 0.14
Nodes (27): HeroLookPick(), make(), Swatch(), Cosmetics(), draftOf(), EVENTS, ShopTab(), Slots() (+19 more)

### Community 11 - "vitest"
Cohesion: 0.10
Nodes (15): vitest, bonusesBody(), CORE_FAMILIES, familyLabel(), ITEM_SLOT_LABEL, ITEM_SLOTS, ITEM_STATS, itemBody() (+7 more)

### Community 12 - "SpellsTab.jsx"
Cohesion: 0.18
Nodes (26): LevelTabs(), Conditions(), ElementSpells(), SpellEffects(), useSummonables(), blank(), numOr(), SpellsTab() (+18 more)

### Community 13 - "terrain.js"
Cohesion: 0.09
Nodes (24): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3 (+16 more)

### Community 14 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 15 - "relief.js"
Cohesion: 0.11
Nodes (26): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+18 more)

### Community 16 - "react"
Cohesion: 0.10
Nodes (23): dependencies, lucide-react@^0.460.0, react@^18, react-dom@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies (+15 more)

### Community 17 - "terrain"
Cohesion: 0.18
Nodes (19): hex(), Hint(), LegendAngDem(), MapLegend(), Name(), COLORS, pathEnergy(), water() (+11 more)

### Community 18 - "ResourcesTab.jsx"
Cohesion: 0.23
Nodes (21): area(), cellBody(), cellLabel(), cellResource(), cellRoll(), KIND_NAME, KINDS, naturalScan() (+13 more)

### Community 19 - "index.jsx"
Cohesion: 0.17
Nodes (17): blessingCost(), faithBody(), STAT_LABEL, tierBody(), tierExample(), FaithTab(), Admin(), ICONS (+9 more)

### Community 20 - "App.jsx"
Cohesion: 0.15
Nodes (16): Admin, App(), Compass(), GameCanvas(), useRefreshMe(), KIND, Location(), RankingPanel() (+8 more)

### Community 21 - "CreatureIcon.jsx"
Cohesion: 0.18
Nodes (16): Appearance(), Glyph(), L, Preview(), CREATURE, CREATURES, designFor(), habitatOf() (+8 more)

### Community 22 - "api.js"
Cohesion: 0.17
Nodes (13): react-redux, ago(), Dashboard(), KPI, RuleForms(), RulesList(), levelXpBody(), RACE_LABEL (+5 more)

### Community 23 - "StructureLook.jsx"
Cohesion: 0.21
Nodes (17): make(), RACE_TABS, StructureLook(), SGlyph(), StructureIcon(), FACTORY_GROUPS, FAMILIES, KIND_MODEL (+9 more)

### Community 24 - "entities.js"
Cohesion: 0.21
Nodes (19): hash(), buildCreature(), BAT_PTS, batWing(), building(), capital(), creature(), featherWing() (+11 more)

### Community 25 - "api"
Cohesion: 0.23
Nodes (18): Account(), raceName(), BugReport(), mo(), NewReport(), CharCard(), CharManager(), RACES (+10 more)

### Community 26 - "Races.jsx"
Cohesion: 0.22
Nodes (14): COMBAT_FIELDS, COMBAT_KEYS, combatBody(), CombatXp(), rankCombatValue(), RaceRules(), RULE_KEYS, rulesBody() (+6 more)

### Community 27 - "TopBar.jsx"
Cohesion: 0.23
Nodes (14): CreatureIcon(), read(), stats(), StatsDock(), Chip(), DirArrow(), DIRS, Gauge() (+6 more)

### Community 28 - "world2.js"
Cohesion: 0.13
Nodes (18): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+10 more)

### Community 29 - "ItemsTab.jsx"
Cohesion: 0.20
Nodes (14): Divine(), Families(), blank, ItemsTab(), USABLE_KINDS, USABLE_LABEL, usableBadge(), ShopFields() (+6 more)

### Community 30 - "Modal"
Cohesion: 0.22
Nodes (13): NewRankModal(), Modal(), canToggleAir(), KV(), MountsPanel(), LEADERS, SLOTS, fmtLock() (+5 more)

### Community 31 - "structures.js"
Cohesion: 0.16
Nodes (9): three, buildStructure(), crenels(), FAM, gable(), hallRoof(), kit(), MACHINE (+1 more)

### Community 32 - "RankReq.jsx"
Cohesion: 0.33
Nodes (8): condBody(), condDraft(), condSummary(), MODES, RankReq(), reqBody(), reqDraft(), reqSummary()

### Community 33 - "StatCostsTab.jsx"
Cohesion: 0.44
Nodes (9): MAX_TIERS, multisOf(), newRule(), num(), preview(), ruleBody(), STAT_LABEL, upgradeCost() (+1 more)

### Community 34 - "ChatDock.jsx"
Cohesion: 0.49
Nodes (7): Chat(), ChatDock(), Mail(), ago(), CHANNELS, groupChat(), reSubject()

### Community 35 - "Rarities.jsx"
Cohesion: 0.47
Nodes (7): Rarities(), newKey(), raritiesBody(), removedKeys(), REQUIRED, slug(), loadRarities()

### Community 36 - "compressImage.js"
Cohesion: 0.39
Nodes (7): ATTEMPTS, compressImage(), fitSize(), KEEP, MAX_BYTES, MAX_IMAGES, toBase64()

### Community 37 - "StartKit.jsx"
Cohesion: 0.61
Nodes (5): int(), kitBody(), kitDraft(), kitSummary(), StartKit()

### Community 38 - "XpRank.jsx"
Cohesion: 0.61
Nodes (5): diffLabel(), rankPercent(), rowsOf(), tableOf(), XpRank()

### Community 39 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

### Community 40 - "navOrder.js"
Cohesion: 0.67
Nodes (4): moveKey(), orderKeys(), read(), useNavOrder()

### Community 42 - "spectre.js"
Cohesion: 0.80
Nodes (5): glow(), M(), mesh(), scythe(), spectreHero()

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `MonsterDetails.jsx`, `Empty`, `Forum.jsx`, `Guild.jsx`, `TileCard.jsx`, `SidePanel.jsx`, `Panels.jsx`, `Login.jsx`, `Shop.jsx`, `SpellsTab.jsx`, `react`, `ResourcesTab.jsx`, `index.jsx`, `App.jsx`, `api.js`, `Races.jsx`, `TopBar.jsx`, `ItemsTab.jsx`, `Modal`, `RankReq.jsx`, `StatCostsTab.jsx`, `ChatDock.jsx`, `Rarities.jsx`, `StartKit.jsx`, `XpRank.jsx`?**
  _High betweenness centrality (0.206) - this node is a cross-community bridge._
- **Should `MonsterDetails.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05772005772005772 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `MonsterDetails.jsx`, `Empty`, `Forum.jsx`, `Guild.jsx`, `TileCard.jsx`, `Panels.jsx`, `scene.js`, `Login.jsx`, `Shop.jsx`, `SpellsTab.jsx`, `react`, `terrain`, `ResourcesTab.jsx`, `index.jsx`, `App.jsx`, `CreatureIcon.jsx`, `api.js`, `StructureLook.jsx`, `entities.js`, `Races.jsx`, `TopBar.jsx`, `ItemsTab.jsx`, `RankReq.jsx`, `StatCostsTab.jsx`, `ChatDock.jsx`, `compressImage.js`, `StartKit.jsx`, `XpRank.jsx`, `navOrder.js`, `cellSpells.test.js`, `ChestGold.jsx`?**
  _High betweenness centrality (0.137) - this node is a cross-community bridge._
- **Should `Empty` be split into smaller, more focused modules?**
  _Cohesion score 0.09147869674185463 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `MonsterDetails.jsx`, `Empty`, `Forum.jsx`, `Guild.jsx`, `TileCard.jsx`, `SidePanel.jsx`, `Panels.jsx`, `Login.jsx`, `Shop.jsx`, `SpellsTab.jsx`, `ResourcesTab.jsx`, `index.jsx`, `App.jsx`, `CreatureIcon.jsx`, `api.js`, `StructureLook.jsx`, `api`, `Races.jsx`, `TopBar.jsx`, `ItemsTab.jsx`, `Modal`, `RankReq.jsx`, `StatCostsTab.jsx`, `ChatDock.jsx`, `Rarities.jsx`, `StartKit.jsx`, `XpRank.jsx`, `navOrder.js`, `ChestGold.jsx`?**
  _High betweenness centrality (0.118) - this node is a cross-community bridge._
- **Should `Forum.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09948979591836735 - nodes in this community are weakly interconnected._
- **Should `Guild.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11378353376503238 - nodes in this community are weakly interconnected._