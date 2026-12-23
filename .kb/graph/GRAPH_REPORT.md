# Graph Report - front  (2026-12-23)

## Corpus Check
- 234 files · ~143,646 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 1189 nodes · 4147 edges · 41 communities (39 shown, 2 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 33 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `31d0eb92`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- MonsterDetails.jsx
- Panels.jsx
- TileCard.jsx
- Guild.jsx
- vitest
- Races.jsx
- with
- index.jsx
- api
- creatures.js
- Login.jsx
- CreatureIcon.jsx
- Empty
- Forum.jsx
- App.jsx
- SpellsTab.jsx
- ItemsTab.jsx
- terrain.js
- ResourcesTab.jsx
- ShopTab.jsx
- relief.js
- StructureLook.jsx
- MapLegend.jsx
- world2.js
- entities.js
- createScene
- ui.jsx
- rarities.js
- terrain
- Account.jsx
- tutorial.js
- structures.js
- StatCostsTab.jsx
- Capital.jsx
- ChatDock.jsx
- Shop.jsx
- three
- AGENTS.md — ia_agent / front
- Location.jsx
- LevelTabs.jsx

## God Nodes (most connected - your core abstractions)
1. `api()` - 164 edges
2. `react` - 79 edges
3. `vitest` - 68 edges
4. `lucide-react` - 60 edges
5. `Empty()` - 51 edges
6. `react-redux` - 48 edges
7. `App()` - 34 edges
8. `Pick()` - 34 edges
9. `terrain()` - 34 edges
10. `MonsterDetails()` - 31 edges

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

## Communities (41 total, 2 thin omitted)

### Community 0 - "MonsterDetails.jsx"
Cohesion: 0.06
Nodes (82): activationBody(), activationsBody(), activationSummary(), AFFECTS, buildingBody(), buildingDraft(), changedOnly(), ELEMENT_KIND (+74 more)

### Community 1 - "Panels.jsx"
Cohesion: 0.06
Nodes (71): Info(), ItemFilters(), toggle(), Modal(), ActionsPanel(), Bless(), blessCost(), BUILD (+63 more)

### Community 2 - "TileCard.jsx"
Cohesion: 0.07
Nodes (50): hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, hex(), TilesTab(), Badge(), GuildName() (+42 more)

### Community 3 - "Guild.jsx"
Cohesion: 0.10
Nodes (43): Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), agoFr() (+35 more)

### Community 4 - "vitest"
Cohesion: 0.05
Nodes (35): dependencies, lucide-react@^0.460.0, react@^18, react-dom@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies (+27 more)

### Community 5 - "Races.jsx"
Cohesion: 0.10
Nodes (32): COMBAT_FIELDS, COMBAT_KEYS, combatBody(), CombatXp(), rankCombatValue(), RaceRules(), RULE_KEYS, rulesBody() (+24 more)

### Community 6 - "with"
Cohesion: 0.05
Nodes (41): cancel-in-progress, group, concurrency, environment, if, needs, runs-on, steps (+33 more)

### Community 7 - "index.jsx"
Cohesion: 0.11
Nodes (28): AgentTab(), Finding(), KINDS, REPRO(), ST_LABEL, STATUS, Themes(), blessingCost() (+20 more)

### Community 8 - "api"
Cohesion: 0.13
Nodes (28): lucide-react, react, react-dom, RuleForms(), RulesList(), BLANK, Categories(), CatRow() (+20 more)

### Community 9 - "creatures.js"
Cohesion: 0.25
Nodes (37): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), buildCreature() (+29 more)

### Community 10 - "Login.jsx"
Cohesion: 0.16
Nodes (25): AccountSettings(), AuthLink(), leave(), Reset(), Verify(), Backdrop(), GIcon(), GoogleLogin() (+17 more)

### Community 11 - "CreatureIcon.jsx"
Cohesion: 0.15
Nodes (24): Appearance(), CreatureIcon(), Glyph(), L, read(), stats(), StatsDock(), Chip() (+16 more)

