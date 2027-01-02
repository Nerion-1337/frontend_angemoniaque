// Admin › Joueurs › Comptes › un compte : état (email, blocage) et actions — valider l'email sans le lien, renvoyer le lien
// d'activation, envoyer un lien de mot de passe, bloquer / débloquer (back card account-admin, migration 93) ; tutoriel (suivi ou non,
// relancé à la prochaine entrée en jeu) ; connexions : appareil, navigateur, IP, localisation, autres comptes sur la même IP.
import { useLatest } from '../lib/latest.js'; import { useEffect, useState } from 'react'; import { useDispatch } from 'react-redux';
import { MailCheck, Mail, KeyRound, Send, Ban, ShieldCheck, BadgeCheck, Clock, GraduationCap, RotateCcw, Monitor, Smartphone, Tablet, Users } from 'lucide-react';
import { Ad } from '../store/admin.js'; import { api } from '../lib/api.js'; import { leave } from './saveHook.js'; import { mailState, tutoState, flag, placeOf } from './accounts.js';
export default function AccountCard({ a, changed, openAccount }) {
  const d = useDispatch(), [busy, setBusy] = useState(false), m = mailState(a), t = tutoState(a);
  const run = async (path, body, ok) => { setBusy(true); try { await api(`/admin/accounts/${a.id}/${path}`, body); d(Ad.ok(ok)); changed(); } catch (e) { d(Ad.msg(e.message)); } finally { setBusy(false); } };
  const block = () => { if (a.blocked_at || window.confirm(`Bloquer le compte ${a.email} ? Il sera déconnecté et ne pourra plus se connecter.`))
    run('block', { blocked: !a.blocked_at }, a.blocked_at ? 'Compte débloqué' : 'Compte bloqué, sessions fermées'); };
  return <div className="acccard">
    <div className="accstate">
      <span className={`accpill ${m.key}`}>{m.key === 'ok' ? <BadgeCheck size={14} /> : <Clock size={14} />}{m.label}</span><small>{m.detail}</small>
      <span className={`accpill ${a.blocked_at ? 'blocked' : 'ok'}`}>{a.blocked_at ? <Ban size={14} /> : <ShieldCheck size={14} />}{a.blocked_at ? 'Compte bloqué' : 'Compte actif'}</span>
      {a.blocked_at && <small>depuis le {new Date(a.blocked_at).toLocaleString('fr-FR')}</small>}
      <span className={`accpill ${t.done ? 'ok' : 'pending'}`}><GraduationCap size={14} />{t.label}</span><small>{t.detail}</small>
    </div>
    <div className="accactions">
      <button onClick={() => leave() && d(Ad.compose({ to: a.email }))}><Send size={14} /> Écrire un email</button>
      {!a.verified_at && <button disabled={busy} onClick={() => run('verify', {}, 'Email validé')}><MailCheck size={14} /> Valider l’email</button>}
      {!a.verified_at && <button disabled={busy} onClick={() => run('mail', { kind: 'verify' }, 'Lien d’activation envoyé')}><Mail size={14} /> Renvoyer le lien d’activation</button>}
      <button disabled={busy} onClick={() => run('mail', { kind: 'reset' }, 'Lien de mot de passe envoyé')}><KeyRound size={14} /> Envoyer un lien de mot de passe</button>
      {t.done && <button disabled={busy} onClick={() => run('tutorial', {}, 'Tutoriel relancé : il s’ouvrira à sa prochaine entrée en jeu')}><RotateCcw size={14} /> Relancer le tutoriel</button>}
      {a.role !== 'admin' && <button disabled={busy} className={a.blocked_at ? '' : 'danger'} onClick={block}>{a.blocked_at ? <><ShieldCheck size={14} /> Débloquer</> : <><Ban size={14} /> Bloquer le compte</>}</button>}
    </div>
    <Logins id={a.id} openAccount={openAccount} />
  </div>;
}
const DEVICE = { téléphone: Smartphone, tablette: Tablet, ordinateur: Monitor };
const when = d => new Date(d).toLocaleString('fr-FR', { day: '2-digit', month: '2-digit', year: '2-digit', hour: '2-digit', minute: '2-digit' });
/** Connexions du compte (100 dernières combinaisons IP + navigateur) ; une IP vue sur d'autres comptes est mise en valeur. */
function Logins({ id, openAccount }) {
  const d = useDispatch(), [rows, setRows] = useState(null);
  const ask = useLatest();
  useEffect(() => { setRows(null); ask(api(`/admin/accounts/${id}/logins`), r => setRows(r.rows), e => d(Ad.msg(e.message))); }, [id]);
  if (!rows) return <small className="acclog-empty">Chargement des connexions…</small>;
  if (!rows.length) return <small className="acclog-empty">Aucune connexion enregistrée pour ce compte.</small>;
  const shared = rows.filter(r => r.others.length).length;
  return <div className="acclogins">
    <h4>Connexions <small>{rows.length} appareil(s) / IP{shared ? <> · <b className="accshared">{shared} IP partagée(s) avec d’autres comptes</b></> : ''}</small></h4>
    <div className="tablewrap"><table><thead><tr><th>Appareil</th><th>Navigateur</th><th>IP</th><th>Localisation</th><th>Vu</th><th>Autres comptes sur cette IP</th></tr></thead><tbody>
      {rows.map(r => { const I = DEVICE[r.device] ?? Monitor; return <tr key={r.ip + r.user_agent} className={r.others.length ? 'sharedip' : ''} title={r.user_agent}>
        <td><span className="accdev"><I size={15} />{r.device} · {r.os}</span></td><td>{r.browser}</td>
        <td><code>{r.ip}</code>{r.others.length > 0 && <span className="accpill blocked"><Users size={12} />partagée</span>}</td>
        <td>{flag(r.geo?.code)} {placeOf(r.geo)}</td>
        <td><small>{when(r.last_seen)}{r.hits > 1 ? ` · ${r.hits} sessions` : ''}<br />depuis le {when(r.first_seen)}</small></td>
        <td>{r.others.length ? r.others.map(o => <button key={o.id} className="sm linkish" onClick={() => openAccount?.(o.email)}>{o.email}{o.blocked ? ' (bloqué)' : ''}</button>) : <small>—</small>}</td></tr>; })}
    </tbody></table></div>
    <small className="acclog-src">Localisation approximative : <a href="https://db-ip.com" target="_blank" rel="noopener noreferrer">IP Geolocation by DB-IP</a> (base locale, aucune IP transmise).</small>
  </div>;
}
