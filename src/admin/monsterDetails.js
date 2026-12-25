/** Détails de monstre (Étape 2 phase 3b) : aides pures du panneau (liste de types + onglets). */
/** Emplacements équipables : ceux d'un personnage (migration 35, miroir de back/src/routes/inventory.ts:MONSTER_SLOTS) —
 *  deux armes, deux bracelets, deux bagues, sans objets spéciaux. */
export const SLOTS = ['weapon_main', 'weapon_off', 'head', 'chest', 'foot', 'amulet', 'ring_l', 'ring_r', 'bracelet_l', 'bracelet_r'];
export const SLOT_LABEL = { weapon_main: 'Arme (main principale)', weapon_off: 'Arme (seconde main)', head: 'Tête', chest: 'Torse', foot: 'Pieds', amulet: 'Collier',
  ring_l: 'Bague gauche', ring_r: 'Bague droite', bracelet_l: 'Bracelet gauche', bracelet_r: 'Bracelet droit' };
/** Libellés courts (silhouette). */
export const SLOT_SHORT = { weapon_main: 'Arme 1', weapon_off: 'Arme 2', head: 'Tête', chest: 'Torse', foot: 'Pieds', amulet: 'Collier', ring_l: 'Bague G', ring_r: 'Bague D', bracelet_l: 'Bracelet G', bracelet_r: 'Bracelet D' };
/** Position (en %) de chaque partie sur la silhouette admin (MonsterParts.jsx, même repère 100×100 que le dessin). */
export const SLOT_POS = { head: [50, 8], amulet: [50, 20], chest: [50, 36], bracelet_l: [24, 42], bracelet_r: [76, 42], weapon_main: [12, 56], weapon_off: [88, 56], ring_l: [22, 70], ring_r: [78, 70], foot: [50, 94] };
/** Un slot est-t-il autorisé ? Liste de parties vide = aucune restriction (tout est autorisé). */
export const slotAllowed = (slots, slot) => !slots || !slots.length || slots.includes(slot);
/** Filtrage insensible à la casse d'un catalogue par libellé (menus déroulants avec recherche). */
export const pickFilter = (list, q, labelOf) => {
  const s = String(q ?? '').trim().toLowerCase();
  if (!s) return list;
  return (list ?? []).filter(o => String(labelOf(o) ?? '').toLowerCase().includes(s));
};
/** Libellé d'un sort du catalogue (recherche + listes de capacités). */
export const spellLabel = s => `${s.name} (n°${s.id})${s.kind ? ` · ${s.kind}` : ''}${s.energy_cost != null ? ` · ${s.energy_cost} énergie` : ''}${s.divine_energy_cost ? ` · ${s.divine_energy_cost} énergie divine` : ''}`;
/** Libellé d'une capacité (active = lançable, passive = en continu sans énergie, cible + périmètre). */
export const capLabel = x => `${spellLabel({ name: x.name, id: x.spell_id, kind: x.kind, energy_cost: x.energy_cost })}${x.mode === 'passive' ? ` · CONTINU${x.target ? ` (${x.target === 'ally' ? 'alliés' : 'ennemis'})` : ''} · rayon ${x.radius}` : ''}`;
/** Libellé d'une pièce d'équipement du monstre (objet du catalogue + partie du corps). */
export const equipLabel = e => e.item_name ? `${e.item_name} — ${SLOT_LABEL[e.slot] ?? e.slot}` : `objet n°${e.item_id}`;
/** Plafonds d'une entité (entity_caps) → { inGame, perPlayer } pour les deux champs du dossier. */
export const capsToMaxCaps = caps => {
  const out = { inGame: '', perPlayer: '' };
  for (const c of caps ?? []) { if (c.scope === 'global') out.inGame = c.value; if (c.scope === 'per_player') out.perPlayer = c.value; }
  return out;
};
/** Corps d'ajout de placement spontané : conversion numérique + cases à cocher par défaut false. */
export const placeBody = f => ({
  monsterId: Number(f.monsterId), mapId: Number(f.mapId), x: Number(f.x), y: Number(f.y),
  gold: f.gold === '' ? undefined : Number(f.gold),
  items: !!f.items, resources: !!f.resources, divine: !!f.divine,
  reincarnateH: f.reincarnateH === '' ? undefined : Number(f.reincarnateH)
});
/** Instance du status : « lié à <pseudo> » ou « natif » (pas de liaison personnage). */
export const linkedLabel = i => i.linked ? `lié à ${i.linked_pseudo ?? 'un personnage'}` : 'natif';
/** Échéance de réincarnation lisible : « dans Xh » / « mort » / null. */
export const respawnIn = i => {
  if (!i?.respawn_due_at) return i?.hp_current === 0 ? 'mort' : null;
  const h = Math.max(0, Math.round((new Date(i.respawn_due_at).getTime() - Date.now()) / 3600e3));
  return `réincarne dans ~${h} h`;
};
/** Groupes de champs de la fiche monstre (clés de FIELDS.monster). */
export const MONSTER_GROUPS = [
  ['Identité', ['name']],
  ['Vie et énergie', ['hp_max', 'hp_current', 'recovery', 'energy_max', 'divine_energy_max']],
  ['Combat', ['strength', 'agility', 'armor', 'magic_armor', 'range', 'see']],
  ['Rang et récompenses', ['rank', 'xp_reward', 'xp_hit', 'gold_current']],
  ['Rareté et déplacement', ['rarity', 'locomotion', 'air_toggle_cost', 'ground_immune']],
  ['Attaques', ['attack_modes']],
  ['Comportement (IA)', ['ai_aggro', 'ai_combat', 'ai_flee', 'ai_flee_hp']],
  ['Invocation et monte', ['mountable', 'summon_unique', 'size', 'resummon_delay_h']],
  ['Expérience (une fois invoqué)', ['xp_enabled', 'xp_per_h', 'xp_unarmed', 'xp_keep']],
  ['Apparence', ['model', 'icon']],
];
/** Modes d'attaque (migration 67) : [clé, libellé]. */
export const ATTACK_MODES = [['melee', 'Au corps à corps'], ['ranged', 'À distance'], ['spell', 'Par sort']];
/** Déplacement : combinaison de 1 à 3 modes (CHECK migration 25). */
export const LOCO = [['land', 'Terrestre'], ['air', 'Aérien'], ['water', 'Aquatique']];
/** Bascule un mode ; refuse de retirer le dernier (au moins un mode). */
export const toggleLoco = (cur, k) => { const a = cur?.length ? cur : ['land']; return a.includes(k) ? (a.length > 1 ? a.filter(x => x !== k) : a) : [...a, k]; };
export const locoLabel = a => (a?.length ? a : ['land']).map(k => LOCO.find(l => l[0] === k)?.[1] ?? k).join(' + ');
/** Réapparition (migration 24) : libellés des éléments limités. */
export const LIMIT_KIND = { item: 'Objet', spell: 'Sort', resource: 'Ressource' };
export const respawnDraft = m => ({ respawn: m?.respawn ?? true, delayH: m?.reincarnate_delay_h ?? 0, limits: [...(m?.respawn_limits ?? [])], divine: m?.divine_family ?? '' });
/** Corps PUT de la réapparition : délai entier ≥ 0, conditions sans référence retirées, max ≥ 1, objet/sort → id numérique. */
export const respawnBody = r => ({
  respawn: !!r.respawn, reincarnate_delay_h: Math.max(0, Math.trunc(Number(r.delayH) || 0)),
  divine_family: r.divine || null,
  respawn_limits: r.limits.filter(l => l.ref !== '' && l.ref != null).map(l => ({ kind: l.kind, ref: l.kind === 'resource' ? String(l.ref) : Number(l.ref), max: Math.max(1, Math.trunc(Number(l.max) || 1)) })),
});
/** « Ne réapparaît pas · … » / « Réapparaît après 6 h · 2 condition(s) » / « Réapparaît aussitôt » */
export const respawnSummary = m => (m.respawn === false ? 'Non recréé après sa mort'
  : `${m.reincarnate_delay_h > 0 ? `Réapparaît après ${m.reincarnate_delay_h} h` : 'Réapparaît aussitôt'}${m.respawn_limits?.length ? ` · ${m.respawn_limits.length} condition(s)` : ''}`);
/** Caractéristiques de CE monstre posé (copiées du type au placement, réglables une à une) : vie, énergie, combat, XP, or. */
export const INST_STATS = [['hp_current', 'PV'], ['hp_max', 'PV max'], ['recovery', 'Régén./h'], ['energy_current', 'Énergie'], ['energy_max', 'Énergie max'],
  ['divine_energy_current', 'Énergie divine'], ['divine_energy_max', 'Énergie divine max'], ['strength', 'Force'], ['agility', 'Agilité'], ['armor', 'Armure'],
  ['magic_armor', 'Armure magique'], ['range', 'Portée d\'attaque'], ['see', 'Vue'], ['xp_reward', 'XP donnée au tueur'], ['xp_hit', 'XP à chaque coup porté (touché)'], ['gold_current', 'Or']];
/** Corps du PUT : entiers ≥ 0, vide = 0. */
export const instStatsBody = f => Object.fromEntries(INST_STATS.map(([k]) => [k, Math.max(0, Math.trunc(Number(f[k]) || 0))]));