### Community 12 - "Empty"
Cohesion: 0.15
Nodes (28): ago(), Dashboard(), KPI, cleanRes(), PLACE_LABEL, posLabel(), qty(), RACE_LABEL (+20 more)

### Community 13 - "Forum.jsx"
Cohesion: 0.16
Nodes (28): asChar(), AsPicker(), Author(), Badges(), Category(), Compose(), Forum(), go() (+20 more)

### Community 14 - "App.jsx"
Cohesion: 0.14
Nodes (20): react-redux, Admin, App(), Compass(), GameCanvas(), useRefreshMe(), GuildModal(), NoGuild() (+12 more)

### Community 15 - "SpellsTab.jsx"
Cohesion: 0.18
Nodes (26): Conditions(), ElementSpells(), SpellEffects(), useSummonables(), blank(), draft(), numOr(), SpellsTab() (+18 more)

### Community 16 - "ItemsTab.jsx"
Cohesion: 0.15
Nodes (21): bonusesBody(), CORE_FAMILIES, Divine(), Families(), familyLabel(), ITEM_SLOT_LABEL, ITEM_SLOTS, ITEM_STATS (+13 more)

### Community 17 - "terrain.js"
Cohesion: 0.09
Nodes (24): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3 (+16 more)

### Community 18 - "ResourcesTab.jsx"
Cohesion: 0.23
Nodes (21): area(), cellBody(), cellLabel(), cellResource(), cellRoll(), KIND_NAME, KINDS, naturalScan() (+13 more)

### Community 19 - "ShopTab.jsx"
Cohesion: 0.18
Nodes (19): HeroLookPick(), make(), Swatch(), Cosmetics(), draftOf(), EVENTS, ShopTab(), Slots() (+11 more)

### Community 20 - "relief.js"
Cohesion: 0.12
Nodes (23): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+15 more)

### Community 21 - "StructureLook.jsx"
Cohesion: 0.20
Nodes (18): make(), RACE_TABS, StructureLook(), Preview(), SGlyph(), StructureIcon(), FACTORY_GROUPS, FAMILIES (+10 more)

### Community 22 - "MapLegend.jsx"
Cohesion: 0.18
Nodes (16): hex(), Hint(), LegendAngDem(), MapLegend(), Name(), COLORS, RES2_BY_ID, RESOURCES2 (+8 more)

### Community 23 - "world2.js"
Cohesion: 0.12
Nodes (20): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+12 more)

### Community 24 - "entities.js"
Cohesion: 0.22
Nodes (18): hash(), BAT_PTS, batWing(), building(), capital(), featherWing(), horn(), label() (+10 more)

### Community 25 - "createScene"
Cohesion: 0.14
Nodes (15): coalesce(), nextDraw(), ss(), zoneEdges(), cloudTex(), createScene(), animMotes(), applyTime() (+7 more)

### Community 26 - "ui.jsx"
Cohesion: 0.23
Nodes (14): useCrud(), recipeBody(), recipeDraft(), resLabel(), TARGET_LABEL, RACE_FR, RACES, ScrollsTab() (+6 more)

### Community 27 - "rarities.js"
Cohesion: 0.22
Nodes (14): Rarities(), newKey(), raritiesBody(), removedKeys(), REQUIRED, slug(), USABLE_KINDS, USABLE_LABEL (+6 more)

### Community 28 - "terrain"
Cohesion: 0.28
Nodes (14): FLY, FLY_Y, LEVEL_H, levelAt(), levelLabel(), memo, ring(), ROCK (+6 more)

### Community 29 - "Account.jsx"
Cohesion: 0.32
Nodes (12): Account(), raceName(), BugReport(), mo(), NewReport(), CharManager(), AdminLink(), GameLinks() (+4 more)

### Community 30 - "tutorial.js"
Cohesion: 0.26
Nodes (11): ICONS, Tutorial(), armTutorial(), cardPos(), closeTutorial(), STEPS, store(), TUTO_EVENT (+3 more)

