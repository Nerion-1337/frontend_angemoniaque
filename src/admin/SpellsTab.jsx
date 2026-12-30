import LevelTabs from './LevelTabs';
// Onglet admin « Sorts » (v2, migration 63) : nom, description, rareté, plafond (nombre ou % des joueurs qui le maîtrisent), XP
// par lancer, coûts (énergie, énergie divine), délai de relance, effets précis (cible, portée, zone, camp, dégâts, régénération,
// durée, caractéristiques, invocation) et conditions (prix du lanceur). Un sort s'apprend par son parchemin (section Parchemins :
// prix, races et rang qui peuvent l'utiliser). Sous-onglets par rareté ; décompte « appris par N ».
import { useState } from 'react';
import { useBulk, BulkBar, BulkAll, BulkBox } from './bulk.jsx';
import { matches, Empty, RarityTabs, ListBar, Editor, EditToggle } from './ui.jsx'; import { useCrud } from './crud.js'; import { leave } from './saveHook.js'; import { api } from '../lib/api.js';
import { SpellEffects, Conditions } from './SpellFx.jsx'; import { fxDraft, fxBody, fxSummary, condDraft, condBody, condSummary, capBody, capLabel } from '../lib/spellFx.js';
import { RARITIES, RARITY_LABEL, usableBadge, usableList, inRaceTab } from './rarity.js'; import { UsableBy, RaceTabs } from './Usable.jsx';

const blank = () => ({ name: '', description: '', rarity: 'commun', capMode: 'none', capValue: '', xpUse: '', energyCost: '', divineEnergyCost: '', cooldownH: '', upkeepPerH: '', fx: fxDraft({}), cond: condDraft({}), usableBy: [] });
const numOr = (v, d) => (v === '' || v == null ? d : Number(v));
/** Ligne de l'API (snake_case) → formulaire. */
const draft = row => (row ? { name: row.name ?? '', description: row.description ?? '', rarity: row.rarity ?? 'commun', capMode: row.cap_mode ?? 'none', capValue: row.cap_value ?? '',
    xpUse: row.xp_use ?? '', energyCost: row.energy_cost ?? '', divineEnergyCost: row.divine_energy_cost ?? '', cooldownH: row.cooldown_h ?? '', upkeepPerH: row.upkeep_per_h ?? '', fx: fxDraft(row.effects), cond: condDraft(row.conditions), usableBy: usableList(row.usable_by) } : blank());
const toBody = f => { const cap = capBody(f.capMode, f.capValue);
  return { name: f.name.trim(), description: f.description, rarity: f.rarity, capMode: cap.mode, capValue: cap.value, xpUse: numOr(f.xpUse, 0),
      energyCost: numOr(f.energyCost, 0), divineEnergyCost: numOr(f.divineEnergyCost, 0), cooldownH: numOr(f.cooldownH, 0), upkeepPerH: numOr(f.upkeepPerH, 0), effects: fxBody(f.fx), conditions: condBody(f.cond), usableBy: f.usableBy }; };

