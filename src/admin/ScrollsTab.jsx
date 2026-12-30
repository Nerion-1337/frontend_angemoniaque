// Section admin « Parchemins » : un parchemin (objet du catalogue) + des ressources permettent, en jeu, de fabriquer un objet,
// d'apprendre un sort ou de bâtir une copie d'un bâtiment modèle. Par recette : parchemin consommé ou non, à l'hôtel de ville
// seulement ou partout, coût en énergie ; races et rang minimum qui peuvent utiliser le parchemin (migration 63).
import { useEffect, useState } from 'react';
import { api } from '../lib/api.js';
import { Plus, Trash2 } from 'lucide-react';
import Pick from './Pick.jsx';
import { useBulk, BulkBar, BulkAll, BulkBox } from './bulk.jsx';
import { Empty, matches, ListBar, Editor, EditToggle, SubTabs, RarityTabs } from './ui.jsx'; import { useCrud } from './crud.js';
import { recipeBody, recipeDraft, TARGET_LABEL, resLabel } from './scrolls.js';
import { useRaces } from './useRaces.js'; import { RaceTabs } from './Usable.jsx'; import { inRaceTab, RARITIES, RARITY_LABEL } from './rarity.js'; import { ShopFields, shopLabel } from './shop.jsx'; import ItemsTab from './ItemsTab.jsx'; import { leave } from './saveHook.js'; import { RACE_PLURAL as RACE_FR } from '../lib/raceColors.js';

