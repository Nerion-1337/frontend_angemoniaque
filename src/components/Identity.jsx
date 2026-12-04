// Identité d'un personnage (joueur, propriétaire d'une structure, maître d'une invocation, personnage lié à un monstre) : nom et
// race à la couleur de la race, rang mis en valeur selon son palier (plus le palier est haut, plus l'insigne brille), guilde cliquable.
import GuildName, { RACE_FR } from './GuildName'; import { RACE_COLOR } from '../lib/raceColors';
/** Avatar public d'un joueur : son image, sinon celle de sa race (admin), sinon l'avatar dessiné de la race (serveur). */
export const avatarUrl = pseudo => `/api/ranking/portrait/${encodeURIComponent(pseudo)}`;
/** Insigne de rang : couleur de la race, chevrons (1 par palier, 5 au plus) et éclat croissant avec le palier. */
export function RankBadge({ race, rank, name }) {
  if (rank == null && !name) return null;
  const t = Math.max(1, Number(rank) || 1);
  return <span className={`rankb t${Math.min(t, 10)}`} style={{ '--c': RACE_COLOR[race] ?? '#c8b07a', '--t': Math.min(t, 10) }} title={`Rang ${name ?? ''} — palier ${t}`}>
    <i aria-hidden="true">{'▲'.repeat(Math.min(t, 5))}</i>{name ?? `Palier ${t}`}{rank != null && <small>palier {t}</small>}</span>;
}
/** « Pseudo · Race · [rang] · Guilde » ; `p` = { pseudo, race, rank, rank_name, guild }. */
export default function Identity({ p, label }) {
  if (!p) return null;
  return <div className="ident">{label && <small className="ident-l">{label}</small>}{p.pseudo && <img className="ident-av" alt="" src={avatarUrl(p.pseudo)} style={{ borderColor: RACE_COLOR[p.race] }} />}
    <b style={{ color: RACE_COLOR[p.race] }}>{p.pseudo ?? p.name}</b>{p.race && <span className="ident-race" style={{ color: RACE_COLOR[p.race] }}>{RACE_FR[p.race] ?? p.race}</span>}
    <RankBadge race={p.race} rank={p.rank} name={p.rank_name} />
    <span className="ident-g">Guilde : <GuildName name={p.guild} fallback="aucune" /></span></div>;
}
