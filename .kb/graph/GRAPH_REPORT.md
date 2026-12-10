# Graph Report - front  (2026-12-10)

## Corpus Check
- 223 files · ~138,410 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 1119 nodes · 3930 edges · 37 communities (34 shown, 3 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 28 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9deaf98a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- api
- entities.js
- StructuresTab.jsx
- MonsterDetails.jsx
- Guild.jsx
- Forum.jsx
- TileCard.jsx
- Races.jsx
- TopBar.jsx
- react
- creatures.js
- SpellsTab.jsx
- with
- Login.jsx
- terrain.js
- ResourcesTab.jsx
- MapLegend.jsx
- relief.js
- world2.js
- scene.js
- ui.jsx
- rarities.js
- terrain
- divine.js
- index.jsx
- vitest
- ItemsTab.jsx
- PactTab.jsx
- StatCostsTab.jsx
- ChatDock.jsx
- TilesTab.jsx
- compressImage.js
- devDependencies
- AGENTS.md — ia_agent / front
- ChestGold.jsx
- cellSpells.test.js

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

## Communities (37 total, 3 thin omitted)

### Community 0 - "api"
Cohesion: 0.05
Nodes (106): Admin, App(), Account(), raceName(), BugReport(), mo(), NewReport(), Capital() (+98 more)

### Community 1 - "entities.js"
Cohesion: 0.05
Nodes (69): three, HeroLookPick(), make(), Swatch(), Cosmetics(), draftOf(), EVENTS, ShopTab() (+61 more)

### Community 2 - "StructuresTab.jsx"
Cohesion: 0.08
Nodes (60): activationBody(), activationsBody(), AFFECTS, buildingBody(), buildingDraft(), changedOnly(), ELEMENT_KIND, elementDraft() (+52 more)

### Community 3 - "MonsterDetails.jsx"
Cohesion: 0.09
Nodes (48): structureRespawnBody(), structureRespawnDraft(), FIELDS, jsonOr(), jsonText(), URL_KIND, COLORS, MiniMap() (+40 more)

### Community 4 - "Guild.jsx"
Cohesion: 0.10
Nodes (43): Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), agoFr() (+35 more)

### Community 5 - "Forum.jsx"
Cohesion: 0.10
Nodes (43): History(), BugStatus(), BugThread(), fmtDate(), Img(), asChar(), AsPicker(), Author() (+35 more)

### Community 6 - "TileCard.jsx"
Cohesion: 0.10
Nodes (37): Badge(), GuildName(), GuildView(), RACE_FR, avatarUrl(), Identity(), RankBadge(), Avatar() (+29 more)

### Community 7 - "Races.jsx"
Cohesion: 0.10
Nodes (32): groupSummary(), COMBAT_FIELDS, COMBAT_KEYS, combatBody(), CombatXp(), rankCombatValue(), RaceRules(), RULE_KEYS (+24 more)

### Community 8 - "TopBar.jsx"
Cohesion: 0.12
Nodes (30): Appearance(), CreatureIcon(), Glyph(), L, read(), stats(), StatsDock(), Chip() (+22 more)

### Community 9 - "react"
Cohesion: 0.11
Nodes (26): dependencies, lucide-react@^0.460.0, react@^18, react-dom@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, name (+18 more)

### Community 10 - "creatures.js"
Cohesion: 0.25
Nodes (36): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), buildCreature() (+28 more)

### Community 11 - "SpellsTab.jsx"
Cohesion: 0.19
Nodes (23): SpellEffects(), blank(), numOr(), SpellsTab(), cellSpells(), AFFECTS_LABEL, capBody(), capLabel() (+15 more)

### Community 12 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 13 - "Login.jsx"
Cohesion: 0.17
Nodes (20): AccountSettings(), Backdrop(), GIcon(), GoogleLogin(), HomeLinks(), LatestNews(), Login(), Logo() (+12 more)

### Community 14 - "terrain.js"
Cohesion: 0.10
Nodes (22): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3 (+14 more)

### Community 15 - "ResourcesTab.jsx"
Cohesion: 0.22
Nodes (22): activationSummary(), area(), cellBody(), cellLabel(), cellResource(), cellRoll(), KIND_NAME, KINDS (+14 more)

### Community 16 - "MapLegend.jsx"
Cohesion: 0.17
Nodes (19): hex(), Hint(), LegendAngDem(), MapLegend(), Name(), COLORS, pathEnergy(), water() (+11 more)

### Community 17 - "relief.js"
Cohesion: 0.12
Nodes (23): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+15 more)

### Community 18 - "world2.js"
Cohesion: 0.12
Nodes (20): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+12 more)

### Community 19 - "scene.js"
Cohesion: 0.15
Nodes (16): coalesce(), nextDraw(), ss(), zoneEdges(), cloudTex(), createScene(), animMotes(), applyTime() (+8 more)

### Community 20 - "ui.jsx"
Cohesion: 0.19
Nodes (13): ago(), Dashboard(), KPI, RACE_LABEL, recipeBody(), recipeDraft(), resLabel(), TARGET_LABEL (+5 more)

