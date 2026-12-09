import LevelTabs from './LevelTabs';
// Onglet admin « Sorts » (v2, migration 63) : nom, description, rareté, plafond (nombre ou % des joueurs qui le maîtrisent), XP
// par lancer, coûts (énergie, énergie divine), délai de relance, effets précis (cible, portée, zone, camp, dégâts, régénération,
// durée, caractéristiques, invocation) et conditions (prix du lanceur). Un sort s'apprend par son parchemin (section Parchemins :
// prix, races et rang qui peuvent l'utiliser). Sous-onglets par rareté ; décompte « appris par N ».
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Ad } from '../store/admin.js';
import { api } from '../lib/api.js';
import { Search, matches, Empty, confirmDel } from './ui.jsx';
import { SpellEffects, Conditions } from './SpellFx.jsx'; import { fxDraft, fxBody, fxSummary, condDraft, condBody, condSummary, capBody, capLabel } from '../lib/spellFx.js';
import { RARITIES, RARITY_LABEL } from './rarity.js';

const blank = () => ({ name: '', description: '', rarity: 'commun', capMode: 'none', capValue: '', xpUse: '', energyCost: '', divineEnergyCost: '', cooldownH: '', upkeepPerH: '', fx: fxDraft({}), cond: condDraft({}) });
const numOr = (v, d) => (v === '' || v == null ? d : Number(v));

export default function SpellsTab() {
  const d = useDispatch();
  const [rar, setRar] = useState('');            // '' = toutes raretés
  const [rows, setRows] = useState([]), [edit, setEdit] = useState(null), [f, setF] = useState(blank()), [q, setQ] = useState('');
  const load = () => api(`/admin/content/spells${rar ? `?rarity=${rar}` : ''}`).then(setRows).catch(e => d(Ad.msg(e.message)));
  useEffect(() => { load(); setEdit(null); setF(blank()); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [rar]);
  // Ligne de l'API (snake_case) → formulaire.
  const open = row => { setEdit(row ? row.id : 'new'); setF(row ? { name: row.name ?? '', description: row.description ?? '', rarity: row.rarity ?? 'commun', capMode: row.cap_mode ?? 'none', capValue: row.cap_value ?? '',
    xpUse: row.xp_use ?? '', energyCost: row.energy_cost ?? '', divineEnergyCost: row.divine_energy_cost ?? '', cooldownH: row.cooldown_h ?? '', upkeepPerH: row.upkeep_per_h ?? '', fx: fxDraft(row.effects), cond: condDraft(row.conditions) } : { ...blank(), rarity: rar || 'commun' }); };
  const save = async () => {
    const cap = capBody(f.capMode, f.capValue);
    const body = { name: f.name.trim(), description: f.description, rarity: f.rarity, capMode: cap.mode, capValue: cap.value, xpUse: numOr(f.xpUse, 0),
      energyCost: numOr(f.energyCost, 0), divineEnergyCost: numOr(f.divineEnergyCost, 0), cooldownH: numOr(f.cooldownH, 0), upkeepPerH: numOr(f.upkeepPerH, 0), effects: fxBody(f.fx), conditions: condBody(f.cond) };
    try { await api(edit === 'new' ? '/admin/content/spells' : `/admin/content/spells/${edit}`, body, edit === 'new' ? 'POST' : 'PUT');
      d(Ad.ok(edit === 'new' ? 'Sort créé' : 'Sort mis à jour')); setEdit(null); load(); } catch (e) { d(Ad.msg(e.message)); }
  };
  const del = async row => { if (!confirmDel(`le sort « ${row.name} »`)) return; try { await api(`/admin/content/spells/${row.id}`, undefined, 'DELETE'); d(Ad.ok('Supprimé')); load(); } catch (e) { d(Ad.msg(e.message)); } };
  const set = (k, v) => setF(x => ({ ...x, [k]: v }));
  const view = rows.filter(r => matches(q, r.name, r.description));
  return <section>
    <div className="tabs">{['', ...RARITIES].map(r =>
      <button key={r || 'all'} className={rar === r ? 'on' : ''} onClick={() => setRar(r)}>{r === '' ? 'Toutes raretés' : RARITY_LABEL[r]}</button>)}</div>
    <div className="filterrow"><Search value={q} onChange={setQ} /><small>{view.length} sort(s)</small><span className="grow" />
      <button className="sm" onClick={() => open(null)}>+ Nouveau sort</button></div>
    {edit && <div className="editor apanel">
      <h3>{edit === 'new' ? 'Nouveau sort' : 'Édition du sort'}</h3>
      {edit !== 'new' && <LevelTabs kind="spell" id={edit} onOpen={async id => open(await api(`/admin/content/spells/${id}`))} />}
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
      </div>
      <SpellEffects fx={f.fx} set={fx => set('fx', fx)} />
      <Conditions c={f.cond} set={c => set('cond', c)} />
      <p className="note">Un sort s'apprend avec son parchemin (section Parchemins : prix, races et rang qui peuvent l'utiliser).</p>
      <div className="actions"><button className="primary" onClick={save}>{edit === 'new' ? 'Créer le sort' : 'Enregistrer'}</button><button className="ghost" onClick={() => setEdit(null)}>Annuler</button></div>
    </div>}
    <div className="tablewrap"><table><thead><tr><th>Nom</th><th>Rareté</th><th>Coûts</th><th>Effets</th><th>Conditions</th><th>Plafond</th><th>Appris par</th><th /></tr></thead><tbody>
      {view.map(r => <tr key={r.id} className={edit === r.id ? 'sel' : ''}>
        <td><b>{r.name}</b> <button className="sm" onClick={() => (edit === r.id ? setEdit(null) : open(r))}>{edit === r.id ? 'Fermer' : 'Éditer'}</button>{r.description && <><br /><small>{r.description}</small></>}</td>
        <td><span className={`rar ${r.rarity ?? 'commun'}`}>{RARITY_LABEL[r.rarity ?? 'commun']}</span></td>
        <td>⚡{r.energy_cost ?? 0}{r.divine_energy_cost > 0 && <small className="divcost"> · ✦{r.divine_energy_cost}</small>}{Number(r.cooldown_h) > 0 && <small> · {Number(r.cooldown_h)} h</small>}{r.upkeep_per_h > 0 && <small> · ⚡{r.upkeep_per_h}/h</small>}</td>
        <td><small>{fxSummary(r.effects) || 'aucun'}</small></td>
        <td><small>{condSummary(r.conditions) || '—'}</small></td>
        <td>{capLabel(r.cap_mode, r.cap_value)}</td>
        <td>{r.learners ? `${r.learners} joueur(s)` : '—'}</td>
        <td><button className="sm danger" onClick={() => del(r)}>Suppr.</button></td>
      </tr>)}</tbody></table></div>
    {!view.length && <Empty>{rows.length ? 'Aucun résultat pour cette recherche.' : 'Aucun élément dans cette catégorie.'}</Empty>}
  </section>;
}
