// Boutique en jeu (migration 71) : choisir un avatar, un blason de guilde ou une apparence 3D parmi ceux proposés pour la race ;
// un article payant ouvre Stripe Checkout. L'achat n'est accordé qu'après confirmation du paiement par le serveur (webhook).
import { useEffect, useState } from 'react'; import { useDispatch } from 'react-redux'; import { X, Lock, Check, Crown } from 'lucide-react';
import Pager, { pagesOf } from './Pager'; import Modal from './Modal'; import { api } from '../lib/api'; import { A } from '../store'; import { money, payReturn } from '../lib/shop'; import { lookFor } from '../lib/heroLooks';
import { Preview } from './LookPreview.jsx'; import { person } from '../three/entities.js';
const PER = 14;   // articles par page : avec « Par défaut », présent sur chaque page, trois rangées de cinq
const TITLE = { avatar: 'Choisir un avatar', crest: 'Choisir le blason de la guilde', look: 'Apparence du personnage' };
const makeLook = d => person(d.race, false, d.rank, d.look), rankNo = me => me.rank?.current_rank ?? me.rank?.rank ?? 1;
/** Redirige vers Stripe (ou applique directement un article gratuit / déjà acquis). */
export async function buy(body, d, done) {
  const r = await api('/shop/checkout', body);
  if (r.url) { d(A.toast('Redirection vers le paiement sécurisé…')); window.location.assign(r.url); } else { d(A.toast('Appliqué')); done?.(); }
}
export default function CosmeticPicker({ kind, me, onClose, onDone }) {
  const d = useDispatch(), [data, setData] = useState(null), [sel, setSel] = useState(null), [busy, setBusy] = useState(false), [page, setPage] = useState(null);
  const load = () => api(`/shop/cosmetics?kind=${kind}&characterId=${me.id}`).then(r => { setData(r); setSel(s => s ?? r.items.find(i => i.current) ?? null); }).catch(e => d(A.toast(e.message)));
  useEffect(() => { load(); }, [kind, me.id]);
  const run = async f => { setBusy(true); try { await f(); } catch (e) { d(A.toast(e.message)); } setBusy(false); };
  const use = id => run(async () => { await api('/shop/use', { characterId: me.id, kind, cosmeticId: id }); d(A.toast(id ? 'Choix appliqué' : 'Retour au choix par défaut')); onDone?.(); onClose(); });
  const pay = i => run(() => buy({ characterId: me.id, cosmeticId: i.id }, d, () => { onDone?.(); onClose(); }));
  const items = data?.items ?? [], pages = pagesOf(items.length, PER), cur = Math.min(page ?? 1 + Math.floor(Math.max(0, items.findIndex(i => i.current)) / PER), pages);   // ouvre sur la page de l'article utilisé
  return <Modal onClose={onClose} className="panel shop" label={TITLE[kind]}><header className="phead"><h3>{TITLE[kind]}</h3><button className="x" aria-label="Fermer" onClick={onClose}><X size={14} /></button></header>
    <div className="pbody">
      {!data ? <p className="note">Chargement…</p> : <>
        {kind === 'look' && <div className="shop-look"><Preview size={200} make={makeLook} design={{ key: `${sel?.model ?? 'def'}:${me.race}:${rankNo(me)}`, look: sel?.model ?? me.rank?.default_look ?? null, race: me.race, rank: rankNo(me) }} />
          <small>{sel ? sel.name : 'Apparence par défaut (race et rang)'}</small></div>}
        {!items.length && <p className="note">Aucun article proposé pour votre race pour le moment.</p>}
        <div className={`shop-grid k-${kind}`}>
          <button type="button" className={`shop-card${sel == null ? ' on' : ''}`} onClick={() => setSel(null)}><span className="shop-def">Défaut</span><b>Par défaut</b><small>{kind === 'crest' ? 'Sans blason' : kind === 'look' ? 'Selon la race et le rang' : 'Avatar de la race'}</small></button>
          {items.slice((cur - 1) * PER, cur * PER).map(i => <button type="button" key={i.id} className={`shop-card${sel?.id === i.id ? ' on' : ''}${i.current ? ' cur' : ''}`} onClick={() => setSel(i)}>
            {i.animated && <em className="shop-anim">Animé</em>}{i.image ? <img alt="" loading="lazy" decoding="async" src={i.image} /> : <span className="shop-sw" style={{ '--a': `#${(lookFor(i.model, me.race).cloth).toString(16).padStart(6, '0')}`, '--b': `#${(lookFor(i.model, me.race).cloth2).toString(16).padStart(6, '0')}` }} />}
            <b>{i.name}</b>{i.rank_name && <small className="shop-rank"><Crown size={11} /> {i.rank_name}</small>}<small>{i.current ? <><Check size={11} /> Actuel</> : i.owned ? (i.price_cents ? 'Acquis' : 'Gratuit') : <><Lock size={11} /> {money(i.price_cents, data.currency)}</>}</small></button>)}
        </div>
        <Pager page={cur} pages={pages} onPage={p => { setPage(p); document.querySelector('.panel.shop .pbody')?.scrollTo(0, 0); }} label="Pages des articles" />
        <div className="shop-actions"><span className="grow" /><button className="ghost" onClick={onClose}>Fermer</button>
          {sel == null ? <button className="primary" disabled={busy} onClick={() => use(null)}>Utiliser le défaut</button>
            : sel.owned ? <button className="primary" disabled={busy || sel.current} onClick={() => use(sel.id)}>{sel.current ? 'Déjà utilisé' : 'Utiliser'}</button>
            : <button className="primary" disabled={busy || !data.payable} title={data.payable ? '' : 'Paiement indisponible pour le moment'} onClick={() => pay(sel)}>Acheter · {money(sel.price_cents, data.currency)}</button>}</div>
        {!data.payable && items.some(i => !i.owned) && <small className="note">Paiement indisponible pour le moment.</small>}
        <small className="note">Paiement sécurisé par Stripe. L'article est accordé dès que le paiement est confirmé.</small>
      </>}
    </div></Modal>;
}
/** Au retour de Stripe (?paiement=ok&p=…) : attend la confirmation du serveur (webhook), puis rafraîchit. */
/** Rafraîchit au signal « achat confirmé » (événement window `shop-paid`). */
export function useOnPaid(f) { useEffect(() => { addEventListener('shop-paid', f); return () => removeEventListener('shop-paid', f); }, [f]); }
export function usePayReturn(onPaid) {
  const d = useDispatch();
  useEffect(() => {
    const r = payReturn(window.location.search); if (!r) return;
    history.replaceState(null, '', window.location.pathname + window.location.hash);
    if (!r.ok) { d(A.toast('Paiement annulé')); return; }
    d(A.toast('Paiement reçu : confirmation en cours…')); let n = 0, stop = false;
    const tick = async () => { if (stop) return; const list = await api('/shop/payments').catch(() => []); const p = list.find(x => x.id === r.id);
      if (p?.status === 'paid') { d(A.toast(`Achat confirmé : ${p.label}`)); dispatchEvent(new Event('shop-paid')); onPaid?.(); return; }
      if (p && p.status !== 'pending') { d(A.toast(`Paiement ${p.status === 'expired' ? 'expiré' : 'refusé'}`)); return; }
      if (++n < 30) setTimeout(tick, 2000); else d(A.toast('Paiement en attente de confirmation : il apparaîtra dès réception.')); };
    tick(); return () => { stop = true; };
  }, []);
}
/** Achat d'une place de personnage (palier suivant). */
export function BuySlot({ slots }) {
  const d = useDispatch(), [busy, setBusy] = useState(false);
  if (!slots?.next) return null;
  return <button type="button" className="primary" disabled={busy} onClick={async () => { setBusy(true); try { await buy({ slot: true }, d); } catch (e) { d(A.toast(e.message)); } setBusy(false); }}>
    Acheter une place de personnage · {money(slots.next.price_cents, slots.currency)}</button>;
}
/** Places payantes (migration 97) : sac (`bag`), coffre de capitale de race (`chest`) ou de guilde (`guild_chest`). Hors limites de la
 *  capitale ; celles du coffre de guilde valent pour toute capitale de guilde, même reconstruite. Rien d'affiché sans offre active. */
