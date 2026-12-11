# Graph Report - front  (2026-12-11)

## Corpus Check
- 225 files · ~140,309 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 1134 nodes · 3973 edges · 47 communities (42 shown, 5 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 27 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9d804a1f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- StructuresTab.jsx
- MonsterDetails.jsx
- Forum.jsx
- TileCard.jsx
- Guild.jsx
- Login.jsx
- Empty
- creatures.js
- api
- Shop.jsx
- SpellsTab.jsx
- terrain.js
- with
- ItemsTab.jsx
- App.jsx
- ResourcesTab.jsx
- Capital.jsx
- CreatureIcon.jsx
- MapLegend.jsx
- relief.js
- Panels.jsx
- StructureLook.jsx
- world2.js
- entities.js
- SidePanel.jsx
- createScene
- index.jsx
- rarities.js
- ui.jsx
- StructureModal.jsx
- terrain
- package.json
- StatsDock.jsx
- structures.js
- vitest
- StatCostsTab.jsx
- ChatDock.jsx
- dependencies
- TilesTab.jsx
- three
- AGENTS.md — ia_agent / front
- navOrder.js
- ChestGold.jsx
- equipment.test.js
- cellSpells.test.js
- adminEffects.test.js

## God Nodes (most connected - your core abstractions)
1. `api()` - 157 edges
2. `react` - 75 edges
3. `vitest` - 65 edges
4. `lucide-react` - 57 edges
5. `Empty()` - 49 edges
6. `react-redux` - 48 edges
7. `Pick()` - 34 edges
8. `terrain()` - 34 edges
9. `confirmDel()` - 31 edges
10. `Ad` - 31 edges

## Surprising Connections (you probably didn't know these)
- `find()` --calls--> `terrain()`  [EXTRACTED]
  test/lib.test.js → src/lib/terrain.js
- `stepInto()` --calls--> `pathEnergy()`  [EXTRACTED]
  test/lib.test.js → src/lib/energy.js
- `make()` --calls--> `person()`  [EXTRACTED]
  src/admin/HeroLook.jsx → src/three/entities.js
- `ResourcesTab()` --indirect_call--> `groupDraft()`  [INFERRED]
  src/admin/ResourcesTab.jsx → src/admin/building.js
- `make()` --calls--> `building()`  [EXTRACTED]
  src/admin/StructureLook.jsx → src/three/entities.js

## Import Cycles
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (47 total, 5 thin omitted)

### Community 0 - "StructuresTab.jsx"
Cohesion: 0.06
Nodes (62): activationBody(), activationsBody(), AFFECTS, buildingBody(), buildingDraft(), changedOnly(), ELEMENT_KIND, elementDraft() (+54 more)

### Community 1 - "MonsterDetails.jsx"
Cohesion: 0.09
Nodes (49): structureRespawnBody(), structureRespawnDraft(), FIELDS, jsonOr(), jsonText(), URL_KIND, AI_FIELDS, AI_MODES (+41 more)

### Community 2 - "Forum.jsx"
Cohesion: 0.08
Nodes (50): BugReport(), History(), mo(), NewReport(), BugStatus(), BugThread(), fmtDate(), Img() (+42 more)

### Community 3 - "TileCard.jsx"
Cohesion: 0.08
Nodes (45): Badge(), GuildName(), GuildView(), RACE_FR, avatarUrl(), Identity(), RankBadge(), Avatar() (+37 more)

### Community 4 - "Guild.jsx"
Cohesion: 0.10
Nodes (43): Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), agoFr() (+35 more)

### Community 5 - "Login.jsx"
Cohesion: 0.12
Nodes (33): Account(), raceName(), AccountSettings(), Backdrop(), CharCard(), CharManager(), RACES, AdminLink() (+25 more)

### Community 6 - "Empty"
Cohesion: 0.15
Nodes (28): Pick(), cleanRes(), PLACE_LABEL, posLabel(), qty(), RACE_LABEL, sameRes(), STAT_GROUPS (+20 more)

### Community 7 - "creatures.js"
Cohesion: 0.28
Nodes (35): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+27 more)

### Community 8 - "api"
Cohesion: 0.17
Nodes (20): lucide-react, react, react-redux, KPI, RuleForms(), RulesList(), BLANK, Categories() (+12 more)

### Community 9 - "Shop.jsx"
Cohesion: 0.14
Nodes (27): HeroLookPick(), make(), Swatch(), Cosmetics(), draftOf(), EVENTS, ShopTab(), Slots() (+19 more)

