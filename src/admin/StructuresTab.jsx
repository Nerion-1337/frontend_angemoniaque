import { useLatest } from '../lib/latest.js'; import LevelTabs from './LevelTabs';
// Section admin « Structures », sur le modèle de « Monstres » (migration 50) : à gauche les TYPES de structure ; un type ouvert a ses
// onglets — Caractéristiques (réglages globaux), Sur les cartes (ses structures posées : ajout sur la mini-carte,
// déplacement, retrait, et édition individuelle : chaque valeur suit le type sauf celles précisées sur la structure).
import { useEffect, useState } from 'react'; import { api } from '../lib/api';
import { useDispatch } from 'react-redux'; import { Ad } from '../store/admin.js';
import { Plus, Save, Trash2 } from 'lucide-react';
import { FIELDS, jsonOr, jsonText } from './entityFields.js';
import { BuildingExtras, BuildingSpells, ActivationEditor, ActivationElements, linkPending } from './BuildingExtras.jsx';
import { buildingBody, buildingDraft, isTypeRow, structKind, SCOPES } from './building.js'; import { STRUCT } from '../lib/structureCatalog.js'; import { RARITIES, RARITY_LABEL } from './rarity.js'; import Pick from './Pick.jsx';
import { Search, matches, Empty, confirmDel, SubTabs } from './ui.jsx'; import { RespawnPanel } from './MonsterParts.jsx'; import MiniMap from '../components/MiniMap.jsx';
import { useRaces } from './useRaces.js'; import { useDraft, useSave, leave } from './saveHook.js'; import { changed } from './saveAll.js'; import { useBulk, BulkBar, BulkAll, BulkBox } from './bulk.jsx';
import StructureLook from './StructureLook.jsx'; import StructureIcon from '../components/StructureIcon.jsx';
const F = FIELDS.building;
/** Portée de la structure : bénéficiaires par défaut de ses sorts liés et de l'interaction ; choix laissés au propriétaire (jeu). */
function ScopeEditor({ draft, set, hint }) {
  const ch = draft.scope_choices ?? [], toggle = k => set('scope_choices', ch.includes(k) ? ch.filter(x => x !== k) : [...ch, k]);
  return <div className="bldextras"><h5>Portée (qui profite de la structure) {hint('scope')}</h5>
    <div className="row wrap"><small>Par défaut</small><select value={draft.scope || 'race'} onChange={e => set('scope', e.target.value)}>{SCOPES.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></div>
    <div className="row wrap"><small>Le propriétaire peut choisir {hint('scope_choices')}</small>{SCOPES.map(([k, l]) => <label key={k} className="sm check"><input type="checkbox" checked={ch.includes(k)} onChange={() => toggle(k)} /> {l}</label>)}</div>
    <p className="note">Bénéficiaires des sorts liés réglés sur « les alliés du propriétaire » : sa race, sa guilde, les deux, lui seul ou tout le monde (le propriétaire en fait toujours partie). Interagir avec la structure (fenêtre, activer, traverser, réparer) : son propriétaire seul. Aucune case cochée : le joueur ne peut pas la changer. Structure sans propriétaire : sa race (capitale), sinon tout le monde.</p></div>;
}
/** Portail relié (structure posée) : on le traverse pour arriver à côté de l'autre ; le lien est réciproque. */
function PortalLink({ det, draft, set }) {
  const [list, setList] = useState([]);
  useEffect(() => { api('/admin/content/buildings').then(r => setList(r.filter(x => !x.is_type && x.map_id != null && x.id !== det.id))).catch(() => {}); }, [det.id]);
  return <div className="bldextras"><h5>Portail relié (téléportation)</h5>
    <div className="row add"><Pick options={list} value={draft.portal_to ?? ''} onPick={v => set('portal_to', v)} labelOf={o => `${o.name} · monde ${o.map_id} (${o.coord_x}, ${o.coord_y})`} placeholder="— Aucun —" />
      {draft.portal_to && <button className="sm" onClick={() => set('portal_to', '')}>Délier</button>}</div>
    <p className="note">Depuis une case voisine, un joueur de la portée traverse ce portail et arrive à côté du portail relié (s'il s'active : seulement pendant son activation). Le lien vaut dans les deux sens.</p></div>;
}
const TABS = [['data', 'Caractéristiques'], ['list', 'Sur les cartes']];
const blank = () => { const o = { is_type: true, activationGroups: [], activations: [], rarity: 'commun', scope: 'race', scope_choices: [] }; for (const [k, , t] of F) o[k] = t === 'check' ? k === 'visible' : ''; return o; };

/** Fiche d'une structure : un type (réglages globaux) ou une structure posée (`det.type_id` : seules les valeurs changées partent et
 *  deviennent individuelles ; « individuel ↺ » remet la valeur du type). */
function StructForm({ det, cat, onSaved, onDeleted }) {
  const d = useDispatch(), races = useRaces(), dr = useDraft(() => (det ? { ...buildingDraft(det), capital: det.kind === 'capital' && !det.data?.guildCapital, guildCap: !!det.data?.guildCapital, capRace: det.data?.race ?? 'human' } : blank())), draft = dr.v, setDraft = dr.set;
  const [pendingSpells, setPendingSpells] = useState([]), [respawnNew, setRespawnNew] = useState(null);   // création : sorts et réapparition choisis avant le premier enregistrement
  const inst = !!det?.type_id && !det?.is_type, set = (k, v) => { setDraft({ ...draft, [k]: v }); };
  const err = e => d(Ad.msg(e.message));
  /** Fiche → corps envoyé (structure posée : valeurs changées seulement), ou `error`. */
  const payloadOf = (draft = dr.v, base = dr.base) => {
    const body = {};
    for (const [k, , t] of F) {
      if (t === 'check') { body[k] = !!draft[k]; continue; }
      if (t === 'opts' || t === 'look') { body[k] = draft[k] || null; continue; }   // design / icône : vide = automatique
      if (t === 'rarity') { body[k] = draft[k] || 'commun'; continue; }
      if (draft[k] === undefined || draft[k] === '') continue;
      if (t === 'json') { const v = jsonOr(draft[k], undefined); if (v === undefined) return { error: `JSON invalide : ${k}` }; body[k] = v; }
      else if (t === 'number') body[k] = Number(draft[k]); else body[k] = String(draft[k]);
    }
    // genre interne : capitale de race (sa race dans data.race), sinon d'après le design ; portée et choix du propriétaire
    body.kind = structKind(draft, STRUCT[draft.model]?.fam);
    if (draft.capital) { const dt = typeof body.data === 'object' && body.data ? body.data : jsonOr(draft.data, {}) ?? {}; body.data = { ...dt, race: draft.capRace || 'human' }; }
    { const dt = typeof body.data === 'object' && body.data ? body.data : jsonOr(draft.data, {}) ?? {};   // capitale de guilde (kind capital + data.guildCapital)
      if (draft.guildCap) { body.kind = 'capital'; body.data = { ...dt, guildCapital: true }; } else if (dt.guildCapital) { const { guildCapital: _, guild_id: __, ...rest } = dt; body.data = rest; } }
    body.storage_cap = Math.max(0, Math.trunc(Number(draft.storage_cap) || 0));   // usine : stockage (migration 65)
    body.scope = draft.scope || 'race'; body.scope_choices = draft.scope_choices ?? [];
    if (draft.portal_to !== undefined) body.portal_to = draft.portal_to === '' || draft.portal_to == null ? null : Number(draft.portal_to);
    let payload = buildingBody({ ...body, kind: body.kind }, { ...draft, kind: body.kind });
    if (inst && base) payload = changed(payload, payloadOf(base, null).payload ?? {});
    if (!det) Object.assign(payload, { is_type: true }, respawnNew ?? {});   // création : réapparition dans le même envoi, sorts liés ensuite
    return { payload };
  };
  const create = async () => { const { error, payload } = payloadOf(); if (error) return d(Ad.msg(error));
    try { const r = await api('/admin/content/buildings', payload, 'POST'); await linkPending(r.id, pendingSpells); d(Ad.ok('Type créé')); onSaved(r.id); } catch (e) { err(e); } };
  useSave(`${inst ? 'structure' : 'type'} « ${det?.name} »`, { on: !!det, dirty: dr.dirty, reset: dr.reset, group: 'struct', scope: 'struct', check: () => payloadOf().error, after: () => onSaved(det.id),
    send: async () => { const { payload } = payloadOf(); if (Object.keys(payload).length) await api(`/admin/content/buildings/${det.id}`, payload, 'PUT'); dr.keep(); } });
  const inherit = async k => { if (!leave('struct')) return; try { await api(`/admin/content/buildings/${det.id}`, { inherit: [k] }, 'PUT'); d(Ad.ok('Valeur du type rétablie')); onSaved(det.id); } catch (e) { err(e); } };
  const remove = async () => { if (!confirmDel(`le type « ${det.name} » (ses structures posées gardent leurs valeurs, sans type)`)) return;
    try { await api(`/admin/content/buildings/${det.id}`, undefined, 'DELETE'); d(Ad.ok('Supprimé')); onDeleted(); } catch (e) { err(e); } };
  const hint = k => inst && (det.overrides?.includes(k) ? <button className="sm indiv" title="Valeur individuelle : revenir à celle du type" onClick={() => inherit(k)}>individuel ↺</button>
    : <small className="fromtype">type : {det.type?.[k] == null || det.type?.[k] === '' ? '—' : typeof det.type[k] === 'object' ? 'réglé' : String(det.type[k])}</small>);
  return <div className="editor">
    {inst && <p className="note">Structure du type « {det.type?.name} » : chaque valeur suit le type, sauf celles marquées « individuel » (toute valeur modifiée ici le devient).
      {Object.keys(det.own_data ?? {}).length > 0 && <> Données propres : {Object.keys(det.own_data).join(', ')} <button className="sm indiv" title="Revenir aux données du type" onClick={() => inherit('data')}>↺</button></>}</p>}
    <div className="form">{F.filter(([, , t]) => t !== 'look').map(([k, label, t, opts]) =>
      t === 'check' ? <label key={k} className="sm check"><input type="checkbox" checked={!!draft[k]} onChange={e => set(k, e.target.checked)} /> {label} {hint(k)}</label>
        : t === 'opts' ? <div key={k} className="cell"><small>{label} {hint(k)}</small><select value={draft[k] ?? ''} onChange={e => set(k, e.target.value)}>{opts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></div>
          : t === 'rarity' ? <div key={k} className="cell"><small>{label} {hint(k)}</small><select value={draft[k] || 'commun'} onChange={e => set(k, e.target.value)}>{RARITIES.map(r => <option key={r} value={r}>{RARITY_LABEL[r]}</option>)}</select></div>
          : t === 'json' ? <div key={k} className="cell span-all"><small>{label} {hint(k)}</small><textarea className="mono" rows="4" value={typeof draft[k] === 'string' ? draft[k] : jsonText(draft[k] ?? null)} onChange={e => set(k, e.target.value)} /></div>
            : <div key={k} className="cell"><small>{label} {k !== 'name' && hint(k)}</small><input type={t === 'number' ? 'number' : 'text'} value={draft[k] ?? ''} onChange={e => set(k, e.target.value)} /></div>)}</div>
    <StructureLook draft={draft} set={set} hint={hint} />
    <div className="bldextras"><h5>Capitale (race ou guilde)</h5>
      <div className="row wrap"><label className="sm check"><input type="checkbox" checked={!!draft.guildCap} onChange={e => setDraft({ ...draft, guildCap: e.target.checked, capital: e.target.checked ? false : draft.capital })} /> Capitale de guilde</label></div>
      {draft.guildCap && <p className="note">Même interface que la capitale de race (boutique, marché, coffre), réservée aux membres de la guilde de son propriétaire (celui qui la construit ou à qui elle est attribuée). S'il quitte sa guilde ou en est exclu, elle revient au Chef, avec le contenu de son coffre (ce qui dépasse les capacités du Chef est supprimé).</p>}
      <div className="row wrap"><label className="sm check"><input type="checkbox" checked={!!draft.capital} onChange={e => setDraft({ ...draft, capital: e.target.checked, guildCap: e.target.checked ? false : draft.guildCap })} /> C'est la capitale d'une race</label>
        {draft.capital && <select value={draft.capRace ?? 'human'} onChange={e => set('capRace', e.target.value)}>{races([draft.capRace]).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>}</div>
      <p className="note">Le genre de la structure suit son design (Apparence) ; seule la capitale de race se précise ici (boutique, coffre, apparition de sa race).</p></div>
    <ScopeEditor draft={draft} set={set} hint={hint} />
    {det?.id && !det.is_type && <PortalLink det={det} draft={draft} set={set} />}
    <BuildingExtras draft={draft} set={set} resources={cat.resources ?? []} />
    <ActivationElements list={draft.activations} set={v => set('activations', v)} cat={cat} />
    <ActivationEditor groups={draft.activationGroups} set={v => set('activationGroups', v)} cat={cat} title="Conditions supplémentaires (facultatif)"
      note="Exigées en plus de l'élément choisi (ex. rang minimum, sort connu). Il suffit d'une option ; dans une option, tout ce qui est renseigné est exigé. Sans élément d'activation, ces conditions activent seules la structure (sans durée) ; porte sans monde : conditions pour la franchir." />
    {det?.id ? <BuildingSpells id={det.id} inst={inst} /> : <BuildingSpells pending={pendingSpells} setPending={setPendingSpells} />}
    {!det && <div className="bldextras"><h5>Réapparition (par défaut pour ce type)</h5><RespawnPanel kind="building" monster={{}} cats={cat} onDraft={setRespawnNew} /></div>}
    {det?.id && <div className="bldextras"><h5>Réapparition {inst ? '(cette structure)' : '(par défaut pour ce type)'}</h5>
      {det.destroyed_at && <p className="note">Détruite le {new Date(det.destroyed_at).toLocaleString('fr-FR')}{det.respawn_blockers?.length ? ` — bloquée : ${det.respawn_blockers.join(', ')}` : ''}.</p>}
      <RespawnPanel key={det.id} kind="building" monster={det} cats={cat} onSaved={() => onSaved(det.id)} /></div>}
    <div className="actions sticky">{det?.id && !inst && <button className="danger" onClick={remove}><Trash2 size={14} /> Supprimer le type</button>}<span className="grow" />
      {!det && <button className="primary" onClick={create}><Save size={14} /> Créer le type</button>}</div>
  </div>;
}

/** Onglet « Sur les cartes » d'un type : ses structures posées, ajout (mini-carte), puis édition individuelle d'une structure. */
function Placed({ type, rows, cat, reload }) {
  const d = useDispatch(), races = useRaces(), [mode, setMode] = useState(''), [inst, setInst] = useState(null), [pos, setPos] = useState({ mapId: '', x: '', y: '', name: '', race: '' });
  const err = e => d(Ad.msg(e.message));
  const askI = useLatest(), openInst = async id => { const mine = askI.turn(); try { const det = await api(`/admin/content/buildings/${id}`); if (!mine()) return; setInst(det); setPos({ mapId: det.position?.map_id ?? det.home?.map ?? '', x: det.position?.coord_x ?? det.home?.x ?? '', y: det.position?.coord_y ?? det.home?.y ?? '', name: '', race: '' }); setMode('edit'); } catch (e) { err(e); } };
  const add = async () => { try { const r = await api('/admin/structures/place', { typeId: type.id, mapId: Number(pos.mapId), x: Number(pos.x), y: Number(pos.y), ...(pos.name.trim() ? { name: pos.name.trim() } : {}), ...(pos.race ? { race: pos.race } : {}) }, 'POST');
    d(Ad.ok('Structure ajoutée')); await reload(); openInst(r.id); } catch (e) { err(e); } };
  const move = async () => { try { await api(`/admin/structures/${inst.id}/position`, { mapId: Number(pos.mapId), x: Number(pos.x), y: Number(pos.y) }, 'PUT'); d(Ad.ok('Structure déplacée')); await reload(); openInst(inst.id); } catch (e) { err(e); } };
  const removeInst = async () => { if (!confirmDel(`la structure « ${inst.name} » de la carte`)) return;
    try { await api(`/admin/structures/${inst.id}`, undefined, 'DELETE'); d(Ad.ok('Structure retirée')); setInst(null); setMode(''); reload(); } catch (e) { err(e); } };
  const bulk = useBulk({ view: rows, url: '/admin/structures', name: r => `${r.name}${r.map_id != null ? ` — monde ${r.map_id} (${r.coord_x}, ${r.coord_y})` : ''}${r.owner ? `, à ${r.owner}` : ''}`,
    unit: 'structure(s)', note: 'retirées de la carte', after: () => { setInst(null); setMode(''); return reload(); } });
  const mapDim = (cat.maps ?? []).find(m => m.id === Number(pos.mapId));
  return <div>
    {type && <div className="actions"><button className="sm" onClick={() => { if (!leave('struct')) return; setInst(null); setPos({ mapId: '', x: '', y: '', name: '', race: '' }); setMode('new'); }}><Plus size={14} /> Ajouter</button></div>}
    {!rows.length && <Empty>{type ? 'Aucune structure de ce type sur les cartes.' : 'Aucune construction de joueur.'}</Empty>}
    <BulkBar b={bulk} />
    {rows.length > 0 && <div className="tablewrap"><table><thead><tr><th className="bulkcol"><BulkAll b={bulk} /></th><th>Structure</th><th>Carte</th><th>Position</th><th>Structure (points)</th><th>Propriétaire</th><th /></tr></thead>
      <tbody>{rows.map(r => <tr key={r.id}><td className="bulkcol"><BulkBox b={bulk} id={r.id} label={r.name} /></td><td>{r.name}{r.overrides?.length ? <small className="fromtype"> · {r.overrides.length} individuel(s)</small> : null}</td>
        <td>{r.map_id ?? '—'}</td><td>{r.map_id != null ? `${r.coord_x},${r.coord_y}` : 'détruite'}</td>
        <td>{r.invulnerable ? 'invulnérable' : `${r.structure_current ?? r.structure}/${r.structure}`}</td><td>{r.owner ?? '—'}</td>
        <td><button className={`sm${inst?.id === r.id ? ' on' : ''}`} onClick={() => leave('struct') && openInst(r.id)}>Sélectionner</button></td></tr>)}</tbody></table></div>}
    {mode !== '' && <div className="editor">
      <h3>{mode === 'edit' ? `Édition — ${inst?.name} (n°${inst?.id})` : `Ajouter une structure « ${type?.name} » sur une carte`}</h3>
      <p className="note">Position : saisir x / y, ou cliquer une case sur la mini-carte.</p>
      <div className="form">
        <div className="cell"><small>Carte</small><select value={pos.mapId} onChange={e => setPos({ ...pos, mapId: e.target.value })}><option value="">—</option>{(cat.maps ?? []).map(m => <option key={m.id} value={m.id}>{m.name_file}</option>)}</select></div>
        <div className="cell"><small>x</small><input type="number" min="0" value={pos.x} onChange={e => setPos({ ...pos, x: e.target.value })} /></div>
        <div className="cell"><small>y</small><input type="number" min="0" value={pos.y} onChange={e => setPos({ ...pos, y: e.target.value })} /></div>
        {mode === 'new' && <div className="cell"><small>Nom (défaut : {type?.name})</small><input value={pos.name} onChange={e => setPos({ ...pos, name: e.target.value })} /></div>}
        {mode === 'new' && type?.kind === 'capital' && <div className="cell"><small>Race rattachée</small><select value={pos.race} onChange={e => setPos({ ...pos, race: e.target.value })}><option value="">—</option>{races().map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></div>}
        {mode === 'new' ? <button className="sm primary" disabled={!pos.mapId || pos.x === '' || pos.y === ''} onClick={add}><Plus size={14} /> Ajouter</button>
          : <button className="sm" disabled={!pos.mapId || pos.x === '' || pos.y === ''} onClick={move}>{inst?.position ? 'Déplacer' : 'Reposer'} en {pos.x},{pos.y}</button>}
      </div>
      {mapDim && <MiniMap width={mapDim.width} height={mapDim.height} mapId={pos.mapId} items={rows.filter(r => r.map_id === Number(pos.mapId)).map(r => ({ id: r.id, x: r.coord_x, y: r.coord_y, name: r.name }))}
        selected={inst?.id} pending={pos.x !== '' && pos.y !== '' ? { x: Number(pos.x), y: Number(pos.y) } : null} onPick={p => setPos({ ...pos, x: p.x, y: p.y })} />}
      {mode === 'edit' && inst && <><button className="sm danger" onClick={removeInst}><Trash2 size={13} /> Retirer de la carte</button>
        <StructForm key={`${inst.id}:${JSON.stringify(inst.overrides)}:${inst.name}`} det={inst} cat={cat} onSaved={async () => { await reload(); openInst(inst.id); }} onDeleted={() => {}} /></>}
    </div>}
  </div>;
}

export default function StructuresTab() {
  const d = useDispatch(), [rows, setRows] = useState(null), [cat, setCat] = useState({}), [sel, setSel] = useState(null), [det, setDet] = useState(null), [tab, setTab] = useState('data'), [q, setQ] = useState(''), ask = useLatest();
  const list = () => api('/admin/content/buildings').then(setRows).catch(e => d(Ad.msg(e.message)));
  useEffect(() => { list(); }, []);   // corps de bloc : jamais de Promise retournée
  useEffect(() => { api('/admin/catalog').then(setCat).catch(() => {}); }, []);
  const open = async (id, keepTab) => { if (id !== sel) setDet(null); setSel(id); if (!keepTab) setTab(id === 'free' ? 'list' : 'data');
    if (id === 'new' || id === 'free') { ask.skip(); setDet(null); return; }
    await ask(api(`/admin/content/buildings/${id}`), setDet, e => d(Ad.msg(e.message))); };
  const types = (rows ?? []).filter(isTypeRow), free = (rows ?? []).filter(r => !isTypeRow(r) && !r.type_id);
  const view = types.filter(r => matches(q, r.name, r.kind, r.id)), count = id => (rows ?? []).filter(r => r.type_id === id).length;
  const bulk = useBulk({ view, url: '/admin/content/buildings', unit: 'type(s) de structure', note: 'les structures posées gardent leurs valeurs, sans type',
    after: done => { if (done.some(r => r.id === sel)) { setSel(null); setDet(null); } return list(); } });
  return <section className="split">
    <div className="listpane apanel">
      <div className="headrow"><Search value={q} onChange={setQ} /><button className="sm" onClick={() => leave('struct') && open('new')}><Plus size={14} /> Nouveau type</button></div>
      <small className="count">{rows ? `${view.length} type(s)` : 'Chargement…'}</small>
      {view.length > 0 && <label className="bulkall"><BulkAll b={bulk} /> Tout sélectionner</label>}<BulkBar b={bulk} />
      <div className="list">{view.map(r => <div key={r.id} className="bulkitem"><BulkBox b={bulk} id={r.id} label={r.name} /><button className={`item row2${sel === r.id ? ' on' : ''}`} onClick={() => leave('struct') && open(r.id)}><b><StructureIcon b={{ ...r, race: r.data?.race }} size={22} /> {r.name}</b><small>{r.kind ?? ''} · {r.is_type ? `${count(r.id)} sur les cartes` : 'modèle (parchemin)'} · n°{r.id}</small></button></div>)}
        {free.length > 0 && <button className={`item row2${sel === 'free' ? ' on' : ''}`} onClick={() => leave('struct') && open('free')}><b>Constructions des joueurs</b><small>sans type · {free.length}</small></button>}
        {rows && !view.length && <Empty>Aucun type.</Empty>}</div>
    </div>
    <div className="detailpane">
      {sel == null && <div className="apanel"><Empty>Sélectionnez un type de structure ou créez-en un.</Empty></div>}
      {sel === 'new' && <div className="apanel"><h3>Nouveau type de structure</h3><StructForm det={null} cat={cat} onSaved={async id => { await list(); open(id); }} onDeleted={() => {}} /></div>}
      {sel === 'free' && <div className="apanel"><h3>Constructions des joueurs</h3><Placed type={null} rows={free} cat={cat} reload={list} /></div>}
      {det && sel === det.id && <div className="apanel">
        <div className="headrow"><h3>{det.name}</h3></div>
        {det.is_type && tab === 'data' && <LevelTabs scope="struct" kind="building" id={det.id} onOpen={id => open(id, true)} />}
        <SubTabs items={TABS.filter(([k]) => det.is_type || k !== 'list')} value={tab} onChange={k => leave('struct') && setTab(k)} />
        {tab === 'data' && <StructForm key={det.id} det={det} cat={cat} onSaved={async id => { await list(); open(id, true); }} onDeleted={() => { setSel(null); setDet(null); list(); }} />}

        {tab === 'list' && det.is_type && <Placed type={det} rows={(rows ?? []).filter(r => r.type_id === det.id)} cat={cat} reload={list} />}
      </div>}
    </div>
  </section>;
}