### Community 21 - "rarities.js"
Cohesion: 0.22
Nodes (14): Rarities(), newKey(), raritiesBody(), removedKeys(), REQUIRED, slug(), USABLE_KINDS, USABLE_LABEL (+6 more)

### Community 22 - "terrain"
Cohesion: 0.22
Nodes (16): FLY, FLY_Y, LEVEL_H, levelAt(), levelLabel(), memo, ring(), ROCK (+8 more)

### Community 23 - "divine.js"
Cohesion: 0.21
Nodes (11): bonusesBody(), CORE_FAMILIES, familyLabel(), ITEM_SLOT_LABEL, ITEM_SLOTS, ITEM_STATS, itemBody(), NUM (+3 more)

### Community 24 - "index.jsx"
Cohesion: 0.21
Nodes (12): Admin(), ICONS, SECTIONS, SUBS, moveKey(), orderKeys(), read(), useNavOrder() (+4 more)

### Community 25 - "vitest"
Cohesion: 0.16
Nodes (4): vitest, PANELS, html, walk()

### Community 26 - "ItemsTab.jsx"
Cohesion: 0.30
Nodes (12): Divine(), Families(), blank, ItemsTab(), LevelTabs(), usableBadge(), ShopFields(), shopLabel() (+4 more)

### Community 27 - "PactTab.jsx"
Cohesion: 0.30
Nodes (9): blessingCost(), faithBody(), STAT_LABEL, tierBody(), tierExample(), FaithTab(), blank, FIELDS (+1 more)

### Community 28 - "StatCostsTab.jsx"
Cohesion: 0.44
Nodes (9): MAX_TIERS, multisOf(), newRule(), num(), preview(), ruleBody(), STAT_LABEL, upgradeCost() (+1 more)

### Community 29 - "ChatDock.jsx"
Cohesion: 0.49
Nodes (7): Chat(), ChatDock(), Mail(), ago(), CHANNELS, groupChat(), reSubject()

### Community 30 - "TilesTab.jsx"
Cohesion: 0.56
Nodes (6): hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, hex(), TilesTab()

### Community 31 - "compressImage.js"
Cohesion: 0.39
Nodes (7): ATTEMPTS, compressImage(), fitSize(), KEEP, MAX_BYTES, MAX_IMAGES, toBase64()

### Community 32 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, vite@^5, @vitejs/plugin-react@^4, vitest@^2, vite, @vitejs/plugin-react

### Community 33 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `entities.js`, `StructuresTab.jsx`, `MonsterDetails.jsx`, `Guild.jsx`, `Forum.jsx`, `TileCard.jsx`, `Races.jsx`, `TopBar.jsx`, `react`, `SpellsTab.jsx`, `Login.jsx`, `ResourcesTab.jsx`, `ui.jsx`, `rarities.js`, `index.jsx`, `ItemsTab.jsx`, `PactTab.jsx`, `StatCostsTab.jsx`, `ChatDock.jsx`, `TilesTab.jsx`?**
  _High betweenness centrality (0.206) - this node is a cross-community bridge._
- **Should `api` be split into smaller, more focused modules?**
  _Cohesion score 0.05120223271790468 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `api`, `entities.js`, `StructuresTab.jsx`, `MonsterDetails.jsx`, `Guild.jsx`, `Forum.jsx`, `TileCard.jsx`, `Races.jsx`, `TopBar.jsx`, `react`, `SpellsTab.jsx`, `Login.jsx`, `ResourcesTab.jsx`, `MapLegend.jsx`, `scene.js`, `ui.jsx`, `rarities.js`, `terrain`, `divine.js`, `index.jsx`, `PactTab.jsx`, `StatCostsTab.jsx`, `ChatDock.jsx`, `TilesTab.jsx`, `compressImage.js`, `devDependencies`, `ChestGold.jsx`, `cellSpells.test.js`?**
  _High betweenness centrality (0.132) - this node is a cross-community bridge._
- **Should `entities.js` be split into smaller, more focused modules?**
  _Cohesion score 0.05207835642618251 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `api`, `entities.js`, `StructuresTab.jsx`, `MonsterDetails.jsx`, `Guild.jsx`, `Forum.jsx`, `TileCard.jsx`, `Races.jsx`, `TopBar.jsx`, `creatures.js`, `SpellsTab.jsx`, `Login.jsx`, `ResourcesTab.jsx`, `ui.jsx`, `rarities.js`, `index.jsx`, `ItemsTab.jsx`, `PactTab.jsx`, `StatCostsTab.jsx`, `ChatDock.jsx`, `TilesTab.jsx`, `ChestGold.jsx`?**
  _High betweenness centrality (0.118) - this node is a cross-community bridge._
- **Should `StructuresTab.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07603603603603604 - nodes in this community are weakly interconnected._
- **Should `MonsterDetails.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08852459016393442 - nodes in this community are weakly interconnected._