### Community 10 - "SpellsTab.jsx"
Cohesion: 0.17
Nodes (26): Conditions(), ElementSpells(), SpellEffects(), useSummonables(), blank(), numOr(), SpellsTab(), cellSpells() (+18 more)

### Community 11 - "terrain.js"
Cohesion: 0.09
Nodes (24): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3 (+16 more)

### Community 12 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 13 - "ItemsTab.jsx"
Cohesion: 0.16
Nodes (20): bonusesBody(), CORE_FAMILIES, Divine(), Families(), familyLabel(), ITEM_SLOT_LABEL, ITEM_STATS, itemBody() (+12 more)

### Community 14 - "App.jsx"
Cohesion: 0.15
Nodes (19): Admin, App(), Compass(), GameCanvas(), useRefreshMe(), Location(), read(), RankingPanel() (+11 more)

### Community 15 - "ResourcesTab.jsx"
Cohesion: 0.22
Nodes (22): activationSummary(), area(), cellBody(), cellLabel(), cellResource(), cellRoll(), KIND_NAME, KINDS (+14 more)

### Community 16 - "Capital.jsx"
Cohesion: 0.18
Nodes (21): Capital(), capTheme(), Empty(), itemStat(), THEME, ItemFilters(), toggle(), rarClass() (+13 more)

### Community 17 - "CreatureIcon.jsx"
Cohesion: 0.20
Nodes (17): Appearance(), CreatureIcon(), Glyph(), L, Preview(), CREATURE, CREATURES, designFor() (+9 more)

### Community 18 - "MapLegend.jsx"
Cohesion: 0.18
Nodes (17): hex(), Hint(), LegendAngDem(), MapLegend(), Name(), COLORS, pathEnergy(), water() (+9 more)

### Community 19 - "relief.js"
Cohesion: 0.12
Nodes (23): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+15 more)

### Community 20 - "Panels.jsx"
Cohesion: 0.16
Nodes (21): Modal(), Bless(), blessCost(), BUILD, canToggleAir(), FaithPanel(), KV(), LOCO_FR (+13 more)

### Community 21 - "StructureLook.jsx"
Cohesion: 0.21
Nodes (17): make(), RACE_TABS, StructureLook(), SGlyph(), StructureIcon(), FACTORY_GROUPS, FAMILIES, KIND_MODEL (+9 more)

### Community 22 - "world2.js"
Cohesion: 0.12
Nodes (20): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+12 more)

### Community 23 - "entities.js"
Cohesion: 0.21
Nodes (19): hash(), buildCreature(), BAT_PTS, batWing(), building(), capital(), creature(), featherWing() (+11 more)

### Community 24 - "SidePanel.jsx"
Cohesion: 0.16
Nodes (20): react-dom, Info(), BONUS_LABEL, condText(), DLABEL, FILTERS, fmtLock(), History() (+12 more)

### Community 25 - "createScene"
Cohesion: 0.13
Nodes (16): coalesce(), nextDraw(), ss(), zoneEdges(), cloudTex(), createScene(), animMotes(), applyTime() (+8 more)

### Community 26 - "index.jsx"
Cohesion: 0.18
Nodes (15): blessingCost(), faithBody(), STAT_LABEL, tierBody(), tierExample(), FaithTab(), Admin(), ICONS (+7 more)

### Community 27 - "rarities.js"
Cohesion: 0.22
Nodes (14): Rarities(), newKey(), raritiesBody(), removedKeys(), REQUIRED, slug(), USABLE_KINDS, USABLE_LABEL (+6 more)

### Community 28 - "ui.jsx"
Cohesion: 0.22
Nodes (12): ago(), Dashboard(), recipeBody(), recipeDraft(), resLabel(), TARGET_LABEL, RACE_FR, RACES (+4 more)

### Community 29 - "StructureModal.jsx"
Cohesion: 0.29
Nodes (11): ActionsPanel(), Craft(), SCOPE, StructureModal(), activeLine(), doorLines(), REALM_FR, canLevel() (+3 more)

### Community 30 - "terrain"
Cohesion: 0.30
Nodes (13): FLY, FLY_Y, LEVEL_H, levelAt(), memo, ring(), ROCK, SKY (+5 more)

