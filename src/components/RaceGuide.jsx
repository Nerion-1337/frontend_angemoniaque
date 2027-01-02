// « Races & rangs » (#races, public) : une race à la fois — présentation, accès, puis l'échelle de ses rangs (caractéristiques, places, conditions).
// Tout vient du serveur à l'ouverture (GET /ranking/guide) : suit les modifications de l'admin ; un élément masqué s'affiche « gardé secret ».
import { useEffect, useState } from 'react'; import { Lock, Sparkles, Shield, Wand2, DoorOpen, Users } from 'lucide-react';
import { api } from '../lib/api'; import { STATS, statMax, barPct, fmt, placesText, sensText, entryText, DIVINE, accent } from '../lib/raceGuide.js';
import { Preview } from './LookPreview.jsx'; import { person } from '../three/entities.js'; import './raceguide.css';
const make = d => person(d.race, false, d.rank, d.look);
const Secret = ({ children }) => <p className="rg-secret"><Lock size={14} aria-hidden="true" /> {children}</p>;
const List = ({ title, items }) => items.length > 0 && <div className="rg-cond"><small>{title}</small><ul>{items.map(t => <li key={t}>{t}</li>)}</ul></div>;
const Path = ({ p }) => <div className="rg-path"><h5>{p.mode === 'temporary' ? `Passage temporaire, pour ${p.hours} h` : 'Passage définitif'}</h5><List title="Il faut" items={p.need} /><List title="Cela coûte" items={p.cost} /></div>;
function Ways({ r, s }) {
  if (s.first) return <p className="rg-start"><Sparkles size={14} aria-hidden="true" /> Rang de départ{!r.hidden.includes('access') && !r.selectable && ', obtenu dès la transformation'}.</p>;
  if (s.hidden.includes('req')) return <Secret>Les conditions pour atteindre ce rang sont gardées secrètes.</Secret>;
  if (!s.paths.length && !s.divine) return <p className="rg-start">Aucun passage ouvert vers ce rang pour le moment.</p>;
  return <div className="rg-paths">{s.paths.map(p => <Path key={p.mode} p={p} />)}
    {s.divine && <div className="rg-path"><h5>Par les objets divins</h5><p>Détenir {s.divine.count} {DIVINE[s.divine.kind]} en étant au rang juste en dessous : la montée est immédiate.</p></div>}</div>;
}
function Rank({ r, s, max, on, show }) {
  return <li className={`rg-rank${on ? ' on' : ''}`}>
    <button type="button" className="rg-step" aria-pressed={on} title={`Voir l’apparence du rang ${s.name}`} onClick={show}>{s.rank}</button>
    <div className="rg-card"><header><h4>{s.name}</h4>{s.cap && <span className="rg-cap"><Users size={13} aria-hidden="true" /> {placesText(s.cap)}</span>}</header>
      {s.stats ? <dl className="rg-stats">{STATS.filter(([k]) => s.stats[k] != null).map(([k, l]) => <div key={k}><dt>{l}</dt><dd>{fmt(s.stats[k])}</dd><i aria-hidden="true"><b style={{ width: `${barPct(s.stats[k], max[k])}%` }} /></i></div>)}</dl>
        : <Secret>Les caractéristiques de ce rang sont gardées secrètes.</Secret>}
      <Ways r={r} s={s} /></div></li>;
}
function Access({ r }) {
  if (r.hidden.includes('access')) return <Secret>La voie qui mène à cette race est gardée secrète.</Secret>;
  return <div className="rg-access"><p><DoorOpen size={16} aria-hidden="true" /> {entryText(r)}</p>
    {r.access.length > 0 && <div className="rg-paths">{r.access.map((g, i) => <div key={i} className="rg-path"><h5>{r.access.length > 1 ? `Transformation, voie ${i + 1}` : 'Transformation'}</h5>
      <List title="Il faut" items={g.need.length ? g.need : ['aucune condition']} />{g.consume && <small className="fo-muted">Objets, ressources et or sont consommés.</small>}</div>)}</div>}</div>;
}
export default function RaceGuide() {
  const [d, setD] = useState(null), [err, setErr] = useState(''), [key, setKey] = useState(null), [rankId, setRank] = useState(null);
  useEffect(() => { api('/ranking/guide').then(setD).catch(e => setErr(e.message)); }, []);
  if (err) return <p className="err">{err}</p>; if (!d) return <p className="fo-muted">Chargement…</p>;
  const r = d.races.find(x => x.key === key) ?? d.races[0]; if (!r) return <p className="fo-muted">Aucune race à présenter pour le moment.</p>;
  const max = statMax(d.races), s = r.ranks.find(x => x.id === rankId) ?? r.ranks[0];
  return <article className="rg" style={{ '--rc': accent(r.color) }}>
    <div className="rg-tabs" role="tablist" aria-label="Races">{d.races.map(x => <button key={x.key} type="button" role="tab" aria-selected={x.key === r.key} className={x.key === r.key ? 'on' : ''} style={{ '--rc': accent(x.color) }} onClick={() => { setKey(x.key); setRank(null); }}>
      <img alt="" src={`/api/ranking/race-avatar/${encodeURIComponent(x.key)}`} width="34" height="34" />{x.name}</button>)}</div>
    <section className="rg-hero">
      {s && <figure><Preview size={230} make={make} design={{ key: `${s.look ?? 'auto'}:${r.key}:${s.rank}`, look: s.look, race: r.key, rank: s.rank }} /><figcaption>{s.name}</figcaption></figure>}
      <div className="rg-intro"><h2>{r.name}</h2>{r.text && <p className="rg-text">{r.text}</p>}<Access r={r} />
        {r.traits && <ul className="rg-traits"><li><Shield size={15} aria-hidden="true" /> Dégâts physiques reçus : <b>{sensText(r.traits.phys)}</b></li><li><Wand2 size={15} aria-hidden="true" /> Dégâts magiques reçus : <b>{sensText(r.traits.magic)}</b></li></ul>}</div></section>
    <h3 className="rg-h">Les rangs</h3>
    <ol className="rg-ranks">{r.ranks.map(x => <Rank key={x.id} r={r} s={x} max={max} on={x.id === s.id} show={() => { setRank(x.id); document.querySelector('.rg-hero')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }} />)}</ol>
    {d.dethrone && r.ranks.some(x => x.cap && !(x.cap.percent >= 100)) && <p className="rg-note">Quand un rang est complet, sa place peut être prise à un détenteur qui se trouve au Monde des Morts.</p>}
  </article>;
}
