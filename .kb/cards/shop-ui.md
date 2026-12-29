---
title: Boutique en jeu (avatar, blason, apparence 3D, places) et admin Boutique ; catalogue des apparences de héros
slug: shop-ui
status: done
updated: 2026-12-29
files:
  - src/components/SidePanel.jsx
  - src/components/Shop.jsx
  - src/lib/shop.js
  - src/admin/ShopTab.jsx
  - src/admin/ShopPrices.jsx
  - src/admin/picks.jsx
  - src/admin/HeroLook.jsx
  - src/lib/heroLooks.js
  - src/components/LookPreview.jsx
  - src/three/gear.js
  - src/three/gear2.js
symbols:
  - src/components/Shop.jsx:StorageBuy
  - src/components/Shop.jsx:CosmeticPicker
  - src/components/Shop.jsx:usePayReturn
  - src/components/Shop.jsx:BuySlot
  - src/lib/shop.js:money
  - src/lib/shop.js:toCents
  - src/lib/shop.js:payReturn
  - src/lib/heroLooks.js:lookFor
  - src/admin/HeroLook.jsx:HeroLookPick
  - src/admin/ShopTab.jsx:ShopTab
  - src/three/gear.js:addGear
  - src/three/gear.js:GEAR
  - src/three/gear.js:lantern
tests:
  - test/shop.test.js
  - test/personLook.test.js
---
## Purpose
Plus de téléversement d'avatar ni de logo de guilde : le joueur choisit parmi les articles proposés pour sa race (gratuits, acquis
ou à acheter via Stripe). L'admin gère les articles, les places de personnage et voit les paiements.

## Business rules
- (migration 97) `StorageBuy` (Shop.jsx) : bouton « +N places · prix » d'une réserve (`bag` sur la ligne « Sac à dos N/M emplacements », `chest` / `guild_chest` SOUS le bouton d'achat en or des emplacements du coffre de la capitale ouverte, même largeur) ; places payées, achats restants et indisponibilité seulement au survol (titre du conteneur, le bouton désactivé n'affichant pas toujours le sien) ; caché sans offre (`max_buys` 0) ; désactivé si paiement indisponible ou achats max atteints ; relit l'offre au signal `shop-paid`. Admin Boutique › « Sac et coffres » : trois offres (sac, coffre des capitales de race, coffre des capitales de guilde), prix, places par achat, achats max, en vente.
- `CosmeticPicker` (kind avatar | crest | look) : « Par défaut » + articles de la race ; acquis/gratuit → « Utiliser » (`/shop/use`) ; sinon « Acheter · prix » → `/shop/checkout` puis redirection vers l'URL Stripe ; bouton désactivé si `payable=false`.
- Ouvert depuis le portrait (SidePanel : boutons icônes « Changer d'avatar » et « Apparence » sous le portrait) et la présentation de guilde (« Choisir le blason » : Chef ou droit `manage_crest`, nouveau droit de rang).
- Retour de Stripe (`?paiement=ok&p=<id>`, `usePayReturn` dans App) : URL nettoyée, sondage de `/shop/payments` toutes les 2 s (60 s max) jusqu'à `paid` → toast + événement window `shop-paid` (SidePanel, Guild, CharManager se rafraîchissent via `useOnPaid`). Annulé → toast.
- Places : CharManager affiche « Acheter une place de personnage · prix » quand `/characters/races` renvoie `slots.next`.
- Apparences 3D : `lib/heroLooks.js` = 48 apparences (5 silhouettes, couleurs, équipement facultatif) ; clé = race → apparence d'origine ; `person(race, me, rank, look)` prend la silhouette ET les couleurs de l'apparence ; l'entité de carte porte `look` (choix du joueur, sinon rang, sinon race) et la clé de scène inclut `look` (changement → maillage reconstruit).
- Équipement `gear` (`three/gear.js`, silhouettes communes) : paladin (épée + bouclier à la couleur secondaire), bow (arc + carquois), spear, trident, staff (cristal lumineux qui tourne), axe (hache à lame en demi-lune), twinblades (deux lames lumineuses de la couleur secondaire), orb (orbe flottante) ; arme dans la main du bras x+ (`arms[1]`), bouclier / arc / orbe dans l'autre ; l'animation éventuelle passe par le `tick` du personnage. Spectre : `lantern`, `king` (fiche spectre-look).
- 10 apparences payantes avec équipement, 2 par race (migration 96 de l'infra, 2,99 €) : Paladin doré, Archer sylvain, Valkyrie Céleste, Gardienne des Étoiles, Seigneur de guerre, Démon du Givre, Lame du Crépuscule, Oracle voilée, Lanternier des Âmes, Roi Fantôme (mêmes noms que les avatars du lot pour former des ensembles).
- Lot 4 (2026-12-29, migration 9F, 2,99 €) : trois apparences par race, chacune avec coiffe et arme propres — Rônin, Corsaire, Druide ; Justice, Phénix, Chantre ; Magma, Nocturne, Ossements ; Chaos, Inquisiteur, Entropie ; Peste, Dame blanche, Noyé. Version légère : `three/gear2.js` (une entrée = une apparence, un test le vérifie) ; HD : `modeles/heros_lot4.py`. Mêmes noms que les avatars du lot.
- Article réservé à un rang (`specialization_id`, avatar ou apparence) : admin « Réservé au rang » (rangs de la race choisie, vidé si la race change) ; en jeu, le nom du rang s'affiche sur l'article, invisible aux autres rangs sauf s'il est déjà acheté.
- Admin Races & rangs : `HeroLookPick` pour l'apparence de la race et de chaque palier existant (null = automatique).
- Admin Boutique : statut Stripe (présence des variables, URL du webhook à déclarer, événements), onglets Avatars / Blasons / Apparences 3D (filtre par race, import d'image recadrée 256 px WebP, prix en euros → centimes), Places de personnage (plafond, devise, paliers), Paiements.

- Prix groupé (2026-12-29, `ShopPrices.jsx`, `picks.jsx`) : cases à cocher sur les articles, « tout sélectionner » (affichés), la sélection survit au filtre de race et montre les noms ; prix commun envoyé par la barre unique (`PUT /admin/shop/prices`, tout ou rien). Ouvrir une fiche vide la sélection, cocher ferme la fiche : jamais deux prix en cours pour un article.

## Gotchas
- Le paquet joueur ne doit RIEN importer de `src/admin/` (servi aux seuls admins par Nginx : 403 sinon, page blanche) → aperçu 3D partagé dans `components/LookPreview.jsx` ; test dédié dans `test/shop.test.js`.
- Ne pas réutiliser les classes `.avatar` ni `.actions` (déjà stylées ailleurs : 52 px, menu déroulant) → `k-<kind>`, `.shop-actions`.

## Tests
`test/personLook.test.js` (équipement : clé connue, pièces ajoutées, animation sans erreur, lanterne éclairée, roi plus orné) ; `test/shop.test.js` (prix, saisie en euros, retour de Stripe, catalogue d'apparences : clés uniques et valides, origine par race, repli ; aucune importation de src/admin/ hors admin).
