// Nom de guilde cliquable (classement, fiche joueur, carte de case, invitations) : ouvre la présentation publique de la guilde
// (blason, devise, description, membres) ; en jeu, sans guilde, on peut y postuler.
import { useEffect, useState } from 'react'; import { useSelector } from 'react-redux'; import { Shield, Crown, Send, Users, X, Check } from 'lucide-react';
import Modal from './Modal'; import { api } from '../lib/api';
import { RACE_NAME } from '../lib/raceColors'; export const RACE_FR = RACE_NAME;
export { RACE_COLOR } from '../lib/raceColors';
import { RACE_COLOR, isDark } from '../lib/raceColors';
/** Pastille ronde : initiale (race) ou numéro (palier), sur la couleur `c`. */
export const Badge = ({ c = '#8a8aa0', children, title }) => <span className={`gbadge${isDark(c) ? ' dark' : ''}`} style={{ '--c': c }} title={title}>{children}</span>;
function GuildView({ name, onClose }) {
  const me = useSelector(s => s.game?.me), [g, setG] = useState(null), [err, setErr] = useState(''), [sent, setSent] = useState(false), [busy, setBusy] = useState(false);
  useEffect(() => { let on = true; api(`/ranking/guild?name=${encodeURIComponent(name)}`).then(r => on && setG(r)).catch(e => on && setErr(e.message)); return () => { on = false; }; }, [name]);   // corps de bloc
  const apply = async () => { setBusy(true); setErr(''); try { await api('/guilds/apply', { characterId: me.id, name }); setSent(true); } catch (e) { setErr(e.message); } setBusy(false); };
  const chef = g?.members.find(m => m.leader), races = g ? [...new Set(g.members.map(m => m.race))] : [];
  return <Modal onClose={onClose} className="inv gview" label={`Guilde ${name}`}>
    <button className="gv-close" onClick={onClose} aria-label="Fermer"><X size={16} /></button>
    {!g ? <p className={err ? 'err' : 'note'}>{err || 'Chargement…'}</p> : <>
      <header className="gv-hero">
        <div className="gv-logo">{g.logo ? <img alt="" src={g.logo} /> : <Shield size={46} strokeWidth={1.4} />}</div>
        <div className="gv-title"><small>Guilde</small><h2>{g.name}</h2><span className="gv-tag">[{g.tag}]</span>
          {g.mantra && <p className="gv-mantra">« {g.mantra} »</p>}</div>
      </header>
      <div className="gv-stats">
        <span><Users size={14} /><b>{g.members.length}</b> membre{g.members.length > 1 ? 's' : ''}</span>
        {chef && <span><Crown size={14} />Chef : <b className="gv-name" style={{ '--c': RACE_COLOR[chef.race] }}>{chef.pseudo}</b></span>}
        <span className="gv-races">{races.map(r => <Badge key={r} c={RACE_COLOR[r]} title={RACE_FR[r] ?? r}>{(RACE_FR[r] ?? r).slice(0, 1)}</Badge>)}</span>
      </div>
      <section className="gv-desc"><h4>Présentation</h4>{g.description ? <p>{g.description}</p> : <p className="note">Cette guilde n'a pas encore écrit sa présentation.</p>}</section>
      {me && !me.guild_id && <div className="gv-apply">{sent ? <p className="gv-sent"><Check size={15} /> Candidature envoyée : la guilde vous répondra.</p>
        : <><span>Cette guilde vous intéresse ?</span><button className="primary" disabled={busy} onClick={apply}><Send size={14} /> Postuler</button></>}</div>}
      {err && <p className="err">{err}</p>}
      <section><h4>Membres</h4>
        <ul className="gv-members">{g.members.map(m => <li key={m.pseudo} className={m.leader ? 'lead' : ''} style={{ '--c': RACE_COLOR[m.race] ?? '#8a8aa0' }}>
          <span className="gv-av">{m.pseudo.slice(0, 1).toUpperCase()}</span>
          <span className="grow"><b>{m.pseudo}</b><small>{m.race_name ?? RACE_FR[m.race] ?? m.race} · {m.rank_name ?? '—'}</small></span>
          <span className="gv-rank">{m.leader && <Crown size={12} />}{m.guild_rank ?? 'Membre'}</span></li>)}</ul></section></>}
  </Modal>;
}
/** Nom de guilde : bouton qui ouvre sa présentation ; sans guilde, `fallback`. */
export default function GuildName({ name, fallback = '—' }) {
  const [open, setOpen] = useState(false);
  if (!name) return fallback;
  return <><button type="button" className="guildlink" title={`Voir la guilde ${name}`} onClick={e => { e.stopPropagation(); setOpen(true); }}>{name}</button>
    {open && <GuildView name={name} onClose={() => setOpen(false)} />}</>;
}
