# Graph Report - front  (2026-12-11)

## Corpus Check
- 224 files · ~140,192 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 1130 nodes · 3964 edges · 44 communities (42 shown, 2 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 29 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4692b856`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Empty
- MonsterDetails.jsx
- ItemsTab.jsx
- Guild.jsx
- api.js
- SidePanel.jsx
- scene.js
- creatures.js
- Panels.jsx
- Forum.jsx
- with
- terrain
- terrain.js
- ResourcesTab.jsx
- api
- Capital.jsx
- ShopTab.jsx
- relief.js
- StructuresTab.jsx
- entities.js
- package.json
- react-redux
- Login.jsx
- world2.js
- CreatureIcon.jsx
- rarities.js
- StructureLook.jsx
- App.jsx
- Races.jsx
- AccountSettings.jsx
- vitest
- building.js
- structures.js
- RankReq.jsx
- ChatDock.jsx
- Shop.jsx
- GameCanvas.jsx
- compressImage.js
- StartKit.jsx
- XpRank.jsx
- AGENTS.md — ia_agent / front
- spectre.js
- Story.jsx

## God Nodes (most connected - your core abstractions)
1. `api()` - 156 edges
2. `react` - 74 edges
3. `vitest` - 65 edges
4. `lucide-react` - 56 edges
5. `Empty()` - 49 edges
6. `react-redux` - 48 edges
7. `Pick()` - 34 edges
8. `terrain()` - 34 edges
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

## Communities (44 total, 2 thin omitted)

### Community 0 - "Empty"
Cohesion: 0.05
Nodes (73): ago(), Dashboard(), KPI, blessingCost(), faithBody(), STAT_LABEL, tierBody(), tierExample() (+65 more)

### Community 1 - "MonsterDetails.jsx"
Cohesion: 0.08
Nodes (55): structureRespawnBody(), structureRespawnDraft(), FIELDS, jsonOr(), jsonText(), URL_KIND, RuleForms(), RulesList() (+47 more)

### Community 2 - "ItemsTab.jsx"
Cohesion: 0.08
Nodes (47): bonusesBody(), CORE_FAMILIES, Divine(), Families(), familyLabel(), ITEM_SLOT_LABEL, ITEM_SLOTS, ITEM_STATS (+39 more)

### Community 3 - "Guild.jsx"
Cohesion: 0.10
Nodes (44): Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), agoFr() (+36 more)

### Community 4 - "api.js"
Cohesion: 0.09
Nodes (41): Badge(), GuildName(), GuildView(), RACE_FR, avatarUrl(), Identity(), RankBadge(), Avatar() (+33 more)

### Community 5 - "SidePanel.jsx"
Cohesion: 0.13
Nodes (31): react-dom, Info(), Modal(), rarClass(), Rarity(), BONUS_LABEL, condText(), DLABEL (+23 more)

### Community 6 - "scene.js"
Cohesion: 0.11
Nodes (28): FLY, FLY_Y, LEVEL_H, levelAt(), levelLabel(), memo, ring(), ROCK (+20 more)

### Community 7 - "creatures.js"
Cohesion: 0.27
Nodes (36): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), buildCreature() (+28 more)

### Community 8 - "Panels.jsx"
Cohesion: 0.13
Nodes (27): ActionsPanel(), BUILD, canToggleAir(), Craft(), KV(), LOCO_FR, mapResources(), MountsPanel() (+19 more)

### Community 9 - "Forum.jsx"
Cohesion: 0.18
Nodes (26): Backdrop(), asChar(), AsPicker(), Author(), Badges(), Category(), Compose(), Forum() (+18 more)

### Community 10 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 11 - "terrain"
Cohesion: 0.16
Nodes (20): hex(), Hint(), LegendAngDem(), MapLegend(), Name(), COLORS, pathEnergy(), water() (+12 more)

### Community 12 - "terrain.js"
Cohesion: 0.10
Nodes (22): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3 (+14 more)

### Community 13 - "ResourcesTab.jsx"
Cohesion: 0.22
Nodes (22): activationSummary(), area(), cellBody(), cellLabel(), cellResource(), cellRoll(), KIND_NAME, KINDS (+14 more)

### Community 14 - "api"
Cohesion: 0.19
Nodes (21): lucide-react, react, History(), mo(), NewReport(), BugStatus(), BugThread(), fmtDate() (+13 more)

### Community 15 - "Capital.jsx"
Cohesion: 0.17
Nodes (18): activationsBody(), Capital(), capTheme(), Empty(), itemStat(), THEME, ChestGold(), ItemFilters() (+10 more)

### Community 16 - "ShopTab.jsx"
Cohesion: 0.18
Nodes (20): HeroLookPick(), make(), Swatch(), Cosmetics(), draftOf(), EVENTS, ShopTab(), Slots() (+12 more)

### Community 17 - "relief.js"
Cohesion: 0.12
Nodes (23): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+15 more)

### Community 18 - "StructuresTab.jsx"
Cohesion: 0.17
Nodes (21): AFFECTS, ELEMENT_KIND, isTypeRow(), SCOPES, slotTierPrices(), ActivationElements(), BuildingExtras(), BuildingSpells() (+13 more)

### Community 19 - "entities.js"
Cohesion: 0.20
Nodes (20): make(), hash(), BAT_PTS, batWing(), building(), capital(), creature(), featherWing() (+12 more)

### Community 20 - "package.json"
Cohesion: 0.11
Nodes (21): dependencies, lucide-react@^0.460.0, react@^18, react-dom@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies (+13 more)

### Community 21 - "react-redux"
Cohesion: 0.21
Nodes (16): react-redux, CreatureIcon(), read(), stats(), StatsDock(), Chip(), DirArrow(), DIRS (+8 more)

### Community 22 - "Login.jsx"
Cohesion: 0.24
Nodes (18): Account(), raceName(), AccountSettings(), CharManager(), AdminLink(), GameLinks(), Logout(), CharSelect() (+10 more)

### Community 23 - "world2.js"
Cohesion: 0.12
Nodes (20): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+12 more)

### Community 24 - "CreatureIcon.jsx"
Cohesion: 0.20
Nodes (15): Appearance(), Glyph(), L, CREATURE, CREATURES, designFor(), habitatOf(), HABITATS (+7 more)

### Community 25 - "rarities.js"
Cohesion: 0.20
Nodes (14): Rarities(), newKey(), raritiesBody(), removedKeys(), REQUIRED, slug(), FACTION_FR, rulesBody() (+6 more)

### Community 26 - "StructureLook.jsx"
Cohesion: 0.23
Nodes (16): RACE_TABS, StructureLook(), SGlyph(), StructureIcon(), FACTORY_GROUPS, FAMILIES, KIND_MODEL, LEGACY (+8 more)

### Community 27 - "App.jsx"
Cohesion: 0.16
Nodes (18): Admin, App(), BugReport(), Compass(), GameCanvas(), KIND, Location(), read() (+10 more)

### Community 28 - "Races.jsx"
Cohesion: 0.22
Nodes (14): ActivationEditor(), COMBAT_FIELDS, COMBAT_KEYS, combatBody(), CombatXp(), rankCombatValue(), RaceRules(), RULE_KEYS (+6 more)

### Community 29 - "AccountSettings.jsx"
Cohesion: 0.26
Nodes (11): PasswordMeter(), usePow(), bits(), checklist(), classes(), COMMON, LEVELS, passwordOk() (+3 more)

### Community 30 - "vitest"
Cohesion: 0.16
Nodes (4): vitest, PANELS, html, walk()

### Community 31 - "building.js"
Cohesion: 0.30
Nodes (10): activationBody(), buildingBody(), buildingDraft(), changedOnly(), elementDraft(), FAM_KIND, groupDraft(), groupSummary() (+2 more)

### Community 32 - "structures.js"
Cohesion: 0.18
Nodes (8): buildStructure(), crenels(), FAM, gable(), hallRoof(), kit(), MACHINE, TH

### Community 33 - "RankReq.jsx"
Cohesion: 0.31
Nodes (9): condBody(), condDraft(), condSummary(), MODES, Path(), RankReq(), reqBody(), reqDraft() (+1 more)

### Community 34 - "ChatDock.jsx"
Cohesion: 0.49
Nodes (7): Chat(), ChatDock(), Mail(), ago(), CHANNELS, groupChat(), reSubject()

### Community 35 - "Shop.jsx"
Cohesion: 0.36
Nodes (8): Preview(), buy(), BuySlot(), CosmeticPicker(), makeLook(), rankNo(), TITLE, money()

### Community 36 - "GameCanvas.jsx"
Cohesion: 0.33
Nodes (6): useRefreshMe(), setWorld(), A, game, store, backing

### Community 37 - "compressImage.js"
Cohesion: 0.39
Nodes (7): ATTEMPTS, compressImage(), fitSize(), KEEP, MAX_BYTES, MAX_IMAGES, toBase64()

### Community 38 - "StartKit.jsx"
Cohesion: 0.61
Nodes (5): int(), kitBody(), kitDraft(), kitSummary(), StartKit()

### Community 39 - "XpRank.jsx"
Cohesion: 0.61
Nodes (5): diffLabel(), rankPercent(), rowsOf(), tableOf(), XpRank()

### Community 40 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

### Community 41 - "spectre.js"
Cohesion: 0.80
Nodes (5): glow(), M(), mesh(), scythe(), spectreHero()

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `Empty`, `MonsterDetails.jsx`, `ItemsTab.jsx`, `Guild.jsx`, `api.js`, `SidePanel.jsx`, `Panels.jsx`, `Forum.jsx`, `ResourcesTab.jsx`, `Capital.jsx`, `ShopTab.jsx`, `StructuresTab.jsx`, `react-redux`, `Login.jsx`, `rarities.js`, `App.jsx`, `Races.jsx`, `AccountSettings.jsx`, `RankReq.jsx`, `ChatDock.jsx`, `Shop.jsx`, `GameCanvas.jsx`, `StartKit.jsx`, `XpRank.jsx`?**
  _High betweenness centrality (0.205) - this node is a cross-community bridge._
- **Should `Empty` be split into smaller, more focused modules?**
  _Cohesion score 0.05425742574257426 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `Empty`, `MonsterDetails.jsx`, `ItemsTab.jsx`, `Guild.jsx`, `api.js`, `scene.js`, `Panels.jsx`, `Forum.jsx`, `terrain`, `ResourcesTab.jsx`, `Capital.jsx`, `ShopTab.jsx`, `entities.js`, `package.json`, `react-redux`, `CreatureIcon.jsx`, `rarities.js`, `StructureLook.jsx`, `Races.jsx`, `AccountSettings.jsx`, `building.js`, `RankReq.jsx`, `ChatDock.jsx`, `GameCanvas.jsx`, `compressImage.js`, `StartKit.jsx`, `XpRank.jsx`, `Story.jsx`?**
  _High betweenness centrality (0.120) - this node is a cross-community bridge._
- **Should `MonsterDetails.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07668231611893583 - nodes in this community are weakly interconnected._
- **Why does `react` connect `api` to `Empty`, `MonsterDetails.jsx`, `ItemsTab.jsx`, `Guild.jsx`, `api.js`, `SidePanel.jsx`, `Panels.jsx`, `Forum.jsx`, `ResourcesTab.jsx`, `Capital.jsx`, `ShopTab.jsx`, `StructuresTab.jsx`, `package.json`, `react-redux`, `Login.jsx`, `CreatureIcon.jsx`, `rarities.js`, `StructureLook.jsx`, `App.jsx`, `Races.jsx`, `AccountSettings.jsx`, `RankReq.jsx`, `ChatDock.jsx`, `Shop.jsx`, `GameCanvas.jsx`, `StartKit.jsx`, `XpRank.jsx`?**
  _High betweenness centrality (0.113) - this node is a cross-community bridge._
- **Should `ItemsTab.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07972027972027972 - nodes in this community are weakly interconnected._
- **Should `Guild.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0992313067784766 - nodes in this community are weakly interconnected._