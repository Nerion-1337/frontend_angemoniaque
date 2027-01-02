// Admin « Joueurs » › Achats (back card shop-payments, migration 9M) : liste de tous les achats et cadeaux, et gestion de ce que possède un compte —
// avatars, apparences, blasons de ses guildes, places de personnage, places de sac et de coffre. Ajouter = offrir ; retirer ne rembourse pas.
import { useLatest } from '../lib/latest.js'; import { useEffect, useState } from 'react'; import { useDispatch } from 'react-redux'; import { Gift, CreditCard, Trash2, Plus, Check } from 'lucide-react';
import { Ad } from '../store/admin.js'; import { api } from '../lib/api.js'; import { Empty, Search } from './ui.jsx'; import Pager from '../components/Pager.jsx'; import { Swatch } from './HeroLook.jsx'; import { lookFor } from '../lib/heroLooks.js';
import { money, PAY_STATUS } from '../lib/shop.js'; import { KIND_ONE, PURCHASE_KINDS, giftable, keptText, sourceOf, storageRows } from './purchases.js';
const day = d => (d ? new Date(d).toLocaleString('fr-FR', { day: '2-digit', month: '2-digit', year: '2-digit', hour: '2-digit', minute: '2-digit' }) : '—');
const Thumb = ({ x, race }) => (x.image ? <img className="pu-img" alt="" loading="lazy" src={x.image} /> : x.model ? <Swatch look={lookFor(x.model, race ?? x.race)} /> : <span className="pu-img none" />);
/** Tous les joueurs : qui a acheté ou reçu quoi ; un email ouvre son compte. */
export function AllPurchases({ openAccount }) {
  const d = useDispatch(), [q, setQ] = useState(''), [kind, setKind] = useState(''), [page, setPage] = useState(1), [res, setRes] = useState(null);
  useEffect(() => { const p = new URLSearchParams({ page: String(page) }); if (kind) p.set('kind', kind); if (q.trim()) p.set('q', q.trim()); let on = true;
    api(`/admin/purchases?${p}`).then(r => on && setRes(r)).catch(e => d(Ad.msg(e.message))); return () => { on = false; }; }, [q, kind, page]);
  return <>
    <div className="tabs">{PURCHASE_KINDS.map(([k, l]) => <button key={k} className={kind === k ? 'on' : ''} onClick={() => { setKind(k); setPage(1); }}>{l}</button>)}</div>
    <div className="filterrow"><Search value={q} onChange={v => { setQ(v); setPage(1); }} placeholder="E-mail, pseudo, guilde ou article…" /><small>{res ? `${res.total} ligne(s) · ${money(res.cents) === 'Gratuit' ? '0 €' : money(res.cents)} encaissés` : 'Chargement…'}</small></div>
    <div className="tablewrap"><table><thead><tr><th>Date</th><th>Joueur</th><th colSpan={2}>Article</th><th>Pour</th><th>Montant</th></tr></thead><tbody>
      {res?.rows.map((r, i) => <tr key={`${r.payment_id ?? 'g'}${r.cosmetic_id}${i}`} className={r.held ? '' : 'pu-gone'}><td>{day(r.at)}</td>
        <td>{r.email ? <button type="button" className="sm linkish" title="Gérer ses achats" onClick={() => openAccount(r.email)}>{r.email}</button> : <small>{r.guild ? 'guilde' : 'compte supprimé'}</small>}</td>
        <td><Thumb x={r} /></td><td><b>{r.label}</b><br /><small>{KIND_ONE[r.cos_kind ?? r.kind] ?? r.kind}{r.held ? '' : ' · n’est plus possédé'}</small></td>
        <td>{r.guild ?? r.pseudo ?? '—'}</td><td>{r.src === 'gift' ? <span className="accpill ok"><Gift size={12} />offert</span> : money(r.amount_cents, r.currency)}</td></tr>)}</tbody></table></div>
    {res && !res.rows.length && <Empty>Aucun achat.</Empty>}{res && <Pager page={page} pages={res.pages} onPage={setPage} />}
  </>;
}
function Card({ x, sub, onDel }) {
  const s = sourceOf(x);
  return <div className="pu-card"><Thumb x={x} /><div><b>{x.name}</b><small>{KIND_ONE[x.kind]}{sub ? ` · ${sub}` : ''}</small>
    <small title={day(x.acquired_at)}>{s.gift ? <Gift size={11} /> : <CreditCard size={11} />} {s.text}</small></div>
    <button type="button" className="sm danger" title={`Retirer « ${x.name} »`} aria-label={`Retirer ${x.name}`} onClick={onDel}><Trash2 size={13} /></button></div>;
}
/** Choix d'articles à offrir : genre, recherche, plusieurs à la fois. */
function GiftPicker({ data, give }) {
  const d = useDispatch(), [shop, setShop] = useState(null), [kind, setKind] = useState('avatar'), [q, setQ] = useState(''), [ids, setIds] = useState([]), guilds = [...new Map(data.characters.filter(c => c.guild_id).map(c => [c.guild_id, c.guild])).entries()], [guild, setGuild] = useState(null);
  useEffect(() => { api('/admin/shop').then(r => setShop(r.cosmetics)).catch(e => d(Ad.msg(e.message))); }, []);
  if (!shop) return <Empty>Chargement des articles…</Empty>;
  const list = giftable(shop, data, kind, q, guild), set = k => { setKind(k); setIds([]); };
  return <div className="pu-gift">
    <div className="seg2">{['avatar', 'look', 'crest'].map(k => <button key={k} type="button" className={`chip${kind === k ? ' on' : ''}`} onClick={() => set(k)}>{KIND_ONE[k]}s</button>)}
      {kind === 'crest' && <select aria-label="Destinataire du blason" value={guild ?? ''} onChange={e => { setGuild(Number(e.target.value) || null); setIds([]); }}><option value="">Au joueur (même sans guilde)</option>{guilds.map(([id, n]) => <option key={id} value={id}>À la guilde {n}</option>)}</select>}
      <Search value={q} onChange={setQ} placeholder="Nom de l’article…" /></div>
    {list.length ? <div className="pu-grid">{list.map(x => <button key={x.id} type="button" className={`pu-pick${ids.includes(x.id) ? ' on' : ''}`} aria-pressed={ids.includes(x.id)} onClick={() => setIds(ids.includes(x.id) ? ids.filter(i => i !== x.id) : [...ids, x.id])}>
      <Thumb x={x} /><span>{x.name}</span><small>{money(x.price_cents)}</small>{ids.includes(x.id) && <Check size={14} />}</button>)}</div> : <Empty>Aucun article à offrir ici.</Empty>}
    {kind === 'crest' && !guild && <small className="note">Le blason reste au joueur : il pourra le mettre à sa guilde, actuelle ou future, s’il a le droit de choisir le blason.</small>}
    <div className="actions"><button type="button" className="primary" disabled={!ids.length} onClick={() => give(ids, kind === 'crest' && guild ? guild : undefined).then(ok => ok && setIds([]))}><Gift size={14} /> Offrir {ids.length || ''}</button></div>
  </div>;
}
/** Achats d'un compte (fiche du compte et fiche d'un personnage). */
export default function AccountPurchases({ id }) {
  const d = useDispatch(), [p, setP] = useState(null), [add, setAdd] = useState(false), [extra, setExtra] = useState(''), [st, setSt] = useState({});
  const ask = useLatest(), load = () => ask(api(`/admin/accounts/${id}/purchases`), r => { setP(r); setExtra(String(r.account.extra_slots)); setSt({}); }, e => d(Ad.msg(e.message)));
  useEffect(() => { setP(null); load(); }, [id]);   // corps de bloc
  if (!p) return <small>Chargement des achats…</small>;
  const run = async (f, ok) => { try { const r = await f(); d(Ad.ok(typeof ok === 'function' ? ok(r) : ok)); await load(); return true; } catch (e) { d(Ad.msg(e.message)); return false; } };
  const del = (x, guild) => () => window.confirm(`Retirer « ${x.name} » ${guild ? `à la guilde ${x.guild}` : 'à ce joueur'} ?${x.payment ? ' Il l’a payé : aucun remboursement n’est fait ici, seulement chez Stripe.' : ''}`)
    && run(() => api(`/admin/accounts/${id}/cosmetics/${x.id}${guild ? `?guild=${x.guild_id}` : ''}`, undefined, 'DELETE'), 'Article retiré');
  const give = (ids, guildId) => run(() => api(`/admin/accounts/${id}/cosmetics`, { ids, guildId }), r => `${r.n} article(s) offert(s)`);
  return <div className="purchases">
    <div className="headrow"><h4>Articles <small>{p.owned.length + p.crests.length}</small></h4><button type="button" className="sm" onClick={() => setAdd(!add)}><Plus size={13} /> {add ? 'Fermer' : 'Offrir un article'}</button></div>
    {add && <GiftPicker data={p} give={give} />}
    {p.owned.length + p.crests.length ? <div className="pu-cards">{p.owned.map(x => <Card key={x.id} x={x} sub={x.used_by.length ? `porté par ${x.used_by.join(', ')}` : ''} onDel={del(x)} />)}
      {p.crests.map(x => <Card key={`${x.guild_id}-${x.id}`} x={x} sub={`guilde ${x.guild}${x.used ? ' (affiché)' : ''}`} onDel={del(x, true)} />)}</div> : <Empty>Aucun article acheté ni offert.</Empty>}
    <h4>Places</h4>
    <div className="tablewrap"><table><thead><tr><th>Places</th><th>Pour</th><th>Places payées</th><th>Achats comptés</th><th /></tr></thead><tbody>
      <tr><td>Personnages</td><td>Compte · {p.slots.count} personnage(s){p.slots.limit != null ? ` sur ${p.slots.limit}` : ', sans limite'}</td><td><input className="xs" type="number" min="0" aria-label="Places de personnage" value={extra} onChange={e => setExtra(e.target.value)} /></td><td>—</td>
        <td><button type="button" className="sm" disabled={extra === '' || Number(extra) === p.account.extra_slots} onClick={() => run(() => api(`/admin/accounts/${id}/slots`, { extra: Number(extra) }, 'PUT'), 'Places de personnage enregistrées')}>Appliquer</button></td></tr>
      {storageRows(p.storage).map(r => { const k = `${r.id}/${r.kind}`, v = st[k] ?? { slots: r.slots, buys: r.buys }, u = o => setSt({ ...st, [k]: { ...v, ...o } });
        return <tr key={k}><td>{r.label}</td><td>{r.pseudo}</td><td><input className="xs" type="number" min="0" aria-label={`${r.label}, places de ${r.pseudo}`} value={v.slots} onChange={e => u({ slots: e.target.value })} /></td>
          <td><input className="xs" type="number" min="0" aria-label={`${r.label}, achats de ${r.pseudo}`} title={`Maximum de l’offre : ${r.max}`} value={v.buys} onChange={e => u({ buys: e.target.value })} /></td>
          <td><button type="button" className="sm" disabled={v.slots === '' || v.buys === '' || (Number(v.slots) === r.slots && Number(v.buys) === r.buys)} onClick={() => run(() => api(`/admin/players/${r.id}/storage`, { kind: r.kind, slots: Number(v.slots), buys: Number(v.buys) }, 'PUT'), 'Places enregistrées')}>Appliquer</button></td></tr>; })}
    </tbody></table></div>
    {keptText(p.account.kept_storage) && <small className="note">Places gardées d’un personnage supprimé : {keptText(p.account.kept_storage)}. Elles iront au prochain personnage créé, ou à celui où le joueur les récupère.</small>}
    <h4>Paiements <small>{p.payments.length}</small></h4>
    {p.payments.length ? <div className="tablewrap"><table><thead><tr><th>#</th><th>Date</th><th>Article</th><th>Montant</th><th>État</th></tr></thead><tbody>{p.payments.map(x => <tr key={x.id} className={`pay-${x.status}`}><td>{x.id}</td><td>{day(x.paid_at ?? x.created_at)}</td><td>{x.label}</td><td>{money(x.amount_cents, x.currency)}</td><td>{PAY_STATUS[x.status] ?? x.status}</td></tr>)}</tbody></table></div> : <Empty>Aucun paiement.</Empty>}
  </div>;
}
