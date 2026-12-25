# Graph Report - front  (2026-12-25)

## Corpus Check
- 261 files · ~203,460 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 1549 nodes · 5160 edges · 59 communities (56 shown, 3 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 77 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f5ecb2d4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Guild.jsx
- MonsterDetails.jsx
- react
- ItemsTab.jsx
- Forum.jsx
- vivant.py
- creatures.py
- Panels.jsx
- Site
- building.js
- with
- Races.jsx
- SidePanel.jsx
- spellFx.js
- creatures.js
- Login.jsx
- App.jsx
- Etre
- PlayersTab.jsx
- terrain.js
- StructuresTab.jsx
- api
- CreatureIcon.jsx
- math
- Dur
- relief.js
- entities.js
- ResourcesTab.jsx
- StructureLook.jsx
- world2.js
- heros.py
- package.json
- ResourceMap.jsx
- gear.js
- TopBar.jsx
- Account.jsx
- energy.js
- createScene
- vitest
- rarities.js
- terrain
- HeroLook.jsx
- graphics.test.js
- Shop.jsx
- scene.js
- hd.js
- structures.js
- AccountCard.jsx
- ChatDock.jsx
- Tutorial.jsx
- statCosts.js
- compressImage.js
- banc.js
- AGENTS.md — ia_agent / front
- elemental
- navOrder.js
- spectre.js
- ChestGold.jsx

## God Nodes (most connected - your core abstractions)
1. `api()` - 173 edges
2. `react` - 82 edges
3. `vitest` - 71 edges
4. `lucide-react` - 63 edges
5. `Empty()` - 52 edges
6. `react-redux` - 51 edges
7. `terrain()` - 37 edges
8. `createScene()` - 36 edges
9. `Pick()` - 34 edges
10. `App()` - 33 edges

## Surprising Connections (you probably didn't know these)
- `find()` --calls--> `terrain()`  [EXTRACTED]
  test/lib.test.js → src/lib/terrain.js
- `galerie()` --calls--> `makeEntity()`  [EXTRACTED]
  modeles/banc/banc.js → src/three/entities.js
- `jeu()` --calls--> `createScene()`  [EXTRACTED]
  modeles/banc/banc.js → src/three/scene.js
- `stepInto()` --calls--> `pathEnergy()`  [EXTRACTED]
  test/lib.test.js → src/lib/energy.js
- `pret()` --calls--> `hdProgress()`  [EXTRACTED]
  modeles/banc/banc.js → src/three/hd.js

## Import Cycles
- 2-file cycle: `src/components/AccountSettings.jsx -> src/components/Login.jsx -> src/components/AccountSettings.jsx`

## Communities (59 total, 3 thin omitted)

### Community 0 - "Guild.jsx"
Cohesion: 0.05
Nodes (80): Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), agoFr() (+72 more)

### Community 1 - "MonsterDetails.jsx"
Cohesion: 0.09
Nodes (48): structureRespawnBody(), structureRespawnDraft(), FIELDS, jsonOr(), URL_KIND, AI_FIELDS, AI_MODES, AI_TYPE (+40 more)

### Community 2 - "react"
Cohesion: 0.10
Nodes (38): lucide-react, react, react-redux, AgentTab(), Finding(), KINDS, REPRO(), ST_LABEL (+30 more)

### Community 3 - "ItemsTab.jsx"
Cohesion: 0.10
Nodes (41): useCrud(), Families(), familyLabel(), blank, draft(), ItemsTab(), LevelTabs(), USABLE_KINDS (+33 more)

### Community 4 - "Forum.jsx"
Cohesion: 0.09
Nodes (46): BLANK, Categories(), CatRow(), LegalEdit(), RACES, History(), BugStatus(), BugThread() (+38 more)

### Community 5 - "vivant.py"
Cohesion: 0.06
Nodes (14): P(), tache(), bake_parts(), export(), organic(), tube(), branch(), leafcard() (+6 more)

### Community 6 - "creatures.py"
Cohesion: 0.12
Nodes (33): ailes(), biped(), bird(), bug(), cephalo(), cornes(), crane(), crocs() (+25 more)

