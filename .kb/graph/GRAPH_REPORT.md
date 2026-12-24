# Graph Report - front  (2026-12-24)

## Corpus Check
- 240 files · ~150,177 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 1241 nodes · 4384 edges · 52 communities (50 shown, 2 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 34 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `085e76b6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- MonsterDetails.jsx
- api.js
- SidePanel.jsx
- with
- TopBar.jsx
- vitest
- creatures.js
- ItemsTab.jsx
- terrain.js
- Empty
- Forum.jsx
- Guild.jsx
- TileCard.jsx
- entities.js
- ResourcesTab.jsx
- relief.js
- spellFx.js
- createScene
- StructureLook.jsx
- package.json
- index.jsx
- Panels.jsx
- api
- MapLegend.jsx
- world2.js
- gear.js
- Forum
- raceColors.js
- Races.jsx
- StructureModal.jsx
- GameCanvas.jsx
- Ranking.jsx
- HeroLook.jsx
- terrain
- App.jsx
- TilesTab.jsx
- structures.js
- RankReq.jsx
- AccountCard.jsx
- ScrollsTab.jsx
- react
- Tutorial.jsx
- divine.js
- FaithTab.jsx
- ChatDock.jsx
- StartKit.jsx
- XpRank.jsx
- RulesTab.jsx
- AGENTS.md — ia_agent / front
- spectre.js
- Story.jsx

## God Nodes (most connected - your core abstractions)
1. `api()` - 173 edges
2. `react` - 81 edges
3. `vitest` - 70 edges
4. `lucide-react` - 62 edges
5. `Empty()` - 52 edges
6. `react-redux` - 51 edges
7. `terrain()` - 36 edges
8. `Pick()` - 34 edges
9. `App()` - 33 edges
10. `MonsterDetails()` - 31 edges

## Surprising Connections (you probably didn't know these)
- `stepInto()` --calls--> `pathEnergy()`  [EXTRACTED]
  test/lib.test.js → src/lib/energy.js
- `find()` --calls--> `terrain()`  [EXTRACTED]
  test/lib.test.js → src/lib/terrain.js
- `RuleForms()` --calls--> `api()`  [EXTRACTED]
  src/admin/EntityRules.jsx → src/lib/api.js
- `RulesList()` --calls--> `api()`  [EXTRACTED]
  src/admin/EntityRules.jsx → src/lib/api.js
- `LegalEdit()` --calls--> `api()`  [EXTRACTED]
  src/admin/ForumAdmin.jsx → src/lib/api.js

## Import Cycles
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (52 total, 2 thin omitted)

### Community 0 - "MonsterDetails.jsx"
Cohesion: 0.06
Nodes (84): activationBody(), activationsBody(), activationSummary(), AFFECTS, buildingBody(), buildingDraft(), changedOnly(), ELEMENT_KIND (+76 more)

### Community 1 - "api.js"
Cohesion: 0.06
Nodes (65): lucide-react, BLANK, Categories(), CatRow(), LegalEdit(), RACES, Account(), raceName() (+57 more)

### Community 2 - "SidePanel.jsx"
Cohesion: 0.06
Nodes (65): react-dom, Rarities(), newKey(), raritiesBody(), removedKeys(), REQUIRED, slug(), Capital() (+57 more)

### Community 3 - "with"
Cohesion: 0.05
Nodes (41): cancel-in-progress, group, concurrency, environment, if, needs, runs-on, steps (+33 more)

### Community 4 - "TopBar.jsx"
Cohesion: 0.13
Nodes (29): Appearance(), CreatureIcon(), Glyph(), L, read(), stats(), StatsDock(), Chip() (+21 more)

### Community 5 - "vitest"
Cohesion: 0.09
Nodes (19): vitest, ITEM_SLOTS, moveKey(), orderKeys(), read(), useNavOrder(), MAX_TIERS, multisOf() (+11 more)

### Community 6 - "creatures.js"
Cohesion: 0.25
Nodes (36): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), buildCreature() (+28 more)

### Community 7 - "ItemsTab.jsx"
Cohesion: 0.16
Nodes (28): useCrud(), ago(), Dashboard(), KPI, blank, draft(), ItemsTab(), LevelTabs() (+20 more)

### Community 8 - "terrain.js"
Cohesion: 0.08
Nodes (26): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3 (+18 more)

### Community 9 - "Empty"
Cohesion: 0.16
Nodes (25): familyLabel(), cleanRes(), PLACE_LABEL, posLabel(), qty(), sameRes(), STAT_GROUPS, STAT_KEYS (+17 more)

### Community 10 - "Forum.jsx"
Cohesion: 0.17
Nodes (28): asChar(), AsPicker(), Author(), Badges(), Category(), Compose(), Forum(), go() (+20 more)

### Community 11 - "Guild.jsx"
Cohesion: 0.15
Nodes (23): AddCard(), Arrows(), AV, DndList(), GuildModal(), Manage(), Members(), NewRankModal() (+15 more)

### Community 12 - "TileCard.jsx"
Cohesion: 0.15
Nodes (19): cache, cellCost(), divCost(), Entity(), HEALTH, KIND, TileCard(), TileInfo() (+11 more)

### Community 13 - "entities.js"
Cohesion: 0.18
Nodes (22): three, makeLook(), hash(), BAT_PTS, batWing(), building(), capital(), creature() (+14 more)

### Community 14 - "ResourcesTab.jsx"
Cohesion: 0.23
Nodes (21): area(), cellBody(), cellLabel(), cellResource(), cellRoll(), KIND_NAME, KINDS, naturalScan() (+13 more)

### Community 15 - "relief.js"
Cohesion: 0.12
Nodes (23): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+15 more)

### Community 16 - "spellFx.js"
Cohesion: 0.18
Nodes (20): ElementSpells(), SpellEffects(), useSummonables(), AFFECTS_LABEL, capLabel(), condBody(), condSummary(), fxBody() (+12 more)

### Community 17 - "createScene"
Cohesion: 0.12
Nodes (18): coalesce(), nextDraw(), ss(), lerpHex(), waterTint(), zoneEdges(), cloudTex(), createScene() (+10 more)

### Community 18 - "StructureLook.jsx"
Cohesion: 0.21
Nodes (17): make(), RACE_TABS, StructureLook(), SGlyph(), StructureIcon(), FACTORY_GROUPS, FAMILIES, KIND_MODEL (+9 more)

### Community 19 - "package.json"
Cohesion: 0.11
Nodes (20): dependencies, lucide-react@^0.460.0, react@^18, react-dom@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies (+12 more)

### Community 20 - "index.jsx"
Cohesion: 0.15
Nodes (19): AgentTab(), Finding(), KINDS, REPRO(), ST_LABEL, STATUS, Themes(), Admin() (+11 more)

### Community 21 - "Panels.jsx"
Cohesion: 0.14
Nodes (20): Confirm(), Bless(), blessCost(), BUILD, canToggleAir(), Craft(), FaithPanel(), KV() (+12 more)

### Community 22 - "api"
Cohesion: 0.20
Nodes (19): CORE_FAMILIES, Divine(), Families(), validFamilyKey(), Cosmetics(), draftOf(), EVENTS, Payments() (+11 more)

### Community 23 - "MapLegend.jsx"
Cohesion: 0.20
Nodes (14): hex(), Hint(), LegendAngDem(), MapLegend(), Name(), RES2_BY_ID, RESOURCES2, SIDES (+6 more)

### Community 24 - "world2.js"
Cohesion: 0.13
Nodes (18): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+10 more)

### Community 25 - "gear.js"
Cohesion: 0.29
Nodes (19): axe(), bow(), glow(), gold(), HAND, lantern(), M(), mesh() (+11 more)

### Community 26 - "Forum"
Cohesion: 0.22
Nodes (17): FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), agoFr(), FolderCard(), Forum() (+9 more)

### Community 27 - "raceColors.js"
Cohesion: 0.21
Nodes (16): Post(), Badge(), GuildName(), GuildView(), RACE_FR, avatarUrl(), Identity(), RankBadge() (+8 more)

### Community 28 - "Races.jsx"
Cohesion: 0.23
Nodes (13): COMBAT_FIELDS, COMBAT_KEYS, combatBody(), CombatXp(), rankCombatValue(), RaceRules(), RULE_KEYS, rulesBody() (+5 more)

### Community 29 - "StructureModal.jsx"
Cohesion: 0.27
Nodes (11): levelXpBody(), ActionsPanel(), SCOPE, StructureModal(), activeLine(), doorLines(), REALM_FR, canLevel() (+3 more)

### Community 30 - "GameCanvas.jsx"
Cohesion: 0.20
Nodes (12): GameCanvas(), useRefreshMe(), TeleportMap(), cheb(), tpAreas(), tpEnergy(), setWorld(), A (+4 more)

### Community 31 - "Ranking.jsx"
Cohesion: 0.23
Nodes (13): clampPage(), Pager(), pagesOf(), Avatar(), EMPTY, FilterRow(), portraitUrl(), raceOf() (+5 more)

### Community 32 - "HeroLook.jsx"
Cohesion: 0.22
Nodes (12): HeroLookPick(), make(), Swatch(), Preview(), BODIES, HERO_LOOKS, hex(), LOOK_BY_KEY (+4 more)

### Community 33 - "terrain"
Cohesion: 0.28
Nodes (14): FLY, FLY_Y, LEVEL_H, levelAt(), levelLabel(), memo, ring(), ROCK (+6 more)

### Community 34 - "App.jsx"
Cohesion: 0.24
Nodes (9): Admin, App(), Compass(), KIND, Location(), read(), RankingPanel(), usePayReturn() (+1 more)

### Community 35 - "TilesTab.jsx"
Cohesion: 0.32
Nodes (10): hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, hex(), TilesTab(), COLORS, pathEnergy() (+2 more)

### Community 36 - "structures.js"
Cohesion: 0.18
Nodes (8): buildStructure(), crenels(), FAM, gable(), hallRoof(), kit(), MACHINE, TH

### Community 37 - "RankReq.jsx"
Cohesion: 0.31
Nodes (9): condBody(), condDraft(), condSummary(), MODES, Path(), RankReq(), reqBody(), reqDraft() (+1 more)

### Community 38 - "AccountCard.jsx"
Cohesion: 0.41
Nodes (9): AccountCard(), DEVICE, Logins(), when(), day(), flag(), mailState(), placeOf() (+1 more)

### Community 39 - "ScrollsTab.jsx"
Cohesion: 0.33
Nodes (8): recipeBody(), recipeDraft(), resLabel(), TARGET_LABEL, RACE_FR, RACES, ScrollsTab(), ListBar()

### Community 40 - "react"
Cohesion: 0.36
Nodes (6): react, react-redux, RuleForms(), RulesList(), Ad, admin

### Community 41 - "Tutorial.jsx"
Cohesion: 0.36
Nodes (8): ICONS, project(), spotRect(), Tutorial(), capitalOf(), cardPos(), STEPS, TUTO_EVENT

### Community 42 - "divine.js"
Cohesion: 0.36
Nodes (7): bonusesBody(), ITEM_SLOT_LABEL, ITEM_STATS, itemBody(), NUM, statsLine(), capBody()

### Community 43 - "FaithTab.jsx"
Cohesion: 0.40
Nodes (6): blessingCost(), faithBody(), STAT_LABEL, tierBody(), tierExample(), FaithTab()

### Community 44 - "ChatDock.jsx"
Cohesion: 0.49
Nodes (7): Chat(), ChatDock(), Mail(), ago(), CHANNELS, groupChat(), reSubject()

### Community 45 - "StartKit.jsx"
Cohesion: 0.61
Nodes (5): int(), kitBody(), kitDraft(), kitSummary(), StartKit()

### Community 46 - "XpRank.jsx"
Cohesion: 0.61
Nodes (5): diffLabel(), rankPercent(), rowsOf(), tableOf(), XpRank()

### Community 47 - "RulesTab.jsx"
Cohesion: 0.67
Nodes (5): FACTION_FR, pairKey(), rulesBody(), togglePair(), RulesTab()

### Community 48 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

### Community 49 - "spectre.js"
Cohesion: 0.80
Nodes (5): glow(), M(), mesh(), scythe(), spectreHero()

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `MonsterDetails.jsx`, `api.js`, `SidePanel.jsx`, `TopBar.jsx`, `vitest`, `ItemsTab.jsx`, `Empty`, `Forum.jsx`, `Guild.jsx`, `TileCard.jsx`, `ResourcesTab.jsx`, `spellFx.js`, `index.jsx`, `Panels.jsx`, `Forum`, `raceColors.js`, `Races.jsx`, `StructureModal.jsx`, `GameCanvas.jsx`, `Ranking.jsx`, `App.jsx`, `TilesTab.jsx`, `RankReq.jsx`, `AccountCard.jsx`, `ScrollsTab.jsx`, `react`, `FaithTab.jsx`, `ChatDock.jsx`, `StartKit.jsx`, `XpRank.jsx`, `RulesTab.jsx`?**
  _High betweenness centrality (0.213) - this node is a cross-community bridge._
- **Should `MonsterDetails.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.055166217430368376 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `MonsterDetails.jsx`, `api.js`, `SidePanel.jsx`, `TopBar.jsx`, `Empty`, `Forum.jsx`, `Guild.jsx`, `TileCard.jsx`, `entities.js`, `ResourcesTab.jsx`, `spellFx.js`, `createScene`, `StructureLook.jsx`, `package.json`, `MapLegend.jsx`, `Forum`, `raceColors.js`, `Races.jsx`, `StructureModal.jsx`, `GameCanvas.jsx`, `Ranking.jsx`, `HeroLook.jsx`, `terrain`, `App.jsx`, `TilesTab.jsx`, `RankReq.jsx`, `AccountCard.jsx`, `ScrollsTab.jsx`, `Tutorial.jsx`, `divine.js`, `FaithTab.jsx`, `ChatDock.jsx`, `StartKit.jsx`, `XpRank.jsx`, `Story.jsx`?**
  _High betweenness centrality (0.138) - this node is a cross-community bridge._
- **Should `api.js` be split into smaller, more focused modules?**
  _Cohesion score 0.0628174284950548 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `MonsterDetails.jsx`, `api.js`, `SidePanel.jsx`, `TopBar.jsx`, `vitest`, `creatures.js`, `ItemsTab.jsx`, `Empty`, `Forum.jsx`, `Guild.jsx`, `TileCard.jsx`, `ResourcesTab.jsx`, `spellFx.js`, `StructureLook.jsx`, `package.json`, `index.jsx`, `Panels.jsx`, `api`, `Forum`, `raceColors.js`, `Races.jsx`, `StructureModal.jsx`, `GameCanvas.jsx`, `Ranking.jsx`, `HeroLook.jsx`, `App.jsx`, `TilesTab.jsx`, `RankReq.jsx`, `AccountCard.jsx`, `ScrollsTab.jsx`, `Tutorial.jsx`, `FaithTab.jsx`, `ChatDock.jsx`, `StartKit.jsx`, `XpRank.jsx`, `RulesTab.jsx`?**
  _High betweenness centrality (0.119) - this node is a cross-community bridge._
- **Should `SidePanel.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06320109439124487 - nodes in this community are weakly interconnected._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.05226480836236934 - nodes in this community are weakly interconnected._