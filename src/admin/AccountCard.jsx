// Admin › Joueurs › Comptes › un compte : état (email, blocage) et actions — valider l'email sans le lien, renvoyer le lien
// d'activation, envoyer un lien de mot de passe, bloquer / débloquer (back card account-admin, migration 93).
import { useState } from 'react'; import { useDispatch } from 'react-redux';
import { MailCheck, Mail, KeyRound, Ban, ShieldCheck, BadgeCheck, Clock } from 'lucide-react';
import { Ad } from '../store/admin.js'; import { api } from '../lib/api.js'; import { mailState } from './accounts.js';
export default function AccountCard({ a, changed }) {
  const d = useDispatch(), [busy, setBusy] = useState(false), m = mailState(a);
  const run = async (path, body, ok) => { setBusy(true); try { await api(`/admin/accounts/${a.id}/${path}`, body); d(Ad.ok(ok)); changed(); } catch (e) { d(Ad.msg(e.message)); } finally { setBusy(false); } };
  const block = () => { if (a.blocked_at || window.confirm(`Bloquer le compte ${a.email} ? Il sera déconnecté et ne pourra plus se connecter.`))
    run('block', { blocked: !a.blocked_at }, a.blocked_at ? 'Compte débloqué' : 'Compte bloqué, sessions fermées'); };
  return <div className="acccard">
    <div className="accstate">
      <span className={`accpill ${m.key}`}>{m.key === 'ok' ? <BadgeCheck size={14} /> : <Clock size={14} />}{m.label}</span><small>{m.detail}</small>
      <span className={`accpill ${a.blocked_at ? 'blocked' : 'ok'}`}>{a.blocked_at ? <Ban size={14} /> : <ShieldCheck size={14} />}{a.blocked_at ? 'Compte bloqué' : 'Compte actif'}</span>
      {a.blocked_at && <small>depuis le {new Date(a.blocked_at).toLocaleString('fr-FR')}</small>}
    </div>
    <div className="accactions">
      {!a.verified_at && <button disabled={busy} onClick={() => run('verify', {}, 'Email validé')}><MailCheck size={14} /> Valider l’email</button>}
      {!a.verified_at && <button disabled={busy} onClick={() => run('mail', { kind: 'verify' }, 'Lien d’activation envoyé')}><Mail size={14} /> Renvoyer le lien d’activation</button>}
      <button disabled={busy} onClick={() => run('mail', { kind: 'reset' }, 'Lien de mot de passe envoyé')}><KeyRound size={14} /> Envoyer un lien de mot de passe</button>
      {a.role !== 'admin' && <button disabled={busy} className={a.blocked_at ? '' : 'danger'} onClick={block}>{a.blocked_at ? <><ShieldCheck size={14} /> Débloquer</> : <><Ban size={14} /> Bloquer le compte</>}</button>}
    </div>
  </div>;
}
