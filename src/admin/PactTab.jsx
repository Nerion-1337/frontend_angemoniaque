// Section admin « Pacte » : caractéristiques transférées ; compositions (XP / or par heure pour celui qui propose, % transféré à
// l'Humain, durée du bonus, délai avant réactivation) rangées par onglets libres ; réglages par rang (PactRanks.jsx).
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Plus, Trash2 } from 'lucide-react';
import { Ad } from '../store/admin.js'; import { api } from '../lib/api.js'; import { confirmDel, Empty, SubTabs } from './ui.jsx';
import PactRanks from './PactRanks.jsx'; import { STAT_LABEL, tierBody, tierExample } from './faithPact.js'; import { useDraft, useSave } from './saveHook.js'; import { changedRows } from './saveAll.js';
const FIELDS = [['name', 'Nom (vu par l\'Humain)', 'text'], ['xp_hour', 'XP / h (être lié)'], ['gold_hour', 'Or / h (être lié)'], ['percent', '% transféré'], ['duration_h', 'Durée du bonus (h)'], ['cooldown_h', 'Délai avant réactivation (h, après la fin du bonus)'], ['max_assign', 'Attributions max par être lié (vide = illimité)']];
const blank = { name: '', xp_hour: 1, gold_hour: 1, percent: 10, duration_h: 1, cooldown_h: 0, max_assign: '' };

