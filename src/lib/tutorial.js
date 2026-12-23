// Tutoriel de découverte du jeu : montré une fois, à l'entrée en jeu qui suit la création du PREMIER personnage du compte
// (liste de personnages vide au moment de la création). Rejouable depuis Paramètres › Le jeu. Indicateur gardé dans ce navigateur.
export const TUTO_KEY = 'ange.tutorial';
const store = () => { try { return localStorage; } catch { return null; } };
/** À appeler juste avant la création d'un personnage : `count` = nombre de personnages du compte à cet instant. */
export const armTutorial = count => { if (count === 0) store()?.setItem(TUTO_KEY, 'pending'); };
export const tutorialPending = () => store()?.getItem(TUTO_KEY) === 'pending';
export const closeTutorial = () => store()?.setItem(TUTO_KEY, 'done');
export const TUTO_EVENT = 'ange:tutorial';   // « Revoir le tutoriel » (paramètres) → App le rouvre

/** Étapes : `target` = sélecteur CSS de l'élément mis en lumière (absent = carte centrée) ; `items` = légende [icône, nom, explication]. */
export const STEPS = [
  { title: 'Bienvenue dans Angemoniaque', text: 'Anges, Démons et Hommes se disputent trois mondes. En quelques étapes, découvrez votre interface : chaque icône, et ce que vous pouvez faire.' },
  { target: '.wheel', title: 'Se déplacer', text: 'Les 8 flèches autour de la boussole déplacent votre personnage d’une case. Chaque pas coûte de l’énergie, selon le terrain : montagne, eau profonde ou forêt coûtent plus qu’une plaine.' },
  { target: '.wheel .core', title: 'Agir autour de vous', text: 'Le centre de la roue ouvre le panneau Actions, pour tout ce qui se fait sur votre case ou à portée :', items: [
    ['swords', 'Combat', 'attaquer un monstre, un joueur ou une structure'], ['sparkles', 'Sorts', 'lancer vos sorts sur une cible à portée'],
    ['pickaxe', 'Récolte', 'ramasser les ressources de la case'], ['hammer', 'Construire', 'bâtir avec un parchemin et ses ressources'], ['hand', 'Interactions', 'portes, structures, objets au sol']] },
  { target: '.mainnav', title: 'Le menu principal', text: 'De part et d’autre de la roue :', items: [
    ['handshake', 'Pactes', 'vos pactes avec les dieux et vos fidèles'], ['paw', 'Invocations', 'vos créatures : les appeler, les monter, les équiper'],
    ['shield', 'Guilde', 'rejoindre ou fonder une guilde, son forum et ses rangs'], ['map', 'Carte', 'la carte du monde et sa légende']] },
  { target: '.sd-me .dockbtn', title: 'Vos caractéristiques', text: 'Ce bouton déplie la ligne de vos caractéristiques. Survolez une icône en jeu pour son détail.', items: [
    ['heart', 'Vie', 'à 0, votre personnage meurt'], ['zap', 'Énergie', 'dépensée par chaque déplacement et chaque action'], ['refresh', 'Régénération', 'vie et énergie rendues chaque heure'],
    ['eye', 'Vision', 'nombre de cases visibles autour de vous'], ['wind', 'Agilité', 'chance de toucher'], ['swords', 'Force', 'puissance de vos coups et équipements portables'],
    ['crosshair', 'Dégâts', 'ce que vous infligez, avant l’armure de la cible'], ['shieldHalf', 'Armure', 'physique / magique : réduit les dégâts reçus'],
    ['star', 'Expérience', 'à dépenser pour progresser'], ['coins', 'Or', 'pour la boutique et le marché']] },
  { target: '.sd-place .dockbtn', title: 'Votre position', text: 'Le monde, les coordonnées de votre case, le type de terrain et votre vision.' },
  { target: '.compass', title: 'La boussole', text: 'Elle indique toujours le Nord. Sur la carte, clic droit + glisser fait pivoter la vue et la molette zoome ; un clic sur la boussole remet le Nord en haut.' },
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
