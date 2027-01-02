// Onglet « Le jeu » (paramètres du jeu et écran de choix des personnages) : histoire, forum, mentions légales, modération ;
// et le bouton de déconnexion, affiché seulement dans l'onglet Compte.
import { ChevronRight, BookOpen, MessagesSquare, Trophy, Dna, ScrollText, Shield, Settings, LogOut } from 'lucide-react'; import { api, setToken } from '../lib/api';
/** Même ordre et mêmes icônes que les rubriques du haut (Forum.jsx). */
export function GameLinks({ mod, children }) {
  return <div className="acc-links">
    <a className="acc-card link" href="#histoire"><BookOpen size={18} /><div className="grow"><b>L’histoire du jeu</b><small>Les trois mondes et leurs règles, racontés.</small></div><ChevronRight size={18} /></a>
    <a className="acc-card link" href="#forum"><MessagesSquare size={18} /><div className="grow"><b>Annonces & forum</b><small>Nouveautés, discussions, entraide.</small></div><ChevronRight size={18} /></a>
    <a className="acc-card link" href="#classement"><Trophy size={18} /><div className="grow"><b>Classement</b><small>Les joueurs par rang et par expérience.</small></div><ChevronRight size={18} /></a>
    <a className="acc-card link" href="#races"><Dna size={18} /><div className="grow"><b>Races & rangs</b><small>Chaque race, ses rangs et comment les atteindre.</small></div><ChevronRight size={18} /></a>
    <a className="acc-card link" href="#legal"><ScrollText size={18} /><div className="grow"><b>Informations légales</b><small>CGU, confidentialité, cookies, règles.</small></div><ChevronRight size={18} /></a>
    {mod && <a className="acc-card link" href="#forum/mod"><Shield size={18} /><div className="grow"><b>Modération</b><small>Signalements du forum et bugs signalés par les joueurs.</small></div><ChevronRight size={18} /></a>}
    {children}
  </div>;
}
export const AdminLink = () => <a className="acc-card link" href="#admin"><Settings size={18} /><div className="grow"><b>Espace administrateur</b><small>Joueurs, contenus du jeu, cartes.</small></div><ChevronRight size={18} /></a>;
export const Logout = ({ className = 'danger wide' }) => <button className={className} onClick={async () => { await api('/auth/logout', undefined, 'POST').catch(() => {}); setToken(null); location.reload(); }}><LogOut size={14} /> Se déconnecter</button>;
