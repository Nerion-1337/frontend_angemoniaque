---
title: Fiche de case à deux couches, deux portées, rareté visible, classement (race, avatar), entraînement, confirmation de pacte
slug: layers-range-rarity-ui
status: done
updated: 2026-12-02
files:
  - src/components/TileCard.jsx
  - src/components/Rarity.jsx
  - src/components/Ranking.jsx
  - src/components/SidePanel.jsx
  - src/components/Capital.jsx
  - src/components/Panels.jsx
  - src/admin/ItemsTab.jsx
  - src/admin/divine.js
  - src/admin/entityFields.js
  - src/admin/MonsterDetails.jsx
  - src/admin/MonsterParts.jsx
  - src/admin/CombatXp.jsx
  - src/admin/combatXp.js
  - src/admin/Races.jsx
  - src/admin/monsterDetails.js
symbols:
  - 
tests:
  - test/rangedRarity.test.js
  - test/combatXp.test.js
---
## Purpose
Interface du lot du 2026-11-27 (migration 46).

## Business rules
- Fiche de case : si deux entités (sol + airs), onglets « Au sol : … / Dans les airs : … » ; l'aperçu de combat envoie `?air=` ; « S'y rendre » seulement si la couche de l'acteur est libre (pas de bâtiment) ; récolte : héros seulement, aucune entité au sol.
- Portées : « Portée à distance » (caractéristique, hauteur comprise) et portée d'attaque (`attack_range`) utilisée pour s'approcher / cibler ; infobulle explicative ; admin : case « Arme à distance » sur les armes (`itemBody.ranged`, absent hors arme), libellés « Portée d'attaque », « Portée à distance », « Bonus portée à distance ».
- Rareté : `<Rarity>` (pastille colorée) et classe `rar-<clé>` (liseré) sur sac, équipement, boutique et sorts ; copie des libellés de l'admin (le code admin n'est pas livré aux joueurs).
- Classement : ligne teintée de la couleur de race (pseudo, pastille, liseré), miniature d'avatar (`/api/ranking/portrait/<pseudo>`), clic = agrandi ; sans avatar : initiale.
- Pacte : choisir une composition ouvre une confirmation (`Confirm`) avant l'appel (verrou 48 h rappelé).
- Entraînement : dans le panneau Actions, onglet Combat (sous les cibles), si le rang a `train_xp` > 0 ; sinon « Aucun entraînement pour votre rang ».
- Inventaire, caractéristiques : une carte « Portée » affichée corps à corps/distance (comme l'armure physique/magique) — corps à corps = portée de l'arme de mêlée (1 à mains nues, « — » avec une arme à distance) ; distance = `attack_range` (caractéristique + arme − 1) avec une arme à distance, sinon la caractéristique seule. Cartes centrées sur toute la largeur (retour à la ligne), libellés sur deux lignes au besoin, icône d'aide sur la ligne de la valeur.
- Inventaire, équipement : clic objet puis emplacement, OU glisser l'objet du sac sur un emplacement compatible (illuminé pendant le glisser). Les emplacements sont rendus par une fonction, pas un composant défini dans le rendu (sinon recréés en plein glisser → dépôt perdu).
- Admin monstre posé : section « Réapparition (ce monstre) » (recréé, délai, conditions sur les éléments limités) SANS la partie « Objet divin porté » (doublon des conditions ; la famille reste celle copiée du type) ; XP au tueur et XP au coup réglables en fin de butin (`InstXp`).
- Admin : types de monstre (groupe « Rang et récompenses ») et structures : « XP à chaque coup porté » ; Races & Rangs : panneau des valeurs générales (`CombatXp`, `combatXp.js`) et, par rang, champs vides = valeur générale (envoyés `null`, indication « générale : N »).
- Fiche de case : une structure non invulnérable, pas à soi, hors zone sacrée, s'attaque (`targetBuildingId`) ; points de structure affichés.

## Gotchas
- `Rarity.jsx` duplique les libellés de `admin/rarity.js` : garder les deux listes alignées.

## Tests
`test/rangedRarity.test.js` (itemBody.ranged, rarClass) ; `test/combatXp.test.js` (valeurs générales, vide = null).
