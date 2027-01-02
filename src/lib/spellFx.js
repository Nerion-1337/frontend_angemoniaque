// Helpers purs du moteur de sorts v2 (admin et jeu ; testés dans test/spellFx.test.js). Miroir de back game/spellEffects.ts et
// game/conditions.ts (migration 63).
import { worldName } from './worlds.js';
export const STAT_LABEL = {
  hp: 'PV (rendre / retirer)', energy: 'Énergie (rendre / retirer)', divine_energy: 'Énergie divine (rendre / retirer)',
  hp_max: 'PV max', energy_max: 'Énergie max (capacité)', divine_energy_max: 'Énergie divine max',
  strength: 'Force', agility: 'Agilité', armor: 'Armure', magic_armor: 'Armure magique', see: 'Vue', range: 'Portée', recovery: 'Régénération',
  summon_cap: 'Invocations max', pact_cap: 'Pactes max',
};
export const POOL_STATS = ['hp', 'energy', 'divine_energy'];
export const TARGET_LABEL = { single: 'Cible unique', area: "Zone d'impact" };
/** Invocation et modes des sorts liés à un élément (objet, bâtiment). */
export const SUMMON_LABEL = { monster: 'Monstre', item: 'Objet', building: 'Bâtiment' };
export const LINK_MODES = {
  item: [['passive', 'En continu (tant qu\'il est porté)'], ['active', 'À activer (lançable par le porteur)'], ['on_hit', 'Au coup porté (arme)'], ['on_struck', 'À l\'attaque reçue (armure, bouclier)']],
  building: [['passive', 'En continu'], ['active', 'Après activation']],
};
export const modeLabel = (kind, mode) => (LINK_MODES[kind] ?? []).find(m => m[0] === mode)?.[1] ?? mode;
export const AFFECTS_LABEL = { all: 'Tout le monde', enemies: 'Ennemis', allies: 'Alliés (sa race et celles qu’elle ne peut pas attaquer)' };
const int = (v, min, max) => Math.min(max, Math.max(min, Math.trunc(Number(v) || 0)));
const hours = v => Math.min(8760, Math.max(0, Number(v) || 0));
/** Effets v1 → v2 (même logique que le serveur) : « soi-même » = portée 0 ; dégâts sur la durée → par heure + durée. */
export const fxV2 = e => {
  if (!e || !Object.keys(e).length) return {};
  const x = { ...e };
  if (x.target === 'self') { x.target = 'single'; x.range = 0; x.affects = 'all'; }
  if (x.dot) { x.instantDamage = x.damage ?? 0; x.damage = x.dot.damage; x.instantHeal = x.heal ?? 0; x.heal = 0; x.durationH = Math.max(Number(x.durationH) || 0, x.dot.hours); delete x.dot; }
  if (x.summon?.durationH) { x.durationH = Math.max(Number(x.durationH) || 0, x.summon.durationH); const { durationH: _, ...s } = x.summon; x.summon = s; }
  return x;
};
/** Sort de téléportation (migration 98) ; `tpOnly` : il ne fait rien d'autre (ni effet sur une cible, ni bouclier, ni invocation). */
export const isTp = e => !!(e?.teleport || e?.worldTeleport);
export const tpOnly = e => isTp(e) && !(e.damage || e.heal || e.instantDamage || e.instantHeal || (e.stats ?? []).length || e.shield || e.summon);
/** Sort « Voler » (migration 9S) ; `flyOnly` : il ne fait rien d'autre, donc toujours sur le lanceur. */
export const flyOnly = e => !!e?.fly && !isTp(e) && !(e.damage || e.heal || e.instantDamage || e.instantHeal || (e.stats ?? []).length || e.shield || e.summon);
/** Énergie d'une téléportation (miroir de back game/teleport.ts) : prorata de la distance, arrondi au supérieur. */
export const tpCost = (t, energyCost, dist) => (t && dist > 0 ? Math.ceil((energyCost * dist) / t.maxCells) : 0);
const cheb = (a, b) => Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y));
/** Zones accessibles et énergie d'une case, d'après GET /spells/{perso}/teleport/{sort} ; `mapId` : carte affichée. Énergie null = hors de portée. */
export const tpAreas = (info, mapId) => (mapId === info.from.mapId ? (info.teleport ? [{ x: info.from.x, y: info.from.y, r: info.teleport.maxCells }] : [])
  : (info.worlds.find(w => w.id === mapId)?.doors ?? []).map(d => ({ x: d.x, y: d.y, r: info.doorRadius + (info.teleport?.maxCells ?? 0) })));
