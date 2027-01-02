import { HERO_LOOKS2 } from './heroLooks2.js';
// Catalogue des apparences 3D des personnages (migration 71). Données pures : `body` = silhouette de race (ailes, cornes, halo,
// robe…), puis couleurs de la tenue. La clé égale à une race est l'apparence d'origine de cette race.
// Utilisé par : three/entities.js (rendu), admin Races & rangs (apparence par défaut), admin Boutique (apparences vendues), choix du joueur.
export const BODIES = [['human', 'Humain'], ['angel', 'Ange'], ['demon', 'Démon'], ['nephilim', 'Néphilim'], ['spectre', 'Spectre']];
const L = (key, name, body, cloth, cloth2, skin, hair, boots, gear) => ({ key, name, body, cloth, cloth2, skin, hair, boots, ...(gear ? { gear } : {}) });
export const HERO_LOOKS = [
  L('human', 'Écuyer (origine)', 'human', 0x7a5a3a, 0x24406b, 0xd9a77e, 0x4a3020, 0x3a2a1c),
  L('human_ranger', 'Rôdeur des Bois', 'human', 0x3e5a2c, 0x5a3a1e, 0xd2a07a, 0x6a3a1c, 0x2a1e12),
  L('human_noble', 'Noble pourpre', 'human', 0x5a1a3a, 0xc8a04a, 0xe2b896, 0x2a1a10, 0x1a1012),
  L('human_mercenary', 'Mercenaire d’ébène', 'human', 0x22242a, 0x7a1418, 0xb88a66, 0x101010, 0x141414),
  L('human_mage', 'Mage d’azur', 'human', 0x1e3a8a, 0xd8c07a, 0xe8c4a4, 0xd8d8e0, 0x2a2a3a),
  L('angel', 'Gardien (origine)', 'angel', 0xeef1fb, 0xd9b45a, 0xf1d2b8, 0xf4e3a1, 0xcfc6ad),
  L('angel_dawn', 'Héraut de l’Aube', 'angel', 0xffe2d0, 0xe88a5a, 0xf4d4bc, 0xffc27a, 0xd8b090),
  L('angel_storm', 'Ange de la Tempête', 'angel', 0xc8d4e8, 0x3a5aa8, 0xe4cfc0, 0xe8eef8, 0x8a96b0),
  L('angel_moon', 'Veilleur lunaire', 'angel', 0xd8dce8, 0x9aa4c8, 0xe0d8d8, 0xc8d0e8, 0x7a8098),
  L('angel_ember', 'Flamme sacrée', 'angel', 0xfff0d0, 0xd8402a, 0xf0c8a8, 0xffd060, 0xc89060),
  L('demon', 'Rôdeur infernal (origine)', 'demon', 0x3b0f12, 0x6a1a14, 0xa8544a, 0x1a0c0c, 0x1d0d0d),
  L('demon_ash', 'Démon des Cendres', 'demon', 0x2e2c2c, 0x5a5450, 0x7a6a66, 0x141212, 0x161414),
  L('demon_abyss', 'Seigneur des Abysses', 'demon', 0x0e1a3a, 0x1a4a6a, 0x4a6a8a, 0x0a1020, 0x0a0e18),
  L('demon_sulfur', 'Démon de Soufre', 'demon', 0x3a2a08, 0xc8a01a, 0xb07a3a, 0x2a1a08, 0x1e1408),
  L('demon_blood', 'Bourreau écarlate', 'demon', 0x5a0808, 0x1a0404, 0xc83a2a, 0x0a0202, 0x120404),
  L('nephilim', 'Hybride (origine)', 'nephilim', 0xe9e4f2, 0x5e1424, 0xcdbfc4, 0x2a2030, 0x231a24),
  L('nephilim_twilight', 'Crépuscule', 'nephilim', 0xd8c8e8, 0x3a1a5a, 0xc8b0c0, 0x4a2a5a, 0x1a1028),
  L('nephilim_eclipse', 'Éclipse', 'nephilim', 0x1a1a24, 0xd8b45a, 0xb0a0a8, 0xe8e0f0, 0x101018),
  L('nephilim_verdigris', 'Vert-de-gris', 'nephilim', 0xc8dcd0, 0x2a5a4a, 0xc0c4bc, 0x1a2a24, 0x16201c),
  // Spectre (2026-12-10) : `gear` = soldier | reaper | death (three/spectre.js) ; skin = mains osseuses
  L('spectre', 'Soldat spectral (origine)', 'spectre', 0x14141a, 0x3a4250, 0xcfc8b8, 0x000000, 0x000000, 'soldier'),
  L('spectre_reaper', 'La Faucheuse', 'spectre', 0x0c0c10, 0x2a2a34, 0xd8d0c0, 0x000000, 0x000000, 'reaper'),
  L('spectre_death', 'La Mort (divin)', 'spectre', 0x08060c, 0x4a2a7a, 0xe8e0d0, 0x000000, 0x000000, 'death'),
  L('nephilim_ivory', 'Ivoire et sang', 'nephilim', 0xf4efe4, 0x8a0a1a, 0xe0d0c8, 0xf0e8d8, 0x3a1a1a),
  // Apparences payantes avec équipement (2026-12-24, migration 96) : `gear` = three/gear.js (Spectre : lantern | king, three/spectre.js)
  L('human_paladin', 'Paladin doré', 'human', 0xe8e4d8, 0xc8a040, 0xe2b896, 0xc89a50, 0x6a5030, 'paladin'),
  L('human_archer', 'Archer sylvain', 'human', 0x2e4a24, 0x8a6a3a, 0xd8a880, 0x3a2414, 0x3a2a18, 'bow'),
  L('angel_valkyrie', 'Valkyrie Céleste', 'angel', 0xdfe6f4, 0x3a6ab8, 0xf6d8c0, 0xf0c040, 0xb8a070, 'spear'),
  L('angel_star', 'Gardienne des Étoiles', 'angel', 0x1a2050, 0x9ab4ff, 0xf0dccf, 0x26337a, 0x2a2a4a, 'orb'),
  L('demon_warlord', 'Seigneur de guerre', 'demon', 0x2a1a14, 0x8a1a10, 0xd8402a, 0x120808, 0x140a08, 'axe'),
  L('demon_frost', 'Démon du Givre', 'demon', 0x1a2a4a, 0x6ad8ff, 0x6a8ac8, 0xeef4ff, 0x101828, 'trident'),
  L('nephilim_dusk', 'Lame du Crépuscule', 'nephilim', 0x1a1420, 0xd02a6a, 0xc8a8a0, 0x3a1a4a, 0x100c14, 'twinblades'),
  L('nephilim_oracle', 'Oracle voilée', 'nephilim', 0xf0e8f4, 0x7a2a9a, 0xe8d0d8, 0xcfc4e8, 0x3a2a4a, 'staff'),
  L('spectre_lantern', 'Lanternier des Âmes', 'spectre', 0x1a1e1c, 0x4a5a50, 0xc8c0b0, 0x000000, 0x000000, 'lantern'),
  L('spectre_king', 'Roi Fantôme', 'spectre', 0x101420, 0x3a3a6a, 0xe0dccc, 0x000000, 0x000000, 'king'),
  // Lot 4 (2026-12-29, migration 9F) : trois par race, avec coiffe et arme propres (modeles/heros_lot4.py ; version légère : three/gear2.js)
  L('human_ronin', 'Rônin au Croissant', 'human', 0x2a1c24, 0xb02030, 0xe0b48c, 0x14100e, 0x1c1216, 'katana'),
  L('human_corsair', 'Capitaine corsaire', 'human', 0x1e3a5a, 0xc8a040, 0xc89068, 0x3a1e10, 0x2a1a10, 'sabre'),
  L('human_druid', 'Druide des Racines', 'human', 0x3e5224, 0x8a6a34, 0xd8ac84, 0xc8b088, 0x3a2a18, 'seve'),
  L('angel_justice', 'Main de la Justice', 'angel', 0xf2ecdc, 0xd8a838, 0xf0d0b0, 0x7a4a2c, 0xb89850, 'marteau'),
  L('angel_phoenix', 'Séraphin Phénix', 'angel', 0x7a1c14, 0xff9a2a, 0xf0c49c, 0xff7a1e, 0x5a2010, 'flamme'),
  L('angel_lyre', 'Chantre des Sphères', 'angel', 0xd4f0ea, 0x2aa89a, 0xf2d8c4, 0x8a4a2a, 0x9ac8c0, 'lyre'),
  L('demon_magma', 'Titan de Magma', 'demon', 0x1a1210, 0xff6a1a, 0x4a3632, 0x120a08, 0x140c0a, 'braise'),
  L('demon_nocturne', 'Impératrice nocturne', 'demon', 0x2a1448, 0xa04ae0, 0xb89ac8, 0x120a1c, 0x160c24, 'sceptre'),
  L('demon_bone', 'Seigneur d’Ossements', 'demon', 0x2a241c, 0x7a9a3a, 0x7a6658, 0x1a1610, 0x1c1812, 'crane'),
  L('nephilim_chaos', 'Voix du Chaos', 'nephilim', 0x2a1030, 0xff5a2a, 0xd0bcc8, 0xf0e8f4, 0x1a0c1e, 'dualite'),
  L('nephilim_inquisitor', 'Inquisiteur écarlate', 'nephilim', 0x1e1c22, 0x9a1420, 0xc8b0a4, 0x8a8a92, 0x141216, 'croix'),
  L('nephilim_entropy', 'Héraut de l’Entropie', 'nephilim', 0x10141e, 0x2ad0b8, 0xa8b0bc, 0xd8f4f0, 0x0c1016, 'eclats'),
  L('spectre_plague', 'Médecin de la Peste', 'spectre', 0x1e1a14, 0x7a8a2a, 0xd0c4a4, 0x000000, 0x000000, 'peste'),
  L('spectre_banshee', 'Dame blanche', 'spectre', 0xc8d8e4, 0x5ab8d8, 0xe4eef4, 0xf0f8ff, 0x000000, 'feux'),
  L('spectre_drowned', 'Capitaine noyé', 'spectre', 0x123c44, 0x2aa08a, 0x9ac0b0, 0x000000, 0x000000, 'ancre'),
  ...HERO_LOOKS2,
];
export const LOOK_BY_KEY = Object.fromEntries(HERO_LOOKS.map(l => [l.key, l]));
/** Apparence effective : clé connue, sinon l'apparence d'origine de la race. */
export const lookFor = (key, race) => LOOK_BY_KEY[key] ?? LOOK_BY_KEY[race] ?? LOOK_BY_KEY.human;
export const hex = n => `#${n.toString(16).padStart(6, '0')}`;
