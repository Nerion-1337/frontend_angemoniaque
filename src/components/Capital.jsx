// Hôtel de ville / capitale de faction : un onglet à la fois — Boutique (objets et sorts), Marché (acheter / vendre), Coffre ;
// chaque onglet se filtre par catégorie (sort / objet / structure / invocation / ressource) et par rareté.
import { costText } from '../lib/itemCosts.js'; import { Rarity, rarClass } from './Rarity'; import { CATS, NO_FILTER, passes, shopEntries } from '../lib/shopFilter'; import Filters from './ItemFilters';
import { useState } from 'react'; import { useSelector, useDispatch } from 'react-redux';
import { Store, ShoppingBag, Package, PlusCircle, Sparkles, X, Coins, ArrowRight, ArrowLeft, Check, Tag, Map as MapIco, Landmark, Flame, Feather } from 'lucide-react';
import { A } from '../store'; import { useData, useDo } from '../lib/hooks'; import Modal from './Modal'; import { api } from '../lib/api'; import { useRefreshMe } from './GameCanvas';
import { Tabs, useTab } from './Tabs'; import ChestGold from './ChestGold'; import { StorageBuy } from './Shop.jsx'; import { worldName } from '../lib/worlds.js'; import { wearText } from '../lib/wear.js';
/** Thème de chaque capitale (nom, devise, emblème) ; couleurs : classes CSS .cap-<race>. Race inconnue → thème humain. */
const THEME = {
  human: { name: 'Hôtel de Ville', people: 'Humains', motto: 'Par le fer et la foi, la cité tient bon.', Icon: Landmark },
  demon: { name: 'Bastion Infernal', people: 'Démons', motto: 'Ce que l’on prend, on le garde.', Icon: Flame },
  angel: { name: 'Sanctuaire de la Providence', people: 'Anges', motto: 'La lumière guide, la Providence pourvoit.', Icon: Feather },
};
export const capTheme = race => THEME[race] ? { key: race, ...THEME[race] } : { key: 'human', ...THEME.human };
const baseStat = i => i.weapon_damage ? `Arme ×${i.weapon_damage}` : i.armor ? `Armure +${i.armor}` : wearText(i) ? `Outil · ${wearText(i)}` : 'Outil / parchemin';
export const itemStat = i => [baseStat(i), costText(i)].filter(Boolean).join(' · ');
const Empty = ({ children }) => <p className="cap-empty">{children}</p>;
export default function Capital() {
  const { me, capPlace } = useSelector(s => s.game), d = useDispatch(), run = useDo(), refresh = useRefreshMe(), place = capPlace === 'guild' ? 'guild' : 'race', guildCap = place === 'guild';   // capitale ouverte : coffre et marché de celle-ci (migration 68)
  const [shop, ls] = useData(`/shop?characterId=${me.id}`), [mk, lm] = useData(`/market/${me.id}?place=${place}`), [ch, lc] = useData(`/chest/${me.id}?place=${place}`), [inv, li] = useData(`/inventory/${me.id}`);
  const [price, setPrice] = useState(150), [sell, setSell] = useState(''), [sellQty, setSellQty] = useState(1), [guildOnly, setGuildOnly] = useState(false);
  const all = () => { ls(); lm(); lc(); li(); refresh(); }, act = (f, ok, then) => run(f, () => { all(); then?.(); if (ok) d(A.toast(ok)); });
  const bag = inv?.items.filter(i => !i.equipped_slot && !i.in_chest) ?? [];
  const th = capTheme(me.race), Emblem = th.Icon, world = me.actor?.pos?.map_id ?? 1, hasMap = (me.map_worlds ?? []).includes(world);
  const [tab, setTab] = useTab('capital', ['shop', 'market', 'chest']), [flt, setFlt] = useState({ shop: NO_FILTER, market: NO_FILTER, chest: NO_FILTER });
  const tabs = [['shop', 'Boutique', Store], ['market', 'Marché', ShoppingBag, mk?.length], ['chest', 'Coffre', Package, ch?.items.length]];
  const F = flt[tab] ?? NO_FILTER, ok = x => passes(x, F), filters = <Filters f={F} set={v => setFlt({ ...flt, [tab]: v })} />;
  const full = ch ? (ch.used ?? ch.items.length) >= ch.size : false;
  const sumRes = list => Object.values((list ?? []).reduce((m, r) => { (m[r.id] ??= { id: r.id, name: r.name, qty: 0 }).qty += r.qty; return m; }, {}));   // piles regroupées par ressource
  const bagRes = sumRes(inv?.resStacks), sellRes = sell.startsWith('r:') ? bagRes.find(r => r.id === sell.slice(2)) : null;   // ressources du sac (vente au marché)
  const moveRes = (id, to) => act(() => api('/chest/resource', { characterId: me.id, resource: id, to, place }));
  return <Modal onClose={() => d(A.setPanel(null))} className={`inv capital cap-${th.key}`} label="Capitale de faction">
    <header className="cap-head">
      <span className="cap-emblem" aria-hidden="true"><Emblem size={26} /></span>
      <div><h3>{guildCap ? 'Capitale de guilde' : th.name}</h3>{!guildCap && <em className="cap-motto">{th.motto}</em>}<small>{guildCap ? 'Réservée aux membres de votre guilde · coffre commun à toutes les capitales de la guilde, perdu si la dernière est détruite' : `Capitale des ${th.people}`} · toutes les interactions ici coûtent 0 énergie.</small></div><span className="grow" />
      <span className="cap-gold"><Coins size={16} /> {me.gold} <small>or</small></span>
      <button className="x" aria-label="Fermer" onClick={() => d(A.setPanel(null))}><X size={14} /></button>
    </header>
    <Tabs tabs={tabs} value={tab} onChange={setTab} label="Services de la capitale" />

    {tab === 'shop' && <section className="cap-pane">
      {shop?.mapUpgrade && <article className={`cap-feature${hasMap ? ' owned' : ''}`}><MapIco size={26} />
        <div><b>Carte des ressources — {worldName(world)}</b><small>Votre carte de ce monde met en valeur la ressource de votre choix, case par case. Elle ne vaut que pour ce monde : les autres s'ouvrent avec leur parchemin de carte des ressources.</small></div>
        {hasMap ? <span className="pill ok"><Check size={13} /> Acquise</span>
          : <button className="primary" disabled={me.gold < shop.mapUpgrade.price} title={me.gold < shop.mapUpgrade.price ? 'Or insuffisant' : ''} onClick={() => act(() => api('/shop/map-upgrade', { characterId: me.id }), 'Carte améliorée : ouvrez la carte du monde')}><Coins size={14} /> {shop.mapUpgrade.price}</button>}</article>}
      <p className="cap-hint">Réserve de la faction : outils de récolte, armes, armures et parchemins (un sort s'apprend avec son parchemin).</p>{filters}
      {shop && !shopEntries(shop).filter(ok).length && <Empty>{shopEntries(shop).length ? 'Rien ne correspond aux filtres.' : 'La réserve est vide.'}</Empty>}
      <div className="cap-grid">{shopEntries(shop).filter(ok).map(i => { const poor = me.gold < i.price;
        const out = i.stock <= 0;
        return <article key={`i${i.id}`} className={`cap-card ${rarClass(i.rarity)}${out ? ' out' : ''}`}><b>{i.name}<Rarity r={i.rarity} /></b><small>{itemStat(i)}</small>
          <div className="cap-foot"><span className={`stock${out ? ' none' : ''}`}>{out ? 'Épuisé' : `Stock ${i.stock}`}</span>
            <button className="primary sm" disabled={out || poor} title={poor ? 'Or insuffisant' : ''} onClick={() => act(() => api('/shop/buy', { characterId: me.id, itemId: i.id }), `${i.name} acheté`)}><Coins size={13} /> {i.price}</button></div></article>; })}</div>
    </section>}

    {tab === 'market' && <section className="cap-pane">
      <p className="cap-hint">Marché des {th.people} : offres entre joueurs de votre race{guildCap ? ', et celles réservées à votre guilde (marquées « Guilde »)' : ''}.</p>
      <h4>Offres en cours</h4>{filters}
      {mk && !mk.filter(ok).length && <Empty>{mk.length ? 'Rien ne correspond aux filtres.' : 'Aucune offre pour le moment.'}</Empty>}
      <div className="cap-grid">{mk?.filter(ok).map(l => <article key={l.id} className={`cap-card ${rarClass(l.rarity)}`}><b>{l.name}<Rarity r={l.rarity} /></b><small>{CATS.find(c => c[0] === l.cat)?.[1] ?? 'Objet'}{wearText(l) ? ` · ${wearText(l)}` : ''}{l.guild_id ? <span className="pill">Guilde</span> : null}</small>
        <div className="cap-foot"><span className="grow" /><button className="primary sm" disabled={me.gold < l.price} onClick={() => act(() => api(`/market/${l.id}/buy`, { characterId: me.id, place }), `${l.name} acheté`)}><Coins size={13} /> {l.price}</button></div></article>)}</div>
      <h4><Tag size={14} /> Mettre en vente</h4>
      <p className="cap-hint">Objets du sac (parchemins de sort ou d'invocation compris) et ressources. Un sort appris ne se vend pas.</p>
      {bag.length || bagRes.length ? <div className="cap-sell">
        <select value={sell} onChange={e => { setSell(e.target.value); setSellQty(1); }} aria-label="Objet ou ressource du sac à vendre"><option value="">— Objet ou ressource du sac —</option>
          {bag.length > 0 && <optgroup label="Objets">{[...new Map(bag.map(b => [b.id, b])).values()].map(b => <option key={`i${b.id}`} value={`i:${b.id}`}>{b.name}</option>)}</optgroup>}
          {bagRes.length > 0 && <optgroup label="Ressources">{bagRes.map(r => <option key={`r${r.id}`} value={`r:${r.id}`}>{r.name} (×{r.qty})</option>)}</optgroup>}</select>
        {sellRes && <label className="cap-price"><input type="number" min={1} max={sellRes.qty} value={sellQty} onChange={e => setSellQty(+e.target.value)} aria-label="Quantité" /><small>/ {sellRes.qty}</small></label>}
        {guildCap && <select value={guildOnly ? 'guild' : 'race'} onChange={e => setGuildOnly(e.target.value === 'guild')} aria-label="Ouvert à"><option value="race">Ouvert à toute la race</option><option value="guild">Réservé à ma guilde</option></select>}
        <label className="cap-price"><input type="number" min={10} step={10} value={price} onChange={e => setPrice(+e.target.value)} aria-label="Prix" /><small>or</small></label>
        <button className="primary" disabled={!sell || price < 10 || (sellRes && !(sellQty >= 1 && sellQty <= sellRes.qty))} onClick={() => act(() => api('/market/list', sellRes
          ? { characterId: me.id, kind: 'resource', resource: sellRes.id, qty: Math.trunc(sellQty), price, place, guildOnly: guildCap && guildOnly } : { characterId: me.id, kind: 'item', refId: Number(sell.slice(2)), price, place, guildOnly: guildCap && guildOnly }), 'Offre publiée', () => setSell(''))}>Vendre</button>
      </div> : <Empty>Votre sac est vide.</Empty>}
    </section>}

    {tab === 'chest' && <section className="cap-pane">
      {ch && <ChestGold ch={ch} onHand={me.gold} move={(amount, then) => act(() => api('/chest/gold', { characterId: me.id, amount, place }), amount > 0 ? 'Or déposé' : 'Or retiré', then)} />}
      <div className="cap-chesthead"><Package size={18} aria-hidden="true" /><div><b>Emplacements</b><small>{ch?.used ?? ch?.items.length ?? 0} / {ch?.size ?? '…'} occupés{ch?.max ? ` · max ${ch.max} en or` : ''}</small></div>
        <span className="cap-meter"><i style={{ '--p': ch ? (100 * (ch.used ?? ch.items.length)) / Math.max(1, ch.size) : 0 }} /></span>
        <div className="cap-buy"><button disabled={!ch || me.gold < ch.nextCost || (ch.max && (ch.base ?? ch.size) >= ch.max)} title={ch && me.gold < ch.nextCost ? 'Or porté insuffisant' : ''} onClick={() => act(() => api('/chest/expand', { characterId: me.id, place }), 'Coffre agrandi')}><PlusCircle size={14} /> +1 emplacement · <Coins size={12} /> {ch?.nextCost ?? '…'}</button>

        <StorageBuy me={me} kind={place === 'guild' ? 'guild_chest' : 'chest'} onPaid={lc} /></div></div>
      {filters}
      <div className="cap-cols">
        <div className="cap-col"><h4><Package size={14} /> Dans le coffre<small>{(ch?.items.length ?? 0) + (ch?.resources?.length ?? 0)}</small></h4>{ch && !ch.items.length && !ch.resources?.length && <Empty>{guildCap ? 'Votre coffre de guilde est vide.' : 'Votre coffre est vide.'}</Empty>}
          {sumRes(ch?.resources).filter(x => ok({ cat: 'ressource' })).map(x => <div key={x.id} className="cap-row res"><span>{x.name} <small>×{x.qty}</small></span><button className="sm" onClick={() => moveRes(x.id, 'bag')}><ArrowLeft size={13} /> Sac</button></div>)}
          {ch?.items.filter(ok).map((i, k) => <div key={i.id + '-' + k} className={`cap-row ${rarClass(i.rarity)}`}><span>{i.name}<Rarity r={i.rarity} />{wearText(i) && <small> {wearText(i)}</small>}</span><button className="sm" onClick={() => act(() => api('/chest/move', { characterId: me.id, itemId: i.id, to: 'bag', place }))}><ArrowLeft size={13} /> Sac</button></div>)}</div>
        <div className="cap-col"><h4><ShoppingBag size={14} /> Dans le sac<small>{bag.length + (inv?.resStacks?.length ?? 0)}</small></h4>{!bag.length && !inv?.resStacks?.length && <Empty>Votre sac est vide.</Empty>}
          {sumRes(inv?.resStacks).filter(x => ok({ cat: 'ressource' })).map(x => <div key={x.id} className="cap-row res"><span>{x.name} <small>×{x.qty}</small></span><button className="sm" disabled={full} title={full ? 'Coffre plein' : ''} onClick={() => moveRes(x.id, 'chest')}>Coffre <ArrowRight size={13} /></button></div>)}
          {bag.filter(ok).map((b, i) => <div key={b.id + '-' + i} className={`cap-row ${rarClass(b.rarity)}`}><span>{b.name}<Rarity r={b.rarity} />{wearText(b) && <small> {wearText(b)}</small>}</span><button className="sm" disabled={full} title={full ? 'Coffre plein' : ''} onClick={() => act(() => api('/chest/move', { characterId: me.id, itemId: b.id, to: 'chest', place }))}>Coffre <ArrowRight size={13} /></button></div>)}</div>
      </div>
    </section>}
  </Modal>;
}
