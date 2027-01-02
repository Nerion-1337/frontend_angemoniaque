// Section admin « Joueurs » : onglet Personnages (liste paginée par race : pseudo, rang, position, XP, or) et onglet Comptes
// (tous les comptes, même sans personnage, état email / blocage ; un compte cliqué → AccountCard (valider l'email, liens, bloquer) et ses personnages),
// et fiche éditable : caractéristiques, XP, rang ; objets (équipés / sac / coffre-fort), ressources, parchemins et or (sur soi / coffre, PlayerWealth), sorts,
// achats de la boutique (Purchases : liste générale, compte, personnage), bâtiments, objets divins et invocations (caractéristiques, sorts individuels, équipement du type) possédés.
import { useLatest } from '../lib/latest.js'; import { useEffect, useRef, useState } from 'react'; import { WORLDS } from '../lib/worlds.js';
import { useDispatch } from 'react-redux';
import { Ad } from '../store/admin.js';
import { api } from '../lib/api.js';
import { Plus, Trash2, ArrowLeft, Mail } from 'lucide-react'; import Pager from '../components/Pager.jsx';
import Pick from './Pick.jsx'; import PlayerWealth from './PlayerWealth.jsx';
import { Search, Empty, confirmDel, SubTabs } from './ui.jsx';
import AccountCard from './AccountCard.jsx'; import AccountPurchases, { AllPurchases } from './Purchases.jsx'; import { useSave, leave } from './saveHook.js'; import { mailState } from './accounts.js';
import { RACE_LABEL, PLACE_LABEL, STAT_GROUPS, statDiff, posLabel, SUMMON_FIELDS, summonDiff } from './players.js';

