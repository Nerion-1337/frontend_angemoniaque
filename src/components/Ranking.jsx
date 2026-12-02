// Classement des joueurs (rang puis XP) : public (#classement, avec ou sans compte) et en jeu (barre d'accès). Fiche joueur
// réutilisée par les demandes de pacte et de foi : pseudo, rang, race, guilde.
import { useEffect, useState } from 'react'; import { Trophy } from 'lucide-react';
import { api } from '../lib/api'; import Pager from './Pager'; import GuildName from './GuildName';
import { rankingQuery } from '../lib/rankingQuery.js';
export const RACE_NAME = { human: 'Humain', angel: 'Ange', demon: 'Démon', nephilim: 'Néphilim' };
/** Pseudo · rang · race · guilde (même informations que le classement). */
export const raceOf = p => p.race_name ?? RACE_NAME[p.race] ?? p.race;
export const PlayerCard = ({ p }) => <span className="pcard"><b>{p.pseudo}</b><small>{p.rank_name ?? '—'} · {raceOf(p)}{p.guild && <> · <GuildName name={p.guild} /></>}</small></span>;

export const portraitUrl = pseudo => `/api/ranking/portrait/${encodeURIComponent(pseudo)}`;
/** Miniature de l'avatar (clic = agrandir) ; sans avatar : initiale sur la couleur de la race. */
const Avatar = ({ r, onZoom }) => r.has_portrait
  ? <button type="button" className="rk-av" title="Agrandir l'avatar" onClick={() => onZoom(r)}><img alt="" loading="lazy" src={portraitUrl(r.pseudo)} /></button>
  : <span className="rk-av none" aria-hidden="true">{r.pseudo.slice(0, 1).toUpperCase()}</span>;
export function RankingTable({ me }) {
  const [page, setPage] = useState(null), [data, setData] = useState(null), [err, setErr] = useState(''), [zoom, setZoom] = useState(null), [f, setF] = useState({ race: '', rank: '', guild: '' });
  const pick = (k, v) => { setF({ ...f, [k]: v }); setPage(null); };   // filtre changé : retour à la page du joueur (sinon la 1re)
  useEffect(() => {   // première ouverture en jeu : la page du joueur ; ensuite la page demandée
    api(`/ranking?${rankingQuery(page, me, f)}`).then(d => { setData(d); setErr(''); }).catch(e => setErr(e.message));
  }, [page, me, f]);
  if (err) return <p className="err">{err}</p>;
  if (!data) return <p className="fo-muted">Chargement du classement…</p>;
  return <div className="ranking">
    <p className="fo-muted">{data.total} joueurs, classés par rang puis par expérience.{data.position ? ` Vous êtes ${data.position}ᵉ.` : ''}</p>
    {data.filters && <div className="rk-filters">
      <label>Race<select value={f.race} onChange={e => pick('race', e.target.value)}><option value="">Toutes</option>{data.filters.races.map(r => <option key={r.key} value={r.key}>{r.name ?? RACE_NAME[r.key] ?? r.key}</option>)}</select></label>
      <label>Rang<select value={f.rank} onChange={e => pick('rank', e.target.value)}><option value="">Tous</option>{data.filters.ranks.map(r => <option key={r.rank} value={r.rank}>Palier {r.rank} · {r.names}</option>)}</select></label>
      <label>Guilde<select value={f.guild} onChange={e => pick('guild', e.target.value)}><option value="">Toutes</option><option value="-">Sans guilde</option>{data.filters.guilds.map(g => <option key={g} value={g}>{g}</option>)}</select></label>
      {(f.race || f.rank || f.guild) && <button type="button" className="sm" onClick={() => { setF({ race: '', rank: '', guild: '' }); setPage(null); }}>Tout afficher</button>}</div>}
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
