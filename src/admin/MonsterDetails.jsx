import LevelTabs from './LevelTabs';
import { INST_STATS, instStatsBody } from './monsterDetails.js';
import { useEffect, useState } from 'react'; import { api } from '../lib/api';
import { useDispatch } from 'react-redux'; import { Ad } from '../store/admin.js';
import Pick from './Pick.jsx'; import { confirmDel, Search, matches, Empty, SubTabs } from './ui.jsx'; import MiniMap from '../components/MiniMap.jsx';
import { Plus, Save, Trash2 } from 'lucide-react'; import { useBulk, BulkBar, BulkAll, BulkBox } from './bulk.jsx';
import { BodyParts, RespawnPanel, BerserkWhen } from './MonsterParts.jsx'; import { ElementSpells } from './SpellFx.jsx';
import { FIELDS, jsonOr, jsonText } from './entityFields.js';
import { RARITIES, RARITY_LABEL, usableList, usableBadge, inRaceTab } from './rarity.js'; import { UsableBy, RaceTabs } from './Usable.jsx';
import { ATTACK_MODES, SLOT_LABEL, MONSTER_GROUPS, LOCO, toggleLoco, locoLabel, respawnSummary, spellLabel, capLabel, equipLabel, capsToMaxCaps, placeBody, linkedLabel, respawnIn } from './monsterDetails.js';
import Appearance from './Appearance.jsx'; import MonsterAi from './MonsterAi.jsx'; import { useDraft, useSave, leave } from './saveHook.js'; import { changed } from './saveAll.js'; import { AI_TYPE, aiTypeValue, instAiBody, canToggleAir, AI_MODES } from './monsterAi.js';
/**
 * Monstres (Étape 2 phase 3b) : liste des types (création) → clic sur un nom → onglets :
 *  1. Caractéristiques (édition des champs du type),
 *  2. Capacité (actives : sorts qu'il peut lancer ; passives : en continu, sans énergie),
 *  3. Spécificités (quantité max, parties du corps équipables — grille style personnage),
 *  4. Liste (tous les monstres sur les maps : coordonnées, lié/natif, sélection pour
 *     déplacer / éditer or + butin + équipement, ou ajouter un nouveau avec les mêmes options),
 *  5. Règles transverses (coûts / plafonds / modificateurs — phase 1, conservées).
 */
