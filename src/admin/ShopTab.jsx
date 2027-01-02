// Admin « Boutique » (migration 71) : état de Stripe, avatars / blasons / apparences 3D vendus par race et leur prix,
// places de personnage par palier et plafond absolu, places payantes du sac et des coffres (migration 97), derniers paiements. Les clés Stripe ne sont jamais renvoyées par le serveur.
import { useEffect, useState } from 'react'; import { useDispatch } from 'react-redux'; import { Plus, Trash2, CheckCircle2, AlertTriangle, Copy } from 'lucide-react';
import { Ad } from '../store/admin.js'; import { api } from '../lib/api.js'; import { Empty, confirmDel } from './ui.jsx';
import { money, toCents, PAY_STATUS, KIND_LABEL } from '../lib/shop.js'; import { lookFor } from '../lib/heroLooks.js'; import HeroLookPick, { Swatch } from './HeroLook.jsx'; import { useDraft, useSave, leave } from './saveHook.js'; import { usePicks } from './picks.jsx'; import { BulkBox, BulkAll } from './bulk.jsx'; import ShopPrices from './ShopPrices.jsx'; import { byPrice, animatedImage } from '../lib/shop.js';
const TABS = [['avatar', 'Avatars'], ['crest', 'Blasons'], ['look', 'Apparences 3D'], ['slots', 'Places de personnage'], ['storage', 'Sac et coffres'], ['payments', 'Paiements']];
const EVENTS = ['checkout.session.completed', 'checkout.session.async_payment_succeeded', 'checkout.session.async_payment_failed', 'checkout.session.expired'];
/** Image importée → carré 256 px WebP (data URL) ; GIF ou WebP animé gardé tel quel (le redessiner perdrait l'animation). */
const asIs = file => new Promise((ok, ko) => { const r = new FileReader(); r.onerror = () => ko(new Error('Image illisible')); r.onload = () => ok(r.result); r.readAsDataURL(file); });
export const squareImage = async file => {
  if (animatedImage(new Uint8Array(await file.slice(0, 64).arrayBuffer()))) { if (file.size > 300_000) throw new Error('Image animée trop lourde (300 Ko au plus)'); return asIs(file); }
  return still(file); };
const still = file => new Promise((ok, ko) => { const img = new Image(); img.onerror = () => ko(new Error('Image illisible'));
  img.onload = () => { const c = document.createElement('canvas'), n = 256, k = Math.max(n / img.width, n / img.height), w = img.width * k, h = img.height * k; c.width = c.height = n;
    c.getContext('2d').drawImage(img, (n - w) / 2, (n - h) / 2, w, h); ok(c.toDataURL('image/webp', 0.9)); }; img.src = URL.createObjectURL(file); });