### Community 31 - "structures.js"
Cohesion: 0.18
Nodes (8): buildStructure(), crenels(), FAM, gable(), hallRoof(), kit(), MACHINE, TH

### Community 32 - "StatCostsTab.jsx"
Cohesion: 0.44
Nodes (9): MAX_TIERS, multisOf(), newRule(), num(), preview(), ruleBody(), STAT_LABEL, upgradeCost() (+1 more)

### Community 33 - "Capital.jsx"
Cohesion: 0.30
Nodes (8): Capital(), capTheme(), Empty(), itemStat(), THEME, ChestGold(), goldMoves(), shopEntries()

### Community 34 - "ChatDock.jsx"
Cohesion: 0.49
Nodes (7): Chat(), ChatDock(), Mail(), ago(), CHANNELS, groupChat(), reSubject()

### Community 35 - "Shop.jsx"
Cohesion: 0.36
Nodes (8): buy(), BuySlot(), CosmeticPicker(), makeLook(), rankNo(), TITLE, money(), payReturn()

### Community 36 - "three"
Cohesion: 0.50
Nodes (6): three, glow(), M(), mesh(), scythe(), spectreHero()

### Community 37 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

### Community 38 - "Location.jsx"
Cohesion: 0.47
Nodes (4): KIND, Location(), read(), WORLDS

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `MonsterDetails.jsx`, `Panels.jsx`, `TileCard.jsx`, `Guild.jsx`, `Races.jsx`, `index.jsx`, `Login.jsx`, `Empty`, `Forum.jsx`, `App.jsx`, `SpellsTab.jsx`, `ItemsTab.jsx`, `ResourcesTab.jsx`, `ShopTab.jsx`, `ui.jsx`, `rarities.js`, `Account.jsx`, `StatCostsTab.jsx`, `Capital.jsx`, `ChatDock.jsx`, `Shop.jsx`, `LevelTabs.jsx`?**
  _High betweenness centrality (0.201) - this node is a cross-community bridge._
- **Should `MonsterDetails.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0563487530934704 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `MonsterDetails.jsx`, `Panels.jsx`, `TileCard.jsx`, `Guild.jsx`, `Races.jsx`, `index.jsx`, `Login.jsx`, `CreatureIcon.jsx`, `Empty`, `Forum.jsx`, `App.jsx`, `SpellsTab.jsx`, `ItemsTab.jsx`, `ResourcesTab.jsx`, `ShopTab.jsx`, `StructureLook.jsx`, `MapLegend.jsx`, `entities.js`, `createScene`, `ui.jsx`, `rarities.js`, `terrain`, `tutorial.js`, `StatCostsTab.jsx`, `Capital.jsx`, `ChatDock.jsx`?**
  _High betweenness centrality (0.125) - this node is a cross-community bridge._
- **Should `Panels.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06384065372829417 - nodes in this community are weakly interconnected._
- **Why does `react` connect `api` to `MonsterDetails.jsx`, `Panels.jsx`, `TileCard.jsx`, `Guild.jsx`, `vitest`, `Races.jsx`, `index.jsx`, `Login.jsx`, `CreatureIcon.jsx`, `Empty`, `Forum.jsx`, `App.jsx`, `SpellsTab.jsx`, `ItemsTab.jsx`, `ResourcesTab.jsx`, `ShopTab.jsx`, `StructureLook.jsx`, `ui.jsx`, `rarities.js`, `Account.jsx`, `tutorial.js`, `StatCostsTab.jsx`, `Capital.jsx`, `ChatDock.jsx`, `Shop.jsx`, `three`, `Location.jsx`, `LevelTabs.jsx`?**
  _High betweenness centrality (0.124) - this node is a cross-community bridge._
- **Should `TileCard.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06804214223002635 - nodes in this community are weakly interconnected._
- **Should `Guild.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09696969696969697 - nodes in this community are weakly interconnected._