// Admin › Emails › Écrire : nom avant @domaine, destinataires (joueurs proposés, AddrInput), modèle, HTML avec aperçu isolé, envoi immédiat ou programmé.
import { useEffect, useState } from 'react'; import { useDispatch } from 'react-redux'; import { Send, Clock } from 'lucide-react';
import { api } from '../lib/api.js'; import { Ad } from '../store/admin.js'; import { splitAddrs, applyTemplate, toLocalInput } from '../lib/emails.js'; import AddrInput from './AddrInput.jsx'; import HtmlEditor from './HtmlEditor.jsx';
export default function EmailCompose({ cfg, draft, onSent }) {
  const d = useDispatch(), [busy, setBusy] = useState(false), [tpls, setTpls] = useState([]);
  const [f, setF] = useState(() => ({ local: cfg.local || 'no-reply', name: 'Augurion', to: '', cc: '', bcc: '', subject: '', html: '', at: '', ...draft }));
  const put = k => v => setF(x => ({ ...x, [k]: v })), set = k => e => put(k)(e.target.value);
  useEffect(() => { api('/admin/emails/templates').then(setTpls).catch(e => d(Ad.msg(e.message))); }, []);
  const send = async () => {
    const at = f.at ? new Date(f.at) : null; if (at && !(at.getTime() > Date.now())) { d(Ad.msg('La date d’envoi est déjà passée')); return; }
    const body = { local: f.local, name: f.name, to: splitAddrs(f.to), cc: splitAddrs(f.cc), bcc: splitAddrs(f.bcc), subject: f.subject, html: f.html, replyToId: f.replyToId ?? null, sendAt: at?.toISOString() ?? null, replaceId: f.replaceId ?? null };
    const n = body.to.length + body.cc.length + body.bcc.length;
    if (!window.confirm(`${at ? `Programmer cet email pour le ${at.toLocaleString('fr-FR', { dateStyle: 'full', timeStyle: 'short' })}` : 'Envoyer cet email maintenant'} à ${n} destinataire(s) depuis ${f.local}@${cfg.domain} ?`)) return;
    setBusy(true);
    try { await api('/admin/emails/send', body); d(Ad.ok(at ? 'Envoi programmé' : 'Email envoyé')); onSent(!!at); } catch (e) { d(Ad.msg(e.message)); } finally { setBusy(false); }
  };
  const insert = e => { const t = tpls.find(x => x.id === Number(e.target.value)); if (!t) return;
    if (f.replyToId || !f.html.trim() || window.confirm(`Remplacer le contenu actuel par le modèle « ${t.name} » ?`)) setF(x => applyTemplate(x, t)); };
  return <div className="apanel mailform">
    {f.replaceId && <p className="empty">Vous modifiez un envoi programmé : il est remplacé à l’enregistrement. Videz la date pour l’envoyer tout de suite.</p>}
    <div className="mailgrid">
      <label>Expéditeur<span className="mailfrom"><input value={f.local} onChange={set('local')} spellCheck={false} aria-label="Nom avant @" /><b>@{cfg.domain}</b></span></label>
      <label>Nom affiché<input value={f.name} maxLength={80} onChange={set('name')} /></label>
      <AddrInput label="À" value={f.to} onChange={put('to')} placeholder="Email ou pseudo d’un joueur, ou toute autre adresse" />
      <AddrInput label="Copie" value={f.cc} onChange={put('cc')} />
      <AddrInput label="Copie cachée" value={f.bcc} onChange={put('bcc')} />
      <label>Objet<input value={f.subject} maxLength={250} onChange={set('subject')} /></label>
    </div>
    <HtmlEditor value={f.html} onChange={put('html')}>
      <select value="" onChange={insert} aria-label="Insérer un modèle"><option value="">Insérer un modèle…</option>{tpls.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}</select></HtmlEditor>
    <div className="row mailsend"><label><Clock size={14} /> Envoyer le <input type="datetime-local" value={f.at} min={toLocalInput(Date.now())} onChange={set('at')} /></label>
      {f.at ? <button className="sm ghost" onClick={() => put('at')('')}>Tout de suite</button> : <small>vide = tout de suite</small>}<span className="grow" />
      <button className="primary" disabled={busy || cfg.provider === 'none' || !f.to.trim() || !f.subject.trim() || !f.html.trim()} onClick={send}>{f.at ? <Clock size={14} /> : <Send size={14} />} {busy ? 'Envoi…' : f.at ? 'Programmer' : 'Envoyer'}</button></div>
  </div>;
}
