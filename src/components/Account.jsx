// Compte & paramètres : onglets Personnages (actif ; choisir, créer, supprimer, évoluer), Compte (e-mail, mot de passe) et Le jeu
// (histoire, forum, mentions légales, modération ; administration pour l'admin) ; déconnexion dans l'onglet Compte seulement.
import { useSelector, useDispatch } from 'react-redux'; import CharManager from './CharManager'; import AccountSettings from './AccountSettings'; import { Tabs, useTab } from './Tabs';
import { Lock, Clock, Shield, MapPin, Users, UserCog, BookOpen, GraduationCap } from 'lucide-react'; import { TUTO_EVENT } from '../lib/tutorial.js'; import { GameLinks, AdminLink, Logout } from './GameLinks';
import { api } from '../lib/api'; import { A } from '../store'; import { useDo } from '../lib/hooks'; import { Panel } from './Panels'; import GfxChoice from './GfxChoice'; import { useRefreshMe } from './GameCanvas';
import { RACE_NAME as RACE } from '../lib/raceColors';
export const raceName = k => RACE[k] ?? k;
export default function Account() {
  const { me, auth } = useSelector(s => s.game), d = useDispatch(), run = useDo(), [tab, setTab] = useTab('account', ['chars', 'account', 'game']);
  const play = c => { d(A.setMe(null)); d(A.setChar(c.id)); d(A.setPanel(null)); };
  // Transformation du personnage actif : fiche rechargée (race, rang, position).
  const refresh = useRefreshMe(), changed = id => { if (id === me.id) refresh(); };
  return <Panel title="Compte & paramètres" wide>
    <Tabs tabs={[['chars', 'Personnages', Users], ['account', 'Compte', UserCog], ['game', 'Le jeu', BookOpen]]} value={tab} onChange={setTab} label="Compte et paramètres" />
    {tab === 'chars' && <>
      <section className="acc-card hero">
        <div className="avatar" aria-hidden="true">{me.pseudo.slice(0, 1).toUpperCase()}</div>
        <div className="grow"><b className="name">{me.pseudo} <Lock size={13} aria-label="pseudo définitif" /></b>
          <small>{raceName(me.race)} · {me.rank?.rank_name ?? '—'}</small>
          <small><MapPin size={12} /> Case {me.pos?.x}, {me.pos?.y}</small></div>
        <span className="pill">Actif</span>
      </section>
      <CharManager play={play} activeId={me.id} onChanged={changed} />
    </>}
    {tab === 'account' && <AccountSettings />}

    {tab === 'account' && <><h4>Session</h4><Logout /></>}

    {tab === 'game' && <><h4>Graphismes</h4><GfxChoice /><h4>Le jeu</h4><GameLinks mod={auth?.admin || auth?.role === 'mod'}>
      <div className="acc-card"><GraduationCap size={18} /><div className="grow"><b>Tutoriel</b><small>Revoir la présentation de l’interface et des actions.</small></div>
        <button onClick={() => dispatchEvent(new Event(TUTO_EVENT))}>Revoir</button></div>
      {auth?.admin && <><h4><Shield size={15} /> Administration</h4>
        <div className="acc-card"><div className="grow"><b>Simuler l'heure suivante</b><small>Régénération, gains par heure, effets horaires.</small></div>
          <button onClick={() => run(() => api('/admin/tick', undefined, 'POST'), () => d(A.toast('+1 heure appliquée')))}><Clock size={14} /> +1 h</button></div>
        <AdminLink /></>}
    </GameLinks></>}
  </Panel>;
}
