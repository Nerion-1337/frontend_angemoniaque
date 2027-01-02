import { wearToast } from '../lib/wear.js';
import GuildName from './GuildName'; import { Fragment, useEffect, useRef, useState } from 'react'; import { useSelector, useDispatch } from 'react-redux'; import { Dices, Ban, Info, X, Footprints, Swords, Hammer, Pickaxe, DoorOpen, Crosshair, PawPrint, Eye, Zap, MapPin } from 'lucide-react'; import Modal from './Modal'; import StructureModal from './StructureModal'; import StructureIcon from './StructureIcon.jsx'; import { api } from '../lib/api'; import { pathEnergy } from '../lib/energy'; import { setTileCosts, spellLine } from '../lib/tiles'; import { peaceBlock, peaceAt } from '../lib/peace'; import usePeaceZones from '../lib/usePeaceZones'; import { A } from '../store'; import { useRefreshMe } from './GameCanvas'; import { levelAt, levelLabel } from '../lib/levels'; import Identity, { RankBadge, avatarUrl } from './Identity.jsx'; import { RACE_COLOR } from '../lib/raceColors'; import { RACE_FR } from './GuildName'; import { RARITY_LABEL } from '../lib/rarities.js'; import { cellSpells } from '../lib/cellSpells.js'; import { isTp, tpOnly } from '../lib/spellFx.js'; import { harmfulFx } from '../lib/peace'; import { Sparkles, Package } from 'lucide-react';
const cache = new Map(), HEALTH = { 'En pleine forme': '#5fd08a', 'Bon état': '#b6dd6a', 'Blessé': '#f2b84b', 'Souffrant': '#e5545a' }, KIND = { plain: 'Plaine', forest: 'Forêt', mountain: 'Massif rocheux', shallow: 'Eau peu profonde', deep: 'Eau profonde', arid: 'Terre aride', snow: 'Pics glacés', ether: 'Pics d’éther', volcano: 'Volcan (brûlure : 10/h)' };
function useCell(t, mapId, extra = '') { const [c, set] = useState(null); useEffect(() => { let on = true; if (!t) return set(null); const k = `${mapId}:${t.x},${t.y}${extra}`; if (cache.has(k) && Date.now() - cache.get(k).at < 3000) return set(cache.get(k).v);
  api(`/map/${mapId}/cell?x=${t.x}&y=${t.y}${extra}`).then(v => { cache.set(k, { v, at: Date.now() }); if (on) set(v); }).catch(() => {}); return () => { on = false; }; }, [t?.x, t?.y, mapId, extra]); return c; }
const cellCost = c => c?.tile?.cost ?? c?.terrain.cost;   // coût admin « Cases » du monde, sinon celui du terrain
const divCost = c => (c?.tile?.divineCost > 0 ? ` ✦ ${c.tile.divineCost}` : '');   // énergie divine par case (admin, 0 par défaut)
/** Description du type de case + sort passif (effet continu) — textes saisis en admin, rendus comme texte. */
function TileInfo({ tile }) {
  if (!tile?.description && !tile?.spell) return null;
  return <div className="note tileinfo">{tile.description && <div>{tile.description}</div>}{tile.spell && <div className={tile.spell.mode}>✦ Effet continu — {spellLine(tile.spell)}</div>}</div>;
}
function Entity({ e }) {   // joueur : pseudo, race, guilde (jamais PV ni armure) ; monstre : PV et armure ; invocation : son maître
  if (!e) return <span>Case libre</span>;
  if (e.kind === 'character') return <div className="ent"><b>{e.name}</b> <small>{e.race} · {e.rank_name}</small>{e.guild && <><br /><span className="ident-g"><GuildName name={e.guild} /></span></>}</div>;
  if (e.kind === 'summon') return <div className="ent"><b>🔮 {e.name}</b> <small>Invocation</small><br /><small>Invoquée par : {e.owner}</small></div>;
  if (e.kind === 'monster') return <div className="ent"><b>{e.name}</b> <small>Monstre</small><br /><small>PV : {e.mhp}/{e.mhpmax} · Armure : {e.marmor}/{e.mmarmor ?? 0}</small></div>;
  return <div className="ent"><b>{e.name}</b> <small>Structure{e.invulnerable ? ' · invulnérable' : ''}</small></div>;
}
/** « Plus d'informations » : pour toute entité, un état global visible ; joueur : identité et équipement visible ; monstre : rang,
 *  équipement, personnage lié ; invocation : maître et équipement ; structure : propriétaire, rareté, armures, zones ; case libre :
 *  ressource et quantité. Race et rang à la couleur de la race, rang mis en valeur selon le palier, guilde cliquable. */
