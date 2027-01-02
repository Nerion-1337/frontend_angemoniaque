import LevelTabs from './LevelTabs';
// Onglet admin « Objets » : sous-onglets par rareté, filtre par type d'équipement (slot),
// décompte « détenu par N », paramètre « qui peut s'en équiper » (usable_by).
// Rareté « Divin » : MÊME tableau et MÊME formulaire que les autres objets, plus la famille divine
// (relique / arcane / artefact ou famille créée ici, avec son plafond) et les exemplaires uniques (Divine.jsx).
import { ElementSpells, Conditions } from './SpellFx.jsx'; import { condDraft } from '../lib/spellFx.js'; import { WORLDS } from '../lib/worlds.js'; import { leave } from './saveHook.js';
import { useEffect, useState } from 'react';
import { useBulk, BulkBar, BulkAll, BulkBox } from './bulk.jsx';
import { api } from '../lib/api.js'; import { useCrud } from './crud.js';
import { ITEM_SLOTS, ITEM_SLOT_LABEL as SLOT_LABEL } from './divine.js';
import { Search, matches, Empty, RarityTabs, Editor, EditToggle } from './ui.jsx';
import { RARITIES, RARITY_LABEL, usableBadge, usableList, inRaceTab, ITEM_EXTRA } from './rarity.js'; import { UsableBy, RaceTabs } from './Usable.jsx';
import { itemBody, familyLabel, ITEM_STATS, statsLine } from './divine.js';
import { costText } from '../lib/itemCosts.js'; import Divine, { Families } from './Divine.jsx'; import { ShopFields, shopLabel } from './shop.jsx';

const blank = { cap_mode: 'none', cap_value: '', cond: null, name: '', slot: '', rarity: 'commun', price: '', armor: '', strength_bonus: '', agility_bonus: '', durability: '', weapon_damage: '', magic_armor: '', quantity_max: '', req_strength: '', usable_by: [], ranged: false, divine_family: '', shop: false, shop_stock: '', shop_races: [], bonuses: {}, two_handed: false, bag_add: '', bag_max: '', was_bag: false, map_world: '', was_map: false, xp_use: '', energy_cost: '', divine_attack_cost: '', energy_per_h: '', divine_per_h: '', reach: '', full_power_at: '', power_start: '', power_end: '' };

/** Ligne de l'API → formulaire (null = nouvel objet). */
function draft(row) {
  const v = { ...blank };
  for (const k of Object.keys(blank)) if (row?.[k] != null) v[k] = row[k];
  for (const k of ['divine_attack_cost', 'energy_per_h', 'divine_per_h']) if (!Number(v[k])) v[k] = '';   // 0 = aucun : case vide
  v.rarity = row?.rarity_n ?? row?.rarity ?? 'commun';
  v.usable_by = usableList(row?.usable_by);
  v.bonuses = { ...(row?.bonuses ?? {}) };
  const bagD = row?.data?.kind === 'bag' ? row.data : null; v.was_bag = !!bagD; v.bag_add = bagD?.add ?? ''; v.bag_max = bagD?.max ?? '';
  const mapD = row?.data?.kind === 'resource_map' ? row.data : null; v.was_map = !!mapD; v.map_world = mapD?.map_id ?? '';
  v.cap_mode = row?.cap_mode ?? 'none'; v.cap_value = row?.cap_value ?? ''; v.cond = condDraft(row?.conditions);   // plafond, conditions (migration 63)
  v.shop = !!row?.shop; v.shop_races = typeof row?.shop_races === 'string' ? JSON.parse(row.shop_races || '[]') : (row?.shop_races ?? []);
  return v;
}