export const tpEnergy = (info, mapId, cell) => {
  const areas = tpAreas(info, mapId), near = Math.min(...areas.map(a => cheb(a, cell)));
  if (!areas.length || near > areas[0].r) return null;
  if (mapId === info.from.mapId) return near ? tpCost(info.teleport, info.energyCost, near) : null;
  return info.worldEnergy + tpCost(info.teleport, info.energyCost, near - info.doorRadius);   // zone habituelle des portes : le changement de monde seul
};
/** Brouillon depuis spells.effects. */
export const fxDraft = raw => {
  const e = fxV2(raw ?? {});
  return { flyOn: !!e.fly, target: e.target ?? 'single', range: e.range ?? (Object.keys(e).length ? 4 : 1), radius: e.radius ?? 1, affects: e.affects ?? 'enemies',
    damage: e.damage ?? 0, heal: e.heal ?? 0, instantDamage: e.instantDamage ?? 0, instantHeal: e.instantHeal ?? 0, durationH: e.durationH ?? 0,
    stats: [...(e.stats ?? [])], shOn: !!e.shield, shMax: e.shield?.max ?? 50, shRegen: e.shield?.regen ?? 0, sumOn: !!e.summon, sumKind: e.summon?.kind ?? 'monster', sumRef: e.summon?.refId ?? '', sumQty: e.summon?.qty ?? 1,
    tpOn: !!e.teleport, tpCells: e.teleport?.maxCells ?? 10, wtOn: !!e.worldTeleport, wtMaps: [...(e.worldTeleport?.maps ?? [])], wtEnergy: e.worldTeleport?.energy ?? 50 };
};
/** Corps `effects` : rayon en zone seulement ; portée 0 = soi-même (touche : tout le monde) ; instantanés seulement avec une durée. */
export const fxBody = d => {
  const dur = hours(d.durationH), range = int(d.range, 0, 30), self = d.target === 'single' && range === 0;
  return { target: d.target, range, radius: d.target === 'area' ? int(d.radius, 0, 15) : 0, affects: self ? 'all' : d.affects,
    damage: int(d.damage, 0, 1e6), heal: int(d.heal, 0, 1e6), instantDamage: dur ? int(d.instantDamage, 0, 1e6) : 0, instantHeal: dur ? int(d.instantHeal, 0, 1e6) : 0, durationH: dur,
    stats: (d.stats ?? []).filter(s => s.stat && Number(s.value)).map(s => ({ stat: s.stat, value: int(s.value, -1e6, 1e6) })),
    summon: d.sumOn && d.sumRef !== '' && d.sumRef != null ? { kind: d.sumKind, refId: int(d.sumRef, 0, 1e9), qty: d.sumKind === 'item' ? int(d.sumQty, 1, 99) : 1 } : null,
    shield: d.shOn ? { max: int(d.shMax, 1, 1e6), regen: int(d.shRegen, 0, 1e6) } : null,
    ...(d.flyOn ? { fly: true } : {}),
    ...(d.tpOn ? { teleport: { maxCells: int(d.tpCells, 1, 300) } } : {}),
    ...(d.wtOn && d.wtMaps?.length ? { worldTeleport: { maps: [...d.wtMaps].sort(), ...(d.tpOn ? { energy: int(d.wtEnergy, 0, 1e6) } : {}) } } : {}) };
};
const statTxt = s => `${s.value > 0 ? '+' : ''}${s.value} ${STAT_LABEL[s.stat]?.split(' (')[0] ?? s.stat}`;
/** Résumé lisible d'un effet (admin et jeu). */
export const fxSummary = raw => {
  const e = fxV2(raw);
  if (!e || !Object.keys(e).length) return '';
  const tp = [e.teleport && `téléportation jusqu'à ${e.teleport.maxCells} cases (énergie selon la distance)`, e.worldTeleport && `téléportation vers : ${e.worldTeleport.maps.map(worldName).join(', ')}${e.teleport ? ` (⚡${e.worldTeleport.energy ?? 0})` : ''}`].filter(Boolean);
  if (e.fly) tp.unshift(`décoller, ou se poser si l'on vole déjà (même prix)${flyOnly(e) && Number(e.durationH) ? ` ; vol de ${Number(e.durationH)} h au plus` : ''}`);
  if (tpOnly(e) || flyOnly(e)) return tp.join(' · ');
  const self = (e.target ?? 'single') === 'single' && Number(e.range ?? 4) === 0, dur = Number(e.durationH) || 0, p = [self ? 'Soi-même' : TARGET_LABEL[e.target ?? 'single']];
  if (!self) p.push(`portée ${e.range ?? 4}`);
  if (e.target === 'area') p.push(`rayon ${e.radius}`);
  if (!self) p.push(AFFECTS_LABEL[e.affects ?? 'enemies']);
  if (e.instantDamage && dur) p.push(`${e.instantDamage} dégâts au lancer`);
  if (e.instantHeal && dur) p.push(`+${e.instantHeal} PV au lancer`);
  if (e.damage) p.push(dur ? `${e.damage} dégâts/h` : `${e.damage} dégâts`);
  if (e.heal) p.push(dur ? `+${e.heal} PV/h` : `+${e.heal} PV`);
  for (const s of e.stats ?? []) p.push(statTxt(s) + (!POOL_STATS.includes(s.stat) && !dur ? ' (définitif)' : ''));
  if (e.shield) p.push(`bouclier ${e.shield.max}${e.shield.regen ? ` (+${e.shield.regen}/h)` : ''}`);
  if (e.summon) p.push(`invoque : ${SUMMON_LABEL[e.summon.kind] ?? e.summon.kind} n°${e.summon.refId}${e.summon.qty > 1 ? ` ×${e.summon.qty}` : ''}`);
  if (dur) p.push(`pendant ${dur} h`);
  return [...p, ...tp].join(' · ');
};

