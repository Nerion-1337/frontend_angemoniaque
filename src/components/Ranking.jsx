// Classement des joueurs (rang puis XP) : public (#classement, avec ou sans compte) et en jeu (barre d'accès). Fiche joueur
// réutilisée par les demandes de pacte et de foi : pseudo, rang, race, guilde.
import { useEffect, useState } from 'react'; import { Trophy } from 'lucide-react';
import { api } from '../lib/api'; import Pager from './Pager'; import GuildName from './GuildName';
import { rankingQuery, guildSuggest } from '../lib/rankingQuery.js'; import { Badge, RACE_COLOR } from './GuildName';
export const RACE_NAME = { human: 'Humain', angel: 'Ange', demon: 'Démon', nephilim: 'Néphilim' };
/** Pseudo · rang · race · guilde (même informations que le classement). */
export const raceOf = p => p.race_name ?? RACE_NAME[p.race] ?? p.race;
export const PlayerCard = ({ p }) => <span className="pcard"><b>{p.pseudo}</b><small>{p.rank_name ?? '—'} · {raceOf(p)}{p.guild && <> · <GuildName name={p.guild} /></>}</small></span>;

export const portraitUrl = pseudo => `/api/ranking/portrait/${encodeURIComponent(pseudo)}`;
/** Miniature de l'avatar (clic = agrandir) ; sans avatar : initiale sur la couleur de la race. */
const Avatar = ({ r, onZoom }) => r.has_portrait
  ? <button type="button" className="rk-av" title="Agrandir l'avatar" onClick={() => onZoom(r)}><img alt="" loading="lazy" src={portraitUrl(r.pseudo)} /></button>
  : <span className="rk-av none" aria-hidden="true">{r.pseudo.slice(0, 1).toUpperCase()}</span>;
/** Filtres : races (initiale dans un cercle de la couleur de la race), paliers (numéro dans un cercle), guilde (champ libre + 5 suggestions). */
function Filters({ filters, f, pick, reset }) {
  const [text, setText] = useState(f.guild === '-' ? 'Sans guilde' : f.guild), [open, setOpen] = useState(false), sugg = guildSuggest(filters.guilds, text);
  useEffect(() => { if (!f.guild) setText(''); }, [f.guild]);   // corps de bloc : « Tout afficher » vide le champ
  const choose = g => { setText(g === '-' ? 'Sans guilde' : g); setOpen(false); pick('guild', g); };
  return <div className="rk-filters">
    <div className="rk-fgroup" role="group" aria-label="Filtrer par race"><small>Race</small><div className="rk-chips">{filters.races.map(r => { const on = f.race === r.key;
      return <button key={r.key} type="button" className={`rk-chip${on ? ' on' : ''}${f.race && !on ? ' dim' : ''}`} aria-pressed={on} title={r.name ?? RACE_NAME[r.key] ?? r.key} onClick={() => pick('race', on ? '' : r.key)}>
        <Badge c={RACE_COLOR[r.key]}>{(r.name ?? RACE_NAME[r.key] ?? r.key).slice(0, 1).toUpperCase()}</Badge></button>; })}</div></div>
    <div className="rk-fgroup" role="group" aria-label="Filtrer par rang"><small>Rang</small><div className="rk-chips">{filters.ranks.map(r => { const on = String(f.rank) === String(r.rank);
      return <button key={r.rank} type="button" className={`rk-chip${on ? ' on' : ''}${f.rank !== '' && !on ? ' dim' : ''}`} aria-pressed={on} title={`Palier ${r.rank} : ${r.names}`} onClick={() => pick('rank', on ? '' : r.rank)}>
        <Badge c="#f0d28a">{r.rank}</Badge></button>; })}</div></div>
    <div className="rk-fgroup rk-guild"><small>Guilde</small>
      <input value={text} placeholder="Nom de la guilde…" aria-label="Filtrer par guilde" onFocus={() => setOpen(true)} onBlur={() => setTimeout(() => setOpen(false), 150)}
        onChange={e => { setText(e.target.value); setOpen(true); if (!e.target.value) pick('guild', ''); }} onKeyDown={e => { if (e.key === 'Enter' && sugg[0]) choose(sugg[0]); if (e.key === 'Escape') setOpen(false); }} />
      {open && <ul className="rk-sugg" role="listbox">{sugg.map(g => <li key={g}><button type="button" onMouseDown={e => e.preventDefault()} onClick={() => choose(g)}>{g}</button></li>)}
        <li><button type="button" className="none" onMouseDown={e => e.preventDefault()} onClick={() => choose('-')}>Sans guilde</button></li></ul>}</div>
    {(f.race || f.rank !== '' || f.guild) && <button type="button" className="sm rk-reset" onClick={reset}>Tout afficher</button>}
  </div>;
}
export function RankingTable({ me }) {
  const [page, setPage] = useState(null), [data, setData] = useState(null), [err, setErr] = useState(''), [zoom, setZoom] = useState(null), [f, setF] = useState({ race: '', rank: '', guild: '' });
  const pick = (k, v) => { setF({ ...f, [k]: v }); setPage(null); };   // filtre changé : retour à la page du joueur (sinon la 1re)
  useEffect(() => {   // première ouverture en jeu : la page du joueur ; ensuite la page demandée
    api(`/ranking?${rankingQuery(page, me, f)}`).then(d => { setData(d); setErr(''); }).catch(e => setErr(e.message));
  }, [page, me, f]);
  if (err) return <p className="err">{err}</p>;
  if (!data) return <p className="fo-muted">Chargement du classement…</p>;
  return <div className="ranking">
    <p className="fo-muted">{data.total} joueur{data.total > 1 ? 's' : ''}, classé{data.total > 1 ? 's' : ''} par rang puis par expérience.{data.position ? ` Vous êtes ${data.position}ᵉ.` : ''}</p>
    {data.filters && <Filters filters={data.filters} f={f} pick={pick} reset={() => { setF({ race: '', rank: '', guild: '' }); setPage(null); }} />}
    <div className="tablewrap"><table><thead><tr><th>#</th><th>Pseudo</th><th>Rang</th><th>Race</th><th>Guilde</th></tr></thead>
      <tbody>{data.rows.map(r => <tr key={r.pos} className={`race-${r.race}${r.pseudo === me ? ' me' : ''}`}><td>{r.pos}</td>
        <td><span className="rk-who"><Avatar r={r} onZoom={setZoom} /><b className="rk-name">{r.pseudo}</b></span></td><td>{r.rank_name}</td>
        <td><span className="rk-race"><i aria-hidden="true" />{raceOf(r)}</span></td><td><GuildName name={r.guild} /></td></tr>)}</tbody></table></div>
    {!data.rows.length && <p className="fo-muted">Aucun joueur pour ces critères.</p>}
    {zoom && <div className="rk-zoom" role="dialog" aria-label={`Avatar de ${zoom.pseudo}`} onClick={() => setZoom(null)}>
      <figure className={`race-${zoom.race}`} onClick={e => e.stopPropagation()}><img alt={`Avatar de ${zoom.pseudo}`} src={portraitUrl(zoom.pseudo)} />
        <figcaption><b>{zoom.pseudo}</b> · {zoom.rank_name} · {raceOf(zoom)}</figcaption><button className="x" aria-label="Fermer" onClick={() => setZoom(null)}>×</button></figure></div>}
    <Pager page={data.page} pages={data.pages} onPage={setPage} label="Pages du classement" />
  </div>;
}
export const RankingTitle = () => <h2 className="fo-h"><Trophy size={18} /> Classement</h2>;