// Réapparition et objet divin porté : réglés sur chaque monstre posé (onglet « Sur les cartes »), plus sur le type (migration 35).
const TABS = [['data', 'Caractéristiques'], ['caps', 'Capacités'], ['spec', 'Équipement et quantité'], ['list', 'Sur les cartes']];
const EMPTY = () => Object.fromEntries(FIELDS.monster.map(([k, , t]) => [k, t === 'check' ? false : '']));
const INST = { group: 'inst', scope: 'monster/inst' };   // les trois blocs d'un monstre posé : une seule relecture après l'enregistrement
/** IA de CE monstre posé (migration 77) : attribuée ou non, point d'ancrage (centre des zones, case de réapparition), zones propres. */
function InstAi({ row, type, pick, gen, onSaved, cats }) {
  const dr = useDraft({ airborne: row.airborne !== false, enabled: !!row.ai_enabled, mode: AI_MODES.includes(row.ai_mode) ? row.ai_mode : '', berserkWhen: row.ai_berserk_when ?? [], homeX: row.ai_home_x ?? '', homeY: row.ai_home_y ?? '',
    ...Object.fromEntries(Object.keys(AI_TYPE).map(k => [k, row[k] ?? ''])) }), f = dr.v, setF = dr.set;
  useSave('IA de ce monstre', { ...INST, dirty: dr.dirty, reset: dr.reset, after: onSaved, send: async () => { await api(`/admin/bestiary/ai/${row.id}`, { ...instAiBody(f), ...(canToggleAir(type?.locomotion) ? { airborne: !!f.airborne } : {}) }, 'PUT'); dr.keep(); } });
  return <div className="form">
    <div className="cell span-all"><label className="check"><input type="checkbox" checked={f.enabled} onChange={e => setF({ ...f, enabled: e.target.checked })} /> IA attribuée : il défend sa zone (sinon il reste passif)</label></div>
    <div className="cell span-all"><small>Façon de combattre</small><select value={f.mode} onChange={e => setF({ ...f, mode: e.target.value })}>
      <option value="">Règles (cible le rang le plus faible, fuit sous le seuil de vie)</option>
      <option value="learned">IA apprise (entraînée par renforcement ; hors combat, les règles)</option>
      <option value="berserker">Berserker (IA apprise qui voit aussi la vie, l'énergie et l'équipement des joueurs)</option></select></div>
    {f.mode !== 'berserker' && <BerserkWhen value={f.berserkWhen} cats={cats} onChange={v => setF({ ...f, berserkWhen: v })} />}
    <div className="cell"><small>Ancrage x</small><input type="number" value={f.homeX} onChange={e => setF({ ...f, homeX: e.target.value })} /></div>
    <div className="cell"><small>Ancrage y</small><input type="number" value={f.homeY} onChange={e => setF({ ...f, homeY: e.target.value })} /></div>
    <button className="sm" onClick={() => setF({ ...f, homeX: pick.x, homeY: pick.y })}>Ancrage = case choisie ({pick.x},{pick.y})</button>
    {canToggleAir(type?.locomotion) && <div className="cell span-all"><label className="check"><input type="checkbox" checked={f.airborne} onChange={e => setF({ ...f, airborne: e.target.checked })} /> En vol (sinon au sol : coûts et dégâts des cases, corps à corps possible)</label></div>}
    {Object.entries(AI_TYPE).map(([k, g]) => <div key={k} className="cell"><small>{FIELDS.monster.find(x => x[0] === k)?.[1]}</small>
      <input type="number" min="0" placeholder={type?.[k] != null && type[k] !== '' ? `type : ${type[k]}` : `générale : ${gen?.[g] ?? '?'}`} value={f[k]} onChange={e => setF({ ...f, [k]: e.target.value })} /></div>)}</div>;
}
function InstStats({ row, onSaved }) {
  const dr = useDraft(() => Object.fromEntries(INST_STATS.map(([k]) => [k, row[k] ?? 0]))), f = dr.v, setF = dr.set;
  // Seules les valeurs modifiées partent : ses PV ou son énergie, qui bougent en jeu, ne sont pas ramenés à ce que montrait l'écran.
  useSave('caractéristiques de ce monstre', { ...INST, dirty: dr.dirty, reset: dr.reset, after: onSaved, send: async () => { const b = changed(instStatsBody(f), instStatsBody(dr.base));
    if (Object.keys(b).length) await api(`/admin/content/monsters/${row.id}`, b, 'PUT'); dr.keep(); } });
  return <div className="form">{INST_STATS.map(([k, l]) => <div key={k} className="cell"><small>{l}</small><input type="number" min="0" value={f[k]} onChange={e => setF({ ...f, [k]: e.target.value })} /></div>)}</div>;
}
export default function MonsterDetails() {
  const [gen, setGen] = useState(null);   // IA des monstres : valeurs générales (placeholders des champs du type)
  useEffect(() => { api('/admin/content/monster-ai').then(setGen).catch(() => {}); }, []);
  const d = useDispatch();
  const [monsters, setMonsters] = useState([]), [cats, setCats] = useState(null), [status, setStatus] = useState(null);
  const [sel, setSel] = useState(''), [tab, setTab] = useState('data'), dr = useDraft(null), draft = dr.v, setDraft = dr.set, [q, setQ] = useState(''), [race, setRace] = useState('');
  const [caps, setCaps] = useState([]), [actives, setActives] = useState(null), [passives, setPassives] = useState(null);
  const [slots, setSlots] = useState([]);
  const [capF, setCapF] = useState({ spellId: '', mode: 'active', target: 'enemy', radius: 3 });
  const qt = useDraft({ inGame: '', perPlayer: '' }), maxCaps = qt.v, setMaxCaps = qt.set;
  const [instSel, setInstSel] = useState(null), [iLoot, setILoot] = useState([]), [iEquips, setIEquips] = useState([]), [iGrid, setIGrid] = useState([]);
  const [instMap, setInstMap] = useState(''), [mx, setMx] = useState(''), [my, setMy] = useState('');
  const [lMode, setLMode] = useState('');   // '' = section fermée ; 'edit' = édition ; 'new' = création (même section)
  const [nl, setNl] = useState({ type: 'item', itemId: '', resId: '', dropRate: 100, qty: 1 });
  const [ne, setNe] = useState({ itemId: '', slot: 'weapon_main' }), [instRow, setInstRow] = useState(null);
  const [nw, setNw] = useState({ type: '', mapId: '', x: 1, y: 1 });
  const load = () => {
    api('/admin/content/monsters').then(setMonsters).catch(e => d(Ad.msg(e.message)));
    api('/admin/catalog').then(setCats).catch(() => {});
    api('/admin/bestiary/status').then(setStatus).catch(() => {});
  };
  useEffect(() => { load(); }, []);   // corps de bloc : l'effet ne retourne jamais la Promise du loader
  const open = async (id, force) => {
    if (!force && !quit()) return;
    setSel(id); setTab(t => (force ? t : 'data')); setInstSel(null); setLMode(''); await readType(id);
  };
  const quit = () => (sel === 'new' && dr.dirty ? window.confirm('Nouveau type non créé : l’abandonner ?') : leave('monster'));
  /** (Re)lit un type : fiche, capacités, quantités, parties équipables ; le monstre posé en cours d'édition n'est pas touché. */
  const readType = async id => {
    const det = await api(`/admin/content/monsters/${id}`).catch(e => { d(Ad.msg(e.message)); return null; });
    if (!det) return;
    dr.load({ ...det }); setCaps(det.caps ?? []); qt.load(capsToMaxCaps(det.caps ?? []));
    const sp = await api(`/admin/content/monsters/${id}/spells`).catch(() => []);
    setActives(sp.filter(x => x.mode === 'active')); setPassives(sp.filter(x => x.mode === 'passive'));
    setSlots((await api(`/admin/content/monsters/${id}/slots`).catch(() => [])).map(x => x.slot));
  };
  const newOne = () => { if (!quit()) return; setSel('new'); setTab('data'); setInstSel(null); setLMode(''); dr.load(EMPTY()); setCaps([]); setActives([]); setPassives([]); setSlots([]); };
  const set = (k, v) => { setDraft({ ...draft, [k]: v }); };
  /** Fiche → corps envoyé ; `error` : champ JSON illisible. */
  const bodyOf = x => {
    const body = {};
    for (const [k, , t] of FIELDS.monster) {
      if (t === 'check') { body[k] = !!x[k]; continue; }
      if (t === 'look') { body[k] = x[k] || null; continue; }
      if (t === 'usable') { body[k] = usableList(x[k]); continue; }
      if (t === 'optnum') { body[k] = aiTypeValue(k, x[k]); continue; }   // IA : vide = valeur générale
      if (t === 'modes') { const m = x[k] ?? {}; body[k] = { melee: m.melee !== false, ranged: m.ranged !== false, spell: m.spell !== false }; continue; }   // design / icône : vide = automatique
      if (x[k] === undefined || x[k] === '') continue;
      if (t === 'json') { const v = jsonOr(x[k], undefined); if (v === undefined) return { error: `JSON invalide : ${k}` }; body[k] = v; }
      else if (t === 'number') body[k] = Number(x[k]);
      else if (t === 'loco') body[k] = x[k].length ? x[k] : ['land'];
      else body[k] = String(x[k]);
    }
    return { body };
  };
  const create = async () => { const { error, body } = bodyOf(draft); if (error) return d(Ad.msg(error));
    try { const r = await api('/admin/content/monsters', body, 'POST'); d(Ad.ok('Type créé')); load(); open(r.id, true); } catch (e) { d(Ad.msg(e.message)); } };
  const typeOn = sel !== '' && sel !== 'new' && !!draft, TYPE = { on: typeOn, group: 'type', scope: 'monster', after: () => { load(); return readType(sel); } };
  useSave('fiche du type', { ...TYPE, dirty: dr.dirty, reset: dr.reset, check: () => bodyOf(draft).error,
    send: async () => { const b = changed(bodyOf(draft).body, bodyOf(dr.base).body); if (Object.keys(b).length) await api(`/admin/content/monsters/${sel}`, b, 'PUT'); dr.keep(); } });
  useSave('quantités maximales', { ...TYPE, dirty: qt.dirty, reset: qt.reset, send: async () => {
    for (const [k, scope] of [['inGame', 'global'], ['perPlayer', 'per_player']]) { if (String(maxCaps[k]) === String(qt.base[k])) continue;
      if (maxCaps[k] === '') await api(`/admin/content/monsters/${sel}/caps/${scope}`, undefined, 'DELETE'); else await api(`/admin/content/monsters/${sel}/caps`, { scope, value: Number(maxCaps[k]) }); }   // champ vidé = plafond retiré
    qt.keep(); } });
  const remove = async () => { if (!confirmDel('ce type de monstre')) return; try { await api(`/admin/content/monsters/${sel}`, undefined, 'DELETE'); d(Ad.ok('Supprimé')); setSel(''); dr.load(null); load(); } catch (e) { d(Ad.msg(e.message)); } };
  const run = f => async (...a) => { try { await f(...a); } catch (e) { d(Ad.msg(e.message)); } };
  const refresh = () => { api('/admin/bestiary/status').then(setStatus).catch(() => {}); };
  const addCap = run(async () => {
    if (!capF.spellId) return d(Ad.msg('Rechercher et choisir un sort'));
    const b = capF.mode === 'passive' ? { spellId: Number(capF.spellId), mode: 'passive', target: capF.target, radius: Number(capF.radius) }
      : { spellId: Number(capF.spellId), mode: 'active' };
    await api(`/admin/content/monsters/${sel}/spells`, b);
    d(Ad.msg(capF.mode === 'passive' ? 'Capacité passive ajoutée (en continu, sans énergie)' : 'Capacité active ajoutée'));
    const sp = await api(`/admin/content/monsters/${sel}/spells`).catch(() => []);
    setActives(sp.filter(x => x.mode === 'active')); setPassives(sp.filter(x => x.mode === 'passive'));
  });
  const delCap = run(async row => { await api(`/admin/content/monsters/${sel}/spells/${row.id}`, undefined, 'DELETE'); d(Ad.ok('Capacité retirée')); const sp = await api(`/admin/content/monsters/${sel}/spells`).catch(() => []); setActives(sp.filter(x => x.mode === 'active')); setPassives(sp.filter(x => x.mode === 'passive')); });
  const toggleSlot = run(async slot => {
    const on = slots.includes(slot);
    on ? await api(`/admin/content/monsters/${sel}/slots/${slot}`, undefined, 'DELETE') : await api(`/admin/content/monsters/${sel}/slots`, { slot });
    setSlots(on ? slots.filter(x => x !== slot) : [...slots, slot]);
    d(Ad.ok(on ? `${SLOT_LABEL[slot]} : non équipable` : `${SLOT_LABEL[slot]} : équipable`));
  });
  const delCapScope = run(async scope => { await api(`/admin/content/monsters/${sel}/caps/${scope}`, undefined, 'DELETE'); setCaps((await api(`/admin/content/monsters/${sel}`).catch(() => null))?.caps ?? []); if (scope !== 'per_zone') qt.cut(m => ({ ...m, [scope === 'global' ? 'inGame' : 'perPlayer']: '' })); d(Ad.ok('Plafond retiré')); });
  // ── Onglet Liste : instances sur les maps + édition (position / or / butin / équipement) ──
  const selectInst = run(async id => {
    const i = ((await api('/admin/bestiary/status').catch(() => null))?.instances ?? []).find(x => x.id === id);
    if (!i) return;
    setInstSel(i); setInstMap(i.map_id); setMx(i.x); setMy(i.y); setLMode('edit'); setILoot([]); setIEquips([]); setInstRow(null);
    setInstRow(await api(`/admin/content/monsters/${id}`).catch(() => null));
    setIEquips(await api(`/admin/content/monsters/${id}/equips`).catch(() => []));
    setILoot(await api(`/admin/content/monsters/${id}/loot`).catch(() => []));
    const grid = (await api(`/admin/content/monsters/${i.prototype ?? id}/slots`).catch(() => [])).map(x => x.slot);
    setIGrid(grid);
    setNe(n => ({ ...n, slot: grid[0] ?? n.slot }));
  });
  const reloadInst = () => { refresh(); return selectInst(instRow.id); };
  // Déplacement : case saisie manuellement (x, y) OU cliquée sur la mini-carte (le clic remplit x, y).
  const moveTo = run(async () => {
    if (!instSel || mx === '' || my === '') return;
    const body = { x: Number(mx), y: Number(my) };
    if (String(instMap) !== String(instSel.map_id)) body.mapId = Number(instMap);
    await api(`/admin/bestiary/place/${instSel.pos_id}`, body, 'PUT');
    d(Ad.msg(`Déplacé en ${mx},${my}`)); refresh();
  });
  const pickTile = p => { setMx(p.x); setMy(p.y); };
  const addLoot = run(async () => {
    if (!instSel) return;
    const q = Number(nl.qty) || 1;
    const b = { dropRate: Number(nl.dropRate), qtyMin: q, qtyMax: q };
    if (nl.type === 'item') { if (!nl.itemId) return d(Ad.msg('Rechercher et choisir un objet')); b.itemId = Number(nl.itemId); }
    else if (nl.type === 'resource') { if (!nl.resId) return d(Ad.msg('Rechercher et choisir une ressource')); b.resource = ((cats?.resources ?? []).find(r => String(r.id) === String(nl.resId)) ?? { id: '', name: '' }).id; }
    else b.resource = 'or';   // « or » : fait partie du butin donné au tueur
    await api(`/admin/content/monsters/${instSel.id}/loot`, b);
    d(Ad.ok('Butin ajouté')); setILoot(await api(`/admin/content/monsters/${instSel.id}/loot`).catch(() => []));
  });
  const delLoot = run(async id => { if (!instSel) return; await api(`/admin/content/monsters/${instSel.id}/loot/${id}`, undefined, 'DELETE'); d(Ad.ok('Retiré')); setILoot(await api(`/admin/content/monsters/${instSel.id}/loot`).catch(() => [])); });
  const addEquip = run(async () => {
    if (!instSel) return;
    if (!ne.itemId) return d(Ad.msg('Rechercher et choisir un objet'));
    await api(`/admin/content/monsters/${instSel.id}/equips`, { itemId: Number(ne.itemId), slot: ne.slot });
    d(Ad.ok('Équipement enregistré')); setIEquips(await api(`/admin/content/monsters/${instSel.id}/equips`).catch(() => []));
  });
  const delEquip = run(async slot => { if (!instSel) return; await api(`/admin/content/monsters/${instSel.id}/equips/${slot}`, undefined, 'DELETE'); d(Ad.ok('Retiré')); setIEquips(await api(`/admin/content/monsters/${instSel.id}/equips`).catch(() => [])); });
  const removeInst = run(async () => { if (!instSel || !confirmDel('ce monstre de la carte')) return; await api(`/admin/bestiary/place/${instSel.pos_id}`, undefined, 'DELETE'); d(Ad.ok('Monstre retiré de la map')); setInstSel(null); refresh(); });
  const addNew = async () => {
    if (!nw.type || !nw.mapId) return d(Ad.msg('Choisir le type et la carte'));
    try {
      const r = await api('/admin/bestiary/place', placeBody({ ...nw, reincarnateH: '' }));
      d(Ad.msg(`« ${r.name} » ajouté en ${r.x},${r.y} — édition ouverte ci-dessous`));
      refresh(); selectInst(r.id);   // la même section repasse en mode édition
    } catch (e) { d(Ad.msg(e.message)); }
  };
  const mine = sel !== 'new' ? (status?.instances ?? []).filter(i => i.prototype === Number(sel) || i.id === Number(sel)) : [];   // onglet Liste : le type sélectionné uniquement
  const mapDim = (cats?.maps ?? []).find(m => m.id === Number(lMode === 'new' ? nw.mapId : instMap)) ?? (cats?.maps ?? [])[0];
  const F = FIELDS.monster;
  const typeOf = i => i.spawned ? 'sauvage (spawn)' : i.placed ? 'placé' : 'ancré (prototype)';
  const lootTag = l => l.item_name ? `objet ${l.item_name}` : (l.divine_ref || l.divine_kind) ? `divin ${l.divine_kind} n°${l.divine_ref}` : l.resource === 'or' ? `or x${l.qty_min ?? 1}` : `ressource ${l.resource} x${l.qty_min ?? 1}`;
  const fieldOf = k => F.find(f => f[0] === k);
  const input = ([k, label, t]) => t === 'check' ? <div key={k} className="cell span-all"><label className="check"><input type="checkbox" checked={!!draft?.[k]} onChange={e => set(k, e.target.checked)} /> {label}</label></div>
    : t === 'rarity' ? <div key={k} className="cell"><small>{label}</small><select value={draft?.[k] || 'commun'} onChange={e => set(k, e.target.value)}>{RARITIES.map(r => <option key={r} value={r}>{RARITY_LABEL[r]}</option>)}</select></div>
      : t === 'modes' ? <div key={k} className="cell span-all"><small>{label}</small><div className="row">{ATTACK_MODES.map(([m, l]) =>
        <label key={m} className="check"><input type="checkbox" checked={(draft?.[k] ?? {})[m] !== false} onChange={e => set(k, { ...(draft?.[k] ?? {}), [m]: e.target.checked })} /> {l}</label>)}</div>
        <p className="note">Décoché : le joueur monté sur une créature de ce type ne peut ni attaquer ni être attaqué de cette façon. La créature elle-même : en vol, ni corps à corps donné ni reçu (distance et sorts seulement) ; au sol, tout.</p></div>
      : t === 'usable' ? <UsableBy key={k} title={label} value={usableList(draft?.[k])} set={v => set(k, v)} />
      : t === 'loco' ? <div key={k} className="cell span2"><small>{label} (combinable)</small><div className="seg2">{LOCO.map(([v, l]) =>
        <button key={v} type="button" className={`chip${(draft?.[k] || ['land']).includes(v) ? ' on' : ''}`} aria-pressed={(draft?.[k] || ['land']).includes(v)} onClick={() => set(k, toggleLoco(draft?.[k], v))}>{l}</button>)}</div></div>
        : t === 'optnum' ? <div key={k} className="cell"><small>{label}</small><input type="number" min="0" placeholder={gen ? `générale : ${gen[AI_TYPE[k]]}` : 'générale'} value={draft?.[k] ?? ''} onChange={e => set(k, e.target.value)} /></div>
        : <div key={k} className="cell"><small>{label}</small><input type={t === 'number' ? 'number' : 'text'} value={draft?.[k] ?? ''} onChange={e => set(k, e.target.value)} /></div>;
  /** Groupe « Invocation et monte » : la taille ne sert qu'à un type montable. */
  const groupKeys = (title, keys) => (title === 'Invocation et monte' && !draft?.mountable ? keys.filter(k => k !== 'size') : keys);
  const view = monsters.filter(m => inRaceTab(race, m.usable_by) && matches(q, m.name, m.id));
  const placed = m => (status?.instances ?? []).filter(i => i.prototype === m.id || i.id === m.id).length;
  // Sélection multiple : types (liste de gauche) et monstres posés (onglet « Sur les cartes » ; retirés par leur position)
  // La liste contient aussi les monstres posés : pas de case pour eux tant que leur type existe (ils se retirent dans « Sur les cartes »)
  const ids = new Set(monsters.map(m => m.id)), isType = m => !ids.has(Number(m.data?.prototype)), types = view.filter(isType);
  const bulk = useBulk({ view: types, url: '/admin/content/monsters', name: m => `${m.name}${placed(m) ? ` — ${placed(m)} sur les cartes` : ''}`, unit: 'type(s) de monstre', note: l => (l.some(placed) ? 'attention : les monstres déjà sur les cartes y restent, sans type ; pour les enlever, retirez-les d’abord dans « Sur les cartes »' : ''),
    after: done => { if (done.some(m => String(m.id) === String(sel))) { setSel(''); dr.load(null); setInstSel(null); setLMode(''); } load(); } });
  const bulkInst = useBulk({ view: mine.filter(i => i.pos_id != null).map(i => ({ ...i, id: i.pos_id })), url: '/admin/bestiary/place', name: i => `${i.name} — monde ${i.map_id} (${i.x}, ${i.y})`, unit: 'monstre(s)', note: 'retirés de la carte',
    after: () => { setInstSel(null); setLMode(''); load(); } });
  return <><MonsterAi value={gen} onSaved={setGen} /><section className="split">
    <div className="listpane apanel">
      <div className="headrow"><Search value={q} onChange={setQ} /><button className="sm" onClick={newOne}><Plus size={14} /> Nouveau type</button></div>
      <RaceTabs value={race} onChange={setRace} />
      <small className="count">{view.length} / {monsters.length}</small>
      {types.length > 0 && <label className="bulkall"><BulkAll b={bulk} /> Tout sélectionner</label>}<BulkBar b={bulk} />
      <div className="list">{view.map(m => <div key={m.id} className="bulkitem">{isType(m) ? <BulkBox b={bulk} id={m.id} label={m.name} /> : <span className="bulkbox" />}<button className={`item row2${String(sel) === String(m.id) ? ' on' : ''}`} onClick={() => open(m.id)}><b>{m.name}</b>
        <small>{RARITY_LABEL[m.rarity] ?? 'Commun'}{m.mountable ? ` · montable (${locoLabel(m.locomotion)})` : ''} · PV {m.hp_max}{m.xp_reward ? ` · ${m.xp_reward} XP` : ''}{usableList(m.usable_by).length ? ` · ${usableBadge(m.usable_by)}` : ''}{placed(m) ? ` · ${placed(m)} sur carte(s)` : ''} · n°{m.id}</small></button></div>)}
        {!view.length && <Empty>Aucun type de monstre.</Empty>}</div>
    </div>
    <div className="detailpane">
    {sel === '' && <div className="apanel"><Empty>Sélectionnez un type de monstre dans la liste ou créez-en un nouveau.</Empty></div>}
    {sel !== '' && <div className="editor apanel">
      <div className="headrow"><h3>{sel === 'new' ? 'Nouveau type de monstre' : draft?.name ?? `n°${sel}`}</h3></div>
      {sel !== 'new' && sel !== '' && tab === 'data' && draft && !draft.data?.placed && <LevelTabs scope="monster" kind="monster" id={Number(sel)} onOpen={id => open(id, true)} />}
      {sel !== 'new' && <SubTabs items={TABS} value={tab} onChange={setTab} />}

      {tab === 'data' && <>
        {MONSTER_GROUPS.map(([title, keys]) => <div key={title} className="fgroup"><h5>{title}</h5>{title === 'Apparence' ? <Appearance draft={draft} set={set} />
          : <div className="form">{groupKeys(title, keys).map(k => input(fieldOf(k)))}</div>}</div>)}
        <details className="fgroup"><summary><h5>Avancé : comportement (JSON)</h5></summary>
          <textarea className="mono" rows="4" value={typeof draft?.data === 'string' ? draft.data : jsonText(draft?.data ?? null)} onChange={e => set('data', e.target.value)} /></details>
        <div className="actions sticky">
          {sel !== 'new' && <button className="danger" onClick={remove}><Trash2 size={14} /> Supprimer le type</button>}
          <span className="grow" />{sel === 'new' && <button className="primary" onClick={create}><Save size={14} /> Créer</button>}
        </div>
      </>}

      {tab === 'caps' && <div>
        <p className="note">Capacités piochées dans la base de sorts globale (recherche). <b>Actives</b> : sorts que le monstre peut lancer. <b>Passives</b> : sorts qu'il possède par défaut, appliqués en continu et sans consommation d'énergie (cible + périmètre).</p>
        <div className="form">
          <div className="cell"><small>Sort (recherche)</small>
            <Pick options={cats?.spells ?? []} value={capF.spellId} onPick={v => setCapF({ ...capF, spellId: v })} labelOf={spellLabel} placeholder="Rechercher un sort…" /></div>
          <div className="cell"><small>Type de capacité</small><select value={capF.mode} onChange={e => setCapF({ ...capF, mode: e.target.value })}>
            <option value="active">Active (lancée à la demande)</option><option value="passive">Passive (en continu)</option></select></div>
          {capF.mode === 'passive' && <>
            <div className="cell"><small>Atteint</small><select value={capF.target} onChange={e => setCapF({ ...capF, target: e.target.value })}>
              <option value="enemy">Ennemis</option><option value="ally">Alliés</option></select></div>
            <div className="cell"><small>Périmètre (cases)</small><input type="number" min="1" max="50" value={capF.radius} onChange={e => setCapF({ ...capF, radius: e.target.value })} /></div></>}
          <button className="sm" onClick={addCap}>+ Activer</button>
        </div>
        <h4>Actives ({actives?.length ?? 0})</h4>
        {(actives ?? []).map(x => <span key={x.id} className="tag"><b>{capLabel(x)}</b><button className="sm danger" onClick={() => delCap(x)}>×</button></span>)}
        <h4>Passives ({passives?.length ?? 0})</h4>
        {(passives ?? []).map(x => <span key={x.id} className="tag"><b>{capLabel(x)}</b><button className="sm danger" onClick={() => delCap(x)}>×</button></span>)}
        {actives?.length === 0 && passives?.length === 0 && <p className="note">Aucune capacité.</p>}
      </div>}

      {tab === 'spec' && <div>
        <h5>Quantité maximale</h5>
        <div className="form">
          <div className="cell"><small>Quantité max dans le jeu</small><input type="number" min="1" value={maxCaps.inGame} onChange={e => setMaxCaps({ ...maxCaps, inGame: e.target.value })} /></div>
          <div className="cell"><small>Quantité max par joueur</small><input type="number" min="1" value={maxCaps.perPlayer} onChange={e => setMaxCaps({ ...maxCaps, perPlayer: e.target.value })} /></div>
        </div>
        {(caps ?? []).map(c => <span key={c.scope} className="tag"><b>{c.scope === 'global' ? `jeu ≤ ${c.value}` : c.scope === 'per_player' ? `joueur ≤ ${c.value}` : `${c.scope} ≤ ${c.value}`}</b>
          <button className="sm danger" onClick={() => delCapScope(c.scope)}>×</button></span>)}
        <h5>Parties du corps équipables</h5>
        <BodyParts slots={slots} toggle={toggleSlot} />
      </div>}


      {sel !== 'new' && <div hidden={tab !== 'list'}>
        <div className="actions"><button className="sm" onClick={() => { if (!leave('monster/inst')) return; setInstSel(null); setNw({ type: sel, mapId: '', x: 1, y: 1 }); setLMode('new'); }}>+ Ajouter</button></div>
        {mine.length === 0 && <p className="note">Aucun monstre de ce type sur les maps.</p>}
        <BulkBar b={bulkInst} />
        {mine.length > 0 && <div className="tablewrap"><table>
          <thead><tr><th className="bulkcol"><BulkAll b={bulkInst} /></th><th>Monstre</th><th>Type</th><th>Carte</th><th>Position</th><th>PV</th><th>IA (ancrage)</th><th>Liaison</th><th>Réapparition</th><th></th></tr></thead>
          <tbody>{mine.map(i => <tr key={i.id}>
            <td className="bulkcol">{i.pos_id != null && <BulkBox b={bulkInst} id={i.pos_id} label={i.name} />}</td>
            <td>{i.name}</td><td>{typeOf(i)}</td><td>{i.map_id}</td><td>{i.x},{i.y}</td>
            <td>{i.hp_current}/{i.hp_max}</td>
            <td>{i.ai_enabled ? `oui (${i.ai_home_x},${i.ai_home_y})${i.ai_mode === 'learned' ? ' · apprise' : i.ai_mode === 'berserker' ? ' · berserker' : ''}${i.ai_mode !== 'berserker' && i.ai_berserk_when?.length ? ' · berserker auto' : ''}` : 'non'}</td>
            <td>{linkedLabel(i)}</td>
            <td>{i.spawned ? 'disparaît (sauvage)' : respawnSummary({ ...i, reincarnate_delay_h: i.reincarnate_h })}{respawnIn(i) ? ` · ${respawnIn(i)}` : ''}{i.divine_family ? ` · porte ${i.divine_carried ? '1' : '0'} ${i.divine_family}` : ''}</td>
            <td><button className={`sm${instSel?.id === i.id && lMode === 'edit' ? ' on' : ''}`} onClick={() => leave('monster/inst') && selectInst(i.id)}>Sélectionner</button></td>
          </tr>)}</tbody>
        </table></div>}
        {lMode !== '' && <div className="editor">
          {lMode === 'edit'
            ? <h3>Édition — {instSel?.name} (n°{instSel?.id})</h3>
            : <h3>Ajouter un monstre {monsters.find(m => m.id === Number(nw.type))?.name ?? '…'} sur une map</h3>}
          <p className="note">Position : saisir x / y manuellement, ou zoomer / naviguer sur la mini-carte et cliquer une case (le clic remplit x, y).
            L'or détenu n'est plus un champ à part : il fait partie du <b>butin donné au tueur</b> (section ci-dessous, type « Or »).</p>
          <div className="form">
            <div className="cell"><small>Carte</small>
              <select value={lMode === 'edit' ? instMap : nw.mapId}
                onChange={e => { if (lMode === 'edit') setInstMap(e.target.value); else setNw({ ...nw, mapId: e.target.value }); setMx('1'); setMy('1'); }}>
                <option value="">—</option>{(cats?.maps ?? []).map(m => <option key={m.id} value={m.id}>{m.name_file}</option>)}</select></div>
            <div className="cell"><small>x</small><input type="number" value={lMode === 'edit' ? mx : nw.x}
              onChange={e => (lMode === 'edit' ? setMx(e.target.value) : setNw({ ...nw, x: e.target.value }))} /></div>
            <div className="cell"><small>y</small><input type="number" value={lMode === 'edit' ? my : nw.y}
              onChange={e => (lMode === 'edit' ? setMy(e.target.value) : setNw({ ...nw, y: e.target.value }))} /></div>
            {lMode === 'edit' && <button className="sm" onClick={moveTo}>Déplacer en {mx},{my}</button>}
          </div>
          {(lMode === 'edit' || nw.mapId) && mapDim && <MiniMap width={mapDim.width} height={mapDim.height}
            mapId={lMode === 'new' ? nw.mapId : instMap}
            items={mine.filter(i => i.map_id === Number(lMode === 'edit' ? instMap : nw.mapId))}
            selected={lMode === 'edit' ? instSel?.id : null}
            pending={(lMode === 'edit' ? (mx !== '' && my !== '') : nw.mapId !== '') ? { x: Number(lMode === 'edit' ? mx : nw.x), y: Number(lMode === 'edit' ? my : nw.y) } : null}
            onPick={p => lMode === 'edit' ? pickTile(p) : setNw({ ...nw, x: p.x, y: p.y })} />}
          {lMode === 'new' && <div className="form">
            <div className="cell"><small>Type de monstre</small>
              <Pick options={monsters} value={nw.type} onPick={v => setNw({ ...nw, type: v })} labelOf={m => `${m.name} · n°${m.id}`} placeholder="— Choisir —" /></div>
            <button onClick={addNew}>+ Ajouter</button>
            <p className="note">Mêmes options que l'édition : après l'ajout, l'instance s'ouvre en mode édition (position, butin, équipement).</p>
          </div>}
          {lMode === 'edit' && <>
            <button className="sm danger" onClick={removeInst}>Retirer de la map</button>
            {instRow && !instSel?.spawned && <><h4>Réapparition (ce monstre)</h4>
              <RespawnPanel key={instRow.id} monster={instRow} cats={cats} onSaved={reloadInst} /></>}
            {instSel?.spawned && <p className="note">Monstre sauvage (règle d'apparition) : il disparaît à sa mort.</p>}
            <h4>Butin (donné au tueur, or compris)</h4>
            {iLoot.map(l => <span key={l.id} className="tag"><b>{lootTag(l)}</b> · {l.drop_rate} %
              <button className="sm danger" onClick={() => delLoot(l.id)}>×</button></span>)}
            {iLoot.length === 0 && <p className="note">Aucun butin.</p>}
            <div className="form">
              <div className="cell"><small>Type</small>
                <select value={nl.type} onChange={e => setNl({ ...nl, type: e.target.value })}>
                  <option value="item">Objet</option><option value="resource">Ressource</option><option value="or">Or</option></select></div>
              {nl.type === 'item' && <div className="cell"><small>Objet (recherche)</small>
                <Pick options={cats?.items ?? []} value={nl.itemId} onPick={v => setNl({ ...nl, itemId: v })} labelOf={o => `${o.name} (n°${o.id})`} perPage={20} /></div>}
              {nl.type === 'resource' && <div className="cell"><small>Ressource (recherche)</small>
                <Pick options={cats?.resources ?? []} value={nl.resId} onPick={v => setNl({ ...nl, resId: v })} labelOf={o => `${o.name} (${o.group})`} perPage={20} /></div>}
              <div className="cell"><small>Quantité</small><input type="number" min="1" value={nl.qty} onChange={e => setNl({ ...nl, qty: e.target.value })} /></div>
              <div className="cell"><small>Chance (%)</small><input type="number" min="0" max="100" value={nl.dropRate} onChange={e => setNl({ ...nl, dropRate: e.target.value })} /></div>
              <button className="sm" onClick={addLoot}>+ Ajouter au butin</button>
            </div>
            {instRow && <><h4>IA, point d'ancrage et vol</h4>
              <p className="note">L'ancrage est le centre de ses zones (aggro, combat, fuite) et la case où il réapparaît. Choisir une case sur la mini-carte ci-dessus puis « Ancrage = case choisie ».
                Zones vides = celles du type. Le monstre retourne à son ancrage après un combat.</p>
              <InstAi key={`ai${instRow.id}`} row={instRow} type={draft} gen={gen} cats={cats} pick={{ x: Number(mx), y: Number(my) }} onSaved={reloadInst} /></>}
            {instRow && <><h4>Caractéristiques de ce monstre</h4><p className="note">Copiées du type quand il a été posé ; modifiées ici pour lui seul.</p>
              <InstStats key={instRow.id} row={instRow} onSaved={reloadInst} /></>}
            {iGrid.length === 0 && <p className="note">Aucune partie du corps n'est cochée en <b>Spécificités</b> pour ce type : ce monstre ne peut porter aucun équipement
              (cochez au moins une partie sur ce type pour autoriser l'équipement).</p>}
            {iGrid.length > 0 && <h4>Équipement porté (parties équipables : {iGrid.map(s => SLOT_LABEL[s]).join(', ')})</h4>}
            {iEquips.map(x => <span key={x.slot} className="tag"><b>{equipLabel(x)}</b><button className="sm danger" onClick={() => delEquip(x.slot)}>×</button></span>)}
            {iGrid.length > 0 && <div className="form">
              <div className="cell"><small>Objet</small>
                <Pick options={cats?.items ?? []} value={ne.itemId} onPick={v => setNe({ ...ne, itemId: v })} labelOf={o => `${o.name} (n°${o.id})`} perPage={20} /></div>
              <div className="cell"><small>Partie du corps</small>
                <select value={ne.slot} onChange={e => setNe({ ...ne, slot: e.target.value })}>
                  {iGrid.map(s => <option key={s} value={s}>{SLOT_LABEL[s]}</option>)}</select></div>
              <button className="sm" onClick={addEquip}>+ Équiper</button>
            </div>}
          </>}
        </div>}
      </div>}

    </div>}
    </div>
  </section></>;
}
