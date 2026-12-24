// Helpers purs des bâtiments (lot 4), testés dans test/building.test.js.
import { worldName } from '../lib/worlds.js';
/** Ajoute au corps de l'éditeur générique les champs propres aux bâtiments : attaques possibles contre l'occupant et
 *  production horaire fusionnée dans `data` (les autres clés de `data` sont conservées). */
export const buildingBody = (body, draft) => {
  const b = { ...body };
  if (draft.activationGroups) b.activation = activationBody(draft.activationGroups);
  if (draft.activations) b.activations = activationsBody(draft.activations);
  const oa = draft.occupant_attack ?? { melee: true, ranged: true, spell: true };
  b.occupant_attack = { melee: oa.melee !== false, ranged: oa.ranged !== false, spell: oa.spell !== false };
  const prod = Object.fromEntries(Object.entries(draft.production ?? {}).map(([k, q]) => [k, Math.max(1, Math.trunc(Number(q) || 1))]));
  b.data = { ...(b.data ?? {}) };
  if (Object.keys(prod).length) b.data.production = prod; else delete b.data.production;
  // Migrations 53-54 : combinaisons de réparation au choix, chacune = ressources d'une réparation totale (de 1 point au maximum) ;
  // le jeu en demande une part au prorata. Combinaison vide ignorée.
  b.repair = (draft.repair ?? []).map(o => Object.fromEntries(Object.entries(o).map(([k, q]) => [k, Math.max(1, Math.trunc(Number(q) || 1))]))).filter(o => Object.keys(o).length);
  // Capitale : coffre de départ et capacité max des joueurs de sa race (vide = 10 / sans limite).
  const pos = v => (Number(v) > 0 ? Math.trunc(Number(v)) : null);
  const zero = v => (v === '' || v == null || !(Number(v) >= 0) ? null : Math.trunc(Number(v)));   // 0 permis (or par emplacement, coût)
  const multis = (draft.slotMultis ?? []).map(Number).filter(m => m > 0);
  if (draft.kind === 'capital') for (const [k, v] of [['chestStart', pos(draft.chestStart)], ['chestMax', pos(draft.chestMax)], ['goldPerSlot', zero(draft.goldPerSlot)], ['slotCost', zero(draft.slotCost)], ['slotStep', pos(draft.slotStep)], ['slotMultis', multis.length ? multis : null], ['race', draft.race || null]]) { if (v != null) b.data[k] = v; else delete b.data[k]; }
  return b;
};
/** Brouillon depuis la fiche API : production isolée de `data`. */
export const buildingDraft = det => ({ ...det, production: { ...(det?.data?.production ?? {}) }, repair: (Array.isArray(det?.repair) ? det.repair : det?.repair && Object.keys(det.repair).length ? [det.repair] : []).map(o => ({ ...o })), chestStart: det?.data?.chestStart ?? '', chestMax: det?.data?.chestMax ?? '', goldPerSlot: det?.data?.goldPerSlot ?? '', slotCost: det?.data?.slotCost ?? '', slotStep: det?.data?.slotStep ?? '', slotMultis: [...(det?.data?.slotMultis ?? [1])], race: det?.data?.race ?? '', activationGroups: (det?.activation?.groups ?? []).map(groupDraft), activations: (det?.activations ?? []).map(elementDraft) });
// Lot E : conditions d'activation (groupes alternatifs ; dans un groupe, tout ce qui est renseigné est exigé). Miroir de game/activation.ts.
export const groupDraft = g => ({ items: [...(g?.items ?? [])], divineOn: !!g?.divine, divineFamily: g?.divine?.family ?? '', divineCount: g?.divine?.count ?? 1,
  spellId: g?.spellId ?? '', resources: { ...(g?.resources ?? {}) }, gold: g?.gold ?? 0, minRank: g?.minRank ?? 0, ranks: [...(g?.ranks ?? [])], races: [...(g?.races ?? [])], minXp: g?.minXp ?? 0, consume: !!g?.consume,
  deathOn: !!g?.death, deathMap: g?.death?.mapId ?? 3, deathAt: g?.death?.x != null, deathX: g?.death?.x ?? '', deathY: g?.death?.y ?? '', deathR: g?.death?.radius ?? 2 });