export default function PactTab() {
  const d = useDispatch(), [p, setP] = useState(null), st = useDraft([]), td = useDraft([]), tiers = td.v, gd = useDraft([]), groups = gd.v, [nw, setNw] = useState(blank);
  const [gid, setGid] = useState(null), [ng, setNg] = useState('');
  const err = e => d(Ad.msg(e.message)), ok = m => d(Ad.ok(m));
  const pick = g => { setGid(g?.id ?? null); };
  useEffect(() => { api('/admin/content/pact').then(x => { setP(x); st.load([...x.stats].sort()); td.load(x.tiers); gd.load(x.groups); pick(x.groups[0]); }).catch(err); }, []);
  // Trois blocs, chacun n'envoie que ce qui a changé (ligne par ligne)
  const tierTodo = changedRows(tiers, td.base), groupTodo = changedRows(groups, gd.base), each = async (dr, list, url, body) => { for (const x of list) { const r = await api(`${url}/${x.id}`, body(x), 'PUT'); dr.cut(l => l.map(y => (y.id === r.id ? r : y))); } };
  useSave('caractéristiques transférées', { on: !!p, dirty: st.dirty, reset: st.reset, send: async () => { await api('/admin/content/pact', { stats: st.v }, 'PUT'); st.keep(); } });
  useSave(`onglets de compositions (${groupTodo.map(g => g.name).join(', ')})`, { on: !!p, dirty: groupTodo.length > 0, reset: gd.reset, check: () => (groupTodo.some(g => !g.name.trim()) ? 'donnez un nom à chaque onglet' : null), send: () => each(gd, groupTodo, '/admin/content/pact-groups', g => ({ name: g.name.trim() })) });
  useSave(`compositions (${tierTodo.map(t => t.name).join(', ')})`, { on: !!p, dirty: tierTodo.length > 0, reset: td.reset, send: () => each(td, tierTodo, '/admin/content/pact-tiers', tierBody) });
  if (!p) return <p className="note">Chargement…</p>;
  const cur = groups.find(g => g.id === gid), shown = tiers.filter(t => t.group_id === gid);
  const toggle = s => st.set((st.v.includes(s) ? st.v.filter(x => x !== s) : [...st.v, s]).sort());
  const delTier = t => confirmDel(`la composition « ${t.name} » (les pactes qui l'utilisent devront en choisir une autre)`) && api(`/admin/content/pact-tiers/${t.id}`, undefined, 'DELETE').then(() => { td.cut(l => l.filter(x => x.id !== t.id)); ok('Composition supprimée'); }).catch(err);
  const addTier = () => api('/admin/content/pact-tiers', { ...tierBody(nw), group_id: gid }, 'POST').then(r => { td.cut(l => [...l, r]); setNw(blank); ok('Composition ajoutée'); }).catch(err);
  const addGroup = () => api('/admin/content/pact-groups', { name: ng.trim() }, 'POST').then(g => { gd.cut(l => [...l, g]); pick(g); setNg(''); ok(`Onglet « ${g.name} » créé`); }).catch(err);
  const delGroup = () => confirmDel(`l'onglet « ${cur.name} »${shown.length ? ` et ses ${shown.length} composition(s) (les pactes qui les utilisent devront en choisir une autre)` : ''}`)
    && api(`/admin/content/pact-groups/${gid}`, undefined, 'DELETE').then(() => { const l = groups.filter(x => x.id !== gid); gd.cut(y => y.filter(x => x.id !== gid)); td.cut(t => t.filter(x => x.group_id !== gid)); pick(l[0]); ok('Onglet supprimé'); }).catch(err);
  const ut = (id, k, v) => td.set(tiers.map(t => (t.id === id ? { ...t, [k]: v } : t)));
  const input = (t, k, type, set) => <input type={type ?? 'number'} min={k === 'max_assign' ? '1' : '0'} placeholder={k === 'max_assign' ? '∞' : undefined} step={k.endsWith('_h') ? '0.5' : '1'} value={t[k] ?? ''} onChange={e => set(k, e.target.value)} style={{ width: type === 'text' ? '10em' : '6em' }} />;
  return <section>
    <p className="note">Un pacte lie un Humain à un être dont le rang propose des pactes (« l'être lié » : Ange, Démon, demi-dieu… réglé plus bas, rang par rang). L'être lié choisit pour chaque pacte une composition
      de son onglet : elle lui rapporte de l'XP et de l'or chaque heure ; quand l'Humain l'active, le pourcentage de chaque caractéristique cochée (arrondi au supérieur) passe de l'être lié à l'Humain pendant la durée du bonus.
      Impossible si les PV de l'être lié ne suffisent pas. Le délai de réactivation commence à la fin du bonus ; un même pacte ne se cumule pas (deux pactes différents oui).
      L'Humain voit le nom, la durée et le délai de sa composition. « Attributions max » : combien de pactes d'un même être lié peuvent porter cette composition.
      Un pacte ne change de composition qu'une fois toutes les 48 h.
      Portes : les pactes proposés par un Humain ne valent que tant que les portes du monde des Hommes sont toutes détruites ; ceux des Anges / Démons sont suspendus si leur porte, ou toutes les portes des Hommes vers eux, sont détruites ;
      ceux des autres races ne dépendent d'aucune porte.</p>
    <div className="apanel"><h4>Caractéristiques transférées</h4><div className="chips">{p.all.map(s => <label key={s} className={`chip${st.v.includes(s) ? ' on' : ''}`}>
      <input type="checkbox" checked={st.v.includes(s)} onChange={() => toggle(s)} /> {STAT_LABEL[s] ?? s}</label>)}</div></div>
    <div className="apanel"><h4>Compositions</h4>
      <div className="filterrow"><SubTabs items={groups.map(g => [g.id, g.name])} value={gid} onChange={id => pick(groups.find(g => g.id === id))} /><span className="grow" />
        <input aria-label="Nom du nouvel onglet" placeholder="Nouvel onglet…" maxLength={40} value={ng} onChange={e => setNg(e.target.value)} style={{ width: '12em' }} />
        <button className="sm" disabled={!ng.trim()} onClick={addGroup}><Plus size={13} /> Créer l'onglet</button></div>
      {cur ? <>
        <div className="filterrow"><label className="row"><small>Nom de l'onglet</small><input aria-label="Nom de l'onglet" maxLength={40} value={cur.name} onChange={e => gd.set(groups.map(g => (g.id === gid ? { ...g, name: e.target.value } : g)))} style={{ width: '12em' }} /></label>
          <button className="sm danger" onClick={delGroup}><Trash2 size={13} /> Supprimer l'onglet</button></div>
        <div className="tablewrap"><table><thead><tr>{FIELDS.map(([k, l]) => <th key={k}>{l}</th>)}<th>Exemple</th><th /></tr></thead><tbody>
          {shown.map(t => <tr key={t.id}>{FIELDS.map(([k, , ty]) => <td key={k}>{input(t, k, ty, (kk, v) => ut(t.id, kk, v))}</td>)}<td><small>{tierExample(t)}</small></td>
            <td className="row"><button className="sm danger" title="Supprimer" onClick={() => delTier(t)}><Trash2 size={13} /></button></td></tr>)}
          <tr>{FIELDS.map(([k, , ty]) => <td key={k}>{input(nw, k, ty, (kk, v) => setNw({ ...nw, [kk]: v }))}</td>)}<td><small>{tierExample(nw)}</small></td>
            <td><button className="sm" disabled={!nw.name.trim()} onClick={addTier}><Plus size={13} /> Ajouter</button></td></tr>
        </tbody></table></div>{!shown.length && <Empty>Aucune composition : les pactes des rangs de cet onglet ne peuvent pas être activés.</Empty>}</>
        : <Empty>Aucun onglet : créez-en un pour y ranger des compositions.</Empty>}</div>
    <PactRanks groups={groups} err={err} />
  </section>;
}
