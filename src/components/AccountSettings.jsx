// Paramètres du compte (écran de choix des personnages et paramètres du jeu) : adresse e-mail, mode de connexion, changement du
// mot de passe — seulement pour un compte à mot de passe (un compte créé par Google n'en a pas).
import { useEffect, useState } from 'react'; import { Mail, KeyRound, Check } from 'lucide-react'; import { api } from '../lib/api'; import { PasswordMeter } from './Login';
import { passwordOk } from '../lib/password.js';
export default function AccountSettings() {
  const [me, setMe] = useState(null), [f, set] = useState({ current: '', next: '', again: '' }), [msg, setMsg] = useState(null);
  useEffect(() => { api('/auth/me').then(setMe).catch(e => setMsg({ err: e.message })); }, []);
  const v = k => e => set({ ...f, [k]: e.target.value });
  const ok = f.current && f.next && f.next === f.again && passwordOk(f.next, me?.email) && f.next !== f.current;
  const save = async e => { e.preventDefault(); try { setMsg(null); await api('/auth/password', { current: f.current, next: f.next }); set({ current: '', next: '', again: '' }); setMsg({ ok: 'Mot de passe modifié' }); } catch (er) { setMsg({ err: er.message }); } };
  if (!me) return <p className="note">{msg?.err ?? '…'}</p>;
  return <div className="accset">
    <h2>Mon compte</h2>
    <div className="acc-card"><Mail size={18} /><div className="grow"><b>{me.email}</b>
      <small>Connexion : {[me.hasPassword && 'mot de passe', me.google && 'Google'].filter(Boolean).join(' et ') || '—'}{me.admin ? ' · administrateur' : ''}</small></div></div>
    <h3><KeyRound size={16} /> Mot de passe</h3>
    {me.hasPassword ? <form className="pwform" onSubmit={save}>
      <label>Mot de passe actuel<input type="password" autoComplete="current-password" value={f.current} onChange={v('current')} /></label>
      <label>Nouveau mot de passe<input type="password" autoComplete="new-password" value={f.next} onChange={v('next')} /></label>
      <PasswordMeter pw={f.next} email={me.email} />
      <label>Confirmer le nouveau mot de passe<input type="password" autoComplete="new-password" value={f.again} onChange={v('again')} /></label>
      {f.again && f.again !== f.next && <small className="err">Les deux saisies diffèrent.</small>}
      <div className="createrow"><button className="primary" disabled={!ok}>Changer le mot de passe</button></div>
    </form> : <p className="note">Ce compte se connecte avec Google : son mot de passe se gère depuis votre compte Google.</p>}
    {msg?.ok && <p className="okmsg"><Check size={14} /> {msg.ok}</p>}{msg?.err && <p className="err" role="alert">{msg.err}</p>}
  </div>;
}