/** `scrolls` : parchemins sans recette (sac, carte des ressources), affichés dans la section Parchemins ; sinon tous les objets SAUF les parchemins. */
export default function ItemsTab({ scrolls = false }) {
  const SLOT_OPTS = ITEM_SLOTS.filter(([s]) => (s === 'scroll') === scrolls);
  const [rar, setRar] = useState('');            // '' = toutes raretés
  const [race, setRace] = useState('');          // sous-onglet par race ('' = toutes, '-' = sans restriction)
  const [slot, setSlot] = useState('');          // '' = tous / 'none' = sans slot
  const [q, setQ] = useState('');                // recherche locale (nom, type)
  const [fams, setFams] = useState([]);          // familles divines
  const [races, setRaces] = useState([]);        // races (boutique)
  const loadFams = () => api('/admin/content/divine-families').then(setFams).catch(() => setFams([]));
  const { rows, load, edit, close, f, setF, open, save, del } = useCrud({ url: '/admin/content/items', query: new URLSearchParams({ scrolls: scrolls ? 'only' : 'none', ...(rar && { rarity: rar }), ...(slot && { slot }) }).toString(),
    draft, toBody: itemBody, what: r => `l’objet « ${r.name} »`, saved: [scrolls ? 'Parchemin créé' : 'Objet créé'], onSaved: loadFams });
  useEffect(() => { loadFams(); api('/admin/content/races').then(setRaces).catch(() => {}); }, []);
  const num = (k, v) => setF(x => ({ ...x, [k]: v === '' ? '' : Number(v) }));
  const divine = rar === 'divin';

  const view = (rows ?? []).filter(r => inRaceTab(race, r.usable_by) && matches(q, r.name, r.slot, r.family_name));
  const bulk = useBulk({ view, url: '/admin/content/items', unit: 'objet(s)', after: () => { close(); loadFams(); return load(); } });
  return <section>
    <RarityTabs value={rar} onChange={v => leave('/admin/content/items') && setRar(v)} />
    <RaceTabs value={race} onChange={v => leave('/admin/content/items') && setRace(v)} />
    {divine && <Families fams={fams} reload={() => { loadFams(); load(); }} />}
    <div className="filterrow">
      {!scrolls && <><small>Type d'équipement</small>
      <select value={slot} onChange={e => leave('/admin/content/items') && setSlot(e.target.value)}>
        <option value="">Tous</option>
        {SLOT_OPTS.map(([s, l]) => <option key={s} value={s}>{l}</option>)}
        <option value="none">Sans type (ressource, consommable…)</option>
      </select></>}
      <Search value={q} onChange={setQ} />
      <small>{view.length} {scrolls ? 'parchemin(s)' : 'objet(s)'}</small><span className="grow" />
      <button className="sm" onClick={() => open(null, { ...blank, slot: scrolls ? 'scroll' : '', rarity: rar || 'commun', divine_family: divine ? fams[0]?.key ?? '' : '', usable_by: race && race !== '-' ? [race] : [] })}>{scrolls ? '+ Nouveau parchemin' : '+ Nouvel objet'}</button>
    </div>
    {edit && <Editor title={edit === 'new' ? (scrolls ? 'Nouveau parchemin' : 'Nouvel objet') : `Édition — ${f.name}`} onSave={save} onCancel={close} saveLabel="Créer le nouvel objet">
      {edit !== 'new' && <LevelTabs scope="/admin/content/items" kind="item" id={edit} onOpen={async id => open(await api(`/admin/content/items/${id}`))} />}
      <div className="form">
        <div className="cell"><small>Nom</small><input value={f.name} onChange={e => setF(x => ({ ...x, name: e.target.value }))} /></div>
        <div className="cell"><small>Type (slot)</small>
          <select value={f.slot} onChange={e => setF(x => ({ ...x, slot: e.target.value }))}>
            {!scrolls && <option value="">Sans type</option>}{SLOT_OPTS.map(([s, l]) => <option key={s} value={s}>{l}</option>)}</select></div>
        <div className="cell"><small>Rareté</small>
          <select value={f.rarity} onChange={e => setF(x => ({ ...x, rarity: e.target.value, divine_family: e.target.value === 'divin' ? (x.divine_family || fams[0]?.key || '') : '' }))}>
            {RARITIES.map(r => <option key={r} value={r}>{RARITY_LABEL[r]}</option>)}</select></div>
        {f.rarity === 'divin' && <div className="cell"><small>Famille divine</small>
          <select value={f.divine_family} onChange={e => setF(x => ({ ...x, divine_family: e.target.value }))}>
            {fams.map(fm => <option key={fm.key} value={fm.key}>{familyLabel(fm)}</option>)}</select></div>}
        <div className="cell"><small>Prix</small><input type="number" value={f.price} onChange={e => num('price', e.target.value)} /></div>
        <div className="cell"><small>Dégâts d'arme</small><input type="number" value={f.weapon_damage} onChange={e => num('weapon_damage', e.target.value)} /></div>
        {f.slot === 'scroll' && <><div className="cell"><small>Agrandit le sac de (emplacements)</small><input type="number" min="0" value={f.bag_add} placeholder="0 = non" onChange={e => setF(x => ({ ...x, bag_add: e.target.value }))} /></div>
          <div className="cell"><small>… jusqu'à (capacité max du sac)</small><input type="number" min="1" value={f.bag_max} placeholder="ex. 30" onChange={e => setF(x => ({ ...x, bag_max: e.target.value }))} /></div>
          <div className="cell"><small>Ouvre la carte des ressources du monde</small><select value={f.map_world} onChange={e => setF(x => ({ ...x, map_world: e.target.value }))}>
            <option value="">— non</option>{Object.entries(WORLDS).map(([id, n]) => <option key={id} value={id}>{n}</option>)}</select></div></>}
        {f.slot === 'weapon' && <><div className="cell"><small>{f.ranged ? 'Portée de l\'arme à distance (s\'ajoute à la portée du personnage, hauteur comprise)' : 'Portée de mêlée (cases ; épée 1, lance 2 ; ni la hauteur ni la portée du personnage ne s\'ajoutent)'}</small><input type="number" min="1" max="20" value={f.reach} placeholder="1" onChange={e => num('reach', e.target.value)} /></div>
          <div className="cell"><label className="check"><input type="checkbox" checked={!!f.ranged} onChange={e => setF(x => ({ ...x, ranged: e.target.checked }))} /> Arme à distance (arc, arbalète…) : profite de la portée du personnage et de la hauteur</label></div>
          {Number(f.reach) > 1 && <div className="cell span2 powercurve"><small>Puissance selon la distance (grande portée)</small>
            <div className="pc-row"><label><small>Case 1</small><input type="number" min="0" max="100" value={f.power_start ?? ''} placeholder="100" onChange={e => num('power_start', e.target.value)} /> %</label>
              <label><small>100 % à la case</small><input type="number" min="1" max={Number(f.reach)} value={f.full_power_at ?? ''} placeholder="—" onChange={e => num('full_power_at', e.target.value)} /></label>
              <label><small>Case {f.reach} (dernière)</small><input type="number" min="0" max="100" value={f.power_end ?? ''} placeholder="100" onChange={e => num('power_end', e.target.value)} /> %</label></div>
            <small className="note">{f.full_power_at ? `Montée de ${f.power_start === '' ? 100 : f.power_start} % (case 1) à 100 % (case ${f.full_power_at}), puis baisse jusqu'à ${f.power_end === '' ? 100 : f.power_end} % (case ${f.reach}). Dégâts arrondis au supérieur.` : 'Sans case de pleine puissance : 100 % à toute distance.'}</small></div>}</>}
        {f.slot === 'weapon' && <div className="cell"><small>Mains</small><label className="check"><input type="checkbox" checked={!!f.two_handed} onChange={e => setF(x => ({ ...x, two_handed: e.target.checked }))} /> Deux mains (arc, grande arme : l'autre main reste vide)</label></div>}
        <div className="cell"><small>Coût en énergie {f.slot === 'weapon' ? 'd\'une attaque (vide = 5 par défaut)' : 'de l\'utilisation (vide = aucun)'}</small><input type="number" min="0" value={f.energy_cost ?? ''} placeholder={f.slot === 'weapon' ? '5' : '0'} onChange={e => num('energy_cost', e.target.value)} /></div>
        {f.slot === 'weapon' && <div className="cell"><small>Coût en énergie divine d'une attaque (par coup ; vide = aucun)</small><input type="number" min="0" value={f.divine_attack_cost} placeholder="0" onChange={e => num('divine_attack_cost', e.target.value)} /></div>}
        {f.slot && f.slot !== 'scroll' && <><div className="cell"><small>Énergie par heure tant qu'il est porté ou tenu (vide = aucune)</small><input type="number" min="0" value={f.energy_per_h} placeholder="0" onChange={e => num('energy_per_h', e.target.value)} /></div>
          <div className="cell"><small>Énergie divine par heure tant qu'il est porté ou tenu (vide = aucune)</small><input type="number" min="0" value={f.divine_per_h} placeholder="0" onChange={e => num('divine_per_h', e.target.value)} /></div>
          {(Number(f.energy_per_h) > 0 || Number(f.divine_per_h) > 0) && <p className="note span-all">Payé chaque heure par le porteur, après sa régénération. S'il ne peut plus payer, l'objet retourne au sac. Dans le sac ou le coffre, il ne coûte rien.</p>}</>}
        <div className="cell"><small>XP par utilisation {f.slot === 'weapon' ? '(chaque coup porté)' : f.slot === 'scroll' ? '(parchemin utilisé)' : ''}</small><input type="number" min="0" value={f.xp_use} onChange={e => num('xp_use', e.target.value)} /></div>
        <div className="cell"><small>{f.slot === 'tool' ? 'Durabilité (nombre de récoltes avant de se briser ; vide = inusable)' : 'Durabilité (ne sert qu\'à un objet exigé pour récolter)'}</small><input type="number" min="0" value={f.durability} onChange={e => num('durability', e.target.value)} /></div>
        <div className="cell"><small>Plafond (joueurs qui le détiennent)</small><div className="row">
          <select value={f.cap_mode ?? 'none'} onChange={e => setF(x => ({ ...x, cap_mode: e.target.value }))}><option value="none">Aucun</option><option value="count">Nombre</option><option value="percent">% des joueurs</option></select>
          {(f.cap_mode ?? 'none') !== 'none' && <input type="number" min="0" className="nb" value={f.cap_value ?? ''} onChange={e => setF(x => ({ ...x, cap_value: e.target.value }))} />}</div></div>
        <div className="cell"><small>Force requise</small><input type="number" value={f.req_strength} onChange={e => num('req_strength', e.target.value)} /></div>
        <div className="cell span-all fgroup"><h5>Caractéristiques offertes à qui le porte (négatif = malus)</h5><div className="form">
          {ITEM_STATS.map(([k, l, col]) => <div key={k} className="cell"><small>{l}</small><input type="number" value={col ? f[col] : (f.bonuses[k] ?? '')}
            onChange={e => col ? num(col, e.target.value) : setF(x => ({ ...x, bonuses: { ...x.bonuses, [k]: e.target.value } }))} /></div>)}</div>
          <p className="note">Force, agilité et armures comptent tant que l'objet est porté ; PV, régénération, énergie, vue et portée s'ajoutent à la fiche du personnage à l'équipement et sont retirés au déséquipement. Armure magique : réduit les dégâts des sorts (directs et sur la durée).</p></div>
        <UsableBy title="Qui peut s'en équiper" value={f.usable_by} set={v => setF(x => ({ ...x, usable_by: v }))} extra={ITEM_EXTRA} note="Monstres : l'invocation d'un joueur peut le porter." />
        <div className="cell span-all"><Conditions c={f.cond ?? condDraft({})} set={c => setF(x => ({ ...x, cond: c }))} title="Conditions pour utiliser ou équiper l'objet (prix payé par le joueur)" /></div>
        <ShopFields f={f} set={setF} races={races} stock what="l’objet" />
        {edit !== 'new' && <div className="cell span-all"><ElementSpells kind="item" refId={edit} /></div>}
      </div>
      {f.rarity === 'divin' && edit !== 'new' && <Divine itemId={edit} onChange={load} />}
      {f.rarity === 'divin' && edit === 'new' && <p className="note">Les exemplaires uniques se créent une fois l’objet enregistré.</p>}
    </Editor>}
    <BulkBar b={bulk} />
    <div className="tablewrap"><table><thead><tr>
      <th className="bulkcol"><BulkAll b={bulk} /></th><th>Nom</th><th>Type</th><th>Rareté</th>{divine && <th>Famille · exemplaires</th>}<th>Équipable par</th><th>Détenu par</th><th>Prix</th><th>Boutique</th><th />
    </tr></thead><tbody>
      {view.map(r => <tr key={r.id} className={edit === r.id ? 'sel' : ''}>
        <td className="bulkcol"><BulkBox b={bulk} id={r.id} label={r.name} /></td>
        <td><b>{r.name}</b>{(statsLine(r) || costText(r)) && <><br /><small>{[statsLine(r), costText(r)].filter(Boolean).join(' · ')}</small></>} <EditToggle open={edit === r.id} onClick={() => (edit === r.id ? close() : open(r))} /></td>
        <td>{r.slot ? SLOT_LABEL[r.slot] ?? r.slot : '—'}</td>
        <td><span className={`rar ${r.rarity_n ?? r.rarity ?? 'commun'}`}>{RARITY_LABEL[r.rarity_n ?? r.rarity ?? 'commun'] ?? r.rarity}</span></td>
        {divine && <td>{r.divine_family ? `${r.family_name ?? r.divine_family} · ${r.copies ?? 0} / ${r.family_cap ?? '∞'}` : <small>sans famille</small>}</td>}
        <td>{usableBadge(r.usable_by)}</td>
        <td>{r.holders ? `${r.holders} joueur(s)` : '—'}</td>
        <td>{r.price ?? ''}</td>
        <td>{shopLabel(r.shop, r.shop_races, races)}</td>
        <td><button className="sm danger" onClick={() => del(r)}>Suppr.</button></td>
      </tr>)}</tbody></table></div>
    {!view.length && <Empty>{rows?.length ? 'Aucun résultat pour cette recherche.' : 'Aucun élément dans cette catégorie.'}</Empty>}
  </section>;
};