const int = (v, min, max) => Math.min(max, Math.max(min, Math.trunc(Number(v) || 0)));
export const activationBody = groups => ({ groups: groups.map(g => ({
  items: g.items.map(i => ({ itemId: int(i.itemId, 0, 1e9), qty: int(i.qty, 1, 999) })).filter(i => i.itemId),
  divine: g.divineOn ? { family: g.divineFamily || null, count: int(g.divineCount, 1, 50) } : null,
  spellId: g.spellId === '' || g.spellId == null ? null : int(g.spellId, 0, 1e9),
  resources: Object.fromEntries(Object.entries(g.resources).map(([k, q]) => [k, int(q, 1, 1e6)])),
  gold: int(g.gold, 0, 1e9), minRank: int(g.minRank, 0, 50), ranks: g.ranks.map(r => int(r, 0, 1e9)),
  races: [...(g.races ?? [])], minXp: int(g.minXp, 0, 1e12), consume: !!g.consume,
  ...(g.deathOn ? { death: { mapId: int(g.deathMap, 1, 1e9), ...(g.deathAt && g.deathX !== '' && g.deathY !== '' ? { x: int(g.deathX, 0, 1e6), y: int(g.deathY, 0, 1e6), radius: int(g.deathR, 0, 50) } : { x: null, y: null, radius: 0 }) } } : {}) })) });
/** « 2 objet(s), 3 objet(s) divin(s), sort, 10 or, rang ≥ 2 (consommés) » ; groupe vide = « sans condition ». */
export const groupSummary = g => {
  const p = [];
  const n = (g.items ?? []).reduce((a, i) => a + (Number(i.qty) || 1), 0); if (n) p.push(`${n} objet(s)`);
  if (g.divine) p.push(`${g.divine.count} objet(s) divin(s)${g.divine.family ? ` ${g.divine.family}` : ''}`);
  if (g.spellId != null && g.spellId !== '') p.push('sort connu');
  const nr = Object.keys(g.resources ?? {}).length; if (nr) p.push(`${nr} ressource(s)`);
  if (g.gold) p.push(`${g.gold} or`);
  if (g.minRank) p.push(`rang ≥ ${g.minRank}`);
  if (g.ranks?.length) p.push(`${g.ranks.length} rang(s) précis`);
  if (g.races?.length) p.push(`race : ${g.races.join(' ou ')}`);
  if (g.death) p.push(`mourir : ${worldName(g.death.mapId)}${g.death.x != null ? ` en (${g.death.x}, ${g.death.y}) ± ${g.death.radius}` : ''}`);
  if (Number(g.minXp)) p.push(`${g.minXp} XP au total`);
  return p.length ? `${p.join(', ')}${g.consume ? ' (consommés)' : ''}` : 'sans condition';
};
export const activationSummary = a => (a?.groups ?? []).map((g, i) => `${(a.groups.length > 1) ? `option ${i + 1} : ` : ''}${groupSummary(g)}`).join(' — ou — ');

/** Réapparition d'une structure (migration 48) : brouillon et corps PUT (délai décimal ≥ 0, conditions sans référence retirées). */
export const structureRespawnDraft = b => ({ respawn: !!b?.respawn, delayH: b?.respawn_delay_h ?? 0, limits: [...(b?.respawn_limits ?? [])] });
export const structureRespawnBody = r => ({
  respawn: !!r.respawn, respawn_delay_h: Math.max(0, Number(r.delayH) || 0),
  respawn_limits: r.limits.filter(l => l.ref !== '' && l.ref != null).map(l => ({ kind: l.kind, ref: l.kind === 'resource' ? String(l.ref) : Number(l.ref), max: Math.max(1, Math.trunc(Number(l.max) || 1)) })),
});

