// Monstres en nombre (migration 9L) : création aléatoire, réglages d'un groupe, réglages du type appliqués aux monstres posés. Fonctions pures, testées dans test/monsterGroup.test.js.
import { same } from './saveAll.js'; import { FIELDS } from './entityFields.js'; import { INST_STATS, LOCO } from './monsterDetails.js'; import { RARITY_LABEL } from './rarity.js'; import { WORLD_LABEL } from './tiles.js';
/** « Monde des Hommes · (10, 20) → (40, 60) » ou « … · toute la carte ». */
export const genZoneLabel = z => `${WORLD_LABEL[z.mapId] ?? `Carte ${z.mapId}`} · ${z.xMin == null ? 'toute la carte' : `(${z.xMin}, ${z.yMin}) → (${z.xMax}, ${z.yMax})`}`;
export const genDraft = () => ({ types: [], count: 10, zones: [], kinds: [], avoidPeace: true, groupId: '', groupName: '', respawn: true, delay: 1, ai: true, loot: false });
/** Motif de refus avant envoi, ou null. */
export const genWrong = f => (!f.types.length ? 'Choisissez au moins un type de monstre' : !(Number(f.count) >= 1 && Number(f.count) <= 500) ? 'Nombre de monstres : de 1 à 500' : !f.zones.length ? 'Ajoutez au moins une zone' : null);
export const genBody = f => ({ monsterIds: f.types.map(Number), count: Math.trunc(Number(f.count)), zones: f.zones, ...(f.kinds.length ? { kinds: f.kinds } : {}), avoidPeace: !!f.avoidPeace, ...(f.groupId ? { groupId: Number(f.groupId) } : { groupName: f.groupName.trim() }),
  respawn: !!f.respawn, reincarnateH: Math.max(0, Math.trunc(Number(f.delay) || 0)), ai: !!f.ai, loot: !!f.loot });
export const genDone = r => `${r.created} monstre(s) créé(s) dans « ${r.group.name} » (${Object.entries(r.byType).map(([n, k]) => `${k} ${n}`).join(', ')})${r.created < r.asked ? ` ; ${r.asked - r.created} en moins : plus de case libre qui convienne, ou quantité maximale du type atteinte` : ''}`;

/** Caractéristiques réglables pour tout un groupe : celles d'un monstre posé, sans ses réserves du moment (PV, énergie). */
export const GROUP_STATS = INST_STATS.filter(([k]) => !/_current$/.test(k) || k === 'gold_current');
export const GROUP_ZONES = ['ai_aggro', 'ai_combat', 'ai_flee', 'ai_flee_hp'];
/** Groupe lu sur le serveur → brouillon ; un réglage qui diffère d'un membre à l'autre est vide (`mixed`), et n'est envoyé que s'il est changé. */
export const groupDraft = g => ({ name: g.name, ...Object.fromEntries(['respawn', 'reincarnate_delay_h', 'respawn_limits', 'ai_enabled', 'ai_mode', 'ai_berserk_when', ...GROUP_ZONES, ...GROUP_STATS.map(s => s[0])].map(k => [k, g.mixed.includes(k) ? '' : g.common[k] ?? ''])) });
const num = v => Math.max(0, Math.trunc(Number(v) || 0));
/** Seuls les réglages changés partent. */
export function groupBody(f, base) {
  const s = {}, ch = k => !same(f[k], base[k]);
  for (const k of ['respawn', 'ai_enabled']) if (ch(k) && f[k] !== '') s[k] = f[k] === true || f[k] === 'true';
  for (const k of ['reincarnate_delay_h', ...GROUP_STATS.map(x => x[0])]) if (ch(k) && f[k] !== '') s[k] = num(f[k]);
  for (const k of GROUP_ZONES) if (ch(k)) s[k] = f[k] === '' ? null : num(f[k]);   // vide = valeur générale
  if (ch('ai_mode') && f.ai_mode) s.ai_mode = f.ai_mode;
  const ref = l => ({ ...l, ref: l.kind === 'resource' ? String(l.ref) : Number(l.ref) });
  if (Array.isArray(f.respawn_limits) && ch('respawn_limits')) s.respawn_limits = f.respawn_limits.map(l => ({ ...ref(l), max: Math.max(1, num(l.max)) }));
  if (Array.isArray(f.ai_berserk_when) && ch('ai_berserk_when')) s.ai_berserk_when = f.ai_berserk_when.map(l => ({ ...ref(l), min: Math.max(1, num(l.min)) }));
  return { ...(f.name.trim() !== base.name ? { name: f.name.trim() } : {}), ...(Object.keys(s).length ? { settings: s } : {}) };
}
export const typesText = t => Object.entries(t ?? {}).map(([n, k]) => `${k} ${n}`).join(', ');

/** « Appliquer aux monstres posés » : nom du réglage et valeur du type, pour la liste à cocher. */
export const applyLabel = k => (k === 'spells' ? 'Capacités (sorts)' : (FIELDS.monster.find(f => f[0] === k)?.[1] ?? k).replace(/ [(:].*$/, ''));
export function applyValue(k, type) {
  const v = type?.[k];
  if (k === 'spells') return 'celles du type'; if (typeof v === 'boolean') return v ? 'oui' : 'non';
  if (k === 'locomotion') return (v ?? []).map(x => LOCO.find(l => l[0] === x)?.[1] ?? x).join(' + '); if (k === 'rarity') return RARITY_LABEL[v] ?? v;
  return v == null || v === '' ? (k.startsWith('ai_') ? 'valeur générale' : 'automatique') : String(v);
}
/** Monstres visés : tous, ceux d'un groupe, ou ceux sans groupe. */
export const applyTargets = (list, who) => (who === '' ? list : list.filter(i => (who === 'none' ? !i.group_id : String(i.group_id) === String(who))));
