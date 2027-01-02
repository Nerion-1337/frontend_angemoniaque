import GfxChoice from './GfxChoice'; import { useEffect, useRef, useState } from 'react'; import { GameLinks, AdminLink, Logout } from './GameLinks'; import CharManager from './CharManager'; import AccountSettings from './AccountSettings'; import { Tabs, useTab } from './Tabs'; import { Users, UserCog } from 'lucide-react'; import { useDispatch } from 'react-redux'; import { Flame, Feather, User, Lock, Megaphone, MessagesSquare, Eye, EyeOff, Check, X as XIcon, ShieldCheck, Loader, BookOpen, Dna, Trophy } from 'lucide-react'; import { checklist, strength, passwordOk } from '../lib/password.js'; import { solve } from '../lib/pow.js'; import { api } from '../lib/api'; import { postAuth } from '../lib/postAuth'; import { A } from '../store'; import Backdrop from './Backdrop';
/** Jauge de solidité du mot de passe : barre animée (largeur et couleur), niveau, critères cochés au fil de la saisie. */
export function PasswordMeter({ pw, email }) {
  const s = strength(pw, email), list = checklist(pw, email);
  return <div className={`pwmeter${pw ? ' on' : ''}`} aria-live="polite"><div className="pwbar"><i style={{ width: `${s.pct}%`, background: s.color }} /></div>
    <div className="pwlvl"><span style={{ color: s.color }}>{s.label || 'Choisissez un mot de passe solide'}</span>{pw && <small>{s.pct} %</small>}</div>
    <ul className="pwlist">{list.map(([l, ok]) => <li key={l} className={ok ? 'ok' : ''}>{ok ? <Check size={13} /> : <XIcon size={13} />}{l}</li>)}</ul></div>;
}
/** Preuve de travail anti-robot calculée en arrière-plan pendant la saisie (≈ 1 s) ; renouvelée si elle expire ou a servi. */
function usePow(active) {
  const [st, setSt] = useState({ pow: null, busy: false, n: 0 });
  useEffect(() => { if (!active) return; const ac = new AbortController(); setSt(x => ({ ...x, pow: null, busy: true }));
    api('/auth/challenge').then(c => solve(c.token, { signal: ac.signal })).then(pow => setSt(x => ({ ...x, pow, busy: false }))).catch(() => setSt(x => ({ ...x, busy: false })));
    return () => ac.abort(); }, [active, st.n]);
  return [st.pow, st.busy, () => setSt(x => ({ ...x, n: x.n + 1 }))];
}
const Logo = () => <h1 className="wordmark">Augurion</h1>;
/** Liens de l'écran d'accueil : annonces, forum, pages légales (lisibles sans compte). */
export const HomeLinks = () => <nav className="homelinks"><a href="#histoire"><BookOpen size={14} /> L’histoire du jeu</a><a href="#forum"><MessagesSquare size={14} /> Annonces & forum</a><a href="#classement"><Trophy size={14} /> Classement</a><a href="#races"><Dna size={14} /> Races & rangs</a><a href="#legal/cgu">CGU</a><a href="#legal/privacy">Confidentialité</a><a href="#legal/legal">Mentions légales</a><a href="#legal/cookies">Cookies</a></nav>;
const GIcon = () => <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>;
/** Connexion avec Google : vraie (redirection) si les clés sont réglées, sinon simulée (email seulement) ; masquée si coupée. */
function GoogleLogin({ done }) {
  const [cfg, setCfg] = useState(null), [mock, setMock] = useState(false), [email, setEmail] = useState(''), [err, setErr] = useState('');
  useEffect(() => { api('/auth/google/config').then(setCfg).catch(() => setCfg({ mode: 'off' })); }, []);
  if (!cfg || cfg.mode === 'off') return null;
  const click = () => (cfg.mode === 'google' ? location.assign('/api/auth/google/start') : setMock(!mock));
  return <div className="glogin"><div className="or"><span>ou</span></div>
    <button type="button" className="gbtn" onClick={click}><GIcon /> Se connecter avec Google{cfg.mode === 'mock' && <small> (simulé)</small>}</button>
    {mock && <div className="gmock"><small>Mode simulé : aucune clé Google n'est réglée (GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET). Indiquez l'email du compte Google à simuler.</small>
      <div className="row"><input type="email" placeholder="vous@gmail.com" value={email} onChange={e => setEmail(e.target.value)} />
        <button type="button" className="primary" onClick={async () => { setErr(''); try { done(await api('/auth/google/mock', { email }), email); } catch (e) { setErr(e.message); } }}>Continuer</button></div>
      {err && <p className="err" role="alert">{err}</p>}</div>}
    <small className="gnote">En continuant avec Google, vous acceptez les <a href="#legal/cgu">CGU</a> et la <a href="#legal/privacy">politique de confidentialité</a>.</small></div>;
}
/** Trois dernières annonces (catégorie « annonces ») sur l'écran d'accueil. */
function LatestNews() {
  const [list, setList] = useState(null);
  useEffect(() => { api('/forum').then(async d => { const k = d.categories.find(c => c.kind === 'announce' && !c.denied); if (!k) return setList([]); setList((await api(`/forum/categories/${k.id}`)).topics.slice(0, 3)); }).catch(() => setList([])); }, []);
  if (!list?.length) return null;
  return <aside className="glass news"><h3><Megaphone size={16} /> Dernières annonces</h3>{list.map(t => <a key={t.id} href={`#forum/t/${t.id}`}><b>{t.title}</b><small>{new Date(t.created_at).toLocaleDateString('fr-FR')}</small></a>)}<a className="more" href="#forum">Toutes les annonces et le forum →</a></aside>;
}
export function Login() {
  const d = useDispatch(), [mode, setMode] = useState('login'), [info, setInfo] = useState(''), [unverified, setUnverified] = useState(false), forgot = mode === 'forgot', [f, set] = useState({ email: '', password: '', confirm: '', tos: false }), [err, setErr] = useState(() => { const e = sessionStorage.getItem('loginError') ?? ''; sessionStorage.removeItem('loginError'); return e; }), [busy, setBusy] = useState(false), [show, setShow] = useState(false), reg = mode === 'register';
  const [pow, powBusy, renewPow] = usePow(reg), honey = useRef();
  const submit = async e => {
    e.preventDefault(); setErr(''); setInfo(''); setUnverified(false);
    if (!/^\S+@\S+\.\S+$/.test(f.email)) return setErr('Adresse email invalide');
    if (forgot) { setBusy(true); try { await api('/auth/forgot', { email: f.email }); setInfo(`Si un compte existe pour ${f.email}, un lien pour choisir un nouveau mot de passe vient d’y être envoyé (valable 1 h).`); } catch (er) { setErr(er.message); } finally { setBusy(false); } return; }
    if (reg && !passwordOk(f.password, f.email)) return setErr('Mot de passe trop faible : suivez les critères sous le champ');
    if (reg && f.password !== f.confirm) return setErr('Les mots de passe ne correspondent pas');
    if (reg && !f.tos) return setErr('Acceptez les conditions générales d\'utilisation pour créer un compte');
    if (reg && !pow) return setErr('Vérification anti-robot en cours : un instant…');
    setBusy(true);
    try { const r = await api(reg ? '/auth/register' : '/auth/login', { email: f.email, password: f.password, ...(reg ? { acceptTos: true, pow, website: honey.current?.value ?? '' } : {}) });
      if (r.verify) { setMode('login'); setInfo(`Compte créé : ouvrez le lien envoyé à ${f.email} pour l’activer (pensez aux indésirables).`); setUnverified(true); return; }   // email à vérifier
      done(r, f.email); }
    catch (er) { setErr(er.message); setUnverified(/^Email non vérifié/.test(er.message)); if (reg) renewPow(); }   // une preuve ne sert qu'une fois
    finally { setBusy(false); }
  };
  const done = (r, email) => { const p = postAuth(r, email); d(A.setAuth(p.auth)); if (p.hash) location.hash = p.hash; };
  const field = k => ({ value: f[k], onChange: e => set({ ...f, [k]: e.target.value }) }), tab = m => () => { setMode(m); setErr(''); setInfo(''); setUnverified(false); };
  const resend = async () => { setErr(''); try { await api('/auth/verify/resend', { email: f.email }); setInfo(`Nouveau lien envoyé à ${f.email} (s’il s’agit bien d’un compte à activer).`); setUnverified(false); } catch (er) { setErr(er.message); } };
  return <><Backdrop /><main className="stage"><form className="glass auth" onSubmit={submit}>
    <Logo /><p className="tag">Anges, Démons et Hommes se disputent trois mondes.</p>
    <div className="seg" role="tablist"><button type="button" role="tab" aria-selected={!reg} className={!reg ? 'on' : ''} onClick={tab('login')}>{forgot ? 'Mot de passe oublié' : 'Connexion'}</button><button type="button" role="tab" aria-selected={reg} className={reg ? 'on' : ''} onClick={tab('register')}>Inscription</button></div>
    <label>Email<input type="email" autoComplete="email" {...field('email')} /></label>
    {forgot ? <p className="hint">Indiquez l’email de votre compte : vous recevrez un lien pour choisir un nouveau mot de passe.</p> : <>
    <label>Mot de passe<span className="pwfield"><input type={show ? 'text' : 'password'} autoComplete={reg ? 'new-password' : 'current-password'} {...field('password')} />
      <button type="button" className="pweye" aria-label={show ? 'Masquer le mot de passe' : 'Afficher le mot de passe'} onClick={() => setShow(!show)}>{show ? <EyeOff size={16} /> : <Eye size={16} />}</button></span></label>
    {reg && <PasswordMeter pw={f.password} email={f.email} />}
    {reg && <input ref={honey} name="website" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />}
    {reg && <label>Confirmer le mot de passe<input type="password" autoComplete="new-password" {...field('confirm')} /></label>}
    {reg && <label className="chk tos"><input type="checkbox" checked={f.tos} onChange={e => set({ ...f, tos: e.target.checked })} /><span>J'accepte les <a href="#legal/cgu">conditions générales d'utilisation</a> et la <a href="#legal/privacy">politique de confidentialité</a>.</span></label>}
    {reg && <small className="powstate">{pow ? <><ShieldCheck size={13} /> Vérification anti-robot prête</> : <><Loader size={13} className="spin" /> Vérification anti-robot en cours…</>}</small>}
    </>}
    <button className="primary" disabled={busy || (reg && (!passwordOk(f.password, f.email) || !pow))}>{busy ? 'Un instant…' : forgot ? 'Envoyer le lien' : reg ? 'Créer mon compte' : 'Se connecter'}</button>
    {!reg && <button type="button" className="linkbtn" onClick={tab(forgot ? 'login' : 'forgot')}>{forgot ? '← Retour à la connexion' : 'Mot de passe oublié ?'}</button>}
    {info && <p className="ok" role="status">{info}</p>}
    {err && <p className="err" role="alert">{err}</p>}{unverified && <button type="button" className="linkbtn" onClick={resend}>Renvoyer le lien d’activation</button>}
    {!forgot && <GoogleLogin done={done} />}<HomeLinks /></form><LatestNews /></main></>;
}
/** Écran après connexion : onglets Personnages, Mon compte (e-mail, mot de passe, déconnexion) et Le jeu (graphismes, liens, espace admin). */
export function CharSelect({ admin, mod }) {
  const d = useDispatch(), [tab, setTab] = useTab('charselect', ['chars', 'account', 'game']);
  return <><Backdrop /><main className="stage"><div className="glass auth wide"><Logo />
    <Tabs tabs={[['chars', 'Personnages', Users], ['account', 'Mon compte', UserCog], ['game', 'Le jeu', BookOpen]]} value={tab} onChange={setTab} label="Compte" />
    {tab === 'chars' && <CharManager play={c => d(A.setChar(c.id))} />}
    {tab === 'account' && <><AccountSettings /><h4>Session</h4><Logout /></>}
    {tab === 'game' && <><h4>Graphismes</h4><GfxChoice /><GameLinks mod={admin || mod}>{admin && <AdminLink />}</GameLinks></>}
  </div></main></>;
}
