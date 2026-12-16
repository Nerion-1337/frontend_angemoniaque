// Liens reçus par email (back routes/auth.ts) : #verify/<jeton> active le compte et connecte ; #reset/<jeton> fait choisir un
// nouveau mot de passe (toutes les sessions ouvertes sont alors fermées). Le jeton reste dans le # : jamais envoyé au serveur web.
import { useEffect, useState } from 'react'; import { useDispatch } from 'react-redux'; import { Eye, EyeOff } from 'lucide-react';
import { api } from '../lib/api'; import { postAuth } from '../lib/postAuth'; import { passwordOk } from '../lib/password.js'; import { A } from '../store';
import { PasswordMeter } from './Login'; import Backdrop from './Backdrop';
const leave = () => { history.replaceState(null, '', location.pathname + location.search); dispatchEvent(new HashChangeEvent('hashchange')); };
function Verify({ token }) {
  const d = useDispatch(), [err, setErr] = useState('');
  useEffect(() => { api('/auth/verify', { token }).then(r => { const p = postAuth(r, r.email); d(A.setAuth(p.auth)); leave(); if (p.hash) location.hash = p.hash; }).catch(e => setErr(e.message)); }, [token]);
  return err ? <><p className="err" role="alert">{err}</p><p className="hint">Connectez-vous : un nouveau lien vous sera proposé.</p><button className="primary" onClick={leave}>Retour à la connexion</button></>
    : <p role="status">Activation du compte…</p>;
}
function Reset({ token }) {
  const [f, set] = useState({ pw: '', again: '' }), [show, setShow] = useState(false), [st, setSt] = useState({ busy: false, err: '', done: false });
  const ok = passwordOk(f.pw) && f.pw === f.again;
  const submit = async e => { e.preventDefault(); setSt({ busy: true, err: '', done: false });
    try { await api('/auth/reset', { token, password: f.pw }); setSt({ busy: false, err: '', done: true }); } catch (er) { setSt({ busy: false, err: er.message, done: false }); } };
  if (st.done) return <><p className="ok" role="status">Mot de passe changé. Toutes les sessions ouvertes ont été fermées : reconnectez-vous.</p><button className="primary" onClick={leave}>Se connecter</button></>;
  return <form onSubmit={submit}>
    <label>Nouveau mot de passe<span className="pwfield"><input type={show ? 'text' : 'password'} autoComplete="new-password" value={f.pw} onChange={e => set({ ...f, pw: e.target.value })} />
      <button type="button" className="pweye" aria-label={show ? 'Masquer le mot de passe' : 'Afficher le mot de passe'} onClick={() => setShow(!show)}>{show ? <EyeOff size={16} /> : <Eye size={16} />}</button></span></label>
    <PasswordMeter pw={f.pw} />
    <label>Confirmer<input type="password" autoComplete="new-password" value={f.again} onChange={e => set({ ...f, again: e.target.value })} /></label>
    {f.again && f.pw !== f.again && <p className="err">Les mots de passe ne correspondent pas</p>}
    <button className="primary" disabled={!ok || st.busy}>{st.busy ? 'Un instant…' : 'Changer le mot de passe'}</button>
    {st.err && <p className="err" role="alert">{st.err}</p>}
    <button type="button" className="linkbtn" onClick={leave}>← Retour à la connexion</button>
  </form>;
}
export default function AuthLink({ link: [kind, token] }) {
  return <><Backdrop /><main className="stage"><div className="glass auth"><h1 className="wordmark">Angemoniaque</h1>
    <h3>{kind === 'verify' ? 'Activation du compte' : 'Nouveau mot de passe'}</h3>
    {kind === 'verify' ? <Verify token={token} /> : <Reset token={token} />}</div></main></>;
}
