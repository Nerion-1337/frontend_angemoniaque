// Tutoriel de découverte du jeu : montré à la première entrée en jeu d'un compte, tant que le serveur le dit à voir
// (/auth/me → tutorial, migration 92 du back) ; terminé ou passé : POST /auth/tutorial. Rejouable depuis Paramètres › Le jeu.
export const TUTO_EVENT = 'ange:tutorial';   // « Revoir le tutoriel » (paramètres) → App le rouvre

/** Étapes : `target` = sélecteur CSS de l'élément mis en lumière, `spot: 'capital'` = la capitale de la race sur la carte 3D (absents ou hors écran
 *  = carte centrée) ; `live: 'hourly'` = gains actuels du personnage ; `items` = légende [icône, nom, explication]. */
export const STEPS = [
  { title: 'Bienvenue dans Augurion', text: 'Anges, Démons et Hommes se disputent trois mondes. En quelques étapes, découvrez votre interface : chaque icône, et ce que vous pouvez faire.' },
  { target: '.wheel', title: 'Se déplacer', text: 'Les 8 flèches autour de la boussole déplacent votre personnage d’une case. Chaque pas coûte de l’énergie, selon le terrain : montagne, eau profonde ou forêt coûtent plus qu’une plaine.' },
  { target: '.wheel .core', title: 'Agir autour de vous', text: 'Le centre de la roue ouvre le panneau Actions, pour tout ce qui se fait sur votre case ou à portée :', items: [
    ['swords', 'Combat', 'attaquer un monstre, un joueur ou une structure'], ['sparkles', 'Sorts', 'lancer vos sorts sur une cible à portée'],
    ['pickaxe', 'Récolte', 'ramasser les ressources de la case, avec l’outil voulu : chaque récolte l’use, il finit par se briser'], ['hammer', 'Construire', 'bâtir avec un parchemin et ses ressources'], ['hand', 'Interactions', 'portes, structures, objets au sol']] },
  { target: '.mainnav', title: 'Le menu principal', text: 'De part et d’autre de la roue :', items: [
    ['handshake', 'Pactes', 'vos pactes avec les dieux et vos fidèles'], ['paw', 'Invocations', 'vos créatures : les appeler, les monter, les équiper'],
    ['shield', 'Guilde', 'rejoindre ou fonder une guilde, son forum et ses rangs'], ['map', 'Carte', 'la carte du monde et sa légende']] },
  { target: '.sd-me .dockbtn', title: 'Vos caractéristiques', text: 'Ce bouton déplie la ligne de vos caractéristiques. Survolez une icône en jeu pour son détail.', items: [
    ['heart', 'Vie', 'à 0, votre personnage meurt'], ['zap', 'Énergie', 'dépensée par chaque déplacement et chaque action'], ['refresh', 'Régénération', 'vie et énergie rendues chaque heure'],
    ['eye', 'Vision', 'nombre de cases visibles autour de vous'], ['wind', 'Agilité', 'chance de toucher'], ['swords', 'Force', 'puissance de vos coups et équipements portables'],
    ['crosshair', 'Dégâts', 'ce que vous infligez, avant l’armure de la cible'], ['shieldHalf', 'Armure', 'physique / magique : réduit les dégâts reçus'],
    ['star', 'Expérience', 'à dépenser pour progresser'], ['coins', 'Or', 'pour la boutique et le marché']] },
  { target: '.sd-me .dockbtn', live: 'hourly', title: 'Expérience et or, heure par heure', text: 'Chaque heure, votre personnage reçoit de l’expérience (XP) et de l’or, même quand vous n’êtes pas connecté. Ces gains s’additionnent :', items: [
    ['award', 'Votre rang', 'la base, en XP et en or : elle augmente quand vous montez de rang'], ['handshake', 'Vos pactes', 'chaque pacte actif rapporte en plus à celui qui l’accorde (Ange, Démon…), pas à l’Humain qui le reçoit'],
    ['users', 'Vos fidèles', 'un dieu gagne en plus selon le nombre de ses fidèles'], ['swords', 'Plus d’XP', 'en agissant : combats, sorts lancés, coups portés avec une arme'],
    ['bag', 'Plus d’or', 'butin des monstres et ventes au marché'], ['eye', 'Où le voir', 'survolez l’étoile (XP) ou les pièces (or) de vos caractéristiques : le détail s’affiche']] },
  { target: '.sd-place .dockbtn', title: 'Votre position', text: 'Le monde, les coordonnées de votre case, le type de terrain et votre vision.' },
  { target: '.compass', title: 'La boussole', text: 'Elle indique toujours le Nord. Sur la carte, clic droit + glisser fait pivoter la vue et la molette zoome ; un clic sur la boussole remet le Nord en haut.' },
  { target: 'aside.portrait', title: 'Votre personnage', text: 'Le panneau de droite rassemble tout ce qui concerne votre personnage :', items: [
    ['user', 'Changer d’avatar', 'sous le portrait : l’image affichée dans le jeu et le classement'], ['palette', 'Apparence', 'à côté : le modèle 3D de votre personnage sur la carte'],
    ['backpack', 'Inventaire', 'le sac ou un clic sur le portrait : équipement, sac à dos, progression'], ['scroll', 'Parchemin d’historique', 'vos 100 derniers événements : actions réalisées et attaques subies'],
    ['users', 'Personnages', 'passer d’un de vos personnages à un autre']] },
  { target: 'aside.portrait .tools', title: 'Inventaire et progression', text: 'L’inventaire a deux onglets :', items: [
    ['package', '1. Équipement & sac', 'cliquez un objet du sac puis un emplacement (ou glissez-le) pour l’équiper'], ['lock', 'Verrou', 'un équipement posé reste en place 12 h avant de pouvoir être retiré'],
    ['backpack', 'Sac à dos', 'ses emplacements sont limités : un objet « sac » les agrandit'], ['trending', '2. Amélioration', 'dépensez votre expérience pour +1 dans une caractéristique'],
    ['award', 'Rang', 'quand les conditions sont réunies, faites monter votre personnage de rang']] },
  { spot: 'capital', title: 'La capitale de votre race', text: 'Vous apparaissez près de la capitale de votre race, votre refuge. Cliquez sur sa case puis « Interagir » : ici, tout coûte 0 énergie.', items: [
    ['store', 'Boutique', 'objets, armes et parchemins de sorts de votre race'], ['map', 'Carte des ressources', 'en boutique : met en valeur une ressource case par case, pour ce monde'],
    ['bag', 'Marché', 'acheter et vendre objets et ressources entre joueurs'], ['package', 'Coffre', 'mettre à l’abri objets, ressources et or']] },
  { title: 'La carte en 3D', text: 'Cliquez sur une case pour ouvrir sa fiche : terrain, occupants (joueurs, monstres, structures) et ce qui peut s’y faire. Cliquez sur un personnage ou un monstre pour plus d’informations.' },
  { target: '.dockbar', title: 'La barre d’accès', text: 'En bas à droite :', items: [
    ['message', 'Messages', 'parler aux joueurs proches, à votre guilde, ou envoyer un courrier'], ['trophy', 'Classement', 'les meilleurs joueurs et guildes'],
    ['settings', 'Paramètres', 'personnages, compte et liens du jeu'], ['alert', 'Signaler', 'nous signaler un problème et suivre sa résolution']] },
  { title: 'À vous de jouer !', text: 'Vous pourrez revoir ce tutoriel à tout moment dans Paramètres › Le jeu. Bonne conquête.' },
];

