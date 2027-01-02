// Onglet Sorts : éditeur des effets (moteur v2, dont l'invocation) et des conditions (aussi pour les objets) ; fiches d'objet / bâtiment :
// sorts liés à l'élément avec leur mode d'application (ElementSpells).
import { useLatest } from '../lib/latest.js'; import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Ad } from '../store/admin.js';
import { api } from '../lib/api.js';
import { Plus, Trash2 } from 'lucide-react';
import Pick from './Pick.jsx';
import { Empty, confirmDel } from './ui.jsx';
import { WORLDS } from '../lib/worlds.js'; import { STAT_LABEL, TARGET_LABEL, AFFECTS_LABEL, SUMMON_LABEL, LINK_MODES, modeLabel, fxSummary, fxBody, tpCost } from '../lib/spellFx.js';

/** Catalogues des éléments invocables (chargés une fois par éditeur). */
function useSummonables() {
  const [cat, setCat] = useState({});
  useEffect(() => { Promise.all([api('/admin/catalog'), api('/admin/content/monsters'), api('/admin/content/buildings')])
    .then(([c, m, b]) => setCat({ monster: m.filter(x => !x.data?.prototype), item: c.items, building: b, spells: c.spells })).catch(() => {}); }, []);
  return cat;
}

/** Éditeur contrôlé des effets (v2) : `fx` = brouillon (fxDraft), `set` = setter du parent. */
export function SpellEffects({ fx, set, energyCost = 0 }) {
  const cells = Math.max(1, Number(fx.tpCells) || 1), half = Math.ceil(cells / 2);
  const u = (k, v) => set({ ...fx, [k]: v }), cat = useSummonables(), dur = Number(fx.durationH) > 0, self = fx.target === 'single' && Number(fx.range) === 0;
  const setStat = (i, k, v) => set({ ...fx, stats: fx.stats.map((s, j) => (j === i ? { ...s, [k]: v } : s)) });
  return <div className="spellfx">
    <h5>Effets</h5>
    <div className="form">
      <div className="cell"><small>Cible</small><select value={fx.target} onChange={e => u('target', e.target.value)}>{Object.entries(TARGET_LABEL).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></div>
      <div className="cell"><small>Portée (cases ; 0 = soi-même)</small><input type="number" min="0" max="30" value={fx.range} onChange={e => u('range', e.target.value)} /></div>
      {fx.target === 'area' && <div className="cell"><small>Rayon de la zone</small><input type="number" min="0" max="15" value={fx.radius} onChange={e => u('radius', e.target.value)} /></div>}
      {!self && <div className="cell"><small>Touche</small><select value={fx.affects} onChange={e => u('affects', e.target.value)}>{Object.entries(AFFECTS_LABEL).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></div>}
      <div className="cell"><small>Durée (heures ; 0 = instantané)</small><input type="number" min="0" step="0.5" value={fx.durationH} onChange={e => u('durationH', e.target.value)} /></div>
      <div className="cell"><small>{dur ? 'Dégâts par heure' : 'Dégâts'}</small><input type="number" min="0" value={fx.damage} onChange={e => u('damage', e.target.value)} /></div>
      <div className="cell"><small>{dur ? 'Régénération par heure (PV)' : 'Régénération (PV)'}</small><input type="number" min="0" value={fx.heal} onChange={e => u('heal', e.target.value)} /></div>
      {dur && <div className="cell"><small>Dégâts instantanés (au lancer)</small><input type="number" min="0" value={fx.instantDamage} onChange={e => u('instantDamage', e.target.value)} /></div>}
      {dur && <div className="cell"><small>Régénération instantanée (au lancer)</small><input type="number" min="0" value={fx.instantHeal} onChange={e => u('instantHeal', e.target.value)} /></div>}
    </div>
    {self && <p className="note">Portée 0 : le sort agit sur le lanceur (ou la créature qu'il contrôle).</p>}
    <h5>Caractéristiques (positif = bonus, négatif = malus) — {dur ? `temporaires (${fx.durationH} h)` : 'définitives (aucune durée)'}</h5>
    {fx.stats.map((s, i) => <div key={i} className="row">
      <select value={s.stat} onChange={e => setStat(i, 'stat', e.target.value)}>{Object.entries(STAT_LABEL).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
      <input type="number" className="nb" value={s.value} onChange={e => setStat(i, 'value', e.target.value)} />
      <button className="sm danger" onClick={() => set({ ...fx, stats: fx.stats.filter((_, j) => j !== i) })}><Trash2 size={13} /></button></div>)}
    <button className="sm" onClick={() => set({ ...fx, stats: [...fx.stats, { stat: 'strength', value: 1 }] })}><Plus size={14} /> Caractéristique</button>
    <h5>Bouclier</h5>
    <label className="check"><input type="checkbox" checked={!!fx.shOn} onChange={e => u('shOn', e.target.checked)} /> Le sort pose un bouclier sur sa cible</label>
    {fx.shOn && <div className="row"><small>Énergie max</small><input type="number" min="1" className="nb" value={fx.shMax} onChange={e => u('shMax', e.target.value)} />
      <small>Régénération par heure (0 = aucune)</small><input type="number" min="0" className="nb" value={fx.shRegen} onChange={e => u('shRegen', e.target.value)} /></div>}
    {fx.shOn && <p className="note">Le bouclier encaisse les dégâts physiques et magiques à la place de sa cible ; à 0, c'est elle qui les reprend (ex. bouclier 50, attaque 60 : 50 encaissés, 10 sur les PV). {dur ? `Il disparaît au bout de ${fx.durationH} h, même s'il lui reste de l'énergie.` : 'Sans durée : il reste tant qu\'il a de l\'énergie (ou se régénère).'} Visible des autres (« Plus d'informations », halo sur la carte).</p>}
    <h5>Invocation</h5>
    <label className="check"><input type="checkbox" checked={fx.sumOn} onChange={e => u('sumOn', e.target.checked)} /> Le sort invoque un élément</label>
    {fx.sumOn && <div className="row add">
      <select value={fx.sumKind} onChange={e => set({ ...fx, sumKind: e.target.value, sumRef: '' })}>{Object.entries(SUMMON_LABEL).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
      <Pick options={cat[fx.sumKind] ?? []} value={fx.sumRef} onPick={v => u('sumRef', v)} labelOf={o => o.name} placeholder="— Choisir —" />
      {fx.sumKind === 'item' && <label className="inlabel"><small>×</small><input type="number" min="1" max="99" className="nb" value={fx.sumQty} onChange={e => u('sumQty', e.target.value)} /></label>}</div>}
    {fx.sumOn && <p className="note">Monstre : invoqué sur la case choisie (portée du sort, au moins voisine) ; {dur ? `rappelé (en réserve) après ${fx.durationH} h` : 'sans durée : reste'}. Objet : dans le sac{dur ? ', retiré à l\'échéance' : ''}. Structure : réglages de son type, à lui{dur ? ', retirée à l\'échéance' : ''}.</p>}
    <h5>Voler</h5>
    <label className="check"><input type="checkbox" checked={!!fx.flyOn} onChange={e => u('flyOn', e.target.checked)} /> Le sort fait décoller le lanceur, ou le pose s'il vole déjà</label>
    {fx.flyOn && <p className="note">Un seul sort pour les deux : chaque lancer coûte la même énergie (et énergie divine). En vol : 1 énergie par case, au-dessus de tout terrain, +6 en vue et portée, ni corps à corps donné ni reçu. {dur ? `Le vol dure ${fx.durationH} h au plus, puis le joueur se pose.` : 'Sans durée : il vole jusqu\'à ce qu\'il relance le sort.'} Se poser n'attend pas le délai de relance. Avec un entretien par heure, il se pose quand il ne peut plus payer. Pour une créature contrôlée ou une monture, son type doit combiner le vol et un autre déplacement.</p>}
    <h5>Téléportation</h5>
    <label className="check"><input type="checkbox" checked={!!fx.tpOn} onChange={e => u('tpOn', e.target.checked)} /> Sur la même carte</label>
    {fx.tpOn && <div className="form"><div className="cell"><small>Distance maximale (cases)</small><input type="number" min="1" max="300" value={fx.tpCells} onChange={e => u('tpCells', e.target.value)} /></div></div>}
    {fx.tpOn && <p className="note">Le « Coût en énergie » du sort est payé à la distance maximale, au prorata en dessous (arrondi au supérieur) : {half} case(s) = {tpCost({ maxCells: cells }, Number(energyCost) || 0, half)} énergie.</p>}
    <label className="check"><input type="checkbox" checked={!!fx.wtOn} onChange={e => u('wtOn', e.target.checked)} /> Vers un autre monde</label>
    {fx.wtOn && <><small>Mondes où le sort permet d'aller</small><div className="row wrap">{Object.entries(WORLDS).map(([k, l]) => { const id = Number(k), on = fx.wtMaps.includes(id);
      return <label key={k} className="check"><input type="checkbox" checked={on} onChange={() => u('wtMaps', on ? fx.wtMaps.filter(m => m !== id) : [...fx.wtMaps, id])} /> {l}</label>; })}</div></>}
    {fx.wtOn && !fx.wtMaps.length && <p className="err">Cochez au moins un monde, sinon cette option n'est pas enregistrée.</p>}
    {fx.wtOn && fx.tpOn && <div className="form"><div className="cell"><small>Énergie du changement de monde</small><input type="number" min="0" value={fx.wtEnergy} onChange={e => u('wtEnergy', e.target.value)} /></div></div>}
    {fx.wtOn && <p className="note">Le joueur choisit le monde, puis une case à 20 cases au plus d'une porte. {fx.tpOn ? `Dans cette zone, seule l'énergie du changement de monde est payée. Il peut aller jusqu'à ${20 + cells} cases d'une porte : les cases au-delà de 20 s'ajoutent alors, au tarif de la téléportation sur la même carte.` : 'Il paie le « Coût en énergie » du sort.'}</p>}
    <p className="note">Aperçu : {fxSummary(fxBody(fx)) || '—'}</p>
  </div>;
}
/** Conditions (prix du lanceur ; aussi pour utiliser / équiper un objet) : ressources, objets, dégâts subis, caractéristiques perdues. */
export function Conditions({ c, set, title = 'Conditions pour lancer le sort (prix payé par le lanceur)' }) {
  const cat = useSummonables(), [res, setRes] = useState([]), dur = Number(c.durationH) > 0;
  useEffect(() => { api('/admin/catalog').then(r => setRes(r.resources ?? [])).catch(() => {}); }, []);
  const up = (k, i, v) => set({ ...c, [k]: c[k].map((x, j) => (j === i ? { ...x, ...v } : x)) }), rm = (k, i) => set({ ...c, [k]: c[k].filter((_, j) => j !== i) });
  return <div className="spellfx">
    <h5>{title}</h5>
    <div className="row wrap"><small>Ressources</small>{c.resources.map((r, i) => <span key={i} className="row">
      <select value={r.id} onChange={e => up('resources', i, { id: e.target.value })}><option value="">—</option>{res.map(x => <option key={x.id} value={x.id}>{x.name}</option>)}</select>
      <input type="number" min="1" className="nb" value={r.qty} onChange={e => up('resources', i, { qty: e.target.value })} />
      <label className="sm check"><input type="checkbox" checked={r.consume !== false} onChange={e => up('resources', i, { consume: e.target.checked })} /> consommées</label>
      <button className="sm danger" onClick={() => rm('resources', i)}><Trash2 size={13} /></button></span>)}
      <button className="sm" onClick={() => set({ ...c, resources: [...c.resources, { id: '', qty: 1, consume: true }] })}><Plus size={14} /> Ressource</button></div>
    <div className="row wrap"><small>Objets</small>{c.items.map((it, i) => <span key={i} className="row">
      <Pick options={cat.item ?? []} value={it.itemId} onPick={v => up('items', i, { itemId: v })} labelOf={o => o.name} placeholder="— Objet —" />
      <input type="number" min="1" className="nb" value={it.qty} onChange={e => up('items', i, { qty: e.target.value })} />
      <select value={it.mode} onChange={e => up('items', i, { mode: e.target.value })}><option value="have">à posséder (sac ou porté)</option><option value="worn">à porter (équipé)</option></select>
      <label className="sm check"><input type="checkbox" checked={!!it.consume} onChange={e => up('items', i, { consume: e.target.checked })} /> consommé</label>
      <button className="sm danger" onClick={() => rm('items', i)}><Trash2 size={13} /></button></span>)}
      <button className="sm" onClick={() => set({ ...c, items: [...c.items, { itemId: '', qty: 1, mode: 'have', consume: false }] })}><Plus size={14} /> Objet</button></div>
    <div className="form">
      <div className="cell"><small>Durée (heures ; 0 = instantané / définitif)</small><input type="number" min="0" step="0.5" value={c.durationH} onChange={e => set({ ...c, durationH: e.target.value })} /></div>
      <div className="cell"><small>{dur ? 'Dégâts subis par heure' : 'Dégâts subis'}</small><input type="number" min="0" value={c.damage} onChange={e => set({ ...c, damage: e.target.value })} /></div>
      {dur && <div className="cell"><small>Dégâts subis instantanés (au lancer)</small><input type="number" min="0" value={c.instantDamage} onChange={e => set({ ...c, instantDamage: e.target.value })} /></div>}
    </div>
    <div className="row wrap"><small>Caractéristiques perdues {dur ? `(temporaires, ${c.durationH} h)` : '(définitives)'}</small>{c.stats.map((s, i) => <span key={i} className="row">
      <select value={s.stat} onChange={e => up('stats', i, { stat: e.target.value })}>{Object.entries(STAT_LABEL).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
      <input type="number" min="1" className="nb" value={s.value} onChange={e => up('stats', i, { value: e.target.value })} />
      <button className="sm danger" onClick={() => rm('stats', i)}><Trash2 size={13} /></button></span>)}
      <button className="sm" onClick={() => set({ ...c, stats: [...c.stats, { stat: 'hp', value: 1 }] })}><Plus size={14} /> Caractéristique</button></div>
    <p className="note">Tout ce qui est renseigné est exigé (ressources et objets) puis payé. Les dégâts subis ne tuent jamais (PV min 1).</p>
  </div>;
}

/** Sorts liés à UN élément (fiche objet, structure) avec leur mode d'application. */
export function ElementSpells({ kind, refId }) {
  const d = useDispatch(), cat = useSummonables(), [rows, setRows] = useState(null), [n, setN] = useState({ spellId: '', mode: LINK_MODES[kind][0][0] });
  const ask = useLatest(), load = () => ask(api(`/admin/content/element-spells?kind=${kind}&refId=${refId}`), setRows, e => d(Ad.msg(e.message)));
  useEffect(() => { load(); }, [kind, refId]);   // corps de bloc
  const add = async () => { try { await api(`/admin/content/spells/${n.spellId}/links`, { kind, refId: Number(refId), mode: n.mode }, 'POST'); d(Ad.ok('Sort lié')); setN({ ...n, spellId: '' }); load(); } catch (e) { d(Ad.msg(e.message)); } };
  const del = async l => { if (!confirmDel(`le lien avec « ${l.spell_name} »`)) return; try { await api(`/admin/content/spells/${l.spell_id}/links/${kind}/${l.id}`, undefined, 'DELETE'); d(Ad.ok('Lien retiré')); load(); } catch (e) { d(Ad.msg(e.message)); } };
  return <div className="spelllinks">
    <h5>Sorts liés</h5>
    <div className="row add">
      <Pick options={cat.spells ?? []} value={n.spellId} onPick={v => setN({ ...n, spellId: v })} labelOf={o => o.name} placeholder="— Sort —" />
      <select value={n.mode} onChange={e => setN({ ...n, mode: e.target.value })}>{LINK_MODES[kind].map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
      <button className="sm" disabled={!n.spellId} onClick={add}><Plus size={14} /> Lier</button></div>
    {rows && !rows.length ? <Empty>Aucun sort lié.</Empty> : <div className="chips">{(rows ?? []).map(l => <span key={l.id} className="chip on">
      {l.spell_name} · {modeLabel(kind, l.mode)}<button className="x-in" onClick={() => del(l)}>×</button></span>)}</div>}
    <p className="note">Le sort agit selon ses propres effets (onglet Sorts). Au coup porté : sur l'adversaire touché, ou sur le porteur si sa portée est 0 (soi-même) ;
      à l'attaque reçue : sur l'attaquant, ou sur le porteur. Ces déclenchements ne coûtent pas d'énergie.</p>
  </div>;
}