export default function SpellsTab() {
  const [rar, setRar] = useState(''), [race, setRace] = useState(''), [q, setQ] = useState('');   // rar '' = toutes raretés
  const { rows, load, edit, close, f, set, open, save, del } = useCrud({ url: '/admin/content/spells', query: rar ? `rarity=${rar}` : '', draft, toBody,
    what: r => `le sort « ${r.name} »`, saved: ['Sort créé'] });
  const view = (rows ?? []).filter(r => inRaceTab(race, r.usable_by) && matches(q, r.name, r.description));
  const bulk = useBulk({ view, url: '/admin/content/spells', unit: 'sort(s)', after: () => { close(); return load(); } });
  return <section>
    <RarityTabs value={rar} onChange={v => leave('/admin/content/spells') && setRar(v)} />
    <RaceTabs value={race} onChange={v => leave('/admin/content/spells') && setRace(v)} />
    <ListBar q={q} setQ={setQ} count={`${view.length} sort(s)`} onNew={() => open(null, { ...blank(), rarity: rar || 'commun', usableBy: race && race !== '-' ? [race] : [] })} newLabel="+ Nouveau sort" />
    {edit && <Editor title={edit === 'new' ? 'Nouveau sort' : 'Édition du sort'} onSave={save} onCancel={close} saveLabel="Créer le sort">
      {edit !== 'new' && <LevelTabs scope="/admin/content/spells" kind="spell" id={edit} onOpen={async id => open(await api(`/admin/content/spells/${id}`))} />}
      <div className="form">
        <div className="cell"><small>Nom</small><input value={f.name} onChange={e => set('name', e.target.value)} /></div>
        <div className="cell"><small>Rareté</small><select value={f.rarity} onChange={e => set('rarity', e.target.value)}>{RARITIES.map(r => <option key={r} value={r}>{RARITY_LABEL[r]}</option>)}</select></div>
        <div className="cell"><small>Plafond (joueurs qui le maîtrisent)</small><div className="row">
          <select value={f.capMode} onChange={e => set('capMode', e.target.value)}><option value="none">Aucun</option><option value="count">Nombre</option><option value="percent">% des joueurs</option></select>
          {f.capMode !== 'none' && <input type="number" min="0" max={f.capMode === 'percent' ? 100 : undefined} step={f.capMode === 'percent' ? 0.1 : 1} className="nb" value={f.capValue} onChange={e => set('capValue', e.target.value)} />}</div></div>
        <div className="cell"><small>XP par lancer (pondérée par l'écart de rang avec la cible)</small><input type="number" min="0" value={f.xpUse} onChange={e => set('xpUse', e.target.value)} /></div>
        <div className="cell"><small>Coût en énergie</small><input type="number" min="0" value={f.energyCost} onChange={e => set('energyCost', e.target.value)} /></div>
        <div className="cell"><small>Coût en énergie divine (0 = aucune)</small><input type="number" min="0" placeholder="0" value={f.divineEnergyCost} onChange={e => set('divineEnergyCost', e.target.value)} /></div>
        <div className="cell"><small>Délai avant de relancer (heures ; 0 = aucun)</small><input type="number" min="0" step="0.25" placeholder="0" value={f.cooldownH} onChange={e => set('cooldownH', e.target.value)} /></div>
        <div className="cell"><small>Énergie par heure pour le lanceur, en plus du coût (0 = aucune) : pendant la durée des effets ; sans durée, jusqu'à sa mort ; sort d'invocation, jusqu'au rappel ou à la mort de l'invocation</small><input type="number" min="0" placeholder="0" value={f.upkeepPerH} onChange={e => set('upkeepPerH', e.target.value)} /></div>
        <div className="cell span-all"><small>Description</small><input value={f.description} onChange={e => set('description', e.target.value)} /></div>
        <UsableBy title="Qui peut l'utiliser" value={f.usableBy} set={v => set('usableBy', v)} />
      </div>
      <SpellEffects fx={f.fx} set={fx => set('fx', fx)} energyCost={f.energyCost} />
      <Conditions c={f.cond} set={c => set('cond', c)} />
      <p className="note">Un sort s'apprend avec son parchemin (section Parchemins : prix, races et rang qui peuvent l'utiliser).</p>
    </Editor>}
    <BulkBar b={bulk} />
    <div className="tablewrap"><table><thead><tr><th className="bulkcol"><BulkAll b={bulk} /></th><th>Nom</th><th>Rareté</th><th>Coûts</th><th>Effets</th><th>Conditions</th><th>Utilisable par</th><th>Plafond</th><th>Appris par</th><th /></tr></thead><tbody>
      {view.map(r => <tr key={r.id} className={edit === r.id ? 'sel' : ''}>
        <td className="bulkcol"><BulkBox b={bulk} id={r.id} label={r.name} /></td>
        <td><b>{r.name}</b> <EditToggle open={edit === r.id} onClick={() => (edit === r.id ? close() : open(r))} />{r.description && <><br /><small>{r.description}</small></>}</td>
        <td><span className={`rar ${r.rarity ?? 'commun'}`}>{RARITY_LABEL[r.rarity ?? 'commun']}</span></td>
        <td>⚡{r.energy_cost ?? 0}{r.divine_energy_cost > 0 && <small className="divcost"> · ✦{r.divine_energy_cost}</small>}{Number(r.cooldown_h) > 0 && <small> · {Number(r.cooldown_h)} h</small>}{r.upkeep_per_h > 0 && <small> · ⚡{r.upkeep_per_h}/h</small>}</td>
        <td><small>{fxSummary(r.effects) || 'aucun'}</small></td>
        <td><small>{condSummary(r.conditions) || '—'}</small></td>
        <td>{usableBadge(r.usable_by)}</td>
        <td>{capLabel(r.cap_mode, r.cap_value)}</td>
        <td>{r.learners ? `${r.learners} joueur(s)` : '—'}</td>
        <td><button className="sm danger" onClick={() => del(r)}>Suppr.</button></td>
      </tr>)}</tbody></table></div>
    {!view.length && <Empty>{rows?.length ? 'Aucun résultat pour cette recherche.' : 'Aucun élément dans cette catégorie.'}</Empty>}
  </section>;
}
