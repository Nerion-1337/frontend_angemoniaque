// Compte & paramètres : onglets Personnages (actif ; choisir, créer, supprimer, évoluer), Compte (e-mail, mot de passe) et Le jeu
// (histoire, forum, mentions légales, modération ; administration pour l'admin) ; session.
import { useSelector, useDispatch } from 'react-redux'; import CharManager from './CharManager'; import AccountSettings from './AccountSettings'; import { Tabs, useTab } from './Tabs';
import { Lock, Clock, Shield, LogOut, MapPin, Users, UserCog, ChevronRight, BookOpen, MessagesSquare, Scale, Gavel } from 'lucide-react';
import { api, setToken } from '../lib/api'; import { A } from '../store'; import { useDo } from '../lib/hooks'; import { Panel } from './Panels'; import { useRefreshMe } from './GameCanvas';
const RACE = { human: 'Humain', angel: 'Ange', demon: 'Démon' };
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

    {tab === 'game' && <div className="acc-links">
      <a className="acc-card link" href="#histoire"><BookOpen size={18} /><div className="grow"><b>L’histoire du jeu</b><small>Les trois mondes et leurs règles, racontés.</small></div><ChevronRight size={18} /></a>
      <a className="acc-card link" href="#forum"><MessagesSquare size={18} /><div className="grow"><b>Annonces & forum</b><small>Nouveautés, discussions, entraide.</small></div><ChevronRight size={18} /></a>
      <a className="acc-card link" href="#legal"><Scale size={18} /><div className="grow"><b>Mentions légales</b><small>CGU, confidentialité, cookies, règles.</small></div><ChevronRight size={18} /></a>
      {(auth?.admin || auth?.role === 'mod') && <a className="acc-card link" href="#forum/mod"><Gavel size={18} /><div className="grow"><b>Modération</b><small>Signalements du forum et bugs signalés par les joueurs.</small></div><ChevronRight size={18} /></a>}
    </div>}

    {tab === 'game' && auth?.admin && <><h4><Shield size={15} /> Administration</h4>
      <div className="acc-card"><div className="grow"><b>Simuler l'heure suivante</b><small>Régénération, gains par heure, effets horaires.</small></div>
        <button onClick={() => run(() => api('/admin/tick', undefined, 'POST'), () => d(A.toast('+1 heure appliquée')))}><Clock size={14} /> +1 h</button></div>
      <a className="acc-card link" href="#admin"><div className="grow"><b>Espace administrateur</b><small>Joueurs, contenus du jeu, cartes.</small></div><ChevronRight size={18} /></a></>}

    <h4>Session</h4>
    <button className="danger wide" onClick={async () => { await api('/auth/logout', undefined, 'POST').catch(() => {}); setToken(null); location.reload(); }}><LogOut size={14} /> Se déconnecter</button>
  </Panel>;
}
