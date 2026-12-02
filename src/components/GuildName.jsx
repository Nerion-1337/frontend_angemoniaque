// Nom de guilde cliquable (classement, fiche joueur, carte de case, invitations) : ouvre la présentation publique de la guilde
// (logo, devise, description, membres) ; en jeu, sans guilde, on peut y postuler.
import { useEffect, useState } from 'react'; import { useSelector } from 'react-redux'; import { Shield, Crown, Send } from 'lucide-react';
import Modal from './Modal'; import { api } from '../lib/api';
const RACE_FR = { human: 'Humain', angel: 'Ange', demon: 'Démon', nephilim: 'Néphilim' };
function GuildView({ name, onClose }) {
  const me = useSelector(s => s.game?.me), [g, setG] = useState(null), [err, setErr] = useState(''), [sent, setSent] = useState(false), [busy, setBusy] = useState(false);
  useEffect(() => { api(`/ranking/guild?name=${encodeURIComponent(name)}`).then(setG).catch(e => setErr(e.message)); }, [name]);   // corps de bloc
  const apply = async () => { setBusy(true); setErr(''); try { await api('/guilds/apply', { characterId: me.id, name }); setSent(true); } catch (e) { setErr(e.message); } setBusy(false); };
  return <Modal onClose={onClose} className="inv gview" label={`Guilde ${name}`}>
    <div className="banner"><h3>Guilde</h3><button className="x2" onClick={onClose} aria-label="Fermer">×</button></div>
    {!g ? <p className={err ? 'err' : 'note'}>{err || 'Chargement…'}</p> : <>
      <div className="emblem">{g.logo ? <img alt="" src={g.logo} /> : <Shield size={56} />}<h3>{g.name}</h3><span className="pill">[{g.tag}]</span>
        {g.mantra && <p className="mantra">« {g.mantra} »</p>}</div>
      {g.description && <p className="gdesc">{g.description}</p>}
      {me && !me.guild_id && <div className="gapply">{sent ? <p className="note">Candidature envoyée : la guilde vous répondra.</p>
        : <button className="primary" disabled={busy} onClick={apply}><Send size={14} /> Postuler</button>}</div>}
      {err && <p className="err">{err}</p>}
      <h4>Membres ({g.members.length})</h4>
      <div className="tablewrap"><table><thead><tr><th>Pseudo</th><th>Race</th><th>Rang</th><th>Rang de guilde</th></tr></thead>
        <tbody>{g.members.map(m => <tr key={m.pseudo}><td><b className={`rc-${m.race}`}>{m.pseudo}</b></td><td>{m.race_name ?? RACE_FR[m.race] ?? m.race}</td><td>{m.rank_name ?? '—'}</td>
          <td>{m.leader && <Crown size={12} className="crown" />} {m.guild_rank ?? '—'}</td></tr>)}</tbody></table></div></>}
  </Modal>;
}
/** Nom de guilde : bouton qui ouvre sa présentation ; sans guilde, `fallback`. */
export default function GuildName({ name, fallback = '—' }) {
  const [open, setOpen] = useState(false);
  if (!name) return fallback;
  return <><button type="button" className="guildlink" title={`Voir la guilde ${name}`} onClick={e => { e.stopPropagation(); setOpen(true); }}>{name}</button>
    {open && <GuildView name={name} onClose={() => setOpen(false)} />}</>;
}