const PER = 20;
const ROLE_LABEL = { player: 'Joueur', mod: 'Modérateur', admin: 'Administrateur' };
export default function PlayersTab() {
  const [mode, setMode] = useState('chars'), [account, setAccount] = useState(null);
  // Compte ouvert par son email (relu après une action, ou autre compte vu sur la même IP)
  const openAccount = email => api(`/admin/accounts?q=${encodeURIComponent(email)}`).then(r => { const x = r.rows.find(y => y.email === email); if (x) setAccount(x); }).catch(() => {});
  return <section>
    <div className="tabs big"><button className={mode === 'chars' ? 'on' : ''} onClick={() => { if (!leave()) return; setMode('chars'); setAccount(null); }}>Personnages</button>
      <button className={mode === 'accounts' ? 'on' : ''} onClick={() => leave() && setMode('accounts')}>Comptes</button>
      <button className={mode === 'buys' ? 'on' : ''} onClick={() => { if (!leave()) return; setMode('buys'); setAccount(null); }}>Achats</button></div>
    {mode === 'buys' && <AllPurchases openAccount={email => { openAccount(email); setMode('accounts'); }} />}
    {mode === 'chars' && <Characters />}
    {mode === 'accounts' && (account
      ? <><div className="headrow"><button className="sm" onClick={() => leave() && setAccount(null)}><ArrowLeft size={14} /> Comptes</button>
          <b>{account.email}</b><small>{ROLE_LABEL[account.role] ?? account.role} · {account.chars} personnage(s)</small></div>
        <AccountCard a={account} changed={() => openAccount(account.email)} openAccount={openAccount} />
        <AccountPurchases id={account.id} />
        <Characters account={account} /></>
      : <Accounts open={setAccount} />)}
  </section>;
}
/** Tous les comptes, même sans personnage : email, rôle, connexion, personnages. */
function Accounts({ open }) {
  const d = useDispatch(), [q, setQ] = useState(''), [page, setPage] = useState(1), [res, setRes] = useState(null), [shared, setShared] = useState(false), ask = useLatest();
  useEffect(() => { const p = new URLSearchParams({ page: String(page), per: String(PER) }); if (q.trim()) p.set('q', q.trim()); if (shared) p.set('shared', '1');
    ask(api(`/admin/accounts?${p}`), setRes, e => d(Ad.msg(e.message))); }, [page, q, shared]);
  return <>
    <div className="filterrow"><Search value={q} onChange={v => { setQ(v); setPage(1); }} placeholder="E-mail ou pseudo…" /><label className="chk"><input type="checkbox" checked={shared} onChange={e => { setShared(e.target.checked); setPage(1); }} /> IP partagée avec un autre compte</label><small>{res ? `${res.total} compte(s)` : 'Chargement…'}</small></div>
    <div className="tablewrap"><table><thead><tr><th>E-mail</th><th>Rôle</th><th>Connexion</th><th>État</th><th>Personnages</th><th /></tr></thead><tbody>
      {res?.rows.map(a => <tr key={a.id} className={`clickable${a.shared_ip ? ' sharedip' : ''}`} onClick={() => open(a)}>
        <td><b>{a.email}</b></td><td>{ROLE_LABEL[a.role] ?? a.role}</td>
        <td>{[a.has_password && 'mot de passe', a.google && 'Google'].filter(Boolean).join(' + ') || '—'}</td>
        <td>{(m => <span className={`accpill ${m.key}`} title={m.detail}>{m.key === 'ok' ? 'vérifié' : m.key === 'pending' ? 'activation en attente' : 'non vérifié'}</span>)(mailState(a))}{a.shared_ip && <span className="accpill blocked" title="Au moins une IP de connexion est aussi utilisée par un autre compte">IP partagée</span>}{a.blocked_at && <span className="accpill blocked" title={`depuis le ${new Date(a.blocked_at).toLocaleString('fr-FR')}`}>bloqué</span>}</td>
        <td>{a.chars ? `${a.chars} · ${a.races.map(r => RACE_LABEL[r] ?? r).join(', ')}` : <small>aucun</small>}</td>
        <td className="accbtns"><button className="sm" title={`Écrire à ${a.email}`} onClick={e => { e.stopPropagation(); if (leave()) d(Ad.compose({ to: a.email })); }}><Mail size={13} /> Email</button> <button className="sm">Personnages</button></td></tr>)}</tbody></table></div>
    {res && !res.rows.length && <Empty>Aucun compte.</Empty>}
    {res && <Pager page={page} pages={res.pages} onPage={setPage} />}
  </>;
}
/** Personnages (tous, ou ceux d'un compte), par race, avec leur fiche éditable. */
function Characters({ account }) {
  const d = useDispatch();
  const [race, setRace] = useState(''), [q, setQ] = useState(''), [page, setPage] = useState(1), [res, setRes] = useState(null), [sel, setSel] = useState(null), ask = useLatest();
  const load = () => {
    const p = new URLSearchParams({ page: String(page), per: String(PER) });
    if (race) p.set('race', race); if (q.trim()) p.set('q', q.trim()); if (account) p.set('account', String(account.id));
    ask(api(`/admin/players?${p}`), setRes, e => d(Ad.msg(e.message)));
  };
  useEffect(() => { load(); }, [race, page, q, account?.id]);   // corps de bloc : l'effet ne retourne jamais la Promise du loader
  const total = res?.races.reduce((a, r) => a + r.n, 0) ?? 0;
  return <>
    {!account && <div className="tabs">
      <button className={race === '' ? 'on' : ''} onClick={() => { setRace(''); setPage(1); }}>Toutes races ({total})</button>
      {res?.races.map(r => <button key={r.race} className={race === r.race ? 'on' : ''} onClick={() => { setRace(r.race); setPage(1); }}>{RACE_LABEL[r.race] ?? r.race} ({r.n})</button>)}
    </div>}
    {sel && <PlayerSheet key={sel} id={sel} close={() => setSel(null)} onSaved={load} />}
    {!account && <div className="filterrow"><Search value={q} onChange={v => { setQ(v); setPage(1); }} placeholder="Pseudo ou e-mail…" /><small>{res ? `${res.total} joueur(s)` : 'Chargement…'}</small></div>}
    <div className="tablewrap"><table><thead><tr><th>Pseudo</th><th>Race</th><th>Rang</th><th>Position</th><th>XP</th><th>Or</th><th /></tr></thead><tbody>
      {res?.rows.map(r => <tr key={r.id} className={sel === r.id ? 'sel' : ''}>
        <td><b>{r.pseudo}</b>{r.blocked && <span className="badge-blocked">bloqué</span>}<br /><small>{r.email}</small></td>
        <td>{RACE_LABEL[r.race] ?? r.race}</td>
        <td>{r.rank_name ?? '—'}{r.current_rank != null && <small> · palier {r.current_rank}</small>}</td>
        <td>{posLabel(r)}</td><td>{r.xp}</td><td>{r.gold}</td>
        <td><button className="sm" onClick={() => leave('player') && setSel(sel === r.id ? null : r.id)}>{sel === r.id ? 'Fermer' : 'Éditer'}</button></td>
      </tr>)}</tbody></table></div>
    {res && !res.rows.length && <Empty>{account ? 'Ce compte n’a aucun personnage.' : 'Aucun joueur.'}</Empty>}
    {res && <Pager page={page} pages={res.pages} onPage={setPage} />}
  </>;
}

