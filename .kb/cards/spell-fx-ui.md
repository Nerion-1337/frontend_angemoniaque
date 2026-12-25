---
title: Onglet Sorts : éditeur des effets (moteur de sorts) et liens ; sorts liés en jeu
slug: spell-fx-ui
status: done
updated: 2026-12-24
files:
  - src/lib/dots.js
  - src/components/TopBar.jsx
  - src/admin/SpellsTab.jsx
  - src/admin/SpellFx.jsx
  - src/admin/ItemsTab.jsx
  - src/admin/MonsterDetails.jsx
  - src/lib/spellFx.js
symbols:
  - src/lib/spellFx.js:fxBody
  - src/lib/spellFx.js:fxSummary
tests:
  - test/dots.test.js
  - test/spellFx.test.js
---
## Purpose
Onglet admin « Sorts » : éditeur des effets du moteur de sorts et gestion des liens du sort ; en jeu, le panneau Actions indique la
provenance et le résumé des effets de chaque sort lançable.

## Business rules
- (2026-12-04) Barre du haut : repère bouclier (`shieldChip`, lib/dots.js) = énergie / max, +régénération/h, temps restant (aucun si sans fin) ; au survol, le détail par sort. Absent sans bouclier.
- (98) Téléportation (même carte, autre monde) : voir `death-teleport-ui`.
- Bouclier : case « Le sort pose un bouclier » (énergie max, régénération / h) ; résumé « bouclier 50 (+5/h) ».
- Barre du haut : UN seul repère (`dotChip`) — total par heure (dégâts / soin) et durée la plus longue ; au survol, le détail de chaque sort.
- Barre du haut : une puce par effet par heure en cours (`dotChips`, lib/dots.js) — « −6/h · 1 h 40 » (rouge) ou « +5/h · 30 min » (vert), titre : sort, montant, temps restant. Classe `hdot` (`.dot` est déjà prise par la carte).
- (2026-12-04) Sorts v2 : formulaire réduit (nom, description, rareté, plafond nombre / %, XP, énergie, énergie divine, délai) ; effets : cible, portée (0 = soi-même), rayon, touche, durée, dégâts et régénération (par heure avec une durée, + instantanés), caractéristiques (temporaires / définitives), invocation (rappelée après la durée) ; `Conditions` (ressources, objets, dégâts subis, caractéristiques perdues), réutilisé par les objets. `fxV2` relit les anciens effets.
- Admin Sorts : champ « Délai avant de relancer (heures ; 0 = aucun) » → `cooldownH` (décimales permises, 0,25 en 0,25), relu depuis `cooldown_h`.
- Case « Effets paramétrés » décochée → `effects = {}` (sort historique selon son genre).
- Cible soi / unique / zone ; portée seulement hors « soi » ; rayon seulement en zone ; camp touché ; dégâts, soin, dégâts sur la durée (jamais mortels) ; caractéristiques ± ; durée (0 = permanent) seulement si une capacité est modifiée (`fxBody` borne tout).
- « Rendre / retirer » (PV, énergie, énergie divine) agit sur la valeur actuelle sans dépasser le max ; « max » change la capacité.
- Invocation (lot D) : case « Le sort invoque un élément », genre Monstre (s'il est montable, le lanceur peut monter dessus) / Objet (quantité 1–99) / Bâtiment, durée en heures (0 = permanent) ; sans élément choisi → `summon: null`.
- Plus de liens dans l'onglet Sorts : les sorts se lient depuis la fiche de l'élément (`ElementSpells`) — objet (en continu, à activer, au coup porté, à l'attaque reçue), monstre (onglet Capacités, « En tant que monture » : en continu, à activer) ; bâtiments : éditeur de sorts de la structure (lot 4). Suppression confirmée.
- Le résumé `fxSummary` est le même dans l'admin et dans le jeu.

## Gotchas
- `SpellFx.jsx` (composants) et `spellFx.js` (fonctions) : importer avec l'extension.
- Les sélecteurs dans une `.row` admin ont une largeur automatique (règle `.admin .row select`) : sans elle, ils prennent toute la ligne.

## Tests
`test/spellFx.test.js` (moteur désactivé → {}, bornes et nettoyage de `fxBody`, `fxSummary`, invocation, modes de lien par élément).
