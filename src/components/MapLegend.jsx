import { RESOURCES, GROUPS } from '../lib/resources';
import { ZONES2, RES2_BY_ID, SIDES } from '../lib/resources2'; import { RESOURCES3 } from '../lib/resources3';
import './legend.css';
const hex = n => '#' + n.toString(16).padStart(6, '0');
/** Nom d'une ressource ; avec la carte des ressources (pick) et si elle existe sur ce monde, un clic la met en valeur sur la carte. */
function Name({ id, name, pick, Tag = 'b' }) {
  if (!pick?.has[id]) return <Tag>{name}</Tag>;
  const on = pick.focus === id;
  return <button type="button" className={`resname${on ? ' on' : ''}`} aria-pressed={on} title={on ? 'Revenir à la carte habituelle' : 'Afficher sur la carte'} onClick={() => pick.toggle(id)}>{name}{on && <i className="reson" aria-label="activée" />}</button>;
}
const Hint = ({ pick }) => pick ? <small className="resnote">Cliquez sur une ressource pour la voir sur la carte ; cliquez à nouveau pour revenir.</small> : null;
/** Monde Anges & Démons : une ligne par ZONE de sol (même couleur que sur la carte) et ce qu'on y récolte — le sol affiché et la récolte viennent du même catalogue. */
function LegendAngDem({ pick }) {
  return <details className="reslegend" open>
    <summary>Terres des Anges et des Démons</summary><Hint pick={pick} />
    {Object.entries(SIDES).map(([s, label]) => <section key={s}><h4>{label}</h4>
      {ZONES2.filter(z => z.side === s).map(z => <div key={z.id} className="resrow"><i style={{ background: hex(z.ground) }} />
        <div><b>{z.label}</b>{z.kind === 'volcano' && <span className="pill">brûlure 10/h</span>}<small>{z.res.map(([id, w], i) => <span key={id}>{i > 0 && ' · '}<Name id={id} name={RES2_BY_ID[id].name + (w < 20 ? ' (rare)' : '')} pick={pick} Tag="span" /></span>)}</small></div></div>)}</section>)}
    <small className="resnote">Chaque couleur de la carte est une zone : ce qui y pousse ou y affleure est ce que vous pouvez y récolter. Eau profonde : il faut monter une invocation volante ou aquatique.</small>
  </details>;
}
/** Légende des ressources : où trouver quoi. Les emplacements précis ne valent que pour le Monde des Hommes (carte 1) ; le monde 2 a sa légende par zones. */
export default function MapLegend({ mapId, pick }) {
  if (mapId === 2) return <LegendAngDem pick={pick} />;
  if (mapId === 3) return <details className="reslegend" open><summary>Ressources du Royaume des Morts</summary><Hint pick={pick} />
    {RESOURCES3.map(r => <div key={r.id} className="resrow"><i style={{ background: r.color }} /><div><Name id={r.id} name={r.name} pick={pick} /><span className="pill">unique</span><small>{r.where}</small></div></div>)}
    <small className="resnote">Trois ressources introuvables ailleurs, sur très peu de cases. Aucune ressource des autres mondes ici.</small></details>;
  const human = mapId === 1;
  return <details className="reslegend" open>
    <summary>Ressources{human ? ' du Monde des Hommes' : ' (par type de terrain)'}</summary><Hint pick={pick} />
    {GROUPS.map(g => <section key={g.id}><h4>{g.label} <small>({g.kind})</small></h4>
      {RESOURCES.filter(r => r.group === g.id).map(r => <div key={r.id} className="resrow"><i style={{ background: r.color }} />
        <div><Name id={r.id} name={r.name} pick={pick} />{r.rarity !== 'commun' && <span className="pill">{r.rarity}</span>}{human ? <small>{r.where}</small> : null}</div></div>)}</section>)}
    {human && <small className="resnote">Les ressources se récoltent depuis la case : eau profonde = invocation volante ou aquatique montée requise.</small>}
  </details>;
}
