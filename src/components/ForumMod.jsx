// Espace de modération (#forum/mod) : signalements du forum et bugs signalés par les joueurs (mod / admin) ; catégories et leurs
// accès, pages légales (admin : code dans src/admin/ForumAdmin.jsx, paquet admin servi seulement à un admin vérifié).
import { lazy, Suspense, useEffect, useState } from 'react';
import { Flag, EyeOff, Check, ScrollText, FolderTree, Bug, ArrowLeft, RotateCcw, CheckCircle2 } from 'lucide-react'; import BugThread, { BugStatus, fmtDate } from './BugThread';
import { api } from '../lib/api'; import { ago } from '../lib/forum.js';
function Reports() {
  const [list, setList] = useState(null), [err, setErr] = useState(''), load = () => api('/forum/mod/reports').then(setList).catch(e => setErr(e.message));
  useEffect(() => { load(); }, []);
  const act = p => p.then(load).catch(e => setErr(e.message));
  return <section><h3 className="fo-h"><Flag size={16} /> Signalements à traiter {list && <small>({list.length})</small>}</h3>{err && <p className="err">{err}</p>}
    {list && !list.length && <p className="fo-muted">Aucun signalement en attente.</p>}
    {list?.map(r => <article key={r.id} className="fo-post"><header><b>{r.title}</b><small>signalé par {r.reporter} · {ago(r.created_at)}</small></header>
      <p className="fo-why"><Flag size={12} /> {r.reason}</p><div className="fo-body fo-excerpt">{r.author} : {r.excerpt}</div>
      <footer><a className="btnlike" href={`#forum/t/${r.topic_id}`}>Voir le sujet</a>{!r.hidden && <button className="sm" onClick={() => act(api(`/forum/mod/posts/${r.post_id}`, { hidden: true }, 'PUT'))}><EyeOff size={13} /> Masquer le message</button>}
        <button className="sm" onClick={() => act(api(`/forum/mod/reports/${r.id}`, undefined, 'PUT'))}><Check size={13} /> Classer sans suite</button></footer></article>)}</section>;
}
/** Bugs signalés par les joueurs : ouverts (nouveaux d'abord) ou clos ; ouvrir = « vu » ; réponse, clôture, réouverture. */
function Bugs() {
  const [filter, setFilter] = useState('open'), [list, setList] = useState(null), [open, setOpen] = useState(null), [r, setR] = useState(null), [err, setErr] = useState('');
  const load = () => api(`/mod/bugs${filter === 'closed' ? '?status=closed' : ''}`).then(setList).catch(e => setErr(e.message));
  const loadOne = id => api(`/mod/bugs/${id}`).then(setR).catch(e => setErr(e.message));
  useEffect(() => { load(); }, [filter]);   // corps de bloc
  useEffect(() => { if (open) loadOne(open); else { setR(null); load(); } }, [open]);
  const status = async st => { try { await api(`/mod/bugs/${open}`, { status: st }, 'PUT'); await loadOne(open); } catch (e) { setErr(e.message); } };
  if (open) return <section><div className="fo-row"><button className="sm" onClick={() => setOpen(null)}><ArrowLeft size={13} /> Bugs</button><span className="grow" />
      {r && (r.status === 'closed' ? <button className="sm" onClick={() => status('seen')}><RotateCcw size={13} /> Rouvrir</button> : <button className="sm" onClick={() => status('closed')}><CheckCircle2 size={13} /> Clore</button>)}</div>
    {err && <p className="err">{err}</p>}
    {r ? <BugThread r={r} staff onSend={async b => { await api(`/mod/bugs/${open}/messages`, { body: b }); await loadOne(open); }} /> : <p>…</p>}</section>;
  return <section><h3 className="fo-h"><Bug size={16} /> Bugs signalés {list && <small>({list.reports.length}{list.fresh ? ` · ${list.fresh} à lire` : ''})</small>}</h3>
    <div className="fo-subtabs">{[['open', 'Ouverts'], ['closed', 'Clos']].map(([k, l]) => <button key={k} className={filter === k ? 'on' : ''} onClick={() => setFilter(k)}>{l}</button>)}</div>
    {err && <p className="err">{err}</p>}
    {list && !list.reports.length && <p className="fo-muted">{filter === 'closed' ? 'Aucun bug clos.' : 'Aucun bug ouvert.'}</p>}
    <div className="buglist">{list?.reports.map(x => <button key={x.id} className={`bugrow${x.status === 'new' || x.unread ? ' unread' : ''}`} onClick={() => setOpen(x.id)}>
      <span className="grow"><b>{x.excerpt}</b><small>{x.pseudo ? `${x.pseudo} · ` : ''}{x.email} · {fmtDate(x.created_at)} · {x.images} image(s)</small></span>
      <BugStatus r={x} />{x.unread > 0 && <em className="count" title="Nouveaux messages du joueur">{x.unread}</em>}</button>)}</div></section>;
}
// Onglets admin : paquet admin chargé à la demande (refusé par Nginx hors compte admin).
const lazyAdmin = k => lazy(() => import('../admin/ForumAdmin.jsx').then(m => ({ default: m[k] })).catch(() => ({ default: () => <p className="err">Réservé à l'administration.</p> })));
const Categories = lazyAdmin('Categories'), LegalEdit = lazyAdmin('LegalEdit');
const TABS = [['reports', 'Signalements', Flag, Reports], ['bugs', 'Bugs', Bug, Bugs], ['cats', 'Catégories', FolderTree, Categories], ['legal', 'Pages légales', ScrollText, LegalEdit]];
/** Onglets : un seul élément affiché à la fois ; catégories et pages légales réservées à l'admin. */
export default function ForumMod({ me }) {
  const tabs = me.admin ? TABS : TABS.slice(0, 2), [tab, setTab] = useState('reports'), View = (tabs.find(t => t[0] === tab) ?? tabs[0])[3];
  return <>{tabs.length > 1 && <nav className="fo-tabs" role="tablist">{tabs.map(([k, l, I]) =>
    <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}><I size={15} /> {l}</button>)}</nav>}
    <Suspense fallback={<p>…</p>}><View /></Suspense></>;
}
