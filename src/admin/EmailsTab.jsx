// Admin › Emails (back routes/admin/emails.ts, migration 9A) : reçus, envoyés (automatiques compris) et rédaction en HTML.
import { useEffect, useState } from 'react'; import { useDispatch } from 'react-redux'; import { RefreshCw, Paperclip } from 'lucide-react';
import { api } from '../lib/api.js'; import { Ad } from '../store/admin.js'; import { replyDraft } from '../lib/emails.js'; import { SubTabs, Empty, Search } from './ui.jsx'; import EmailView from './EmailView.jsx'; import EmailCompose from './EmailCompose.jsx';

function Mails({ box, cfg, onOpen, onUnread }) {
  const d = useDispatch(), [q, setQ] = useState(''), [page, setPage] = useState(1), [r, setR] = useState(null), [busy, setBusy] = useState(false);
  const load = () => api(`/admin/emails?box=${box}&page=${page}&q=${encodeURIComponent(q)}`).then(x => { setR(x); onUnread(x.unread); }).catch(e => d(Ad.msg(e.message)));
  useEffect(() => { const t = setTimeout(load, q ? 250 : 0); return () => clearTimeout(t); }, [box, page, q]);
  const refresh = async () => { setBusy(true);
    try { if (box === 'in' && cfg.inbound) { const { added } = await api('/admin/emails/sync', undefined, 'POST'); d(Ad.ok(added ? `${added} nouveau(x) message(s)` : 'Aucun nouveau message')); } await load(); } catch (e) { d(Ad.msg(e.message)); } finally { setBusy(false); } };
  return <>
    <div className="filterrow"><Search value={q} onChange={v => { setQ(v); setPage(1); }} placeholder="Objet ou adresse…" />{r && <small>{r.total} message(s)</small>}<span className="grow" />
      <button className="sm ghost" disabled={busy} onClick={refresh}><RefreshCw size={14} /> {box === 'in' && cfg.inbound ? 'Relever' : 'Actualiser'}</button></div>
    {!r ? <Empty>Chargement…</Empty> : !r.emails.length ? <Empty>Aucun message.</Empty> : <div className="maillist">{r.emails.map(m =>
      <button key={m.id} className={`mailrow${m.read_at ? '' : ' unread'}`} onClick={() => onOpen(m)}>
        <span className="who">{box === 'in' ? m.from_addr : m.to_addrs.join(', ')}</span>
        <span className="what"><b>{m.subject || '(sans objet)'}</b> <small>{m.excerpt}</small></span>
        {m.files > 0 && <Paperclip size={14} />}{m.kind === 'system' && <small className="mailtag">auto</small>}{m.status === 'failed' && <small className="mailtag ko">échec</small>}
        <small>{new Date(m.created_at).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })}</small></button>)}</div>}
    {r?.pages > 1 && <div className="row"><button className="sm" disabled={page <= 1} onClick={() => setPage(page - 1)}>Précédent</button><small>Page {page} / {r.pages}</small><button className="sm" disabled={page >= r.pages} onClick={() => setPage(page + 1)}>Suivant</button></div>}
  </>;
}
export default function EmailsTab() {
  const d = useDispatch(), [cfg, setCfg] = useState(null), [tab, setTab] = useState('in'), [open, setOpen] = useState(null), [draft, setDraft] = useState(null), [unread, setUnread] = useState(0);
  useEffect(() => { api('/admin/emails/config').then(setCfg).catch(e => d(Ad.msg(e.message))); }, []);
  const go = t => { setTab(t); setOpen(null); setDraft(null); };
  if (!cfg) return <Empty>Chargement…</Empty>;
  return <>
    {cfg.provider === 'none' ? <p className="err">Envoi non réglé : ajoutez RESEND_API_KEY (ou SMTP_HOST) dans infra/.env, puis redémarrez le back.</p> : !cfg.inbound && <p className="empty">Envoi par SMTP seulement : la réception demande RESEND_API_KEY.</p>}
    <SubTabs items={[['in', unread ? `Reçus (${unread})` : 'Reçus'], ['out', 'Envoyés'], ['new', 'Écrire']]} value={tab} onChange={go} />
    {tab === 'new' ? <EmailCompose key={draft?.replyToId ?? 'new'} cfg={cfg} draft={draft} onSent={() => go('out')} />
      : open ? <EmailView id={open} onBack={() => setOpen(null)} onReply={m => { setDraft(replyDraft(m, cfg.domain)); setTab('new'); setOpen(null); }} />
      : <Mails key={tab} box={tab} cfg={cfg} onOpen={m => { if (!m.read_at) setUnread(n => Math.max(0, n - 1)); setOpen(m.id); }} onUnread={setUnread} />}
  </>;
}
