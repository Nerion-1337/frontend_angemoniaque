// Admin › Emails : un message ouvert (en-têtes, contenu isolé, pièces jointes listées, répondre, supprimer).
import { useEffect, useState } from 'react'; import { useDispatch } from 'react-redux'; import { ArrowLeft, Reply, Trash2, Paperclip, Pencil } from 'lucide-react';
import { api } from '../lib/api.js'; import { Ad } from '../store/admin.js'; import { textToHtml } from '../lib/emails.js'; import { Empty, confirmDel } from './ui.jsx'; import MailFrame from './MailFrame.jsx';
const Line = ({ l, v }) => (v?.length ? <div><small>{l}</small> {Array.isArray(v) ? v.join(', ') : v}</div> : null);
export default function EmailView({ id, onBack, onReply, onEdit }) {
  const d = useDispatch(), [m, setM] = useState(null);
  useEffect(() => { api(`/admin/emails/${id}`).then(setM).catch(e => { d(Ad.msg(e.message)); onBack(); }); }, [id]);
  const del = async () => { if (!confirmDel(m.status === 'scheduled' ? 'cet envoi programmé' : 'cet email')) return; try { await api(`/admin/emails/${id}`, undefined, 'DELETE'); d(Ad.ok('Email supprimé')); onBack(); } catch (e) { d(Ad.msg(e.message)); } };
  if (!m) return <Empty>Chargement…</Empty>;
  return <div className="apanel">
    <div className="row"><button className="sm ghost" onClick={onBack}><ArrowLeft size={14} /> Retour</button><span className="grow" />
      {m.direction === 'in' && <button className="sm" onClick={() => onReply(m)}><Reply size={14} /> Répondre</button>}
      {m.status === 'scheduled' && <button className="sm" onClick={() => onEdit(m)}><Pencil size={14} /> Modifier</button>}
      {m.status !== 'sending' && <button className="sm danger" onClick={del}><Trash2 size={14} /> {m.status === 'scheduled' ? 'Annuler l’envoi' : 'Supprimer'}</button>}</div>
    <h3>{m.subject || '(sans objet)'}</h3>
    <div className="mailhead"><Line l="De" v={m.from_addr} /><Line l="À" v={m.to_addrs} /><Line l="Copie" v={m.cc_addrs} /><Line l="Copie cachée" v={m.bcc_addrs} /><Line l="Répondre à" v={m.reply_to} />
      <Line l={m.status === 'scheduled' ? 'Envoi prévu' : 'Date'} v={new Date(m.status === 'scheduled' ? m.scheduled_at : m.created_at).toLocaleString('fr-FR')} /><Line l="Écrit par" v={m.author} /></div>
    {m.status === 'failed' && <p className="err">Non envoyé : {m.error}</p>}
    <MailFrame html={m.html || textToHtml(m.body)} />
    {m.attachments.length > 0 && <div className="mailfiles"><Paperclip size={14} /> {m.attachments.map(a => `${a.name}${a.size ? ` (${Math.ceil(a.size / 1024)} Ko)` : ''}`).join(', ')} <small>Contenu non téléchargé : à ouvrir sur Resend.</small></div>}
  </div>;
}
