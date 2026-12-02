// Détail d'un signalement de bug, commun au joueur et à l'équipe : description, images (chargées avec le jeton), statut, fil de
// messages joueur ↔ équipe, réponse.
import { useEffect, useState } from 'react'; import { Send, Eye, Clock, CheckCircle2 } from 'lucide-react'; import { apiBlobUrl } from '../lib/api';
export const fmtDate = d => new Date(d).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' });
/** Statut lisible : nouveau (envoyé), vu par l'équipe, clos. */
export function BugStatus({ r }) {
  if (r.status === 'closed') return <span className="bugst closed"><CheckCircle2 size={13} /> Clos{r.closed_at ? ` le ${fmtDate(r.closed_at)}` : ''}</span>;
  if (r.status === 'seen') return <span className="bugst seen"><Eye size={13} /> Vu par l'équipe{r.seen_at ? ` le ${fmtDate(r.seen_at)}` : ''}</span>;
  return <span className="bugst new"><Clock size={13} /> Envoyé, pas encore vu</span>;
}
function Img({ id }) {
  const [url, setUrl] = useState(null);
  useEffect(() => { let u; apiBlobUrl(`/reports/images/${id}`).then(x => setUrl(u = x)).catch(() => setUrl('')); return () => u && URL.revokeObjectURL(u); }, [id]);
  return url ? <a href={url} target="_blank" rel="noreferrer" className="bugimg"><img src={url} alt="Capture du problème" /></a> : <span className="bugimg empty">{url === '' ? 'Image indisponible' : '…'}</span>;
}
export default function BugThread({ r, staff = false, onSend }) {
  const [txt, setTxt] = useState(''), [busy, setBusy] = useState(false), [err, setErr] = useState('');
  const send = async e => { e.preventDefault(); setBusy(true); setErr(''); try { await onSend(txt.trim()); setTxt(''); } catch (er) { setErr(er.message); } setBusy(false); };
  return <div className="bugthread">
    <div className="bughead"><BugStatus r={r} /><small>Signalé le {fmtDate(r.created_at)}{staff && r.email ? ` par ${r.pseudo ? `${r.pseudo} · ` : ''}${r.email}` : ''}</small></div>
    <p className="bugbody">{r.body}</p>
    {staff && r.context && Object.keys(r.context).length > 0 && <dl className="bugctx">{Object.entries(r.context).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{String(v)}</dd></div>)}</dl>}
    {r.images?.length > 0 && <div className="bugimgs">{r.images.map(im => <Img key={im.id} id={im.id} />)}</div>}
    <h4>Échanges avec l'équipe</h4>
    {!r.messages?.length && <p className="note">{staff ? 'Aucun message : posez une question au joueur si besoin.' : 'Aucun message pour l’instant. L’équipe peut vous demander des précisions ici.'}</p>}
    <div className="bugmsgs">{r.messages?.map(m => <div key={m.id} className={`bugmsg ${m.staff ? 'staff' : 'player'}`}><small>{m.staff ? 'Équipe' : staff ? 'Joueur' : 'Vous'} · {fmtDate(m.created_at)}</small><p>{m.body}</p></div>)}</div>
    {r.status !== 'closed' ? <form className="bugreply" onSubmit={send}>
      <textarea rows="3" maxLength={4000} placeholder={staff ? 'Répondre au joueur…' : 'Ajouter une précision…'} value={txt} onChange={e => setTxt(e.target.value)} />
      <button className="primary" disabled={busy || !txt.trim()}><Send size={14} /> Envoyer</button></form>
      : <p className="note">{staff ? 'Signalement clos : rouvrez-le pour répondre.' : 'Signalement clos. Si le problème revient, faites un nouveau signalement.'}</p>}
    {err && <p className="err" role="alert">{err}</p>}
  </div>;
}
