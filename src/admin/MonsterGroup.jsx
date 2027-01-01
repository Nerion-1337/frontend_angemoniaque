// Groupe de monstres posés (migration 9L) : réglages communs (chaque valeur changée s'écrit sur TOUS les membres), butin et équipement, attacher / détacher.
import { useEffect, useState } from 'react'; import { useDispatch } from 'react-redux'; import { Link2, Unlink, Users, X } from 'lucide-react';
import { api } from '../lib/api.js'; import { Ad } from '../store/admin.js'; import Pick from './Pick.jsx'; import { LimitsEditor, BerserkWhen } from './MonsterParts.jsx'; import { useDraft, useSave, leave } from './saveHook.js'; import { same } from './saveAll.js';
import { SLOT_LABEL } from './monsterDetails.js'; import { AI_TYPE } from './monsterAi.js'; import { FIELDS } from './entityFields.js'; import { GROUP_STATS, groupDraft, groupBody, typesText } from './monsterGroup.js';

/** Attacher des monstres (`ids`) à un groupe existant ou nouveau, ou les détacher. */
export function GroupActions({ ids, groups, attached, onDone }) {
  const d = useDispatch(), [to, setTo] = useState(''), [name, setName] = useState(''), monsterIds = ids;
  const run = (f, msg) => async () => { try { await f(); d(Ad.ok(msg)); setTo(''); setName(''); await onDone(); } catch (e) { d(Ad.msg(e.message)); } };
  return <div className="row grpact"><Users size={14} />
    <select aria-label="Groupe" value={to} onChange={e => setTo(e.target.value)}><option value="">— Choisir un groupe —</option><option value="new">Nouveau groupe…</option>{groups.map(g => <option key={g.id} value={g.id}>{g.name} ({g.n})</option>)}</select>
    {to === 'new' && <input aria-label="Nom du nouveau groupe" placeholder="Nom du groupe" maxLength={80} value={name} onChange={e => setName(e.target.value)} />}
    <button type="button" className="sm" disabled={!ids.length || !to || (to === 'new' && !name.trim())} onClick={run(() => (to === 'new' ? api('/admin/bestiary/groups', { name: name.trim(), monsterIds }) : api(`/admin/bestiary/groups/${to}/attach`, { monsterIds })), `${ids.length} monstre(s) attaché(s)`)}><Link2 size={13} /> Attacher</button>
    {attached && <button type="button" className="sm" disabled={!ids.length} onClick={run(() => api('/admin/bestiary/detach', { monsterIds }), 'Détaché(s) du groupe')}><Unlink size={13} /> Détacher</button>}</div>;
}
const AI_MODE = [['rules', 'Règles'], ['learned', 'IA apprise'], ['berserker', 'Berserker']];
/** Éditeur d'un groupe ; `onChanged` : relire la liste ; `onClose` : fermer (ou groupe disparu). */
export default function MonsterGroup({ id, cats, gen, onChanged, onClose }) {
  const d = useDispatch(), [g, setG] = useState(null), dr = useDraft(null), f = dr.v;
  const [nl, setNl] = useState({ type: 'item', ref: '', dropRate: 100, qty: 1 }), [ne, setNe] = useState({ itemId: '', slot: '' });
  const load = async () => { try { const r = await api(`/admin/bestiary/groups/${id}`); setG(r); dr.load(groupDraft(r)); setNe(n => ({ ...n, slot: r.slots.includes(n.slot) ? n.slot : r.slots[0] ?? '' })); } catch (e) { d(Ad.msg(e.message)); onClose(); } };
  useEffect(() => { load(); }, [id]);
  const reread = async () => { await load(); onChanged(); }, body = f ? groupBody(f, dr.base) : {};
  useSave(`groupe « ${g?.name ?? ''} »`, { on: !!g, dirty: Object.keys(body).length > 0, reset: dr.reset, scope: 'monster/inst', check: () => (f.name.trim() ? null : 'donnez un nom au groupe'), after: reread, send: async () => { await api(`/admin/bestiary/groups/${id}`, groupBody(f, dr.base), 'PUT'); dr.keep(); } });
  if (!g || !f) return null;
  const set = (k, v) => dr.set({ ...f, [k]: v }), mixed = k => g.mixed.includes(k) && same(f[k], dr.base[k]), hint = k => (mixed(k) ? 'différents' : '');
  // Butin et équipement : enregistrés aussitôt, comme pour un seul monstre ; la saisie en cours au-dessus est gardée.
  const now = (fn, msg) => async () => { try { const r = await fn(); d(Ad.ok(`${msg} (${r.n} monstre(s))`)); const x = await api(`/admin/bestiary/groups/${id}`); setG(o => ({ ...o, loot: x.loot, equips: x.equips })); } catch (e) { d(Ad.msg(e.message)); } };
  const lootBody = () => ({ dropRate: Number(nl.dropRate), qtyMin: Number(nl.qty) || 1, qtyMax: Number(nl.qty) || 1, ...(nl.type === 'item' ? { itemId: Number(nl.ref) } : { resource: nl.type === 'or' ? 'or' : String(nl.ref) }) });
  const lootName = l => (l.item_name ? `${l.item_name}` : l.divine_kind ? `divin ${l.divine_kind} n°${l.divine_ref}` : l.resource === 'or' ? 'or' : cats?.resources?.find(r => r.id === l.resource)?.name ?? l.resource);
  const yesNo = (k, label) => <div className="cell"><small>{label}</small><select value={String(f[k])} onChange={e => set(k, e.target.value)}>{g.mixed.includes(k) && <option value="">différents</option>}<option value="true">Oui</option><option value="false">Non</option></select></div>;
  const number = (k, label, ph) => <div key={k} className="cell"><small>{label}</small><input type="number" min="0" placeholder={hint(k) || ph} value={f[k]} onChange={e => set(k, e.target.value)} /></div>;
  const list = (k, title, editor) => (Array.isArray(f[k]) ? editor : <div className="cell span-all"><h5>{title}</h5><p className="note">Différentes selon les monstres. <button type="button" className="sm" onClick={() => set(k, [])}>Mettre les mêmes pour tous</button></p></div>);
  const dissolve = async () => { if (!window.confirm(`Dissoudre le groupe « ${g.name} » ? Ses ${g.n} monstres restent sur les cartes.`)) return; try { await api(`/admin/bestiary/groups/${id}`, undefined, 'DELETE'); d(Ad.ok('Groupe dissous')); onChanged(); onClose(); } catch (e) { d(Ad.msg(e.message)); } };
  return <div className="editor mgroup">
    <div className="headrow"><h3><Users size={16} /> Groupe « {g.name} » : {g.n} monstre(s)</h3><span className="grow" /><button className="ico sm" aria-label="Fermer le groupe" onClick={() => leave('monster/inst') && onClose()}><X size={16} /></button></div>
    <p className="note">{typesText(g.types)}. Une valeur changée ici s’applique à tous les monstres du groupe ; « différents » : la valeur varie d’un monstre à l’autre et n’est pas touchée tant que vous ne la changez pas.</p>
    <div className="form"><div className="cell span2"><small>Nom du groupe</small><input value={f.name} maxLength={80} onChange={e => set('name', e.target.value)} /></div></div>
    <h4>Réapparition</h4>
    <div className="form">{yesNo('respawn', 'Recréés après leur mort')}{String(f.respawn) !== 'false' && number('reincarnate_delay_h', 'Délai avant réapparition (heures, 0 = aussitôt)')}</div>
    {String(f.respawn) !== 'false' && list('respawn_limits', 'Conditions (éléments limités)', <LimitsEditor limits={f.respawn_limits} set={v => set('respawn_limits', v)} cats={cats} />)}
    <h4>Caractéristiques</h4><div className="form">{GROUP_STATS.map(([k, l]) => number(k, l))}</div>
    <h4>IA</h4>
    <div className="form">{yesNo('ai_enabled', 'IA attribuée (sinon passifs)')}
      <div className="cell"><small>Façon de combattre</small><select value={f.ai_mode} onChange={e => set('ai_mode', e.target.value)}>{g.mixed.includes('ai_mode') && <option value="">différentes</option>}{AI_MODE.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></div>
      {Object.entries(AI_TYPE).map(([k, gk]) => number(k, FIELDS.monster.find(x => x[0] === k)?.[1], `générale : ${gen?.[gk] ?? '?'}`))}
      {f.ai_mode !== 'berserker' && list('ai_berserk_when', 'Berserker automatique', <BerserkWhen value={f.ai_berserk_when} cats={cats} onChange={v => set('ai_berserk_when', v)} />)}</div>
    <h4>Butin (donné au tueur)</h4>
    {g.loot.map(l => <span key={l.id} className="tag"><b>{lootName(l)}</b> × {l.qty_min === l.qty_max ? l.qty_min : `${l.qty_min}–${l.qty_max}`} · {Number(l.drop_rate)} %{l.n < g.n ? ` · ${l.n} sur ${g.n}` : ''}<button className="sm danger" aria-label={`Retirer ${lootName(l)} du groupe`} onClick={now(() => api(`/admin/bestiary/groups/${id}/loot/${l.id}`, undefined, 'DELETE'), 'Butin retiré')}>×</button></span>)}
    {!g.loot.length && <p className="note">Aucun butin.</p>}
    <div className="form">
      <div className="cell"><small>Type</small><select value={nl.type} onChange={e => setNl({ ...nl, type: e.target.value, ref: '' })}><option value="item">Objet</option><option value="resource">Ressource</option><option value="or">Or</option></select></div>
      {nl.type !== 'or' && <div className="cell"><small>{nl.type === 'item' ? 'Objet' : 'Ressource'} (recherche)</small><Pick options={(nl.type === 'item' ? cats?.items : cats?.resources) ?? []} value={nl.ref} onPick={v => setNl({ ...nl, ref: v })} labelOf={o => (nl.type === 'item' ? `${o.name} (n°${o.id})` : `${o.name} (${o.group})`)} /></div>}
      <div className="cell"><small>Quantité</small><input type="number" min="1" value={nl.qty} onChange={e => setNl({ ...nl, qty: e.target.value })} /></div>
      <div className="cell"><small>Chance (%)</small><input type="number" min="0" max="100" value={nl.dropRate} onChange={e => setNl({ ...nl, dropRate: e.target.value })} /></div>
      <button className="sm" disabled={nl.type !== 'or' && !nl.ref} onClick={now(() => api(`/admin/bestiary/groups/${id}/loot`, lootBody()), 'Butin ajouté')}>+ Ajouter à tous</button></div>
    <h4>Équipement porté</h4>
    {g.equips.map(x => <span key={`${x.slot}:${x.item_id}`} className="tag"><b>{x.item_name} — {SLOT_LABEL[x.slot]}</b>{x.n < g.n ? ` · ${x.n} sur ${g.n}` : ''}<button className="sm danger" aria-label={`Vider ${SLOT_LABEL[x.slot]}`} title="Vide cet emplacement chez tous les membres" onClick={now(() => api(`/admin/bestiary/groups/${id}/equips/${x.slot}`, undefined, 'DELETE'), 'Équipement retiré')}>×</button></span>)}
    {g.slots.length ? <div className="form">
      <div className="cell"><small>Objet</small><Pick options={cats?.items ?? []} value={ne.itemId} onPick={v => setNe({ ...ne, itemId: v })} labelOf={o => `${o.name} (n°${o.id})`} /></div>
      <div className="cell"><small>Partie du corps</small><select value={ne.slot} onChange={e => setNe({ ...ne, slot: e.target.value })}>{g.slots.map(s => <option key={s} value={s}>{SLOT_LABEL[s]}</option>)}</select></div>
      <button className="sm" disabled={!ne.itemId} onClick={now(() => api(`/admin/bestiary/groups/${id}/equips`, { itemId: Number(ne.itemId), slot: ne.slot }), 'Équipement posé')}>+ Équiper tous</button></div>
      : <p className="note">Aucune partie du corps équipable commune à tout le groupe (elles se cochent sur chaque type, onglet « Équipement et quantité »).</p>}
    <div className="actions"><button className="sm danger" onClick={dissolve}><Unlink size={13} /> Dissoudre le groupe</button></div>
  </div>;
}