/** Place la carte du tutoriel près de la cible sans la recouvrir : dessous (cible en haut) ou dessus, sinon à droite ou à gauche ;
 *  rien ne tient : dessous/dessus borné à l'écran. `r` = rectangle de la cible (ou null), `w`/`h` = carte, `vw`/`vh` = écran. → { left, top } */
export function cardPos(r, w, h, vw, vh, gap = 16) {
  const clamp = (v, a, b) => Math.max(a, Math.min(v, Math.max(a, b))), cx = x => clamp(x, 8, vw - w - 8), cy = y => clamp(y, 8, vh - h - 8);
  if (!r) return { left: cx((vw - w) / 2), top: cy((vh - h) / 2) };
  const below = r.top + r.height / 2 < vh / 2, midX = cx(r.left + r.width / 2 - w / 2), midY = cy(r.top + r.height / 2 - h / 2);
  const tries = [below ? { left: midX, top: r.top + r.height + gap } : { left: midX, top: r.top - h - gap },
    { left: r.left + r.width + gap, top: midY }, { left: r.left - w - gap, top: midY }];
  const fits = p => p.left >= 8 && p.top >= 8 && p.left + w <= vw - 8 && p.top + h <= vh - 8;
  return tries.find(fits) ?? { left: midX, top: cy(tries[0].top) };
}

/** Capitale à mettre en lumière : celle de la race du personnage parmi les entités visibles, sinon la première capitale visible. */
export const capitalOf = (entities, race) => {
  const caps = (entities ?? []).filter(e => e.kind === 'building' && e.building_kind === 'capital');
  return caps.find(e => e.building_race === race) ?? caps[0] ?? null;
};
