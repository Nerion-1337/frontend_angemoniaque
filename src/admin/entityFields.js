/** Descripteurs de champs par type d'entité (panneaux d'admin) : [colonne, libellé, type?] (type: number|check|json). */
export const FIELDS = {
  monster: [
    ['name', 'Nom'], ['hp_max', 'PV max', 'number'], ['recovery', 'Régén/h', 'number'],
    ['energy_max', 'Énergie max', 'number'], ['divine_energy_max', 'Énergie divine max (0 = aucune ; régénérée comme la vie)', 'number'], ['strength', 'Force', 'number'], ['agility', 'Agilité', 'number'],
    ['armor', 'Armure', 'number'], ['magic_armor', 'Armure magique', 'number'], ['range', 'Portée d\'attaque (cases)', 'number'], ['see', 'Portée de vue', 'number'],
    ['rank', 'Rang (écart de rang avec le joueur : bonus / malus d\'XP)', 'number'], ['xp_reward', 'XP donnée au tueur (une fois)', 'number'], ['xp_hit', 'XP gagnée par le joueur à chaque coup porté (touché)', 'number'], ['gold_current', 'Or', 'number'],
    ['rarity', 'Rareté', 'rarity'], ['usable_by', 'Qui peut l\'invoquer, le monter et le contrôler', 'usable'], ['locomotion', 'Déplacement', 'loco'],
    ['attack_modes', 'Attaques du CAVALIER monté sur ce type (dans les deux sens) ; la créature elle-même suit la règle vol / sol', 'modes'],
    ['air_toggle_cost', 'Énergie pour décoller / se poser (type qui vole ET marche ou nage ; payée par la créature)', 'number'],
    ['ground_immune', 'Insensible aux dégâts des cases (brûlure du volcan, sorts de case en malus) — ex. créature de feu', 'check'],
    ['mountable', 'Montable : invoqué, son propriétaire peut monter dessus', 'check'],
    ['xp_enabled', 'Gagne de l\'expérience une fois invoqué (son maître la dépense pour l\'améliorer, comme un personnage)', 'check'],
    ['xp_per_h', 'XP gagnée par heure', 'number'], ['xp_unarmed', 'XP par coup porté à mains nues (avec une arme : l\'XP de l\'arme)', 'number'],
    ['xp_keep', 'Garde son expérience et ses améliorations à sa mort (sinon la prochaine invocation repart de 0)', 'check'],
    ['summon_unique', 'Unique à l\'invocation : une seule invocation de ce type à la fois dans tout le jeu (sur la carte ou en réserve)', 'check'],
    ['size', 'Taille (1 à 3 : +1 vue / portée par niveau pour son cavalier, s\'il est terrestre ou aquatique ; volant : +6)', 'number'],
    ['resummon_delay_h', 'Délai avant de relancer son sort d\'invocation après sa mort (heures, décimales permises ; 0 = aucun)', 'number'],
    ['ai_aggro', 'Zone d\'aggro (cases autour de son point d\'ancrage) : il attaque tout personnage qui y entre', 'optnum'],
    ['ai_combat', 'Zone de combat (cases) : il y poursuit qui l\'a attaqué', 'optnum'],
    ['ai_flee', 'Zone de fuite (cases) : il fuit sans en sortir', 'optnum'], ['ai_flee_hp', 'Fuite sous … % de vie (0 = jamais)', 'optnum'],
    ['model', 'Design 3D', 'look'], ['icon', 'Icône', 'look'],
    ['data', 'Comportement (JSON : {"behavior":"...","loot":[...]})', 'json']
  ],
  item: [
    ['name', 'Nom'], ['slot', 'Slot'], ['rarity', 'Rareté'], ['quantity_max', 'Quantité max', 'number'],
    ['price', 'Prix', 'number'], ['durability', 'Durabilité', 'number'],
    ['armor', 'Armure', 'number'], ['magic_armor', 'Armure magique', 'number'],
    ['strength_bonus', 'Bonus Force', 'number'], ['agility_bonus', 'Bonus Agilité', 'number'],
    ['req_strength', 'Force requise', 'number'], ['weapon_damage', 'Attaque (multiplicateur)', 'number'],
    ['data', 'Effets / effets spéciaux (JSON : {"buffs":[...],"trigger":"...","effects":{}})', 'json']
  ],
  building: [
    ['name', 'Nom'], ['rarity', 'Rareté', 'rarity'], ['invulnerable', 'Invulnérable', 'check'], ['visible', 'Visible sur la carte des joueurs', 'check'], ['model', 'Design 3D', 'look'], ['icon', 'Icône', 'look'],
    ['structure', 'Points de vie (structure)', 'number'], ['recovery', 'Régénération (points de structure rendus par heure ; 0 = aucune)', 'number'], ['xp_hit', 'XP gagnée par le joueur à chaque coup porté (structure attaquable)', 'number'], ['xp_attacked', 'XP donnée au propriétaire de la structure chaque fois qu\'elle est touchée', 'number'],
    ['armor', 'Armure', 'number'], ['magic_armor', 'Armure magique', 'number'], ['size', 'Taille', 'number'],
    ['occupiable', 'Case occupable (un personnage peut s\'y tenir)', 'check'],
    ['bonus_radius', 'Zone de la structure (cases autour ; 0 = sa case seule) : là où ses sorts liés s\'appliquent', 'number'],
    ['peace_radius', 'Zone de paix (cases autour ; 0 = aucune) : personne ne peut y attaquer ni y être attaqué — corps à corps, distance, sort, monstre', 'number'],
    ['nobuild_radius', 'Zone sans construction (cases autour ; 0 = aucune)', 'number'],
    ['realm', 'Porte : monde de la porte', 'opts', [['', '— (pas une porte des mondes)'], ['human', 'Hommes'], ['demon', 'Démons'], ['angel', 'Anges'], ['dead', 'Royaume des Morts (ramène chez soi)']]],
    ['leads_to', 'Porte : mène vers le monde des', 'opts', [['', '—'], ['human', 'Hommes'], ['demon', 'Démons'], ['angel', 'Anges']]],
    ['prerequisites', 'Prérequis (JSON : {"rank":3,"building":2})', 'json'],
    ['data', 'Passifs/collecte/production (JSON : {"passive":{"defense":5},"production":{"lorien":2},"storage":{"lorien":50}})', 'json']
  ],
  rank: [
    ['name', 'Nom du rang'], ['current_rank', 'Palier (niveau)', 'number'],
    ['cap', 'Capacité de population', 'cap'], ['gain_xp_hour', 'XP/h', 'number'],
    ['hp_max', 'PV max', 'number'], ['recovery', 'Régén/h', 'number'], ['see', 'Portée vue', 'number'],
    ['strength', 'Force', 'number'], ['agility', 'Agilité', 'number'],
    ['energy_max', 'Énergie max', 'number'], ['divine_energy_max', 'Énergie divine max', 'number'],
    ['prereq_xp', 'XP requis (prérequis)', 'number'],
    ['xp_hit_player', 'XP quand il frappe un autre joueur (vide = valeur générale)', 'number'], ['xp_dodge', 'XP quand il esquive l\'attaque d\'un joueur (vide = valeur générale)', 'number'],
    ['train_energy', 'Entraînement : coût en énergie (vide = valeur générale)', 'number'], ['train_xp', 'Entraînement : XP gagnée (vide = valeur générale ; 0 = pas d\'entraînement)', 'number'],
    ['multipliers', 'Multiplicateurs (JSON : {"strength":1.5,"hp_max":2})', 'json']
  ],
  race: [
    ['key', 'Clé (code)'], ['name', 'Nom'], ['color', 'Couleur'], ['active', 'Active', 'check'],
    ['base_stats', 'Stats de base (JSON : {"hp_max":100,"strength":5,...})', 'json']
  ]
};
/** Parse JSON tolérant : un objet déjà parsé (valeur reçue de l'API, champ non retouché) est rendu tel quel ; JSON invalide → `def`. */
/** Texte JSON → valeur ; vide → `def` (ou null) ; illisible → `def`, même undefined (= à signaler par l'appelant). */
export const jsonOr = (v, ...d) => { const def = d.length ? d[0] : null; if (v == null || v === '') return def ?? null; if (typeof v === 'object') return v; try { return JSON.parse(v); } catch { return def; } };
export const jsonText = v => (v == null ? '' : JSON.stringify(v, null, 1));
/** Segment d'URL (pluriel) de l'entité : les routes admin utilisent les noms de tables. */
export const URL_KIND = { monster: 'monsters', item: 'items', building: 'buildings' };