### Community 7 - "Panels.jsx"
Cohesion: 0.12
Nodes (37): CreatureIcon(), Modal(), ActionsPanel(), Bless(), blessCost(), BUILD, canToggleAir(), Craft() (+29 more)

### Community 8 - "Site"
Cohesion: 0.08
Nodes (3): Mesh, Site, window()

### Community 9 - "building.js"
Cohesion: 0.10
Nodes (31): activationBody(), activationsBody(), AFFECTS, buildingBody(), buildingDraft(), changedOnly(), ELEMENT_KIND, elementDraft() (+23 more)

### Community 10 - "with"
Cohesion: 0.05
Nodes (41): cancel-in-progress, group, concurrency, environment, if, needs, runs-on, steps (+33 more)

### Community 11 - "Races.jsx"
Cohesion: 0.12
Nodes (28): COMBAT_FIELDS, COMBAT_KEYS, combatBody(), CombatXp(), rankCombatValue(), jsonText(), RaceRules(), RULE_KEYS (+20 more)

### Community 12 - "SidePanel.jsx"
Cohesion: 0.11
Nodes (33): react-dom, Capital(), capTheme(), Empty(), itemStat(), THEME, Info(), ItemFilters() (+25 more)

### Community 13 - "spellFx.js"
Cohesion: 0.09
Nodes (26): bonusesBody(), CORE_FAMILIES, ITEM_SLOT_LABEL, ITEM_SLOTS, ITEM_STATS, itemBody(), NUM, statsLine() (+18 more)

### Community 14 - "creatures.js"
Cohesion: 0.28
Nodes (35): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+27 more)

### Community 15 - "Login.jsx"
Cohesion: 0.16
Nodes (23): AuthLink(), leave(), Reset(), Verify(), Backdrop(), GIcon(), GoogleLogin(), HomeLinks() (+15 more)

### Community 16 - "App.jsx"
Cohesion: 0.13
Nodes (22): Admin, App(), Compass(), GameCanvas(), HdProgress(), useRefreshMe(), Location(), read() (+14 more)

### Community 17 - "Etre"
Cohesion: 0.08
Nodes (5): anneaux(), Chair, Etre, g2b(), poser_poids()

### Community 18 - "PlayersTab.jsx"
Cohesion: 0.16
Nodes (24): validFamilyKey(), cleanRes(), PLACE_LABEL, posLabel(), qty(), sameRes(), STAT_GROUPS, STAT_KEYS (+16 more)

### Community 19 - "terrain.js"
Cohesion: 0.09
Nodes (24): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, BURN_DAMAGE (+16 more)

### Community 20 - "StructuresTab.jsx"
Cohesion: 0.20
Nodes (23): ActivationEditor(), ActivationElements(), BuildingExtras(), BuildingSpells(), DeathPlace(), linkPending(), ResQty(), Divine() (+15 more)

### Community 21 - "api"
Cohesion: 0.16
Nodes (23): RuleForms(), RulesList(), HeroLookPick(), Swatch(), Cosmetics(), draftOf(), EVENTS, Payments() (+15 more)

### Community 22 - "CreatureIcon.jsx"
Cohesion: 0.17
Nodes (18): Appearance(), Glyph(), L, creatureHD(), Preview(), CREATURE, CREATURES, designFor() (+10 more)

### Community 23 - "math"
Cohesion: 0.13
Nodes (16): F(), merlons_line(), petals(), capitale(), herse(), m_abysses(), m_arides(), m_bois() (+8 more)

### Community 25 - "relief.js"
Cohesion: 0.12
Nodes (23): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+15 more)

### Community 26 - "entities.js"
Cohesion: 0.18
Nodes (22): three, BAT_PTS, batWing(), capital(), classic(), creature(), featherWing(), fitCreature() (+14 more)

### Community 27 - "ResourcesTab.jsx"
Cohesion: 0.25
Nodes (20): activationSummary(), area(), cellBody(), cellLabel(), cellResource(), cellRoll(), KIND_NAME, KINDS (+12 more)