export function StorageBuy({ me, kind, onPaid }) {
  const d = useDispatch(), [st, setSt] = useState(null), [busy, setBusy] = useState(false);
  const load = () => api(`/shop/storage/${me.id}`).then(setSt).catch(() => {});
  useEffect(() => { load(); }, [me.id]);
  useOnPaid(() => { load(); onPaid?.(); });
  const o = st?.offers?.[kind], kept = st?.kept?.[kind]?.slots;
  if (kept) return <span className="storage-buy" title="Places payées sur un personnage supprimé : elles restent à vous"><button type="button" className="sm primary" disabled={busy}
    onClick={async () => { setBusy(true); try { await api('/shop/storage/claim', { characterId: me.id, kind }); d(A.toast(`${kept} places récupérées`)); await load(); onPaid?.(); } catch (e) { d(A.toast(e.message)); } setBusy(false); }}>Récupérer {kept} places</button></span>;
  if (!o || !o.max_buys || o.price_cents == null) return null;
  const left = Math.max(0, o.max_buys - o.buys);
  // infos au survol seulement (titre sur le conteneur : un bouton désactivé n'affiche pas toujours le sien)
  const info = [`${o.label} : +${o.slots} emplacements par achat`, o.paid_slots ? `${o.paid_slots} places payées` : 'Aucune place payée',
    left ? `${left} achat${left > 1 ? 's' : ''} restant${left > 1 ? 's' : ''} sur ${o.max_buys}` : `Maximum atteint (${o.max_buys} achats)`, !st.payable && 'Paiement indisponible pour le moment'].filter(Boolean).join(' · ');
  return <span className="storage-buy" title={info}>
    <button type="button" className="sm primary" disabled={busy || !o.available || !st.payable} aria-label={info}
      onClick={async () => { setBusy(true); try { await buy({ characterId: me.id, storage: kind }, d); } catch (e) { d(A.toast(e.message)); } setBusy(false); }}>
      +{o.slots} places · {money(o.price_cents, st.currency)}</button></span>;
}
