// Onglet Bâtiments (lot 4) : case occupable + attaques possibles contre l'occupant, production horaire par ressource,
// sorts de la structure (actifs pour le propriétaire à côté, passifs chaque heure).
import { useLatest } from '../lib/latest.js'; import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Ad } from '../store/admin.js';
import { api } from '../lib/api.js';
import { Plus } from 'lucide-react';
import Pick from './Pick.jsx'; import { useRaces } from './useRaces.js';
import { Empty, confirmDel } from './ui.jsx';
import { fxSummary } from '../lib/spellFx.js'; import MiniMap from '../components/MiniMap.jsx'; import { worldName } from '../lib/worlds.js'; import { groupDraft, ELEMENT_KIND, elementDraft, slotTierPrices, AFFECTS } from './building.js';

/** Bloc contrôlé : `draft.occupant_attack` et `draft.production` (fusionnés au corps par `buildingBody`). */
export function BuildingExtras({ draft, set, resources }) {
  const races = useRaces();
  const oa = draft.occupant_attack ?? { melee: true, ranged: true, spell: true }, prod = draft.production ?? {};
  return <div className="bldextras">
    {draft.kind === 'capital' && <><h5>Coffre des joueurs de cette capitale</h5>
      <div className="row"><label className="inlabel">Taille de départ <input type="number" min="1" className="nb" placeholder="10" value={draft.chestStart ?? ''} onChange={e => set('chestStart', e.target.value)} /></label>
        <label className="inlabel">Capacité maximale <input type="number" min="1" className="nb" placeholder="sans limite" value={draft.chestMax ?? ''} onChange={e => set('chestMax', e.target.value)} /></label>
        <label className="inlabel">Or par emplacement <input type="number" min="0" className="nb" placeholder="1000" value={draft.goldPerSlot ?? ''} onChange={e => set('goldPerSlot', e.target.value)} /></label>
        <label className="inlabel">Coût d'un emplacement (base) <input type="number" min="0" className="nb" placeholder="500" value={draft.slotCost ?? ''} onChange={e => set('slotCost', e.target.value)} /></label>
        <label className="inlabel">Emplacements par palier <input type="number" min="1" className="nb" placeholder="5" value={draft.slotStep ?? ''} onChange={e => set('slotStep', e.target.value)} /></label></div>
      <div className="row">{(draft.slotMultis ?? [1]).map((m, i, a) => <label key={i} className="inlabel">× palier {i + 1}{i === a.length - 1 ? ' et +' : ''}
          <input type="number" min="0.1" step="0.1" className="nb" value={m} onChange={e => set('slotMultis', a.map((x, j) => (j === i ? e.target.value : x)))} />
          {a.length > 1 && <button className="tierx" title={`Retirer le palier ${i + 1}`} onClick={() => set('slotMultis', a.filter((_, j) => j !== i))}>×</button>}</label>)}
        {(draft.slotMultis ?? [1]).length < 20 && <button className="sm" onClick={() => { const a = draft.slotMultis ?? [1]; set('slotMultis', [...a, Number(a[a.length - 1]) + 1 || 1]); }}><Plus size={13} /> Palier</button>}</div>
      <small className="costprev">1er emplacement acheté de chaque palier : {slotTierPrices(draft.slotCost, draft.slotMultis ?? [1]).map((x, i) => <span key={i}>{i ? ' · ' : ''}<b>{x}</b></span>)} or</small>
      <p className="note">La taille de départ s'applique aux personnages créés ensuite ; l'agrandissement (Hôtel de ville) s'arrête à la capacité maximale.
        Or stockable = emplacements × or par emplacement (10 × 1000 = 10 000 au départ). Un emplacement acheté coûte la base × le multiplicateur de son palier
        (un palier = N emplacements achetés ; le dernier palier vaut pour la suite), comme les Améliorations.</p>
      {!draft.is_type && <div className="row"><label className="inlabel">Race rattachée <select value={draft.race ?? ''} onChange={e => set('race', e.target.value)}>
        <option value="">—</option>{races([draft.race]).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></label></div>}</>}
    {draft.occupiable && <><h5>Occupant de la case — peut attaquer et être attaqué</h5>
      <div className="row">{[['melee', 'Au corps à corps'], ['ranged', 'À distance'], ['spell', 'Par sort']].map(([k, l]) =>
        <label key={k} className="check"><input type="checkbox" checked={oa[k] !== false} onChange={e => set('occupant_attack', { ...oa, [k]: e.target.checked })} /> {l}</label>)}</div>
      <p className="note">Dans les deux sens : décoché, l'occupant ne peut ni attaquer ni être attaqué de cette façon (ex. tour : corps à corps décoché). L'occupant reçoit les bonus des sorts liés de la structure.</p></>}
    <h5>Usine : récolte sur la zone (quantité par case et par heure)</h5>
    <div className="row"><small>Stockage (capacité totale, en unités ; 0 = aucun : rien n'est récolté)</small><input type="number" min="0" className="nb" value={draft.storage_cap ?? 0} onChange={e => set('storage_cap', e.target.value)} /></div>
    <ResQty list={prod} set={v => set('production', v)} resources={resources} unit="/ case / h" empty="Aucune récolte." />
    <p className="note">Chaque heure, la structure (avec un propriétaire, posée sur la carte) récolte chaque ressource réglée sur les cases de sa zone où elle se trouve (gisement : son stock baisse ; terrain : illimité) et la garde dans son stockage. Plein : elle s'arrête. Le propriétaire la récupère depuis la fenêtre de la structure.</p>
    <h5>Réparation par les joueurs</h5>
    <p className="note">Combinaisons au choix : le joueur en remplit UNE. Chacune donne les ressources d'une réparation totale (de 1 point de structure
      au maximum) ; le jeu en demande une part proportionnelle aux points manquants (arrondie au supérieur). Aucune combinaison = la structure ne se
      répare pas (la régénération horaire reste possible).</p>
    {(draft.repair ?? []).map((o, i, all) => <div key={i} className="actgroup apanel">
      <div className="headrow"><b>Combinaison {i + 1}</b><span className="grow" /><button className="sm danger" onClick={() => set('repair', all.filter((_, j) => j !== i))}>Retirer</button></div>
      <ResQty list={o} set={v => set('repair', all.map((x, j) => (j === i ? v : x)))} resources={resources} empty="Ajoutez au moins une ressource." /></div>)}
    {!(draft.repair ?? []).length && <Empty>Pas de réparation par les joueurs.</Empty>}
    <button className="sm" onClick={() => set('repair', [...(draft.repair ?? []), {}])}><Plus size={14} /> Ajouter une combinaison</button>
  </div>;
}

/** Liste « ressource → quantité » (production horaire, réparation). */
function ResQty({ list, set, resources, unit = '', empty }) {
  const [res, setRes] = useState({ id: '', qty: 1 }), nameOf = id => (resources ?? []).find(r => String(r.id) === String(id))?.name ?? id;
  return <>
    <div className="row add"><Pick options={resources ?? []} value={res.id} onPick={v => setRes({ ...res, id: v })} labelOf={o => o.name} placeholder="— Ressource —" />
      <input type="number" min="1" className="nb" value={res.qty} onChange={e => setRes({ ...res, qty: e.target.value })} />{unit && <small>{unit}</small>}
      <button className="sm" disabled={!res.id} onClick={() => set({ ...list, [res.id]: Math.max(1, Number(res.qty) || 1) })}><Plus size={14} /> Ajouter</button></div>
    {Object.keys(list).length ? <div className="chips">{Object.entries(list).map(([k, q]) => <span key={k} className="chip on">{nameOf(k)} {q}{unit}
      <button className="x-in" onClick={() => { const n = { ...list }; delete n[k]; set(n); }}>×</button></span>)}</div> : <Empty>{empty}</Empty>}
  </>;
}

/** Sorts liés au bâtiment (enregistrés immédiatement). */
/** Sans `id` (création d'un type) : liens gardés dans `pending` / `setPending`, créés après l'enregistrement du type (linkPending). */
export function BuildingSpells({ id, inst = false, pending, setPending }) {
  const d = useDispatch(), [rows, setRows] = useState(null), [spells, setSpells] = useState([]), [n, setN] = useState({ spellId: '', mode: 'passive', affects: 'scope' });
  const ask = useLatest(), local = !id, load = () => (local ? null : ask(api(`/admin/content/buildings/${id}/spells`), setRows, e => d(Ad.msg(e.message))));
  useEffect(() => { load(); }, [id]);   // corps de bloc
  useEffect(() => { api('/admin/content/spells').then(setSpells).catch(() => {}); }, []);
  const add = async () => { if (local) { const sp = spells.find(o => String(o.id) === String(n.spellId)); setPending([...(pending ?? []).filter(r => String(r.spell_id) !== String(n.spellId)), { id: `p${n.spellId}`, spell_id: Number(n.spellId), name: sp?.name ?? `n°${n.spellId}`, effects: sp?.effects, mode: n.mode, affects: n.affects, own: true }]); setN({ ...n, spellId: '' }); return; }
    try { await api(`/admin/content/spells/${n.spellId}/links`, { kind: 'building', refId: id, mode: n.mode, affects: n.affects }, 'POST'); d(Ad.ok('Sort lié')); setN({ ...n, spellId: '' }); load(); } catch (e) { d(Ad.msg(e.message)); } };
  const upd = async (r, v) => { if (local) { setPending(pending.map(x => (x === r ? { ...x, ...v } : x))); return; } try { await api(`/admin/content/buildings/${id}/spells/${r.id}`, v, 'PUT'); d(Ad.ok('Lien modifié')); load(); } catch (e) { d(Ad.msg(e.message)); } };
  const all = local ? pending ?? [] : rows, own = (all ?? []).filter(r => r.own), fromType = (all ?? []).filter(r => !r.own);
  const del = async r => { if (local) { setPending(pending.filter(x => x !== r)); return; } if (!confirmDel(`le lien avec « ${r.name} »`)) return; try { await api(`/admin/content/spells/${r.spell_id}/links/building/${r.id}`, undefined, 'DELETE'); d(Ad.ok('Lien retiré')); load(); } catch (e) { d(Ad.msg(e.message)); } };
  return <div className="bldextras">
    <h5>Sorts de la structure {inst ? '(cette structure)' : '(réglage global du type)'}</h5>
    <div className="row add wrap"><Pick options={spells} value={n.spellId} onPick={v => setN({ ...n, spellId: v })} labelOf={o => o.name} placeholder="— Sort —" />
      <select value={n.mode} onChange={e => setN({ ...n, mode: e.target.value })}><option value="passive">En continu</option><option value="active">Après activation</option></select>
      <select value={n.affects} onChange={e => setN({ ...n, affects: e.target.value })} title="Qui le sort touche dans la zone">{AFFECTS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
      <button className="sm" disabled={!n.spellId} onClick={add}><Plus size={14} /> Lier</button></div>
    {all && !own.length && !fromType.length && <Empty>Aucun sort.</Empty>}
    {local && own.length > 0 && <p className="note">Liés à l'enregistrement du type.</p>}
    {own.length > 0 && <div className="tablewrap"><table><thead><tr><th>Sort</th><th>Quand</th><th>Touche dans la zone</th><th /></tr></thead><tbody>
      {own.map(r => <tr key={r.id}><td><b>{r.name}</b>{fxSummary(r.effects) && <><br /><small>{fxSummary(r.effects)}</small></>}</td>
        <td><select value={r.mode} onChange={e => upd(r, { mode: e.target.value })}><option value="passive">En continu</option><option value="active">Après activation</option></select></td>
        <td><select value={r.affects ?? 'scope'} onChange={e => upd(r, { affects: e.target.value })}>{AFFECTS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></td>
        <td><button className="sm danger" title="Délier" onClick={() => del(r)}>×</button></td></tr>)}</tbody></table></div>}
    {inst && fromType.length > 0 && <p className="note">Sorts du type{own.length ? ' (remplacés par ceux de cette structure)' : ' (valent pour cette structure tant qu\'elle n\'a pas de sort propre)'} : {fromType.map(r => `${r.name} (${r.mode === 'passive' ? 'continu' : 'après activation'})`).join(', ')}.</p>}
    <p className="note">Zone = « Zone de la structure » (cases autour ; 0 = sa case). En continu : armure, armure magique, vue, portée, force et agilité valent tant qu'on est dans la zone ; soins, dégâts et réserves chaque heure. Après activation : tous les effets du sort sur la zone, à chaque activation. La portée (qui en profite) se règle dans « Portée » plus haut et peut être laissée au choix du propriétaire. Dans le résumé du sort, cible, portée et camp ne comptent pas ici : la zone et le lien décident.</p>
  </div>;
}

/** Liens de sorts choisis à la création d'un type : créés une fois le type enregistré. */
export const linkPending = (id, pending) => Promise.all((pending ?? []).map(r => api(`/admin/content/spells/${r.spell_id}/links`, { kind: 'building', refId: id, mode: r.mode, affects: r.affects }, 'POST')));

/** Conditions d'activation (lot E) : options alternatives ; dans une option, tout ce qui est renseigné est exigé. */
const ACT_NOTE = <>Portail : conditions pour le franchir (remplacent l'objet divin historique). Autre structure : conditions pour déclencher ses sorts « à activer »
  au profit de l'activateur. Il suffit de remplir UNE option ; dans une option, tout ce qui est renseigné est exigé. Aucune option : comportement historique.</>;
/** Condition « mourir » d'une transformation de race (migration 98) : une carte, avec ou sans la zone précise (point choisi sur la carte et rayon). */
function DeathPlace({ x, up, maps }) {
  const m = (maps ?? []).find(o => o.id === Number(x.deathMap)), at = x.deathX !== '' && x.deathY !== '' ? { x: Number(x.deathX), y: Number(x.deathY) } : null;
  return <div className="cell span-all"><label className="check"><input type="checkbox" checked={!!x.deathOn} onChange={e => up({ deathOn: e.target.checked })} /> Être mort dans un lieu</label>
    {x.deathOn && <div className="row wrap"><select aria-label="Carte de la mort" value={x.deathMap} onChange={e => up({ deathMap: Number(e.target.value), deathX: '', deathY: '' })}>{(maps ?? []).map(o => <option key={o.id} value={o.id}>{worldName(o.id)}</option>)}</select>
      <label className="check"><input type="checkbox" checked={!!x.deathAt} onChange={e => up({ deathAt: e.target.checked })} /> Seulement dans une zone précise</label>
      {x.deathAt && <><small>X</small><input type="number" min="0" className="nb" aria-label="X" value={x.deathX} onChange={e => up({ deathX: e.target.value })} /><small>Y</small><input type="number" min="0" className="nb" aria-label="Y" value={x.deathY} onChange={e => up({ deathY: e.target.value })} />
        <small>Rayon (cases)</small><input type="number" min="0" max="50" className="nb" aria-label="Rayon" value={x.deathR} onChange={e => up({ deathR: e.target.value })} /></>}</div>}
    {x.deathOn && x.deathAt && m && <MiniMap width={m.width} height={m.height} mapId={m.id} pending={at} areas={at ? [{ ...at, r: Number(x.deathR) || 0 }] : null} onPick={c => up({ deathX: c.x, deathY: c.y })} />}
    {x.deathOn && x.deathAt && !at && <p className="err">Choisissez la zone sur la carte, sinon toute la carte compte.</p>}
    {x.deathOn && <p className="note">Le personnage doit y être mort dans sa race actuelle ; la transformation s'ouvre ensuite sur l'écran des personnages. Le joueur voit la carte, jamais la position exacte.</p>}</div>;
}

/** Groupes de conditions alternatifs (bâtiments ; aussi conditions de récolte des ressources, avec `title` / `note` / `itemHint`). */
export function ActivationEditor({ groups, set, cat, title = 'Activation de la capacité', note = ACT_NOTE, itemHint = '— Objet (sac) —', consumeLabel = "Consommés à l'activation (objets, ressources, or ; objets divins rendus)", raceFields = false }) {
  const [pick, setPick] = useState({});   // sélections en cours par option : { [i]: { item, qty, res, rq } }
  const g = groups ?? [], up = (i, v) => set(g.map((x, j) => (j === i ? { ...x, ...v } : x)));
  const P = i => pick[i] ?? { item: '', qty: 1, res: '', rq: 1 }, setP = (i, v) => setPick({ ...pick, [i]: { ...P(i), ...v } });
  const name = (list, id) => (list ?? []).find(o => String(o.id) === String(id))?.name ?? id;
  const rankLabel = r => `${r.name} (${r.race}, palier ${r.current_rank})`;
  return <div className="bldextras activation">
    {title && <h5>{title}</h5>}
    <p className="note">{note}</p>
    {g.map((x, i) => <div key={i} className="actgroup apanel">
      <div className="headrow"><b>Option {i + 1}</b><span className="grow" /><button className="sm danger" onClick={() => set(g.filter((_, j) => j !== i))}>Retirer l'option</button></div>
      <div className="row add"><Pick options={cat.items ?? []} value={P(i).item} onPick={v => setP(i, { item: v })} labelOf={o => o.name} placeholder={itemHint} />
        <input type="number" min="1" className="nb" value={P(i).qty} onChange={e => setP(i, { qty: e.target.value })} />
        <button className="sm" disabled={!P(i).item} onClick={() => up(i, { items: [...x.items.filter(y => String(y.itemId) !== String(P(i).item)), { itemId: Number(P(i).item), qty: Math.max(1, Number(P(i).qty) || 1) }] })}><Plus size={14} /> Objet</button></div>
      {x.items.length > 0 && <div className="chips">{x.items.map(y => <span key={y.itemId} className="chip on">{name(cat.items, y.itemId)} ×{y.qty}<button className="x-in" onClick={() => up(i, { items: x.items.filter(z => z !== y) })}>×</button></span>)}</div>}
      <div className="row add"><Pick options={cat.resources ?? []} value={P(i).res} onPick={v => setP(i, { res: v })} labelOf={o => o.name} placeholder="— Ressource —" />
        <input type="number" min="1" className="nb" value={P(i).rq} onChange={e => setP(i, { rq: e.target.value })} />
        <button className="sm" disabled={!P(i).res} onClick={() => up(i, { resources: { ...x.resources, [P(i).res]: Math.max(1, Number(P(i).rq) || 1) } })}><Plus size={14} /> Ressource</button></div>
      {Object.keys(x.resources).length > 0 && <div className="chips">{Object.entries(x.resources).map(([k, q]) => <span key={k} className="chip on">{name(cat.resources, k)} ×{q}<button className="x-in" onClick={() => { const n = { ...x.resources }; delete n[k]; up(i, { resources: n }); }}>×</button></span>)}</div>}
      <div className="form">
        <div className="cell span2"><label className="check"><input type="checkbox" checked={x.divineOn} onChange={e => up(i, { divineOn: e.target.checked })} /> Objets divins détenus</label>
          {x.divineOn && <div className="row"><select value={x.divineFamily} onChange={e => up(i, { divineFamily: e.target.value })}><option value="">Toutes familles</option>
            {(cat.divineFamilies ?? []).map(f => <option key={f.key} value={f.key}>{f.name}</option>)}</select>
            <input type="number" min="1" className="nb" value={x.divineCount} onChange={e => up(i, { divineCount: e.target.value })} /></div>}</div>
        <div className="cell span2"><small>Sort connu</small><Pick options={cat.spells ?? []} value={x.spellId} onPick={v => up(i, { spellId: v })} labelOf={o => o.name} placeholder="— Aucun —" />
          {x.spellId !== '' && x.spellId != null && <button className="sm ghost" onClick={() => up(i, { spellId: '' })}>Retirer le sort</button>}</div>
        {raceFields && <div className="cell span2"><small>Être de l'une de ces races (aucune = peu importe)</small>
          <div className="row">{(cat.races ?? []).map(r => <label key={r.key} className="check"><input type="checkbox" checked={(x.races ?? []).includes(r.key)}
            onChange={e => up(i, { races: e.target.checked ? [...(x.races ?? []), r.key] : (x.races ?? []).filter(k => k !== r.key) })} /> {r.name}</label>)}</div></div>}
        {raceFields && <div className="cell"><small>XP totale minimale (0 = aucune)</small><input type="number" min="0" value={x.minXp ?? 0} onChange={e => up(i, { minXp: e.target.value })} /></div>}
        {raceFields && <DeathPlace x={x} up={v => up(i, v)} maps={cat.maps} />}
        <div className="cell"><small>Or</small><input type="number" min="0" value={x.gold} onChange={e => up(i, { gold: e.target.value })} /></div>
        <div className="cell"><small>Rang minimum (palier, 0 = aucun)</small><input type="number" min="0" value={x.minRank} onChange={e => up(i, { minRank: e.target.value })} /></div>
        <div className="cell span2"><small>Ou l'un de ces rangs</small><Pick options={(cat.ranks ?? []).filter(r => !x.ranks.includes(r.id))} value="" onPick={v => up(i, { ranks: [...x.ranks, Number(v)] })} labelOf={rankLabel} placeholder="— Ajouter un rang —" />
          {x.ranks.length > 0 && <div className="chips">{x.ranks.map(r => <span key={r} className="chip on">{(cat.ranks ?? []).find(o => o.id === r)?.name ?? r}<button className="x-in" onClick={() => up(i, { ranks: x.ranks.filter(z => z !== r) })}>×</button></span>)}</div>}</div>
        <div className="cell span-all"><label className="check"><input type="checkbox" checked={x.consume} onChange={e => up(i, { consume: e.target.checked })} /> {consumeLabel}</label></div>
      </div>
    </div>)}
    <button className="sm" onClick={() => set([...g, groupDraft()])}><Plus size={14} /> Ajouter une option</button>
  </div>;
}

/** Éléments d'activation (migration 49) : chaque ligne est une façon d'activer la structure, avec sa durée (ou définitivement).
 *  Objet / objet divin / XP : consommé(e) ou seulement possédé(e) (XP possédée = XP totale accumulée, dépensée comprise). */
export function ActivationElements({ list, set, cat }) {
  const l = list ?? [], up = (i, v) => set(l.map((x, j) => (j === i ? { ...x, ...v } : x)));
  return <div className="bldextras"><h5>Activation : éléments (au choix)</h5>
    <p className="note">Le joueur choisit UN élément ; la structure est activée pour sa durée (les durées s'ajoutent). Un élément consommé à durée limitée peut être payé plusieurs fois (durée multipliée).
      Porte des mondes : activée seulement par un joueur de son monde, elle laisse venir l'autre monde. Structure à activer : ses sorts en continu ne valent que pendant l'activation.</p>
    {!l.length && <Empty>Aucun élément : la structure ne s'active pas (sauf conditions supplémentaires seules).</Empty>}
    {l.map((e, i) => <div key={i} className="row add actel">
      <select aria-label="Type d'élément" value={e.kind} onChange={ev => up(i, { kind: ev.target.value, ref: '' })}>{Object.entries(ELEMENT_KIND).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
      {e.kind === 'item' && <Pick options={cat?.items ?? []} value={e.ref} onPick={v => up(i, { ref: v })} labelOf={o => `${o.name} (n°${o.id})`} placeholder="— Objet —" />}
      {e.kind === 'spell' && <Pick options={cat?.spells ?? []} value={e.ref} onPick={v => up(i, { ref: v })} labelOf={o => o.name} placeholder="— Sort —" />}
      {e.kind === 'divine' && <select aria-label="Famille divine" value={e.ref} onChange={ev => up(i, { ref: ev.target.value })}><option value="">— Famille —</option>{(cat?.divineFamilies ?? []).map(f => <option key={f.key} value={f.key}>{f.name}</option>)}</select>}
      {e.kind !== 'spell' && <label className="inlabel"><small>quantité</small><input type="number" min="1" className="nb" value={e.qty} onChange={ev => up(i, { qty: ev.target.value })} /></label>}
      <label className="inlabel"><small>durée (h)</small><input type="number" min="0.1" step="0.5" className="nb" disabled={e.forever} value={e.hours} onChange={ev => up(i, { hours: ev.target.value })} /></label>
      <label className="check"><input type="checkbox" checked={!!e.forever} onChange={ev => up(i, { forever: ev.target.checked })} /> définitif</label>
      {['item', 'divine', 'xp'].includes(e.kind) && <select aria-label="Consommé ou possédé" value={e.consume ? '1' : '0'} onChange={ev => up(i, { consume: ev.target.value === '1' })}>
        <option value="1">{e.kind === 'xp' ? 'consommée (XP libre)' : 'consommé'}</option><option value="0">{e.kind === 'xp' ? 'possédée (XP totale)' : 'possédé'}</option></select>}
      <button className="sm danger" aria-label="Retirer" onClick={() => set(l.filter((_, j) => j !== i))}>×</button></div>)}
    <button className="sm" onClick={() => set([...l, elementDraft(null)])}><Plus size={14} /> Ajouter un élément</button>
  </div>;
}
