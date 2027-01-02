// Admin › Emails (back routes/admin/emails.ts, migrations 9A et 9B) : reçus, envoyés (automatiques compris), programmés, rédaction en HTML, modèles.
import { useLatest } from '../lib/latest.js'; import { useEffect, useState } from 'react'; import { useDispatch, useSelector } from 'react-redux'; import { RefreshCw, Paperclip, Clock } from 'lucide-react';
import { api } from '../lib/api.js'; import { Ad } from '../store/admin.js'; import { replyDraft, plannedDraft } from '../lib/emails.js'; import { SubTabs, Empty, Search } from './ui.jsx'; import EmailView from './EmailView.jsx'; import EmailCompose from './EmailCompose.jsx'; import EmailTemplates from './EmailTemplates.jsx'; import { leave } from './saveHook.js';

function Mails({ box, cfg, onOpen, onCounts }) {
  const d = useDispatch(), [q, setQ] = useState(''), [page, setPage] = useState(1), [r, setR] = useState(null), [busy, setBusy] = useState(false), ask = useLatest();
  const load = () => ask(api(`/admin/emails?box=${box}&page=${page}&q=${encodeURIComponent(q)}`), x => { setR(x); onCounts(x); }, e => d(Ad.msg(e.message)));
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
        {box === 'planned' && <Clock size={14} />}<small>{new Date(box === 'planned' ? m.scheduled_at : m.created_at).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })}</small></button>)}</div>}
    {r?.pages > 1 && <div className="row"><button className="sm" disabled={page <= 1} onClick={() => setPage(page - 1)}>Précédent</button><small>Page {page} / {r.pages}</small><button className="sm" disabled={page >= r.pages} onClick={() => setPage(page + 1)}>Suivant</button></div>}
  </>;
}
export default function EmailsTab() {
  const d = useDispatch(), asked = useSelector(st => st.admin.mailDraft), [cfg, setCfg] = useState(null), [tab, setTab] = useState(asked ? 'new' : 'in'), [open, setOpen] = useState(null);
  const [draft, setDraft] = useState(asked), [seq, setSeq] = useState(0), [n, setN] = useState({ unread: 0, planned: 0 });
  useEffect(() => { api('/admin/emails/config').then(setCfg).catch(e => d(Ad.msg(e.message))); api('/admin/emails?box=planned').then(setN).catch(() => {}); if (asked) d(Ad.compose(null)); }, []);
  const go = t => { if (!leave()) return; setTab(t); setOpen(null); setDraft(null); };
  const write = x => { if (!leave()) return; setDraft(x); setSeq(k => k + 1); setTab('new'); setOpen(null); };   // seq : éditeur neuf pour chaque brouillon
  const count = (l, k) => (k ? `${l} (${k})` : l);
  if (!cfg) return <Empty>Chargement…</Empty>;
  return <>
    {cfg.provider === 'none' ? <p className="err">Envoi non réglé : ajoutez RESEND_API_KEY (ou SMTP_HOST) dans infra/.env, puis redémarrez le back.</p> : !cfg.inbound && <p className="empty">Envoi par SMTP seulement : la réception demande RESEND_API_KEY.</p>}
    <SubTabs items={[['in', count('Reçus', n.unread)], ['out', 'Envoyés'], ['planned', count('Programmés', n.planned)], ['new', 'Écrire'], ['tpl', 'Modèles']]} value={tab} onChange={go} />
    {tab === 'new' ? <EmailCompose key={seq} cfg={cfg} draft={draft} onSent={planned => go(planned ? 'planned' : 'out')} />
      : tab === 'tpl' ? <EmailTemplates onUse={t => write({ subject: t.subject, html: t.html })} />
      : open ? <EmailView id={open} onBack={() => setOpen(null)} onReply={m => write(replyDraft(m, cfg.domain))} onEdit={m => write(plannedDraft(m))} />
      : <Mails key={tab} box={tab} cfg={cfg} onCounts={setN} onOpen={m => { if (!m.read_at) setN(x => ({ ...x, unread: Math.max(0, x.unread - 1) })); setOpen(m.id); }} />}
  </>;
}