### Community 31 - "package.json"
Cohesion: 0.18
Nodes (12): devDependencies, vite@^5, @vitejs/plugin-react@^4, vitest@^2, name, scripts, build, dev (+4 more)

### Community 32 - "StatsDock.jsx"
Cohesion: 0.33
Nodes (9): read(), stats(), StatsDock(), Chip(), Gauge(), dotChip(), leftLabel(), shieldChip() (+1 more)

### Community 33 - "structures.js"
Cohesion: 0.18
Nodes (8): buildStructure(), crenels(), FAM, gable(), hallRoof(), kit(), MACHINE, TH

### Community 34 - "vitest"
Cohesion: 0.21
Nodes (3): vitest, html, walk()

### Community 35 - "StatCostsTab.jsx"
Cohesion: 0.44
Nodes (9): MAX_TIERS, multisOf(), newRule(), num(), preview(), ruleBody(), STAT_LABEL, upgradeCost() (+1 more)

### Community 36 - "ChatDock.jsx"
Cohesion: 0.49
Nodes (7): Chat(), ChatDock(), Mail(), ago(), CHANNELS, groupChat(), reSubject()

### Community 37 - "dependencies"
Cohesion: 0.25
Nodes (8): dependencies, lucide-react@^0.460.0, react@^18, react-dom@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, @reduxjs/toolkit

### Community 38 - "TilesTab.jsx"
Cohesion: 0.57
Nodes (6): hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, hex(), TilesTab()

### Community 39 - "three"
Cohesion: 0.62
Nodes (6): three, glow(), M(), mesh(), scythe(), spectreHero()

### Community 40 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

### Community 41 - "navOrder.js"
Cohesion: 0.67
Nodes (4): moveKey(), orderKeys(), read(), useNavOrder()

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `StructuresTab.jsx`, `MonsterDetails.jsx`, `Forum.jsx`, `TileCard.jsx`, `Guild.jsx`, `Login.jsx`, `Empty`, `Shop.jsx`, `SpellsTab.jsx`, `ItemsTab.jsx`, `App.jsx`, `ResourcesTab.jsx`, `Capital.jsx`, `Panels.jsx`, `SidePanel.jsx`, `index.jsx`, `rarities.js`, `ui.jsx`, `StructureModal.jsx`, `StatCostsTab.jsx`, `ChatDock.jsx`, `TilesTab.jsx`?**
  _High betweenness centrality (0.195) - this node is a cross-community bridge._
- **Should `StructuresTab.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.058519793459552494 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `StructuresTab.jsx`, `MonsterDetails.jsx`, `Forum.jsx`, `TileCard.jsx`, `Guild.jsx`, `Login.jsx`, `Empty`, `Shop.jsx`, `SpellsTab.jsx`, `ItemsTab.jsx`, `App.jsx`, `ResourcesTab.jsx`, `Capital.jsx`, `CreatureIcon.jsx`, `MapLegend.jsx`, `StructureLook.jsx`, `entities.js`, `createScene`, `index.jsx`, `rarities.js`, `ui.jsx`, `StructureModal.jsx`, `terrain`, `package.json`, `StatsDock.jsx`, `StatCostsTab.jsx`, `ChatDock.jsx`, `navOrder.js`, `ChestGold.jsx`, `equipment.test.js`, `cellSpells.test.js`, `adminEffects.test.js`?**
  _High betweenness centrality (0.124) - this node is a cross-community bridge._
- **Should `MonsterDetails.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09016393442622951 - nodes in this community are weakly interconnected._
- **Why does `react` connect `api` to `StructuresTab.jsx`, `MonsterDetails.jsx`, `Forum.jsx`, `TileCard.jsx`, `Guild.jsx`, `Login.jsx`, `Empty`, `Shop.jsx`, `SpellsTab.jsx`, `ItemsTab.jsx`, `App.jsx`, `ResourcesTab.jsx`, `Capital.jsx`, `CreatureIcon.jsx`, `Panels.jsx`, `StructureLook.jsx`, `SidePanel.jsx`, `index.jsx`, `rarities.js`, `ui.jsx`, `StructureModal.jsx`, `package.json`, `StatsDock.jsx`, `StatCostsTab.jsx`, `ChatDock.jsx`, `dependencies`, `TilesTab.jsx`, `navOrder.js`, `ChestGold.jsx`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._
- **Should `Forum.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08135593220338982 - nodes in this community are weakly interconnected._
- **Should `TileCard.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08333333333333333 - nodes in this community are weakly interconnected._