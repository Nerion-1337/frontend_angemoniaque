// Admin › Emails › Écrire : nom avant @domaine, destinataires, objet, HTML et aperçu isolé (MailFrame).
import { useState } from 'react'; import { useDispatch } from 'react-redux'; import { Send, Eye, Code } from 'lucide-react';
import { api } from '../lib/api.js'; import { Ad } from '../store/admin.js'; import { splitAddrs, TEMPLATE } from '../lib/emails.js'; import MailFrame from './MailFrame.jsx';
export default function EmailCompose({ cfg, draft, onSent }) {
  const d = useDispatch(), [busy, setBusy] = useState(false), [view, setView] = useState(false);
  const [f, setF] = useState(() => ({ local: cfg.local || 'no-reply', name: 'Augurion', to: '', cc: '', bcc: '', subject: '', html: '', ...draft }));
  const set = k => e => setF(x => ({ ...x, [k]: e.target.value }));
  const send = async () => {
    const body = { local: f.local, name: f.name, to: splitAddrs(f.to), cc: splitAddrs(f.cc), bcc: splitAddrs(f.bcc), subject: f.subject, html: f.html, replyToId: f.replyToId ?? null };
    const n = body.to.length + body.cc.length + body.bcc.length;
    if (!window.confirm(`Envoyer cet email à ${n} destinataire(s) depuis ${f.local}@${cfg.domain} ?`)) return;
    setBusy(true);
    try { await api('/admin/emails/send', body); d(Ad.ok('Email envoyé')); onSent(); } catch (e) { d(Ad.msg(e.message)); } finally { setBusy(false); }
  };
  const model = () => { if (!f.html.trim() || window.confirm('Remplacer le contenu actuel par le modèle ?')) setF(x => ({ ...x, html: TEMPLATE })); };
  return <div className="apanel mailform">
    <div className="mailgrid">
      <label>Expéditeur<span className="mailfrom"><input value={f.local} onChange={set('local')} spellCheck={false} aria-label="Nom avant @" /><b>@{cfg.domain}</b></span></label>
      <label>Nom affiché<input value={f.name} maxLength={80} onChange={set('name')} /></label>
      <label>À<input value={f.to} onChange={set('to')} placeholder="joueur@exemple.fr, autre@exemple.fr" /></label>
      <label>Copie<input value={f.cc} onChange={set('cc')} /></label>
      <label>Copie cachée<input value={f.bcc} onChange={set('bcc')} /></label>
      <label>Objet<input value={f.subject} maxLength={250} onChange={set('subject')} /></label>
    </div>
    <div className="row"><b className="grow">Message (HTML)</b><button className="sm ghost" onClick={model}>Modèle Augurion</button>
      <button className="sm" onClick={() => setView(v => !v)}>{view ? <><Code size={14} /> Code HTML</> : <><Eye size={14} /> Voir le rendu</>}</button></div>
    {view ? <MailFrame html={f.html} title="Aperçu de l’email" /> : <textarea className="mailcode" value={f.html} onChange={set('html')} spellCheck={false} aria-label="Code HTML du message" />}
    <div className="row"><small className="grow">Aperçu isolé : scripts bloqués ; seules les images intégrées ou hébergées sur {window.location.host} s’y affichent.</small>
      <button className="primary" disabled={busy || cfg.provider === 'none' || !f.to.trim() || !f.subject.trim() || !f.html.trim()} onClick={send}><Send size={14} /> {busy ? 'Envoi…' : 'Envoyer'}</button></div>
  </div>;
}