### Community 28 - "StructureLook.jsx"
Cohesion: 0.21
Nodes (18): make(), RACE_TABS, StructureLook(), SGlyph(), StructureIcon(), FACTORY_GROUPS, FAMILIES, KIND_MODEL (+10 more)

### Community 29 - "world2.js"
Cohesion: 0.12
Nodes (20): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+12 more)

### Community 30 - "heros.py"
Cohesion: 0.19
Nodes (15): jupe(), bras_mains(), cape(), w(), capuche(), coiffure(), equipement(), heros() (+7 more)

### Community 31 - "package.json"
Cohesion: 0.11
Nodes (20): dependencies, lucide-react@^0.460.0, react@^18, react-dom@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies (+12 more)

### Community 32 - "ResourceMap.jsx"
Cohesion: 0.19
Nodes (15): KIND_COLOR, RES_COLOR, hex(), Hint(), LegendAngDem(), MapLegend(), Name(), RES2_BY_ID (+7 more)

### Community 33 - "gear.js"
Cohesion: 0.29
Nodes (19): axe(), bow(), glow(), gold(), HAND, lantern(), M(), mesh() (+11 more)

### Community 34 - "TopBar.jsx"
Cohesion: 0.24
Nodes (14): read(), stats(), StatsDock(), Chip(), DirArrow(), DIRS, Gauge(), TopBar() (+6 more)

### Community 35 - "Account.jsx"
Cohesion: 0.28
Nodes (15): Account(), raceName(), AccountSettings(), BugReport(), mo(), NewReport(), CharManager(), AdminLink() (+7 more)

### Community 36 - "energy.js"
Cohesion: 0.18
Nodes (13): hpPerHour(), spellSummary(), WORLD_LABEL, COLORS, pathEnergy(), water(), RES_BY_ID, costOf() (+5 more)

### Community 37 - "createScene"
Cohesion: 0.18
Nodes (14): ss(), zoneEdges(), freeTree(), withHD(), createScene(), animMotes(), applyTime(), buildGrid() (+6 more)

### Community 38 - "vitest"
Cohesion: 0.16
Nodes (4): vitest, PANELS, html, walk()

### Community 39 - "rarities.js"
Cohesion: 0.28
Nodes (11): Rarities(), newKey(), raritiesBody(), removedKeys(), REQUIRED, slug(), applyRarities(), loadRarities() (+3 more)

### Community 40 - "terrain"
Cohesion: 0.26
Nodes (14): FLY, FLY_Y, LEVEL_H, levelAt(), levelLabel(), memo, ring(), ROCK (+6 more)

### Community 41 - "HeroLook.jsx"
Cohesion: 0.27
Nodes (9): make(), BODIES, HERO_LOOKS, hex(), LOOK_BY_KEY, lookFor(), person(), rankOf() (+1 more)

### Community 42 - "graphics.test.js"
Cohesion: 0.26
Nodes (9): ICON, GFX, gfx(), GFX_EVENT, setGfx(), sub(), useGfx(), DECOR (+1 more)

### Community 43 - "Shop.jsx"
Cohesion: 0.24
Nodes (13): buy(), BuySlot(), CosmeticPicker(), makeLook(), rankNo(), StorageBuy(), TITLE, useOnPaid() (+5 more)

### Community 44 - "scene.js"
Cohesion: 0.21
Nodes (11): hdFile(), coalesce(), nextDraw(), hash(), groundShader(), loadNature(), SOL, strip() (+3 more)

### Community 45 - "hd.js"
Cohesion: 0.20
Nodes (11): alive(), ANIM, animated(), data(), loadHD(), pending, progress(), ready (+3 more)

### Community 46 - "structures.js"
Cohesion: 0.19
Nodes (8): buildStructure(), crenels(), FAM, gable(), hallRoof(), kit(), MACHINE, TH

### Community 47 - "AccountCard.jsx"
Cohesion: 0.41
Nodes (9): AccountCard(), DEVICE, Logins(), when(), day(), flag(), mailState(), placeOf() (+1 more)