/** Parchemins : ceux qui fabriquent, apprennent ou bâtissent (recette), et ceux qui agissent seuls (agrandir le sac, carte des ressources). */
export default function ScrollsTab() {
  const [kind, setKind] = useState('recipe');
  return <><SubTabs items={[['recipe', 'Sorts, objets, structures'], ['other', 'Autres (sac, cartes, constructions)']]} value={kind} onChange={k => leave() && setKind(k)} />
    {kind === 'recipe' ? <RecipeScrolls /> : <ItemsTab scrolls />}</>;
}
function RecipeScrolls() {
  const [cat, setCat] = useState({}), [bld, setBld] = useState([]), [rar, setRar] = useState(''), [race, setRace] = useState(''), [keys, setKeys] = useState([]), [q, setQ] = useState(''), [res, setRes] = useState({ id: '', qty: 1 }), races = useRaces();
  const { rows, load, edit, close, f, setF, open, save, del } = useCrud({ url: '/admin/content/recipes', draft: recipeDraft, toBody: recipeBody,
    what: r => `le parchemin « ${r.scroll_name} »`, saved: ['Parchemin créé'] });
  useEffect(() => { api('/admin/catalog').then(setCat).catch(() => {}); api('/admin/content/buildings').then(setBld).catch(() => {}); api('/admin/content/races').then(setKeys).catch(() => {}); }, []);
  const targets = { item: cat.items ?? [], spell: cat.spells ?? [], building: bld };
  const view = (rows ?? []).filter(r => (!rar || r.rarity === rar) && inRaceTab(race, r.races) && matches(q, r.scroll_name, r.target_name));
  const bulk = useBulk({ view, url: '/admin/content/recipes', name: r => r.scroll_name, unit: 'parchemin(s)', after: () => { close(); return load(); } });
  return <section>
    <p className="note">Un parchemin dans le sac + les ressources de sa recette permettent au joueur de fabriquer l'objet, d'apprendre le sort ou de bâtir la structure liée
      (panneau « Actions », section Fabrication). Prix et mise en vente du parchemin : dans sa fiche ci-dessous.</p>
    <RarityTabs value={rar} onChange={v => leave('/admin/content/recipes') && setRar(v)} />
    <RaceTabs value={race} onChange={v => leave('/admin/content/recipes') && setRace(v)} />
    <ListBar q={q} setQ={setQ} count={`${view.length} parchemin(s)`} onNew={() => open(null, { ...recipeDraft(null), rarity: rar || 'commun', shop_races: race && race !== '-' ? [race] : [], races: race && race !== '-' ? [race] : [] })} newLabel={<><Plus size={14} /> Nouveau parchemin</>} />

    {edit && <Editor title={edit === 'new' ? 'Nouveau parchemin' : `Parchemin — ${rows?.find(r => r.id === edit)?.scroll_name ?? ''}`} onSave={save} onCancel={close} saveLabel="Créer">
      <div className="form">
        {edit === 'new' && <div className="cell span2"><small>Nom du parchemin (créé avec la recette)</small>
          <input placeholder="ex. Parchemin de la lame runique" value={f.newScrollName} onChange={e => setF({ ...f, newScrollName: e.target.value })} /></div>}
        {edit !== 'new' && <div className="cell span2"><small>Nom du parchemin</small><input value={f.name} onChange={e => setF({ ...f, name: e.target.value })} /></div>}
        <div className="cell"><small>Rareté</small><select value={f.rarity} onChange={e => setF({ ...f, rarity: e.target.value })}>{RARITIES.map(r => <option key={r} value={r}>{RARITY_LABEL[r]}</option>)}</select></div>
        <div className="cell"><small>Fabrique</small><select value={f.targetKind} onChange={e => setF({ ...f, targetKind: e.target.value, targetId: '', qtyOut: 1 })}>
          {Object.entries(TARGET_LABEL).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></div>
        <div className="cell span2"><small>{TARGET_LABEL[f.targetKind]} lié</small>
          <Pick options={targets[f.targetKind]} value={f.targetId} onPick={v => setF({ ...f, targetId: v })} labelOf={o => o.name} placeholder="— Choisir —" /></div>
        {f.targetKind === 'item' && <div className="cell"><small>Quantité produite</small><input type="number" min="1" value={f.qtyOut} onChange={e => setF({ ...f, qtyOut: e.target.value })} /></div>}
        <div className="cell"><small>Coût en énergie</small><input type="number" min="0" value={f.energyCost} onChange={e => setF({ ...f, energyCost: e.target.value })} /></div>
        <div className="cell"><small title="0 = aucune (par défaut) ; toujours payée par le personnage">Coût en énergie divine (0 = aucune)</small><input type="number" min="0" value={f.divineEnergyCost} onChange={e => setF({ ...f, divineEnergyCost: e.target.value })} /></div>
        <div className="cell span2"><small>Qui peut l'utiliser (rien de coché = toutes les races)</small>
          <div className="ux">{races(f.races ?? []).map(([k, l]) => <button key={k} type="button" className={`chip${(f.races ?? []).includes(k) ? ' on' : ''}`} onClick={() => setF({ ...f, races: (f.races ?? []).includes(k) ? f.races.filter(x => x !== k) : [...(f.races ?? []), k] })}>{l}</button>)}</div></div>
        <div className="cell"><small>Rang minimum (palier ; vide = aucun)</small><input type="number" min="0" max="50" value={f.minRank} onChange={e => setF({ ...f, minRank: e.target.value })} /></div>
        <div className="cell"><small>Prix (or)</small><input type="number" min="0" value={f.price} onChange={e => setF({ ...f, price: e.target.value })} /></div>
        <ShopFields f={f} set={setF} races={keys} stock what="le parchemin" />
        <div className="cell span-all">
          <label className="check"><input type="checkbox" checked={f.consumeScroll} onChange={e => setF({ ...f, consumeScroll: e.target.checked })} /> Parchemin consommé à la fabrication</label>
          <label className="check"><input type="checkbox" checked={f.atCapital} onChange={e => setF({ ...f, atCapital: e.target.checked })} /> Fabrication seulement à l'hôtel de ville</label>
          {f.targetKind === 'building' && <p className="note">La structure fabriquée est une copie du modèle (structure, données), posée sur une case adjacente libre et appartenant au joueur.</p>}
        </div>
      </div>
      <h4>Ressources consommées</h4>
      <div className="row add"><Pick options={cat.resources ?? []} value={res.id} onPick={v => setRes({ ...res, id: v })} labelOf={o => o.name} placeholder="— Ressource —" />
        <input type="number" min="1" className="nb" value={res.qty} onChange={e => setRes({ ...res, qty: e.target.value })} />
        <button className="sm" disabled={!res.id} onClick={() => setF({ ...f, resources: { ...f.resources, [res.id]: Math.max(1, Number(res.qty) || 1) } })}><Plus size={14} /> Ajouter</button></div>
      {Object.keys(f.resources).length ? <div className="chips">{Object.entries(f.resources).map(([id, qty]) => <span key={id} className="chip on">{resLabel(cat.resources, id)} ×{qty}
        <button className="x-in" onClick={() => { const r = { ...f.resources }; delete r[id]; setF({ ...f, resources: r }); }}>×</button></span>)}</div> : <Empty>Aucune ressource : le parchemin seul suffit.</Empty>}
    </Editor>}

    {rows && !rows.length && <Empty>Aucun parchemin de fabrication.</Empty>}
    <BulkBar b={bulk} />
    {view.length > 0 && <div className="tablewrap"><table><thead><tr><th className="bulkcol"><BulkAll b={bulk} /></th><th>Parchemin</th><th>Fabrique</th><th>Ressources</th><th>Énergie</th><th>Prix</th><th>Boutique</th><th>Règles</th><th /></tr></thead><tbody>
      {view.map(r => <tr key={r.id} className={edit === r.id ? 'sel' : ''}>
        <td className="bulkcol"><BulkBox b={bulk} id={r.id} label={r.scroll_name} /></td>
        <td><b>{r.scroll_name}</b> <span className={`rar ${r.rarity}`}>{RARITY_LABEL[r.rarity] ?? r.rarity}</span> <EditToggle open={edit === r.id} onClick={() => (edit === r.id ? close() : open(r))} /></td>
        <td>{TARGET_LABEL[r.target_kind]} : <b>{r.target_name ?? `n°${r.target_id} (supprimé)`}</b>{r.qty_out > 1 ? ` ×${r.qty_out}` : ''}</td>
        <td>{Object.entries(r.resources ?? {}).map(([id, q]) => `${resLabel(cat.resources, id)} ×${q}`).join(', ') || '—'}</td>
        <td>{[r.energy_cost ? `⚡${r.energy_cost}` : '', r.divine_energy_cost ? `✦${r.divine_energy_cost}` : ''].filter(Boolean).join(' ') || '—'}</td>
        <td>{r.price ?? '—'}</td><td>{shopLabel(r.shop, r.shop_races, keys)}</td>
        <td><small>{r.consume_scroll ? 'consommé' : 'conservé'}{r.at_capital ? ' · hôtel de ville' : ''}{r.races?.length ? ` · ${r.races.map(k => RACE_FR[k] ?? k).join(', ')}` : ''}{r.min_rank != null ? ` · rang ${r.min_rank}+` : ''}</small></td>
        <td><button className="sm danger" title="Supprimer" onClick={() => del(r)}><Trash2 size={13} /></button></td>
      </tr>)}</tbody></table></div>}
  </section>;
}