function InfoModal({ cell, close }) {
  const e = cell.entity, gear = e?.visibleGear, dep = cell.deposit, res = dep?.resource ?? cell.terrain.resource;
  const SHIELD = { Intact: '#7fd3ff', 'Entamé': '#9fc5ff', 'Fissuré': '#f2b84b', 'Presque brisé': '#e5545a' };
  const state = h => (h || e?.shield) && <p>{h && <>État : <b style={{ color: HEALTH[h] }}>{h}</b></>}{e?.shield && <>{h ? ' · ' : ''}Bouclier : <b style={{ color: SHIELD[e.shield] ?? '#7fd3ff' }}>{e.shield}</b></>}</p>;
  const gearList = <><h4>Équipement visible</h4><div className="gear">{(gear?.length ? gear : ['Aucun équipement visible']).map(g => <span key={g} className="pill">{g}</span>)}</div></>;
  return <Modal onClose={close} className="inv small" label=""><h3>Case ({cell.x}, {cell.y}) — {cell.terrain.zone ?? KIND[cell.terrain.kind]}</h3>
    {e?.kind === 'character' && <><img className="info-av" alt={`Avatar de ${e.name}`} src={avatarUrl(e.name)} style={{ borderColor: RACE_COLOR[e.race] }} /><Identity p={{ name: e.name, race: e.race, rank: e.rank, rank_name: e.rank_name, guild: e.guild }} />{state(e.health)}{gearList}</>}
    {e?.kind === 'monster' && <><p className="ident"><b>{e.name}</b> <span className="ident-race">Monstre</span>{e.monster_rank != null && <RankBadge rank={Math.max(1, Number(e.monster_rank))} name={`Rang ${e.monster_rank}`} />}</p>
      {state(e.health)}<p><small>PV : {e.mhp}/{e.mhpmax} · Armure : {e.marmor}/{e.mmarmor ?? 0}</small></p>
      {e.ownerInfo ? <Identity p={e.ownerInfo} label="Lié à" /> : <p className="note">Monstre sauvage (lié à personne).</p>}{gearList}</>}
    {e?.kind === 'summon' && <><p className="ident"><b>🔮 {e.name}</b> <span className="ident-race">Invocation</span></p>{state(e.health)}<Identity p={e.ownerInfo} label="Invoquée par" />{gearList}</>}
    {e?.kind === 'building' && <><p className="ident"><StructureIcon b={{ name: e.name, icon: e.building_icon, model: e.building_model, kind: e.building_kind, race: e.building_race }} size={34} /> <b>{e.name}</b>
        {e.rarity && <span className="pill">{RARITY_LABEL[e.rarity] ?? e.rarity}</span>}</p>
      {e.invulnerable ? <p className="note">Invulnérable.</p> : state(e.health)}
      <p><small>Armure : {e.barmor ?? 0}/{e.bmagic ?? 0}{e.zone ? ` · zone d'action : ${e.zone} case(s) autour` : ''}{e.peace_radius ? ` · zone de paix : ${e.peace_radius}` : ''}</small></p>
      {e.ownerInfo ? <Identity p={e.ownerInfo} label="Propriétaire" /> : <p className="note">Sans propriétaire{e.building_race ? ` (${RACE_FR[e.building_race] ?? e.building_race})` : ''}.</p>}</>}
    {!e && <>{res ? <p>Ressource : <b>{res}</b><br />{dep ? <>Quantité : <b>{dep.stock}</b> / {dep.stockMax} <small>(gisement{dep.sector ? ` « ${dep.sector} »` : ''}, +{dep.regenPerH}/h, {dep.yieldPerHarvest} par récolte)</small></>
        : <>Quantité : <b>illimitée</b> <small>(ressource naturelle du terrain, 1 par récolte)</small></>}</p> : <p>Case libre, sans ressource.</p>}</>}
  </Modal>;
}
export default function TileCard() {
  const { hover, selected, me } = useSelector(s => s.game), d = useDispatch(), refresh = useRefreshMe(), mapId = me?.actor.pos.map_id;
  const hc = useCell(!selected && hover, mapId), scRaw = useCell(selected, mapId, `&characterId=${me?.id}`); /* + ce qui manque à CE personnage pour récolter */ const buildKind = useRef(null), [layer, setLayer] = useState(0), [building, setBuilding] = useState(false), [kind, setKind] = useState('wall'), [prev, setPrev] = useState(null), [info, setInfo] = useState(null), [door, setDoor] = useState(null), [spOpen, setSpOpen] = useState(false);
  const sc = scRaw && selected && scRaw.x === selected.x && scRaw.y === selected.y ? scRaw : null;   // jamais les données d'une autre case sous la case choisie
  const zones = usePeaceZones(mapId);   // zones de paix des structures du monde
  const [spl, setSpl] = useState(null), [rec, setRec] = useState([]);   // sorts lançables et recettes (parchemins) du personnage, relus à chaque case choisie
  useEffect(() => { if (!selected || !me) return; api(`/spells/${me.id}`).then(r => setSpl(r.spells)).catch(() => setSpl([])); api(`/craft/${me.id}`).then(r => setRec(r.filter(x => x.target_kind === 'building'))).catch(() => setRec([])); }, [selected?.x, selected?.y, me?.resources, me?.energy_current]);
  useEffect(() => { setBuilding(false); setSpOpen(false); setLayer(0); }, [selected?.x, selected?.y]);
  // jusqu'à deux entités par case (une au sol, une dans les airs, migration 46) : `layer` = celle choisie
  const ents = sc?.entities ?? (sc?.entity ? [sc.entity] : []), cur = ents[Math.min(layer, ents.length - 1)] ?? null;
  useEffect(() => { if (mapId) api(`/map/${mapId}/tile-types`).then(setTileCosts).catch(() => setTileCosts([])); }, [mapId]);   // coûts admin « Cases » du monde
  useEffect(() => { let on = true; const e = cur; setPrev(null); if (selected && e && ['character', 'monster', 'summon'].includes(e.kind) && e.char_id !== me.id) api(`/combat/preview/${me.id}/${selected.x}/${selected.y}?air=${e.air ? 1 : 0}`).then(r => on && setPrev(r)).catch(() => {}); return () => { on = false; }; }, [sc, layer]);
  if (!me) return null; const P = me.actor.pos, hero = me.actor.kind === 'hero', mount = hero ? me.mount : null, loco = mount ?? me.actor.loco ?? null, fly = !!loco?.flying, aq = !!loco?.aquatic, land = loco ? loco.terrestrial ?? !aq : true,   /* créature contrôlée : sa locomotion (volante = 1/case) */ pe = (t, o = {}) => pathEnergy(P, t, { flying: fly, aquatic: aq, terrestrial: land, ...o }), kinds = Object.keys(me.scrolls ?? {}).filter(k => k !== 'ship' && me.scrolls[k] > 0),
    E = (mv, ac = 0) => mv === Infinity ? '∞' : mount && mv ? `⚡${mv} monture${ac ? ` + ⚡${ac}` : ''}` : `⚡${mv + ac}`;   // seuls les déplacements paient la monture
  if (selected) {
    const e = cur, t = { x: selected.x, y: selected.y }, dist = Math.max(Math.abs(t.x - P.x), Math.abs(t.y - P.y)), range = me.attack_range ?? me.range_eff, attackable = e && ['character', 'monster', 'summon'].includes(e.kind) && e.char_id !== me.id, res = sc?.terrain;
    const acts = [], myLayerFree = !ents.some(x => x.kind === 'building' || !!x.air === fly); if (myLayerFree && (t.x !== P.x || t.y !== P.y)) acts.push(['go', 'S\'y rendre', pe(t), 0]);
    if (e && dist > 1 && e.char_id !== me.id) acts.push(['approach', `S'approcher à côté de ${e.name}`, pe(t, { stopAt: 1 }), 0]);
    const hitStructure = e?.kind === 'building' && !e.invulnerable && e.building_owner !== me.id;   // structures attaquables (sauf invulnérables)
    const peace = (attackable || hitStructure) ? peaceBlock(zones, P, t, e.kind === 'building' ? e.building_id : 0) : null;   // zone de paix : action affichée mais grisée
    if (attackable || hitStructure) { acts.push(['attack', `${range > 1 && dist > 1 && dist <= range ? 'Attaquer à distance' : 'Attaquer'} ${e.name}`, pe(t, { stopAt: range }), me.attack_cost ?? 5]); }   // coût : celui de l'arme portée   // arme à distance : sans se déplacer si la cible est à portée
    const ownMount = e?.kind === 'summon' && hero && !mount && me.summons.find(x => x.id === e.summon_id && x.mountable && !x.ridden);   // son invocation montable : monter dessus depuis la case voisine
    if (ownMount) acts.push(['ride', `Monter sur ${e.name}`, dist > 1 ? pe(t, { stopAt: 1 }) : 0, 0]);
    if (e?.kind === 'building' && dist <= 1 && (e.building_guild ? e.building_guild === me.guild_id : !e.building_owner || e.building_owner === me.id)) acts.push(['interact', e.building_kind === 'door' ? `Porte : ${e.name} (activer / franchir)` : `Interagir avec ${e.name}`, 0, 0]);
    const dep = sc?.deposit, miss = sc?.harvestMissing, canTry = hero && !ents.some(x => !x.air) && (res?.resource || dep) && !(res?.kind === 'deep' && !fly && !aq), noTool = canTry && miss?.length > 0;   // pas équipé : pas d'action de récolte
    if (canTry && !noTool) acts.push(['harvest', dep ? `Récolter ${dep.resource} (gisement ${dep.stock}/${dep.stockMax})` : `Récolter ${res.resource}`, pe(t), 4]); const self = t.x === P.x && t.y === P.y, bRec = rec.filter(r => !self || r.occupiable);   // sa case : seulement une structure occupable
    if (hero && (!ents.length || self) && ((!self && kinds.length) || bRec.length)) acts.push(['build', 'Construire ici (parchemin)', self ? 0 : pe(t, { stopAt: 1 }), 0]);
    for (const gi of sc?.ground ?? []) if (hero) acts.push([`pick:${gi.item_id}`, `Ramasser ${gi.name}${gi.n > 1 ? ` (×${gi.n})` : ''}`, dist > 1 ? pe(t, { stopAt: 1 }) : 0, 0]);   // objets au sol (équipement d'une invocation morte)
    const castable = cellSpells(spl, { dist, entity: e && !(e.kind === 'character' && e.char_id === me.id) ? e : null, self: t.x === P.x && t.y === P.y });   // sorts à portée : cible unique sur un occupant, zone / invocation même sur une case vide
    if (castable.length) acts.push(['spells', `Sorts (${castable.length})`, 0, 0]);   // comme « Construire » : la liste s'ouvre au clic
    acts.push(['info', 'Plus d\'informations (état de forme & équipement)', 0, 0]);
    const ids = { characterId: me.id, targetCharacterId: e?.char_id, targetMonsterId: e?.monster_id, targetSummonId: e?.summon_id, targetBuildingId: e?.kind === 'building' ? e.building_id : undefined };
    const run = async act => { try {
      if (act === 'info') { setInfo(await api(`/map/${mapId}/cell?x=${t.x}&y=${t.y}&details=1`)); return; }
      let msg = null;
      if (act === 'ride') { if (dist > 1) await api('/actions/approach', { characterId: me.id, ...t }); await api('/summons/ride', { characterId: me.id, summonId: ownMount.id }); }
      if (typeof act === 'string' && act.startsWith('pick:')) { if (dist > 1) await api('/actions/approach', { characterId: me.id, ...t }); const r = await api('/actions/pickup', { characterId: me.id, itemId: Number(act.slice(5)), ...t }); msg = `Ramassé : ${r.name}`; }
      if (act === 'go') await api('/actions/move', { characterId: me.id, ...t }); if (act === 'approach') await api('/actions/approach', { characterId: me.id, ...t });
      if (act === 'build') await api('/buildings/place', { characterId: me.id, kind: buildKind.current ?? kinds[0], ...t });
      if (typeof act === 'object' && act.recipe) { if (dist > 1) await api('/actions/approach', { characterId: me.id, ...t }); const r = await api('/craft', { characterId: me.id, recipeId: act.recipe, ...t }); msg = `Construit : ${r.name}`; }
      if (typeof act === 'object' && act.spell) { const r = await api('/spells/cast', { characterId: me.id, spellId: act.spell, ...t }); msg = r.results?.length ? r.results.map(y => `${y.target} : ${y.effect}`).join(' ; ') : r.dmg != null ? `-${r.dmg} PV${r.killed ? ' — vaincu !' : ''}` : 'Sort lancé'; } if (act === 'harvest') msg = wearToast((await api('/actions/gather', { characterId: me.id, ...t })).tools);
      if (act === 'attack') { const r = await api('/combat/attack', ids); msg = r.missed ? `Raté ! (${r.hitChance}% de chances de toucher)` : `Touché : -${r.dmg} ${e.kind === 'building' ? 'de structure' : 'PV'}${r.killed ? (e.kind === 'building' ? ' — structure détruite !' : ' — cible vaincue !') : ''}${r.xp ? ` · +${r.xp} XP` : ''}`; }
      if (act === 'interact') { const r = await api(`/buildings/${e.building_id}/interact`, { characterId: me.id }); if (r.kind === 'capital') { d(A.setCapPlace(r.data?.guildCapital ? 'guild' : 'race')); d(A.setPanel('capital')); } else { setDoor(r.id); return; } }   // toute autre structure : sa fenêtre (caractéristiques, effets, activation, portée, portail)
      if (msg) d(A.toast(msg)); await refresh(); d(A.setSelected(null)); } catch (er) { d(A.toast(er.message)); } };
    const ICON = { pick: Package, go: Footprints, approach: Footprints, attack: Swords, breath: Crosshair, interact: DoorOpen, spells: Sparkles, ride: PawPrint, harvest: Pickaxe, build: Hammer, info: Eye };
    const resName = sc?.deposit?.resource ?? res?.resource, lvl = levelAt(t.x, t.y, mapId), cost = res ? (cellCost(sc) >= 99 ? '∞' : cellCost(sc)) + divCost(sc) : '…';
    const costOf = ([k, , mv, ac, mc]) => k === 'info' || k === 'spells' ? null : mv === Infinity ? 'impossible' : mc ? `⚡${mc} monture${mv ? ` + ${E(mv)}` : ''}` : E(mv, ac) + (k === 'attack' && me.attack_divine > 0 ? ` ✦${me.attack_divine}` : '');
    const pos = { left: Math.max(8, Math.min(selected.sx + 14, innerWidth - 348)), ...(selected.sy > innerHeight / 2 ? { bottom: Math.max(8, innerHeight - selected.sy + 14) } : { top: Math.max(8, selected.sy + 14) }), maxHeight: 'calc(100vh - 16px)', overflowY: 'auto' };   // reste dans l'écran : ouverte vers le haut si la case est en bas
    const sub = { build: <div className="tc-build">{!self && [['wall', 'Muraille de pierre'], ['tower', 'Tour de garde'], ['factory', 'Usine de production'], ['totem', 'Totem de zone']].filter(([k]) => kinds.includes(k)).map(([k, l]) =>
        <button key={k} className="sm" onClick={() => { buildKind.current = k; setKind(k); run('build'); }}>{l} <small>×{me.scrolls[k]} · ⚡10</small></button>)}
        {bRec.map(r => { const miss = Object.entries(r.missing ?? {}), cost = [...Object.entries(r.resources ?? {}).map(([k, q]) => `${k} ×${q}`), r.energy_cost ? `⚡${r.energy_cost}` : '', r.divine_energy_cost ? `✦${r.divine_energy_cost}` : ''].filter(Boolean).join(' · ') || 'gratuit';
          return <button key={r.id} className="sm" disabled={miss.length > 0} title={miss.length ? `Manque : ${miss.map(([k, q]) => `${k} ×${q}`).join(', ')}` : r.scroll_name} onClick={() => run({ recipe: r.id })}>{r.target_name} <small>{cost}{r.at_capital ? ' · à la capitale' : ''}</small>{miss.length > 0 && <small className="err"> · manque {miss.map(([k, q]) => `${k} ×${q}`).join(', ')}</small>}</button>; })}
        {self && !bRec.length && <small className="note">Sur votre case : seulement une structure occupable.</small>}</div>,
      spells: <div className="tc-build">
        {castable.map(({ spell: s, why }) => { const calm = harmfulFx(s) ? peaceBlock(zones, P, t) : null, no = why ?? calm;
          return <button key={s.id} className={`sm${harmfulFx(s) ? ' danger' : ''}`} disabled={!!no} title={no ?? undefined} onClick={() => (isTp(s.effects) ? d(A.setTeleport({ spellId: s.id, ...(tpOnly(s.effects) ? {} : t) })) : run({ spell: s.id }))}>{s.name} <small>⚡{s.effects?.teleport ? ' selon la distance' : s.energy_cost}{s.divine_energy_cost > 0 && ` · ✦${s.divine_energy_cost}`}</small>{no && <small className="err"> · {no}</small>}</button>; })}</div> };   // listes ouvertes sous leur ligne (Construire, Sorts)
    return <><div className="card tcard" style={pos} role="dialog" aria-label={`Case ${t.x}, ${t.y}`}>
      <header className="tc-head"><div className="grow"><b>{res?.zone ?? sc?.tile?.name ?? KIND[res?.kind] ?? '…'}</b>{res?.zone && sc?.tile?.name && <small> · {sc.tile.name}</small>}
        <div className="tc-tags"><span><MapPin size={11} /> {t.x}, {t.y}</span><span>niveau {levelLabel(lvl)}</span><span><Zap size={11} /> {cost}/case</span>{resName && <span className="res">{resName}</span>}</div></div>
        <button className="x" aria-label="Fermer" onClick={() => d(A.setSelected(null))}><X size={14} /></button></header>
      <TileInfo tile={sc?.tile} />
      {sc?.cellStock && <div className="note">Sur cette case : {sc.cellStock.left}/{sc.cellStock.max} {res?.resource}{sc.cellStock.regenPerH ? ` (+${sc.cellStock.regenPerH}/h)` : ' (ne repousse pas)'}</div>}
      {sc?.deposit && <div className="note">Gisement{sc.deposit.sector ? ` « ${sc.deposit.sector} »` : ''} : {sc.deposit.resource} — {sc.deposit.stock}/{sc.deposit.stockMax} (+{sc.deposit.regenPerH}/h, {sc.deposit.yieldPerHarvest} par récolte)</div>}
      {noTool ? <div className="note tc-need" tabIndex={0} aria-label={`Il manque : ${miss.join(' ; ')}`}><Ban size={14} /> Vous n'êtes pas équipé pour récolter {dep?.resource ?? res?.resource}
          <div className="bd" role="tooltip"><b>Pour récolter, il faut :</b>{miss.map((m, i) => <div key={i} className="bdl neg"><span>{m}</span></div>)}{miss.length > 1 && <small className="bdnote">Une seule de ces options suffit.</small>}</div></div>
        : sc?.harvestNeeds && <div className="note">Récolte : nécessite {sc.harvestNeeds}</div>}
      {ents.length > 1 && <div className="tc-layers" role="tablist" aria-label="Éléments sur la case">{ents.map((x, i) => <button key={i} role="tab" aria-selected={i === layer} className={i === layer ? 'on' : ''} onClick={() => setLayer(i)}>{x.air ? 'Dans les airs' : 'Au sol'} : {x.name}</button>)}</div>}
      <div className="tc-ent"><Entity e={e} /></div>
      {e && dist === 1 && !attackable && e.kind !== 'building' && <div className="note"><Ban size={14} /> Case occupée (vous êtes juste à côté).</div>}
      {prev?.hitChance != null && <div className="tc-hit"><Dices size={14} /> Toucher <b>{prev.hitChance}%</b><span className="tc-bar"><i style={{ width: `${prev.hitChance}%` }} /></span><small>esquive {prev.dodge}%</small></div>}
      {prev?.range != null && <div className={`tc-reach${prev.reachable ? '' : ' no'}`}><Crosshair size={14} />{!prev.reachable ? <span>Hors d'atteinte : {prev.height} niveau(x) d'écart de hauteur, votre portée ({prev.range}) ne suffit pas</span>
        : <span>Distance <b>{prev.distance}</b>{prev.height ? ` (dont ${prev.height} de hauteur)` : ''} · portée {prev.range}{prev.inRange ? '' : ' · il faut s\'approcher'}{prev.power < 100 ? ` · puissance ${prev.power} %` : ''}</span>}</div>}
      <div className="tc-acts">{acts.map(a => { const [k, l, mv] = a, I = ICON[k] ?? Zap, c = costOf(a);
        const I2 = k.startsWith('pick:') ? Package : I; return <Fragment key={k}><button className={`tc-act${k === 'attack' || k === 'breath' ? ' danger' : ''}${(k === 'build' && building) || (k === 'spells' && spOpen) ? ' on' : ''}`} disabled={mv === Infinity || (k === 'attack' && (!!peace || !!prev?.blocked))} title={k === 'attack' ? (peace ?? prev?.blocked ?? undefined) : undefined} onClick={() => (k === 'build' ? setBuilding(!building) : k === 'spells' ? setSpOpen(!spOpen) : run(k))}>
          <I2 size={15} /><span className="grow">{l}</span>{c && <em>{c}</em>}</button>{k === 'build' && building && sub.build}{k === 'spells' && spOpen && sub.spells}</Fragment>; })}</div>
      {peace && <div className="note peacenote" role="status">🕊 {peace}</div>}
      {!peace && prev?.blocked && <div className="note" role="status"><Ban size={14} /> {prev.blocked}</div>}
    </div>{info && <InfoModal cell={info} close={() => setInfo(null)} />}
      {door && <StructureModal id={door} me={me} toast={m => d(A.toast(m))} close={() => setDoor(null)} done={async () => { setDoor(null); await refresh(); d(A.setSelected(null)); }} />}</>;
  }
  return hover ? <div className="card hover" style={{ left: hover.sx + 14, top: hover.sy + 14 }}>{hc ? <><div><b>{hc.terrain.zone ?? hc.tile?.name ?? KIND[hc.terrain.kind]}</b> <small>({hc.x}, {hc.y}) · ⚡ {cellCost(hc) >= 99 ? '∞' : cellCost(hc)}{divCost(hc)}/case · {hc.terrain.resource ?? 'aucune ressource'}</small></div><Entity e={hc.entity} />{peaceAt(zones, hover.x, hover.y) && <div className="peacenote">🕊 Zone de non-combat de {peaceAt(zones, hover.x, hover.y).name} : aucune attaque possible</div>}<small>Trajet : {E(pe(hover))}</small></> : '…'}</div> : null;
}