### Community 48 - "ChatDock.jsx"
Cohesion: 0.49
Nodes (7): Chat(), ChatDock(), Mail(), ago(), CHANNELS, groupChat(), reSubject()

### Community 49 - "Tutorial.jsx"
Cohesion: 0.42
Nodes (7): ICONS, project(), spotRect(), Tutorial(), capitalOf(), cardPos(), STEPS

### Community 50 - "statCosts.js"
Cohesion: 0.44
Nodes (7): MAX_TIERS, multisOf(), num(), preview(), ruleBody(), STAT_LABEL, upgradeCost()

### Community 51 - "compressImage.js"
Cohesion: 0.39
Nodes (7): ATTEMPTS, compressImage(), fitSize(), KEEP, MAX_BYTES, MAX_IMAGES, toBase64()

### Community 52 - "banc.js"
Cohesion: 0.57
Nodes (6): el, galerie(), jeu(), pret(), stop(), hdProgress()

### Community 53 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

### Community 54 - "elemental"
Cohesion: 0.40
Nodes (3): elemental(), roc(), blob()

### Community 55 - "navOrder.js"
Cohesion: 0.67
Nodes (4): moveKey(), orderKeys(), read(), useNavOrder()

### Community 56 - "spectre.js"
Cohesion: 0.80
Nodes (5): glow(), M(), mesh(), scythe(), spectreHero()

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `Guild.jsx`, `MonsterDetails.jsx`, `react`, `ItemsTab.jsx`, `Forum.jsx`, `Panels.jsx`, `building.js`, `Races.jsx`, `SidePanel.jsx`, `Login.jsx`, `App.jsx`, `PlayersTab.jsx`, `StructuresTab.jsx`, `ResourcesTab.jsx`, `TopBar.jsx`, `Account.jsx`, `rarities.js`, `Shop.jsx`, `AccountCard.jsx`, `ChatDock.jsx`?**
  _High betweenness centrality (0.129) - this node is a cross-community bridge._
- **Should `Guild.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.053737373737373736 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `Guild.jsx`, `MonsterDetails.jsx`, `ItemsTab.jsx`, `Forum.jsx`, `Panels.jsx`, `building.js`, `Races.jsx`, `spellFx.js`, `Login.jsx`, `App.jsx`, `PlayersTab.jsx`, `api`, `CreatureIcon.jsx`, `entities.js`, `ResourcesTab.jsx`, `StructureLook.jsx`, `package.json`, `ResourceMap.jsx`, `TopBar.jsx`, `energy.js`, `createScene`, `rarities.js`, `terrain`, `HeroLook.jsx`, `graphics.test.js`, `scene.js`, `AccountCard.jsx`, `ChatDock.jsx`, `Tutorial.jsx`, `statCosts.js`, `compressImage.js`, `navOrder.js`, `ChestGold.jsx`?**
  _High betweenness centrality (0.104) - this node is a cross-community bridge._
- **Should `MonsterDetails.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0912568306010929 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Guild.jsx`, `MonsterDetails.jsx`, `ItemsTab.jsx`, `Forum.jsx`, `Panels.jsx`, `Races.jsx`, `SidePanel.jsx`, `Login.jsx`, `App.jsx`, `PlayersTab.jsx`, `StructuresTab.jsx`, `api`, `CreatureIcon.jsx`, `ResourcesTab.jsx`, `StructureLook.jsx`, `package.json`, `ResourceMap.jsx`, `TopBar.jsx`, `Account.jsx`, `rarities.js`, `HeroLook.jsx`, `graphics.test.js`, `Shop.jsx`, `AccountCard.jsx`, `ChatDock.jsx`, `Tutorial.jsx`, `navOrder.js`, `ChestGold.jsx`?**
  _High betweenness centrality (0.082) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.0987012987012987 - nodes in this community are weakly interconnected._
- **Should `ItemsTab.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10437710437710437 - nodes in this community are weakly interconnected._