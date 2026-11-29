# Graph Report - front  (2026-11-29)

## Corpus Check
- 161 files · ~105,367 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .css 3, .conf 1)

## Summary
- 851 nodes · 2838 edges · 29 communities (28 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 22 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d07746b1`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- react
- vitest
- entities.js
- Guild.jsx
- Races.jsx
- Forum.jsx
- MonsterDetails.jsx
- creatures.js
- terrain.js
- with
- Login.jsx
- App.jsx
- SidePanel.jsx
- relief.js
- package.json
- ChatDock.jsx
- TileCard.jsx
- world2.js
- Panels.jsx
- TilesTab.jsx
- terrain
- createScene
- Capital.jsx
- MapLegend.jsx
- api
- StatCostsTab.jsx
- Modal
- AGENTS.md — ia_agent / front

## God Nodes (most connected - your core abstractions)
1. `api()` - 115 edges
2. `react` - 55 edges
3. `vitest` - 45 edges
4. `react-redux` - 40 edges
5. `lucide-react` - 40 edges
6. `Empty()` - 40 edges
7. `terrain()` - 34 edges
8. `confirmDel()` - 29 edges
9. `Ad` - 27 edges
10. `App()` - 26 edges

## Surprising Connections (you probably didn't know these)
- `find()` --calls--> `terrain()`  [EXTRACTED]
  test/lib.test.js → src/lib/terrain.js
- `stepInto()` --calls--> `pathEnergy()`  [EXTRACTED]
  test/lib.test.js → src/lib/energy.js
- `LegalEdit()` --calls--> `api()`  [EXTRACTED]
  src/components/ForumMod.jsx → src/lib/api.js
- `scan()` --calls--> `levelAt()`  [EXTRACTED]
  test/levels.test.js → src/lib/levels.js
- `scan()` --calls--> `terrain()`  [EXTRACTED]
  test/levels.test.js → src/lib/terrain.js

## Import Cycles
- None detected.

## Communities (29 total, 1 thin omitted)

### Community 0 - "react"
Cohesion: 0.05
Nodes (99): lucide-react, react, react-redux, ActivationEditor(), ActivationElements(), BuildingExtras(), BuildingSpells(), ResQty() (+91 more)

### Community 1 - "vitest"
Cohesion: 0.09
Nodes (37): vitest, activationBody(), activationsBody(), activationSummary(), bonusUnused(), buildingBody(), buildingDraft(), changedOnly() (+29 more)

### Community 2 - "entities.js"
Cohesion: 0.10
Nodes (38): three, Appearance(), Preview(), CreatureIcon(), Glyph(), L, CREATURE, CREATURES (+30 more)

### Community 3 - "Guild.jsx"
Cohesion: 0.11
Nodes (38): Confirm(), FmtBar(), FmtField(), PrevToggle(), rgbOf(), useFmt(), AddCard(), Arrows() (+30 more)

### Community 4 - "Races.jsx"
Cohesion: 0.10
Nodes (30): COMBAT_FIELDS, COMBAT_KEYS, combatBody(), CombatXp(), rankCombatValue(), jsonText(), RaceRules(), RULE_KEYS (+22 more)

### Community 5 - "Forum.jsx"
Cohesion: 0.11
Nodes (39): Author(), Badges(), Category(), Compose(), Forum(), go(), Home_(), Legal() (+31 more)

### Community 6 - "MonsterDetails.jsx"
Cohesion: 0.13
Nodes (33): MODELS, structureRespawnBody(), structureRespawnDraft(), FIELDS, jsonOr(), URL_KIND, capLabel(), capsToMaxCaps() (+25 more)

### Community 7 - "creatures.js"
Cohesion: 0.28
Nodes (35): anim(), batWing(), beastHead(), biped(), bird(), blob(), bug(), cephalo() (+27 more)

### Community 8 - "terrain.js"
Cohesion: 0.09
Nodes (24): CODES, FEATURES, H, ROWS, W, RARE3, RES3_BY_ID, RESOURCES3 (+16 more)

### Community 9 - "with"
Cohesion: 0.08
Nodes (27): jobs, publish, test, name, on, pull_request, push, contents (+19 more)

### Community 10 - "Login.jsx"
Cohesion: 0.17
Nodes (21): Backdrop(), CharSelect(), GIcon(), GoogleLogin(), HomeLinks(), LatestNews(), Login(), Logo() (+13 more)

### Community 11 - "App.jsx"
Cohesion: 0.17
Nodes (16): Admin, App(), Account(), RACE, raceName(), Compass(), Location(), RankingPanel() (+8 more)

### Community 12 - "SidePanel.jsx"
Cohesion: 0.14
Nodes (23): react-dom, Info(), BONUS_LABEL, condText(), DLABEL, FILTERS, fmtLock(), History() (+15 more)

### Community 13 - "relief.js"
Cohesion: 0.12
Nodes (23): base(), cellTint(), DEEP, FOREST, g2, GRASS, GRASS2, groundColor() (+15 more)

### Community 14 - "package.json"
Cohesion: 0.11
Nodes (20): dependencies, lucide-react@^0.460.0, react@^18, react-dom@^18, react-redux@^9, @reduxjs/toolkit@^2, three@^0.170.0, devDependencies (+12 more)

### Community 15 - "ChatDock.jsx"
Cohesion: 0.16
Nodes (10): ITEM_SLOTS, Chat(), ChatDock(), Mail(), ago(), CHANNELS, groupChat(), reSubject() (+2 more)

### Community 16 - "TileCard.jsx"
Cohesion: 0.18
Nodes (17): cache, cellCost(), divCost(), Entity(), HEALTH, InfoModal(), KIND, TileCard() (+9 more)

### Community 17 - "world2.js"
Cohesion: 0.13
Nodes (18): FEATURES2, H2, ROWS2, W2, CELLS, COST, FRONTIER_X, ihash() (+10 more)

### Community 18 - "Panels.jsx"
Cohesion: 0.18
Nodes (18): MapLegend(), ActionsPanel(), Bless(), blessCost(), BUILD, FaithPanel(), KV(), LOCO_FR (+10 more)

### Community 19 - "TilesTab.jsx"
Cohesion: 0.22
Nodes (13): hpPerHour(), spellSummary(), tileBody(), WORLD_LABEL, hex(), TilesTab(), COLORS, pathEnergy() (+5 more)

### Community 20 - "terrain"
Cohesion: 0.28
Nodes (14): FLY, FLY_Y, LEVEL_H, levelAt(), levelLabel(), memo, ring(), ROCK (+6 more)

### Community 21 - "createScene"
Cohesion: 0.16
Nodes (15): ss(), setWorld(), lerpHex(), waterTint(), cloudTex(), createScene(), animMotes(), applyTime() (+7 more)

### Community 22 - "Capital.jsx"
Cohesion: 0.26
Nodes (13): Capital(), capTheme(), Empty(), Filters(), itemStat(), THEME, rarClass(), Rarity() (+5 more)

### Community 23 - "MapLegend.jsx"
Cohesion: 0.27
Nodes (9): hex(), LegendAngDem(), RES2_BY_ID, RESOURCES2, SIDES, ZONES2, GROUPS, RES_BY_ID (+1 more)

### Community 24 - "api"
Cohesion: 0.27
Nodes (12): GameCanvas(), useRefreshMe(), GuildModal(), NoGuild(), Craft(), Chip(), DIRS, Gauge() (+4 more)

### Community 25 - "StatCostsTab.jsx"
Cohesion: 0.44
Nodes (9): MAX_TIERS, multisOf(), newRule(), num(), preview(), ruleBody(), STAT_LABEL, upgradeCost() (+1 more)

### Community 26 - "Modal"
Cohesion: 0.40
Nodes (6): Modal(), StructureModal(), activeLine(), doorLines(), REALM_FR, fmtWait()

### Community 27 - "AGENTS.md — ia_agent / front"
Cohesion: 0.33
Nodes (5): AGENTS.md — ia_agent / front, Conventions de code et architecture des composants, Rôle de ce dépôt, Stack et commandes, Travail dans ce dépôt

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `api()` connect `api` to `react`, `vitest`, `Guild.jsx`, `Races.jsx`, `Forum.jsx`, `MonsterDetails.jsx`, `Login.jsx`, `App.jsx`, `SidePanel.jsx`, `ChatDock.jsx`, `TileCard.jsx`, `Panels.jsx`, `TilesTab.jsx`, `Capital.jsx`, `StatCostsTab.jsx`, `Modal`?**
  _High betweenness centrality (0.166) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.05150662079032426 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `react`, `entities.js`, `Guild.jsx`, `Races.jsx`, `Forum.jsx`, `MonsterDetails.jsx`, `Login.jsx`, `App.jsx`, `package.json`, `ChatDock.jsx`, `TileCard.jsx`, `TilesTab.jsx`, `terrain`, `MapLegend.jsx`, `StatCostsTab.jsx`, `Modal`?**
  _High betweenness centrality (0.138) - this node is a cross-community bridge._
- **Should `vitest` be split into smaller, more focused modules?**
  _Cohesion score 0.09014675052410902 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `vitest`, `entities.js`, `Guild.jsx`, `Races.jsx`, `Forum.jsx`, `MonsterDetails.jsx`, `Login.jsx`, `App.jsx`, `SidePanel.jsx`, `package.json`, `ChatDock.jsx`, `TileCard.jsx`, `Panels.jsx`, `TilesTab.jsx`, `Capital.jsx`, `api`, `StatCostsTab.jsx`, `Modal`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **Should `entities.js` be split into smaller, more focused modules?**
  _Cohesion score 0.10289115646258504 - nodes in this community are weakly interconnected._
- **Should `Guild.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11285846438482887 - nodes in this community are weakly interconnected._