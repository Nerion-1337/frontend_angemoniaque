// Signaler un bug (bouton à côté de Paramètres) : onglet « Signaler » (description, jusqu'à 3 images compressées à 2 Mo au plus,
// contexte joint automatiquement) et onglet « Mes signalements » (statut vu / non vu, messages de l'équipe non lus, fil de réponse).
import { useEffect, useState } from 'react'; import { useSelector } from 'react-redux'; import { AlertTriangle, ImagePlus, X, ListChecks, ArrowLeft, Send } from 'lucide-react';
import { api } from '../lib/api'; import { Panel } from './Panels'; import { Tabs, useTab } from './Tabs'; import { compressImage, MAX_IMAGES } from '../lib/compressImage.js'; import BugThread, { BugStatus, fmtDate } from './BugThread';
const mo = n => `${(n / 1048576).toFixed(n < 104858 ? 2 : 1)} Mo`;
function NewReport({ me, done }) {
  const [body, setBody] = useState(''), [imgs, setImgs] = useState([]), [busy, setBusy] = useState(false), [err, setErr] = useState('');
  const add = async e => {
    const all = [...e.target.files], files = all.slice(0, MAX_IMAGES - imgs.length); e.target.value = '';
    setErr(all.length > files.length ? `${MAX_IMAGES} images au maximum : seules les ${files.length} première(s) sont gardées` : '');
    for (const f of files) { try { const im = await compressImage(f); setImgs(x => (x.length < MAX_IMAGES ? [...x, im] : x)); } catch (er) { setErr(er.message); } }
  };
  const send = async e => { e.preventDefault(); setBusy(true); setErr('');
    try {
      const context = { personnage: me?.pseudo ?? '', position: me?.pos ? `monde ${me.pos.map_id} · ${me.pos.x}, ${me.pos.y}` : '', écran: `${innerWidth}×${innerHeight}`, navigateur: navigator.userAgent.slice(0, 300), date: new Date().toISOString() };
      await api('/reports', { body: body.trim(), characterId: me?.id, context, images: imgs.map(({ mime, data }) => ({ mime, data })) });
      imgs.forEach(i => URL.revokeObjectURL(i.url)); setBody(''); setImgs([]); done();
    } catch (er) { setErr(er.message); } setBusy(false); };
  return <form className="bugform" onSubmit={send}>
    <p className="note">Décrivez ce qui s'est passé, ce que vous attendiez et comment le reproduire. Votre personnage, sa position, la taille de l'écran et le navigateur sont joints automatiquement.</p>
    <textarea rows="6" maxLength={4000} placeholder="Ex. : après ma mort, la carte reste noire jusqu'au rechargement de la page…" value={body} onChange={e => setBody(e.target.value)} />
    <small className="note">{body.trim().length < 10 ? `${10 - body.trim().length} caractère(s) de plus au minimum` : `${body.length}/4000`}</small>
    <div className="bugthumbs">{imgs.map((im, i) => <figure key={im.url}><img src={im.url} alt={im.name} /><figcaption>{mo(im.size)}</figcaption>
      <button type="button" className="x" aria-label={`Retirer ${im.name}`} onClick={() => { URL.revokeObjectURL(im.url); setImgs(imgs.filter((_, j) => j !== i)); }}><X size={12} /></button></figure>)}
      {imgs.length < MAX_IMAGES && <label className="bugadd"><ImagePlus size={20} /><span>Ajouter une image<small>{imgs.length}/{MAX_IMAGES} · 2 Mo max (compressée)</small></span>
        <input type="file" accept="image/*" multiple onChange={add} /></label>}</div>
    {err && <p className="err" role="alert">{err}</p>}
    <div className="createrow"><button className="primary" disabled={busy || body.trim().length < 10}><Send size={14} /> {busy ? 'Envoi…' : 'Envoyer le signalement'}</button></div>
  </form>;
}
function History({ list, reload }) {
  const [open, setOpen] = useState(null), [r, setR] = useState(null);
  const load = id => api(`/reports/${id}`).then(setR);
  useEffect(() => { if (open) { load(open); reload(); } else setR(null); }, [open]);   // corps de bloc : ouvrir marque les réponses comme lues
  if (open) return <div><button className="sm" onClick={() => setOpen(null)}><ArrowLeft size={13} /> Mes signalements</button>
    {r ? <BugThread r={r} onSend={async b => { await api(`/reports/${open}/messages`, { body: b }); await load(open); reload(); }} /> : <p>…</p>}</div>;
  if (!list) return <p>…</p>;
  if (!list.reports.length) return <p className="note">Aucun signalement pour l'instant.</p>;
  return <div className="buglist">{list.reports.map(x => <button key={x.id} className={`bugrow${x.unread ? ' unread' : ''}`} onClick={() => setOpen(x.id)}>
    <span className="grow"><b>{x.excerpt}</b><small>{fmtDate(x.created_at)} · {x.images} image(s) · {x.messages} message(s)</small></span>
    <BugStatus r={x} />{x.unread > 0 && <em className="count" title="Nouveaux messages de l'équipe">{x.unread}</em>}</button>)}</div>;
}
export default function BugReport() {
  const { me } = useSelector(s => s.game), [tab, setTab] = useTab('bugs', ['new', 'history']), [list, setList] = useState(null);
  const reload = () => api('/reports').then(setList).catch(() => {});
  useEffect(() => { reload(); }, []);   // corps de bloc
  return <Panel title="Signaler un problème" wide>
    <Tabs tabs={[['new', 'Signaler', AlertTriangle], ['history', 'Mes signalements', ListChecks, list?.unread]]} value={tab} onChange={setTab} label="Signalements" />
    {tab === 'new' ? <NewReport me={me} done={() => { reload(); setTab('history'); }} /> : <History list={list} reload={reload} />}
  </Panel>;
}