// Éléments d'activation d'une structure (migration 49, miroir de game/structActivation.ts) : alternatives, chacune avec sa durée.
export const ELEMENT_KIND = { item: 'Objet', divine: 'Objet divin', spell: 'Sort connu', gold: 'Or', xp: 'XP' };
export const elementDraft = e => ({ kind: e?.kind ?? 'gold', ref: e?.ref ?? '', qty: e?.qty ?? 1, forever: e ? e.hours == null : false, hours: e?.hours ?? 24, consume: e?.consume ?? true });
/** Corps : quantité entière ≥ 1, durée ≥ 0,1 h ou null (définitif), consommé seulement pour objet / objet divin / XP (or toujours payé, sort jamais). */
export const activationsBody = list => list.filter(e => !['item', 'divine', 'spell'].includes(e.kind) || (e.ref !== '' && e.ref != null)).map(e => ({
  kind: e.kind, ref: ['item', 'spell'].includes(e.kind) ? Number(e.ref) : e.kind === 'divine' ? String(e.ref) : null,
  qty: e.kind === 'spell' ? 1 : Math.max(1, Math.trunc(Number(e.qty)) || 1), hours: e.forever ? null : Math.max(0.1, Number(e.hours) || 0.1),
  consume: e.kind === 'gold' ? true : e.kind === 'spell' ? false : !!e.consume }));

// Types de structures (migration 50), comme les monstres : TYPES (réglages globaux) et structures POSÉES (valeurs du type, sauf
// celles individualisées). Liste « Types » = types et modèles sans position (parchemins) ; « Sur les cartes » = le reste.
export const isTypeRow = r => !!r.is_type || (r.map_id == null && !r.home && !r.type_id && !r.destroyed_at);
const same = (a, b) => (a == null || a === '' ? null : typeof a === 'object' ? JSON.stringify(a) : String(a)) === (b == null || b === '' ? null : typeof b === 'object' ? JSON.stringify(b) : String(b));
/** Structure posée : seulement ce qui change par rapport à la fiche chargée (le reste continue de suivre le type). */
export const changedOnly = (payload, det) => Object.fromEntries(Object.entries(payload).filter(([k, v]) => !same(v, det?.[k])));
/** Genre interne d'une structure (plus de champ « Type », 2026-12-04) : capitale de race cochée → `capital` ; sinon d'après la famille de
 *  son design (porte → door, portail → portal, mur → wall, tour → tower, obélisque → totem, usine → factory, capitale → hall) ;
 *  sans design : le genre actuel (une ancienne capitale décochée devient `hall`). Pur. */
export const FAM_KIND = { capitale: 'hall', porte: 'door', portail: 'portal', mur: 'wall', tour: 'tower', obelisque: 'totem', usine: 'factory' };
export const structKind = (d, fam) => (d?.capital ? 'capital' : FAM_KIND[fam] ?? (d?.kind && d.kind !== 'capital' ? d.kind : d?.kind === 'capital' ? 'hall' : 'tower'));
/** Portée (migration 61) : bénéficiaires des sorts liés et de l'interaction ; choix laissés au propriétaire. */
export const SCOPES = [['race', 'Sa race'], ['guild', 'Sa guilde'], ['race_guild', 'Sa race et sa guilde'], ['self', 'Lui seul'], ['all', 'Tout le monde']];
export const AFFECTS = [['scope', 'Les alliés du propriétaire (sa portée)'], ['others', 'Tous les autres (monstres compris)']];
/** Prix des emplacements du coffre (aperçu, miroir de back/routes/market.ts slotPrice) : premier emplacement de chaque palier. */
export const slotTierPrices = (cost, multis) => (multis.length ? multis : [1]).map(m => Math.round((Number(cost) >= 0 && cost !== '' ? Number(cost) : 500) * (Number(m) || 0)));
