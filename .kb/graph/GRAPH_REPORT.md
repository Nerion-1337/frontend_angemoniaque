# Graph Report - front  (2026-12-24)

## Corpus Check
- 238 files · ~147,450 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 1226 nodes · 4277 edges · 47 communities (43 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 33 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9dd16e82`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- MonsterDetails.jsx
- Guild.jsx
- SidePanel.jsx
- Races.jsx
- Forum.jsx
- Login.jsx
- with
- Panels.jsx
- Empty
- ShopTab.jsx
- terrain
- creatures.js
- SpellsTab.jsx
- index.jsx
- BugReport.jsx
- App.jsx
- ItemsTab.jsx
- relief.js
- gear.js
- api
- terrain.js
- entities.js
- CreatureIcon.jsx
- ResourcesTab.jsx
- ResourceMap.jsx
- StructureLook.jsx
- world2.js
- rarities.js
- TopBar.jsx
- ui.jsx
- vitest
- package.json
- energy.js
- structures.js
- AccountCard.jsx
- StatCostsTab.jsx
- ChatDock.jsx
- ItemFilters.jsx
- Tutorial.jsx
- dependencies
- AGENTS.md — ia_agent / front
- navOrder.js
- Location.jsx
- ChestGold.jsx
- equipment.test.js
- cellSpells.test.js

## God Nodes (most connected - your core abstractions)
1. `api()` - 171 edges
2. `react` - 80 edges
3. `vitest` - 69 edges
4. `lucide-react` - 61 edges
5. `Empty()` - 52 edges
6. `react-redux` - 50 edges
7. `Pick()` - 34 edges
8. `terrain()` - 34 edges
9. `App()` - 32 edges
10. `MonsterDetails()` - 31 edges

## Surprising Connections (you probably didn't know these)
- `find()` --calls--> `terrain()`  [EXTRACTED]
  test/lib.test.js → src/lib/terrain.js
- `stepInto()` --calls--> `pathEnergy()`  [EXTRACTED]
  test/lib.test.js → src/lib/energy.js
- `LegalEdit()` --calls--> `api()`  [EXTRACTED]
  src/admin/ForumAdmin.jsx → src/lib/api.js
- `make()` --calls--> `person()`  [EXTRACTED]
  src/admin/HeroLook.jsx → src/three/entities.js
- `ResourcesTab()` --indirect_call--> `groupDraft()`  [INFERRED]
  src/admin/ResourcesTab.jsx → src/admin/building.js

## Import Cycles
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (47 total, 4 thin omitted)

### Community 0 - "MonsterDetails.jsx"
Cohesion: 0.06
Nodes (76): activationBody(), activationsBody(), AFFECTS, buildingBody(), buildingDraft(), changedOnly(), ELEMENT_KIND, elementDraft() (+68 more)

### Community 1 - "Guild.jsx"
Cohesion: 0.06
Nodes (67): Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), agoFr() (+59 more)

### Community 2 - "SidePanel.jsx"
Cohesion: 0.11
Nodes (41): react-dom, Capital(), capTheme(), Empty(), itemStat(), THEME, Info(), Modal() (+33 more)

### Community 3 - "Races.jsx"
Cohesion: 0.09
Nodes (34): groupDraft(), groupSummary(), ActivationEditor(), COMBAT_FIELDS, COMBAT_KEYS, combatBody(), CombatXp(), rankCombatValue() (+26 more)

### Community 4 - "Forum.jsx"
Cohesion: 0.10
Nodes (40): asChar(), AsPicker(), Author(), Badges(), Category(), Compose(), Forum(), go() (+32 more)

### Community 5 - "Login.jsx"
Cohesion: 0.12
Nodes (32): AccountSettings(), AuthLink(), leave(), Reset(), Verify(), Backdrop(), CharCard(), CharManager() (+24 more)

### Community 6 - "with"
Cohesion: 0.05
Nodes (41): cancel-in-progress, group, concurrency, environment, if, needs, runs-on, steps (+33 more)

### Community 7 - "Panels.jsx"
Cohesion: 0.11
Nodes (31): ActionsPanel(), Bless(), blessCost(), BUILD, canToggleAir(), Craft(), KV(), LOCO_FR (+23 more)

### Community 8 - "Empty"
Cohesion: 0.13
Nodes (32): ago(), Dashboard(), KPI, Pick(), cleanRes(), PLACE_LABEL, posLabel(), qty() (+24 more)

### Community 9 - "ShopTab.jsx"
Cohesion: 0.12
Nodes (32): HeroLookPick(), make(), Swatch(), Cosmetics(), draftOf(), EVENTS, Payments(), ShopTab() (+24 more)

### Community 10 - "terrain"
Cohesion: 0.11
Nodes (29): FLY, FLY_Y, LEVEL_H, levelAt(), levelLabel(), memo, ring(), ROCK (+21 more)

### Community 11 - "creatures.js"
Cohesion: 0.28
Nodes (35): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+27 more)

### Community 12 - "SpellsTab.jsx"
Cohesion: 0.16
Nodes (27): ElementSpells(), SpellEffects(), useSummonables(), blank(), draft(), numOr(), SpellsTab(), toBody() (+19 more)

### Community 13 - "index.jsx"
Cohesion: 0.12
Nodes (26): AgentTab(), Finding(), KINDS, REPRO(), ST_LABEL, STATUS, Themes(), blessingCost() (+18 more)

### Community 14 - "BugReport.jsx"
Cohesion: 0.12
Nodes (26): BLANK, Categories(), CatRow(), LegalEdit(), RACES, History(), mo(), NewReport() (+18 more)

### Community 15 - "App.jsx"
Cohesion: 0.15
Nodes (20): Admin, App(), Account(), raceName(), BugReport(), Compass(), GameCanvas(), useRefreshMe() (+12 more)

### Community 16 - "ItemsTab.jsx"
Cohesion: 0.16
Nodes (22): bonusesBody(), CORE_FAMILIES, Divine(), Families(), familyLabel(), ITEM_SLOT_LABEL, ITEM_STATS, itemBody() (+14 more)

### Community 17 - "relief.js"
Cohesion: 0.11
Nodes (26): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+18 more)

### Community 18 - "gear.js"
Cohesion: 0.20
Nodes (25): axe(), bow(), GEAR, glow(), gold(), HAND, lantern(), M() (+17 more)

### Community 19 - "api"
Cohesion: 0.25
Nodes (12): lucide-react, react, react-redux, RuleForms(), RulesList(), levelXpBody(), FACTION_FR, rulesBody() (+4 more)

### Community 20 - "terrain.js"
Cohesion: 0.10
Nodes (22): CODES, FEATURES, H, ROWS, W, RARE3, BURN_DAMAGE, BY_CODE (+14 more)

### Community 21 - "entities.js"
Cohesion: 0.19
Nodes (21): three, hash(), buildCreature(), BAT_PTS, batWing(), building(), capital(), creature() (+13 more)

### Community 22 - "CreatureIcon.jsx"
Cohesion: 0.20
Nodes (17): Appearance(), CreatureIcon(), Glyph(), L, Preview(), CREATURE, CREATURES, designFor() (+9 more)

### Community 23 - "ResourcesTab.jsx"
Cohesion: 0.24
Nodes (21): activationSummary(), area(), cellBody(), cellLabel(), cellResource(), cellRoll(), KIND_NAME, KINDS (+13 more)

### Community 24 - "ResourceMap.jsx"
Cohesion: 0.18
Nodes (16): KIND_COLOR, hex(), Hint(), LegendAngDem(), MapLegend(), Name(), RES2_BY_ID, RESOURCES2 (+8 more)

### Community 25 - "StructureLook.jsx"
Cohesion: 0.21
Nodes (17): make(), RACE_TABS, StructureLook(), SGlyph(), StructureIcon(), FACTORY_GROUPS, FAMILIES, KIND_MODEL (+9 more)

### Community 26 - "world2.js"
Cohesion: 0.13
Nodes (18): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+10 more)

### Community 27 - "rarities.js"
Cohesion: 0.22
Nodes (14): Rarities(), newKey(), raritiesBody(), removedKeys(), REQUIRED, slug(), USABLE_KINDS, USABLE_LABEL (+6 more)

### Community 28 - "TopBar.jsx"
Cohesion: 0.24
Nodes (14): read(), stats(), StatsDock(), Chip(), DirArrow(), DIRS, Gauge(), TopBar() (+6 more)

### Community 29 - "ui.jsx"
Cohesion: 0.23
Nodes (13): useCrud(), recipeBody(), recipeDraft(), resLabel(), TARGET_LABEL, RACE_FR, RACES, ScrollsTab() (+5 more)

### Community 30 - "vitest"
Cohesion: 0.15
Nodes (4): vitest, PANELS, html, walk()

### Community 31 - "package.json"
Cohesion: 0.18
Nodes (12): devDependencies, vite@^5, @vitejs/plugin-react@^4, vitest@^2, name, scripts, build, dev (+4 more)

### Community 32 - "energy.js"
Cohesion: 0.23
Nodes (10): hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, COLORS, pathEnergy(), water(), costOf() (+2 more)

### Community 33 - "structures.js"
Cohesion: 0.18
Nodes (8): buildStructure(), crenels(), FAM, gable(), hallRoof(), kit(), MACHINE, TH

### Community 34 - "AccountCard.jsx"
Cohesion: 0.41
Nodes (9): AccountCard(), DEVICE, Logins(), when(), day(), flag(), mailState(), placeOf() (+1 more)

### Community 35 - "StatCostsTab.jsx"
Cohesion: 0.44
Nodes (9): MAX_TIERS, multisOf(), newRule(), num(), preview(), ruleBody(), STAT_LABEL, upgradeCost() (+1 more)

### Community 36 - "ChatDock.jsx"
Cohesion: 0.49
Nodes (7): Chat(), ChatDock(), Mail(), ago(), CHANNELS, groupChat(), reSubject()

### Community 37 - "ItemFilters.jsx"
Cohesion: 0.31
Nodes (8): Badge(), ItemFilters(), toggle(), isDark(), RARITY_COLOR, CAT_LETTER, CATS, NO_FILTER

### Community 38 - "Tutorial.jsx"
Cohesion: 0.42
Nodes (7): ICONS, project(), spotRect(), Tutorial(), capitalOf(), cardPos(), STEPS

### Community 39 - "dependencies"
Cohesion: 0.25
Nodes (8): dependencies, lucide-react@^0.460.0, react@^18, react-dom@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, @reduxjs/toolkit

### Community 40 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

### Community 41 - "navOrder.js"
Cohesion: 0.67
Nodes (4): moveKey(), orderKeys(), read(), useNavOrder()

### Community 42 - "Location.jsx"
Cohesion: 0.47
Nodes (4): KIND, Location(), read(), WORLDS

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `MonsterDetails.jsx`, `Guild.jsx`, `SidePanel.jsx`, `Races.jsx`, `Forum.jsx`, `Login.jsx`, `Panels.jsx`, `Empty`, `ShopTab.jsx`, `SpellsTab.jsx`, `index.jsx`, `BugReport.jsx`, `App.jsx`, `ItemsTab.jsx`, `ResourcesTab.jsx`, `rarities.js`, `TopBar.jsx`, `ui.jsx`, `AccountCard.jsx`, `StatCostsTab.jsx`, `ChatDock.jsx`?**
  _High betweenness centrality (0.210) - this node is a cross-community bridge._
- **Should `MonsterDetails.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05745614035087719 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `MonsterDetails.jsx`, `Guild.jsx`, `Races.jsx`, `Forum.jsx`, `Login.jsx`, `Panels.jsx`, `Empty`, `ShopTab.jsx`, `terrain`, `SpellsTab.jsx`, `index.jsx`, `BugReport.jsx`, `App.jsx`, `ItemsTab.jsx`, `entities.js`, `CreatureIcon.jsx`, `ResourcesTab.jsx`, `ResourceMap.jsx`, `StructureLook.jsx`, `rarities.js`, `TopBar.jsx`, `ui.jsx`, `package.json`, `energy.js`, `AccountCard.jsx`, `StatCostsTab.jsx`, `ChatDock.jsx`, `Tutorial.jsx`, `navOrder.js`, `ChestGold.jsx`, `equipment.test.js`, `cellSpells.test.js`?**
  _High betweenness centrality (0.148) - this node is a cross-community bridge._
- **Should `Guild.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06473953628425173 - nodes in this community are weakly interconnected._
- **Why does `react` connect `api` to `MonsterDetails.jsx`, `Guild.jsx`, `SidePanel.jsx`, `Races.jsx`, `Forum.jsx`, `Login.jsx`, `Panels.jsx`, `Empty`, `ShopTab.jsx`, `SpellsTab.jsx`, `index.jsx`, `BugReport.jsx`, `App.jsx`, `ItemsTab.jsx`, `CreatureIcon.jsx`, `ResourcesTab.jsx`, `ResourceMap.jsx`, `StructureLook.jsx`, `rarities.js`, `TopBar.jsx`, `ui.jsx`, `package.json`, `AccountCard.jsx`, `StatCostsTab.jsx`, `ChatDock.jsx`, `Tutorial.jsx`, `dependencies`, `navOrder.js`, `Location.jsx`, `ChestGold.jsx`?**
  _High betweenness centrality (0.129) - this node is a cross-community bridge._
- **Should `SidePanel.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1130952380952381 - nodes in this community are weakly interconnected._
- **Should `Races.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09485815602836879 - nodes in this community are weakly interconnected._