/** Une invocation du joueur : caractéristiques (valeurs absolues), sorts individuels (ajout / retrait ; ceux du type en lecture), équipement du type. */
function SummonEditor({ owner, s, spells, run, reload }) {
  const [f, setF] = useState(s), [ns, setNs] = useState(''), [mode, setMode] = useState('active'), diff = summonDiff(s, f), base = `/admin/players/${owner}/summons/${s.id}`;
  const mine = useRef({}); useEffect(() => { mine.current = diff; });   // relecture (sort ajouté…) : la saisie en cours est gardée
  useEffect(() => { setF({ ...s, ...mine.current }); }, [s]);   // corps de bloc
  useSave(`invocation « ${s.name} »`, { dirty: Object.keys(diff).length > 0, scope: 'player/onglet', group: 'player', reset: () => setF(s), after: reload, send: async () => { await api(base, diff, 'PUT'); mine.current = {}; } });
  return <div className="apanel">
    <div className="headrow"><h4>{s.name}</h4><small>{s.type_name ?? 'sans type'} · {s.reserve ? 'en réserve' : posLabel(s)}</small></div>
    <div className="form"><div className="fcell"><small>Nom</small><input value={f.name ?? ''} maxLength={40} onChange={e => setF({ ...f, name: e.target.value })} /></div>
      {SUMMON_FIELDS.map(([k, l]) => <div key={k} className="fcell"><small>{l}</small><input type="number" min="0" value={f[k] ?? ''} onChange={e => setF({ ...f, [k]: e.target.value })} /></div>)}</div>
    <h4>Sorts</h4>
    <div className="row add"><Pick options={spells} value={ns} onPick={setNs} labelOf={o => o.name} placeholder="— Sort individuel —" />
      <select value={mode} onChange={e => setMode(e.target.value)}><option value="active">Actif (à lancer)</option><option value="passive">Passif (en continu)</option></select>
      <button className="sm" onClick={run(() => { if (!ns) throw new Error('Choisir un sort'); return api(`${base}/spells`, { spellId: Number(ns), mode }, 'POST'); }, 'Sort ajouté')}><Plus size={14} /> Ajouter</button></div>
    {s.spells.length ? <div className="chips">{s.spells.map(x => <span key={`${x.own}${x.spell_id}`} className={`chip${x.own ? ' on' : ''}`} title={x.own ? 'Sort individuel' : 'Sort du type (modifiable dans Monstres)'}>
      {x.name}<small> · {x.mode === 'passive' ? 'passif' : 'actif'}{x.own ? '' : ' · du type'}</small>
      {x.own && <button className="x-in" title="Retirer" onClick={run(() => api(`${base}/spells/${x.spell_id}`, undefined, 'DELETE'), 'Sort retiré')}>×</button>}</span>)}</div> : <Empty>Aucun sort.</Empty>}
    <h4>Équipement</h4>
    {s.equips.length ? <div className="chips">{s.equips.map(e => <span key={e.slot} className="chip">{e.name}<small> · {e.slot}</small></span>)}</div> : <Empty>Aucun équipement.</Empty>}
    {s.equips.length > 0 && <small className="hint">Équipement du type (modifiable dans Monstres) : commun à toutes ses invocations.</small>}
  </div>;
}
const TABS = [['stats', 'Caractéristiques'], ['items', 'Objets'], ['wealth', 'Ressources & or'], ['spells', 'Sorts'], ['buildings', 'Structures'], ['divine', 'Objets divins'], ['summons', 'Invocations'], ['buys', 'Achats']];
/** Fiche d'un joueur : onglets d'édition. */
function PlayerSheet({ id, close, onSaved }) {
  const d = useDispatch(), [p, setP] = useState(null), [tab, setTab] = useState('stats'), [form, setForm] = useState({}), [cat, setCat] = useState(null), [free, setFree] = useState([]);
  const [ni, setNi] = useState({ itemId: '', qty: 1, place: 'bag' }), [ns, setNs] = useState(''), [nd, setNd] = useState(''), [tp, setTp] = useState({ map: '', x: '', y: '' });
  const mine = useRef({});   // champs modifiés non enregistrés : gardés quand la fiche est relue (objet ajouté, téléportation…)
  const load = () => api(`/admin/players/${id}`).then(v => { setP(v); setForm({ ...v.character, ...mine.current }); setTp({ map: v.character.map_id ?? 1, x: v.character.x ?? 0, y: v.character.y ?? 0 }); }).catch(e => d(Ad.msg(e.message)));
  useEffect(() => { load(); }, [id]);   // corps de bloc
  useEffect(() => { api('/admin/catalog').then(setCat).catch(() => {}); }, []);
  useEffect(() => { if (tab === 'divine') api('/admin/content/divine').then(r => setFree(r.filter(x => x.holder === 'libre'))).catch(() => {}); }, [tab, p]);
  const run = (f, ok) => async () => { try { await f(); if (ok) d(Ad.ok(ok)); load(); onSaved(); } catch (e) { d(Ad.msg(e.message)); } };
  const ch = p?.character, diff = p ? statDiff(ch, form) : {}, reload = () => { onSaved(); return load(); };
  useEffect(() => { mine.current = diff; });
  useSave(`caractéristiques de ${ch?.pseudo}`, { on: !!p, dirty: Object.keys(diff).length > 0, scope: 'player', group: 'player', reset: () => setForm({ ...ch }), after: reload, send: async () => { await api(`/admin/players/${id}`, diff, 'PUT'); mine.current = {}; } });
  if (!p) return <div className="editor apanel"><Empty>Chargement…</Empty></div>;
  const teleport = run(() => api(`/admin/players/${id}/teleport`, { map: +tp.map, x: +tp.x, y: +tp.y }, 'POST'), 'Joueur déplacé');
  const block = run(() => api(`/admin/players/${id}/block`, { blocked: !ch.blocked }, 'POST'), ch.blocked ? 'Joueur débloqué' : 'Joueur bloqué');
  const grant = (kind, refId, ok) => run(() => { if (!refId) throw new Error('Choisir un élément'); return api(`/admin/players/${id}/grant`, { kind, refId: Number(refId) }, 'POST'); }, ok);
  const delWith = (what, url, ok) => async () => { if (!confirmDel(what)) return; await run(() => api(url, undefined, 'DELETE'), ok)(); };
  return <div className="editor apanel sheet">
    <div className="headrow"><h3>{ch.pseudo}</h3><small>{RACE_LABEL[ch.race] ?? ch.race} · {ch.rank_name ?? 'sans rang'} · {posLabel(ch)} · {ch.email}</small><span className="grow" />
      <button className={`sm${ch.blocked ? '' : ' danger'}`} onClick={block}>{ch.blocked ? 'Débloquer' : 'Bloquer'}</button>
      <button className="sm ghost" onClick={() => leave('player') && close()}>Fermer</button></div>
    <SubTabs items={TABS.map(([k, l]) => [k, Array.isArray(p[k]) ? `${l} (${p[k].length})` : l])} value={tab} onChange={k => leave('player/onglet') && setTab(k)} />

    {tab === 'stats' && <>
      <div className="form">
        <div className="fcell"><small>Rang (palier)</small><select value={form.specialization_id ?? ''} onChange={e => setForm({ ...form, specialization_id: e.target.value })}>
          {p.ranks.map(r => <option key={r.id} value={r.id}>{r.current_rank} · {r.name}</option>)}</select></div>
        <small className="hint">Changer de rang ajoute (ou retire) l'écart des caractéristiques de base entre les deux paliers ; les points achetés sont gardés. Une valeur modifiée ici en même temps prime.</small>
      </div>
      {STAT_GROUPS.map(([g, fields]) => <div key={g}><h4>{g}</h4><div className="form">{fields.map(([k, l]) =>
        <div key={k} className="fcell"><small>{l}</small><input type="number" min="0" value={form[k] ?? ''} onChange={e => setForm({ ...form, [k]: e.target.value })} /></div>)}</div></div>)}
      <h4>Améliorations</h4>
      <div className="row wrap">{Object.entries(WORLDS).map(([w, n]) => { const has = (ch.map_worlds ?? []).includes(+w), next = has ? ch.map_worlds.filter(x => x !== +w) : [...(ch.map_worlds ?? []), +w];
        return <label key={w} className="check"><input type="checkbox" checked={has} onChange={run(() => api(`/admin/players/${id}`, { map_worlds: next }, 'PUT'), has ? `Carte des ressources retirée (${n})` : `Carte des ressources accordée (${n})`)} /> Carte des ressources — {n}</label>; })}</div>
      <h4>Position</h4>
      <div className="row"><select value={tp.map} onChange={e => setTp({ ...tp, map: e.target.value })}>{(cat?.maps ?? [{ id: 1 }, { id: 2 }, { id: 3 }]).map(m => <option key={m.id} value={m.id}>Monde {m.id}{m.name_file ? ` (${m.name_file})` : ''}</option>)}</select>
        <input type="number" className="nb" value={tp.x} onChange={e => setTp({ ...tp, x: e.target.value })} /><input type="number" className="nb" value={tp.y} onChange={e => setTp({ ...tp, y: e.target.value })} />
        <button className="sm" onClick={teleport}>Téléporter</button><small>(case libre la plus proche)</small></div>
    </>}

    {tab === 'items' && <>
      <div className="row add">
        <Pick options={cat?.items ?? []} value={ni.itemId} onPick={v => setNi({ ...ni, itemId: v })} labelOf={o => o.name} placeholder="— Objet —" />
        <input type="number" min="1" className="nb" value={ni.qty} onChange={e => setNi({ ...ni, qty: e.target.value })} />
        <select value={ni.place} onChange={e => setNi({ ...ni, place: e.target.value })}><option value="bag">Sac</option><option value="chest">Coffre-fort</option></select>
        <button className="sm" onClick={run(() => { if (!ni.itemId) throw new Error('Choisir un objet'); return api(`/admin/players/${id}/items`, { itemId: Number(ni.itemId), qty: Number(ni.qty) || 1, place: ni.place }, 'POST'); }, 'Objet ajouté')}><Plus size={14} /> Ajouter</button>
        <small>Coffre-fort : {p.items.filter(i => i.place === 'chest').length} / {ch.chest_size ?? '—'}</small>
      </div>
      {['equipped', 'bag', 'chest'].map(pl => { const list = p.items.filter(i => i.place === pl); return <div key={pl}><h4>{PLACE_LABEL[pl]} ({list.length})</h4>
        {list.length ? <div className="tablewrap"><table><thead><tr><th>Objet</th><th>Type</th><th>Emplacement</th><th>Qté</th><th /></tr></thead><tbody>
          {list.map((i, n) => <tr key={`${pl}${i.item_id}-${n}`}><td><b>{i.name}</b> <small>{i.rarity}</small></td><td>{i.slot ?? '—'}</td><td>{i.equipped_slot ?? '—'}</td><td>{i.qty}</td>
            <td><button className="sm danger" title="Retirer" onClick={delWith(`« ${i.name} » (${PLACE_LABEL[pl]})`, `/admin/players/${id}/items/${i.item_id}?place=${pl}`, 'Objet retiré')}><Trash2 size={13} /></button></td></tr>)}
        </tbody></table></div> : <Empty>Vide.</Empty>}</div>; })}
    </>}

    {tab === 'wealth' && <PlayerWealth p={p} cat={cat} run={run} reload={reload} del={delWith} />}

    {tab === 'spells' && <>
      <div className="row add"><Pick options={cat?.spells ?? []} value={ns} onPick={setNs} labelOf={o => o.name} placeholder="— Sort —" />
        <button className="sm" onClick={grant('spell', ns, 'Sort ajouté')}><Plus size={14} /> Ajouter</button></div>
      {p.spells.length ? <div className="chips">{p.spells.map(s => <span key={s.spell_id} className="chip on">{s.name}{s.kind && <small> · {s.kind}</small>}
        <button className="x-in" title="Retirer" onClick={delWith(`le sort « ${s.name} »`, `/admin/players/${id}/spells/${s.spell_id}`, 'Sort retiré')}>×</button></span>)}</div> : <Empty>Aucun sort.</Empty>}
    </>}


    {tab === 'buildings' && (p.buildings.length ? <div className="tablewrap"><table><thead><tr><th>Structure</th><th>Type</th><th>Structure</th><th>Position</th><th /></tr></thead><tbody>
      {p.buildings.map(b => <tr key={b.id}><td><b>{b.name}</b> <small>n°{b.id}</small></td><td>{b.kind}</td><td>{b.structure}</td><td>{posLabel(b)}</td>
        <td><button className="sm danger" title="Détruire" onClick={delWith(`la structure « ${b.name} »`, `/admin/players/${id}/buildings/${b.id}`, 'Structure supprimée')}><Trash2 size={13} /></button></td></tr>)}
    </tbody></table></div> : <Empty>Aucune structure.</Empty>)}

    {tab === 'buys' && <><p className="note">Achats du compte {ch.email}, communs à tous ses personnages.</p><AccountPurchases id={ch.account_id} /></>}
    {tab === 'summons' && (p.summons.length ? p.summons.map(s => <SummonEditor key={s.id} owner={id} s={s} spells={cat?.spells ?? []} run={run} reload={reload} />) : <Empty>Aucune invocation.</Empty>)}

    {tab === 'divine' && <>
      <div className="row add"><Pick options={free} value={nd} onPick={setNd} labelOf={o => `${o.item_name ?? o.kind} · n°${o.id}${o.guardian ? ` (gardé par ${o.guardian})` : ''}`} placeholder="— Exemplaire libre —" />
        <button className="sm" onClick={grant('divine', nd, 'Objet divin attribué')}><Plus size={14} /> Attribuer</button></div>
      {p.divine.length ? <div className="tablewrap"><table><thead><tr><th>Objet</th><th>Famille</th><th>Exemplaire</th><th /></tr></thead><tbody>
        {p.divine.map(x => <tr key={x.id}><td><b>{x.name ?? x.kind}</b></td><td>{x.kind}</td><td>n°{x.id}</td>
          <td><button className="sm" onClick={run(() => api(`/admin/players/${id}/divine/${x.id}/release`, undefined, 'POST'), 'Exemplaire libéré')}>Libérer</button></td></tr>)}
      </tbody></table></div> : <Empty>Aucun objet divin.</Empty>}
    </>}
  </div>;
}