// ---- Conditions (prix du lanceur / de l'utilisateur) : ressources, objets, dégâts subis, caractéristiques perdues ----
export const condDraft = c => ({ resources: [...(c?.resources ?? [])], items: [...(c?.items ?? [])], damage: c?.damage ?? 0, instantDamage: c?.instantDamage ?? 0,
  durationH: c?.durationH ?? 0, stats: [...(c?.stats ?? [])] });
/** Corps `conditions` ({} si rien) ; dégât instantané seulement avec une durée ; pertes en valeurs positives. */
export const condBody = d => {
  const dur = hours(d.durationH);
  const b = { resources: (d.resources ?? []).filter(r => r.id).map(r => ({ id: String(r.id), qty: int(r.qty, 1, 1e6), consume: r.consume !== false })),
    items: (d.items ?? []).filter(i => i.itemId !== '' && i.itemId != null).map(i => ({ itemId: int(i.itemId, 0, 1e9), qty: int(i.qty, 1, 999), mode: i.mode === 'worn' ? 'worn' : 'have', consume: !!i.consume })),
    damage: int(d.damage, 0, 1e6), instantDamage: dur ? int(d.instantDamage, 0, 1e6) : 0, durationH: dur,
    stats: (d.stats ?? []).filter(s => s.stat && Math.abs(Number(s.value)) > 0).map(s => ({ stat: s.stat, value: int(Math.abs(Number(s.value)), 1, 1e6) })) };
  return b.resources.length || b.items.length || b.stats.length || b.damage || b.instantDamage ? b : {};
};
/** « 2 ressource(s), 1 objet porté, -10 PV, -2 Force (3 h) » ; '' si aucune. */
export const condSummary = (c, names = {}) => {
  if (!c || !Object.keys(c).length) return '';
  const dur = Number(c.durationH) || 0, p = [];
  for (const r of c.resources ?? []) p.push(`${names[r.id] ?? r.id} ×${r.qty}${r.consume === false ? ' (à posséder)' : ''}`);
  for (const i of c.items ?? []) p.push(`${names[`item:${i.itemId}`] ?? `objet n°${i.itemId}`} ×${i.qty ?? 1} ${i.mode === 'worn' ? 'porté' : 'possédé'}${i.consume ? ' (consommé)' : ''}`);
  if (c.instantDamage && dur) p.push(`-${c.instantDamage} PV au lancer`);
  if (c.damage) p.push(dur ? `-${c.damage} PV/h` : `-${c.damage} PV`);
  for (const s of c.stats ?? []) p.push(`-${s.value} ${STAT_LABEL[s.stat]?.split(' (')[0] ?? s.stat}${dur || POOL_STATS.includes(s.stat) ? '' : ' (définitif)'}`);
  if (dur) p.push(`pendant ${dur} h`);
  return p.join(' · ');
};
/** Plafond : brouillon et corps (sorts : capMode / capValue ; objets : cap_mode / cap_value). */
export const capBody = (mode, value) => (mode === 'count' || mode === 'percent' ? { mode, value: Math.max(0, mode === 'percent' ? Math.min(100, Number(value) || 0) : Math.trunc(Number(value) || 0)) } : { mode: 'none', value: null });
export const capLabel = (mode, value) => (mode === 'count' ? `${Number(value)} joueur(s) max` : mode === 'percent' ? `${Number(value)} % des joueurs max` : '—');