const draftOf = (kind, c) => ({ id: c?.id ?? null, kind, race: c?.race ?? '', name: c?.name ?? '', image: c?.image ?? null, model: c?.model ?? null, price: c ? String(c.price_cents / 100).replace('.', ',') : '1,99', active: c?.active ?? true, sort_order: c?.sort_order ?? 0, spec: c?.specialization_id ?? '' });
function Status({ s }) {
  const d = useDispatch(), ok = s.stripe.ready;
  return <div className={`apanel shop-status${ok ? '' : ' warn'}`}>
    <b>{ok ? <><CheckCircle2 size={15} /> Stripe configuré{s.stripe.test ? ' · mode TEST' : ' · mode RÉEL'}</> : <><AlertTriangle size={15} /> Stripe non configuré : achats désactivés</>}</b>
    <small>Variables d'environnement du back : ID_STRIPE {s.stripe.publishable ? '✓' : '✗'} · KEY_STRIPE {s.stripe.secret ? '✓' : '✗'} · STRIPE_ENDPOINT_SECRET {s.stripe.webhookSecret ? '✓' : '✗'}</small>
    <small>Webhook à déclarer chez Stripe (Développeurs › Webhooks) : <code>{s.webhookUrl}</code> <button type="button" className="sm ghost" title="Copier" onClick={() => navigator.clipboard?.writeText(s.webhookUrl).then(() => d(Ad.ok('Adresse copiée')))}><Copy size={12} /></button></small>
    <small>Événements : {EVENTS.join(', ')}. Un achat n'est accordé qu'à réception de l'événement signé (jamais au simple retour du joueur).</small>
  </div>;
}
function Cosmetics({ kind, data, races, reload }) {
  const d = useDispatch(), dr = useDraft(null), f = dr.v, setF = dr.set, [race, setRace] = useState('all');
  const raceName = k => (k ? races.find(r => r.key === k)?.name ?? k : 'Toutes les races');
  const mine = data.cosmetics.filter(c => c.kind === kind), list = mine.filter(c => race === 'all' || (c.race ?? '') === race).sort(byPrice), p = usePicks(mine, list);
  const u = (k, v) => setF({ ...f, [k]: v }), ranksOf = k => races.find(r => r.key === k)?.ranks ?? [];
  const open = x => { if (leave('shop')) { dr.load(x); p.clear(); } };
  const pickOne = f => () => { if (!dr.v?.id) f(); else if (leave('shop/item')) { dr.load(null); f(); } };   // fiche ouverte OU sélection : jamais deux prix en cours pour un article
  const b = { ...p, toggle: id => pickOne(() => p.toggle(id))(), toggleAll: pickOne(p.toggleAll) };
  const bodyOf = () => ({ race: f.race || null, name: f.name.trim(), price_cents: toCents(f.price), active: f.active, sort_order: Number(f.sort_order) || 0, specialization_id: Number(f.spec) || null, ...(kind === 'look' ? { model: f.model } : f.image?.startsWith('data:') ? { image: f.image } : {}) });   // image non changée = son adresse : pas renvoyée
  const wrong = () => (toCents(f.price) == null ? 'prix invalide' : !f.name.trim() ? 'donnez un nom' : (kind === 'look' ? !f.model : !f.image) ? 'choisissez l’image ou l’apparence' : null);
  const create = async () => { if (wrong()) return d(Ad.msg(wrong())); try { await api('/admin/shop/cosmetics', { kind, ...bodyOf() }, 'POST'); d(Ad.ok('Article créé')); dr.load(null); reload(); } catch (e) { d(Ad.msg(e.message)); } };
  useSave(`article « ${f?.name} »`, { on: !!f?.id, dirty: dr.dirty, reset: dr.reset, scope: 'shop/item', check: wrong, after: () => { dr.load(null); return reload(); }, send: async () => { await api(`/admin/shop/cosmetics/${f.id}`, bodyOf(), 'PUT'); dr.keep(); } });
  const del = async () => { if (!confirmDel(`« ${f.name} » (ses acquéreurs le perdent ; « inactif » le retire seulement de la vente)`)) return;
    try { await api(`/admin/shop/cosmetics/${f.id}`, undefined, 'DELETE'); d(Ad.ok('Article supprimé')); dr.load(null); reload(); } catch (e) { d(Ad.msg(e.message)); } };
  const pick = async e => { const file = e.target.files?.[0]; if (!file) return; try { u('image', await squareImage(file)); } catch (er) { d(Ad.msg(er.message)); } };
  return <div className="shop-admin">
    <div className="seg2"><button type="button" className={`chip${race === 'all' ? ' on' : ''}`} onClick={() => setRace('all')}>Tout</button>
      <button type="button" className={`chip${race === '' ? ' on' : ''}`} onClick={() => setRace('')}>Toutes les races</button>
      {races.map(r => <button key={r.key} type="button" className={`chip${race === r.key ? ' on' : ''}`} onClick={() => setRace(r.key)}>{r.name}</button>)}
      <span className="grow" /><button type="button" className="sm" onClick={() => open({ ...draftOf(kind), race: race === 'all' ? '' : race })}><Plus size={14} /> Ajouter</button></div>
    {!list.length && <Empty>Aucun article {KIND_LABEL[kind].toLowerCase()} ici.</Empty>}
    {list.length > 0 && <label className="bulkall"><BulkAll b={b} /> Tout sélectionner ({list.length} affiché{list.length > 1 ? 's' : ''}) pour changer le prix</label>}
    <ShopPrices p={p} currency={data.settings.currency} reload={reload} />
    <div className="shop-grid">{list.map(c => <div key={c.id} className={`shop-pick${p.has(c.id) ? ' on' : ''}`}><BulkBox b={b} id={c.id} label={c.name} /><button type="button" className={`shop-card${c.active ? '' : ' off'}${f?.id === c.id ? ' on' : ''}`} onClick={() => open(draftOf(kind, c))}>
      {c.animated && <em className="shop-anim">Animé</em>}{c.image ? <img alt="" loading="lazy" decoding="async" src={c.image} /> : <Swatch look={lookFor(c.model, c.race)} />}<b>{c.name}</b>
      <small>{money(c.price_cents, data.settings.currency)} · {raceName(c.race)}{c.specialization_id ? ` · ${ranksOf(c.race).find(s => s.id === c.specialization_id)?.name ?? 'rang'}` : ''}</small><small>{c.active ? `${c.sold} acquis` : 'Inactif'}</small></button></div>)}</div>
    {f && <div className="editor apanel"><h3>{f.id ? `Modifier « ${f.name} »` : `Nouvel article — ${KIND_LABEL[kind]}`}</h3>
      <div className="form">
        <div className="cell"><small>Nom</small><input maxLength={60} value={f.name} onChange={e => u('name', e.target.value)} /></div>
        <div className="cell"><small>Race</small><select value={f.race} onChange={e => setF({ ...f, race: e.target.value, spec: '' })}><option value="">Toutes les races</option>{races.map(r => <option key={r.key} value={r.key}>{r.name}</option>)}</select></div>
        {kind !== 'crest' && f.race && <div className="cell"><small>Réservé au rang</small><select value={f.spec} onChange={e => u('spec', e.target.value)}><option value="">Tous les rangs</option>{ranksOf(f.race).map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</select></div>}
        <div className="cell"><small>Prix ({data.settings.currency.toUpperCase()} ; 0 = gratuit)</small><input inputMode="decimal" value={f.price} onChange={e => u('price', e.target.value)} /></div>
        <div className="cell"><small>Ordre d'affichage</small><input type="number" value={f.sort_order} onChange={e => u('sort_order', e.target.value)} /></div>
        <label className="sm check"><input type="checkbox" checked={f.active} onChange={e => u('active', e.target.checked)} /> En vente</label>
      </div>
      {kind === 'look' ? <HeroLookPick value={f.model} set={v => u('model', v)} race={f.race || 'human'} autoLabel="Aucune (choisir)" />
        : <div className="row shop-img">{f.image ? <img alt="" src={f.image} width="128" height="128" /> : <span className="shop-def">Aucune image</span>}
          <label className="sm btnlike">{f.image ? 'Remplacer l’image' : 'Importer une image'}<input type="file" accept="image/png,image/jpeg,image/webp,image/gif" hidden onChange={pick} /></label>
          <small className="note">Recadrée en carré 256 px. GIF et WebP animés gardés tels quels (carrés, 300 Ko au plus).</small></div>}
      <div className="actions">{f.id && <button type="button" className="danger" onClick={del}><Trash2 size={13} /> Supprimer</button>}<span className="grow" />
        <button type="button" className="ghost" onClick={() => leave('shop') && dr.load(null)}>{f.id ? 'Fermer' : 'Annuler'}</button>
        {!f.id && <button type="button" className="primary" disabled={!f.name.trim() || (kind === 'look' ? !f.model : !f.image)} onClick={create}>Créer</button>}</div>
    </div>}
  </div>;
}
function Slots({ data, reload }) {
  const dr = useDraft(() => ({ max: data.settings.max_characters ?? '', cur: data.settings.currency, tiers: data.tiers.map(t => ({ slot: t.slot, price: String(t.price_cents / 100).replace('.', ',') })) }));
  const { max, cur, tiers } = dr.v, put = k => v => dr.set({ ...dr.v, [k]: v }), setMax = put('max'), setCur = put('cur'), setTiers = put('tiers');
  const t = tiers.map(x => ({ slot: Number(x.slot), price_cents: toCents(x.price) }));
  useSave('places de personnage', { dirty: dr.dirty, reset: dr.reset, group: 'shop', scope: 'shop', after: reload, check: () => (t.some(x => !x.slot || !x.price_cents) ? 'chaque palier demande un numéro et un prix supérieur à 0' : null),
    send: async () => { await api('/admin/shop/slots', { maxCharacters: max === '' ? null : Number(max), currency: cur.trim().toLowerCase(), tiers: t }, 'PUT'); dr.keep(); } });
  return <div className="apanel shop-slots">
    <p className="note">Au-delà de la limite de personnages de la race (Races & rangs), le joueur peut acheter des places, une par une. Palier n = prix de la n-ième place achetée ;
      sans palier pour n, le dernier palier défini avant n s'applique. Aucun palier = rien à vendre.</p>
    <div className="form"><div className="cell"><small>Plafond absolu par compte, achats compris (vide = aucun)</small><input type="number" min="0" value={max} onChange={e => setMax(e.target.value)} /></div>
      <div className="cell"><small>Devise (code ISO)</small><input maxLength={3} value={cur} onChange={e => setCur(e.target.value)} /></div></div>
    <h4>Prix par palier</h4>
    {tiers.map((t, i) => <div key={i} className="row"><label className="sm">Place n°<input type="number" min="1" className="xs" value={t.slot} onChange={e => setTiers(tiers.map((x, j) => (j === i ? { ...x, slot: e.target.value } : x)))} /></label>
      <label className="sm">Prix<input inputMode="decimal" className="xs" value={t.price} onChange={e => setTiers(tiers.map((x, j) => (j === i ? { ...x, price: e.target.value } : x)))} /></label>
      <button type="button" className="sm ghost" aria-label="Retirer" onClick={() => setTiers(tiers.filter((_, j) => j !== i))}><Trash2 size={13} /></button></div>)}
    <div className="actions"><button type="button" className="sm" onClick={() => setTiers([...tiers, { slot: (Math.max(0, ...tiers.map(x => Number(x.slot) || 0)) + 1), price: tiers.at(-1)?.price ?? '2,99' }])}><Plus size={14} /> Palier</button></div>
  </div>;
}
/** Places payantes (migration 97) : une offre par réserve. Les places payées s'ajoutent aux places gratuites (or, parchemin) et ne
 *  comptent pas dans les limites des capitales ; celles du coffre de guilde valent pour toute capitale de guilde, même reconstruite. */
const STORE = [['bag', 'Sac à dos', 'Places ajoutées au sac à dos du personnage.'],
  ['chest', 'Coffre des capitales de race', 'Places ajoutées au coffre de la capitale de race, en plus de la capacité maximale de la capitale.'],
  ['guild_chest', 'Coffre des capitales de guilde', 'Places ajoutées au coffre de guilde du personnage, valables dans toute capitale de guilde et conservées si elle est détruite puis reconstruite.']];
function StorageOffer({ kind, title, note, o, currency, reload }) {
  const dr = useDraft({ price: String((o?.price_cents ?? 199) / 100).replace('.', ','), slots: o?.slots ?? 5, max_buys: o?.max_buys ?? 4, active: o?.active ?? true }), f = dr.v, setF = dr.set;
  const u = (k, v) => setF({ ...f, [k]: v });
  useSave(title, { dirty: dr.dirty, reset: dr.reset, group: 'shop', scope: 'shop', after: reload, check: () => (toCents(f.price) ? null : 'prix supérieur à 0 requis'),
    send: async () => { await api(`/admin/shop/storage/${kind}`, { price_cents: toCents(f.price), slots: Number(f.slots), max_buys: Number(f.max_buys), active: f.active }, 'PUT'); dr.keep(); } });
  return <div className="apanel"><h4>{title}</h4><p className="note">{note}</p>
    <div className="form">
      <div className="cell"><small>Prix d'un achat ({currency.toUpperCase()})</small><input inputMode="decimal" value={f.price} onChange={e => u('price', e.target.value)} /></div>
      <div className="cell"><small>Places ajoutées par achat</small><input type="number" min="1" max="1000" value={f.slots} onChange={e => u('slots', e.target.value)} /></div>
      <div className="cell"><small>Achats maximum par personnage (0 = rien à vendre)</small><input type="number" min="0" max="1000" value={f.max_buys} onChange={e => u('max_buys', e.target.value)} /></div>
      <label className="sm check"><input type="checkbox" checked={f.active} onChange={e => u('active', e.target.checked)} /> En vente</label>
    </div>
    <div className="actions"><small className="note">Au plus {(Number(f.slots) || 0) * (Number(f.max_buys) || 0)} places payées par personnage · {o?.sold ?? 0} achat(s) payé(s)</small></div>
  </div>;
}
const Storage = ({ data, reload }) => <div className="shop-storage">{STORE.map(([k, t, n]) => { const o = data.storage?.find(x => x.kind === k);
  return <StorageOffer key={k + JSON.stringify(o)} kind={k} title={t} note={n} o={o} currency={data.settings.currency} reload={reload} />; })}</div>;
function Payments() {
  const [rows, setRows] = useState(null), d = useDispatch();
  useEffect(() => { api('/admin/shop/payments').then(setRows).catch(e => d(Ad.msg(e.message))); }, []);
  if (!rows) return <p className="note">Chargement…</p>;
  return rows.length ? <div className="tablewrap"><table className="tbl"><thead><tr><th>#</th><th>Date</th><th>Compte</th><th>Article</th><th>Montant</th><th>État</th></tr></thead>
    <tbody>{rows.map(p => <tr key={p.id} className={`pay-${p.status}`}><td>{p.id}</td><td>{new Date(p.created_at).toLocaleString('fr-FR')}</td><td>{p.email ?? '—'}</td><td>{p.label}</td><td>{money(p.amount_cents, p.currency)}</td><td>{PAY_STATUS[p.status] ?? p.status}</td></tr>)}</tbody></table></div>
    : <Empty>Aucun paiement pour le moment.</Empty>;
}
export default function ShopTab() {
  const d = useDispatch(), [data, setData] = useState(null), [races, setRaces] = useState([]), [tab, setTab] = useState('avatar');
  const load = () => api('/admin/shop').then(setData).catch(e => d(Ad.msg(e.message)));
  useEffect(() => { load(); api('/admin/content/races').then(r => setRaces(r.map(x => ({ key: x.key, name: x.name, ranks: x.ranks ?? [] })))).catch(() => {}); }, []);
  if (!data) return <p className="note">Chargement…</p>;
  return <section className="shoptab"><Status s={data} />
    <div className="seg2">{TABS.map(([k, l]) => <button key={k} type="button" className={`chip${tab === k ? ' on' : ''}`} onClick={() => leave('shop') && setTab(k)}>{l}</button>)}</div>
    {tab === 'slots' ? <Slots key={JSON.stringify(data.tiers) + data.settings.max_characters} data={data} reload={load} /> : tab === 'storage' ? <Storage data={data} reload={load} /> : tab === 'payments' ? <Payments /> : <Cosmetics key={tab} kind={tab} data={data} races={races} reload={load} />}
  </section>;
}
