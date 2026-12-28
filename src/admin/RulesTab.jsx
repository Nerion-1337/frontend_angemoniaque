// Section admin « Règles générales » (migration 48) : perte à la mort, bonus des portes ouvertes par camp ; races qui voient les autres
// joueurs sur leur carte du monde (migration 56) ; délais de changement d'équipement (personnage, monstre ; migration 62) ; alliés de chaque race (races, guilde ; migration 63) ; niveaux de rareté et leur couleur (migration 59, Rarities.jsx).
import { useEffect, useState } from 'react'; import { useDispatch } from 'react-redux'; import { Save } from 'lucide-react';
import Rarities from './Rarities.jsx'; import { api } from '../lib/api.js'; import { Ad } from '../store/admin.js'; import { STAT_LABEL } from './faithPact.js'; import { FACTION_FR, rulesBody, pairKey, togglePair } from './rules.js'; import { worldName } from '../lib/worlds.js';
export default function RulesTab() {
  const d = useDispatch(), [r, setR] = useState(null);
  useEffect(() => { api('/admin/content/rules').then(setR).catch(e => d(Ad.msg(e.message))); }, []);   // corps de bloc
  if (!r) return <p className="note">Chargement…</p>;
  const save = async () => { try { await api('/admin/content/rules', rulesBody(r), 'PUT'); d(Ad.ok('Règles enregistrées')); } catch (e) { d(Ad.msg(e.message)); } };
  const setB = (f, k, v) => setR({ ...r, gate_bonus: { ...r.gate_bonus, [f]: { ...(r.gate_bonus[f] ?? {}), [k]: v } } });
  return <section>
    <Rarities />
    <div className="apanel"><h4>Mort</h4>
      <div className="form"><div className="cell"><small>Perte à la mort : % de l'XP non dépensée et de l'or porté</small>
        <input type="number" min="0" max="100" value={r.death_loss_pct} onChange={e => setR({ ...r, death_loss_pct: e.target.value })} /></div></div>
      <p className="note">Le joueur mort arrive au Royaume des Morts, autour de la porte centrale qui le ramène dans son monde.</p></div>
    <div className="apanel"><h4>Rang complet</h4>
      <label className="check"><input type="checkbox" checked={r.rank_dethrone !== false} onChange={e => setR({ ...r, rank_dethrone: e.target.checked })} /> Prendre la place d'un joueur qui est au Monde des Morts</label>
      <p className="note">Quand toutes les places d'un rang sont prises, un joueur qui remplit les conditions peut quand même y passer si un détenteur de ce rang est au Monde des Morts. Celui qui y est depuis le plus longtemps perd son rang :
        si le passage exige le rang précédent, il prend la place laissée par l'autre joueur ; sinon il descend au premier rang inférieur où une place est libre, au pire au rang minimum. Décoché : un rang complet reste fermé.</p></div>
    <div className="apanel"><h4>Alliés et ennemis</h4>
      <p className="note">Pour chaque race : qui est son allié (sorts « Alliés » / « Ennemis »). Le reste est ennemi ; le lanceur et ses invocations sont toujours alliés.</p>
      {(r.races ?? []).map(x => { const al = x.allies ?? { races: [x.key], guild: false }, put = v => setR({ ...r, races: r.races.map(y => (y.key === x.key ? { ...y, allies: { ...al, ...v } } : y)) });
        return <div key={x.key} className="row wrap"><b style={{ minWidth: 110 }}>{x.name}</b>{r.races.map(o => <label key={o.key} className="check"><input type="checkbox" checked={al.races.includes(o.key)}
          onChange={() => put({ races: al.races.includes(o.key) ? al.races.filter(k => k !== o.key) : [...al.races, o.key] })} /> {o.name}</label>)}
          <label className="check"><input type="checkbox" checked={!!al.guild} onChange={e => put({ guild: e.target.checked })} /> Même guilde</label></div>; })}</div>
    <div className="apanel"><h4>Races qui peuvent s'attaquer</h4>
      <p className="note">Par carte : case cochée = les joueurs de ces deux races peuvent s'attaquer (dans les deux sens, invocations comprises ; attaques et sorts). La diagonale concerne les joueurs d'une même race. Les monstres et les structures ne sont pas concernés.</p>
      {(r.maps ?? []).map(m => <div key={m} className="scrollx"><table className="pvpgrid"><caption style={{ textAlign: 'left' }}><b>{worldName(m)}</b></caption>
        <thead><tr><td />{r.races.map(x => <th key={x.key} scope="col">{x.name}</th>)}</tr></thead>
        <tbody>{r.races.map((a, i) => <tr key={a.key}><th scope="row">{a.name}</th>{r.races.map((b, j) => <td key={b.key}>{j <= i && <input type="checkbox" aria-label={`${worldName(m)} : ${a.name} et ${b.name}`} checked={!(r.race_pvp?.[m] ?? []).includes(pairKey(a.key, b.key))}
          onChange={() => setR({ ...r, race_pvp: togglePair(r.race_pvp ?? {}, m, a.key, b.key) })} />}</td>)}</tr>)}</tbody></table></div>)}</div>
    <div className="apanel"><h4>Équipement</h4>
      <div className="form">
        <div className="cell"><small>Délai avant de changer un équipement posé — personnage (heures ; 0 = aucun)</small>
          <input type="number" min="0" max="720" step="0.5" value={r.equip_lock_h ?? 12} onChange={e => setR({ ...r, equip_lock_h: e.target.value })} /></div>
        <div className="cell"><small>Délai avant de changer un équipement posé — monstre / invocation (heures ; 0 = aucun)</small>
          <input type="number" min="0" max="720" step="0.5" value={r.summon_equip_lock_h ?? 12} onChange={e => setR({ ...r, summon_equip_lock_h: e.target.value })} /></div></div>
      <p className="note">Une pièce mise en place ne peut être ni retirée ni remplacée avant ce délai (cadenas dans l'inventaire et dans l'équipement de l'invocation). Poser une pièce sur un emplacement vide reste immédiat.</p></div>
    <div className="apanel"><h4>Carte du monde</h4>
      <p className="note">Races dont les joueurs voient la position des autres joueurs (point à la couleur de leur race) sur leur carte du monde.</p>
      <div className="row wrap">{(r.races ?? []).map(x => { const on = (r.map_players ?? []).includes(x.key);
        return <label key={x.key} className="check"><input type="checkbox" checked={on} onChange={() => setR({ ...r, map_players: on ? r.map_players.filter(k => k !== x.key) : [...(r.map_players ?? []), x.key] })} /> {x.name}</label>; })}</div></div>
    {['demon', 'angel'].map(f => <div key={f} className="apanel"><h4>Bonus des portes ouvertes — {FACTION_FR[f]}</h4>
      <p className="note">Tant que la porte des {FACTION_FR[f]} ET au moins une porte des Hommes qui mène chez eux sont activées, chaque {f === 'demon' ? 'Démon' : 'Ange'} et chaque Humain
        en pacte avec l'un d'eux reçoit ces bonus (0 = aucun). Retirés dès qu'un des deux côtés se ferme.</p>
      <div className="form">{r.stats.map(k => <div key={k} className="cell"><small>{STAT_LABEL[k] ?? k}</small>
        <input type="number" value={r.gate_bonus?.[f]?.[k] ?? 0} onChange={e => setB(f, k, e.target.value)} /></div>)}</div></div>)}
    <div className="apanel"><h4>Bonus des pactes de demi-dieu — {FACTION_FR.demigod}</h4>
      <p className="note">Quand TOUTES les portes du monde des Hommes sont détruites, chaque Humain en pacte actif avec un demi-dieu reçoit ces bonus (0 = aucun),
        tant qu'elles restent détruites ; retirés dès qu'une porte est reconstruite.</p>
      <div className="form">{r.stats.map(k => <div key={k} className="cell"><small>{STAT_LABEL[k] ?? k}</small>
        <input type="number" value={r.gate_bonus?.demigod?.[k] ?? 0} onChange={e => setB('demigod', k, e.target.value)} /></div>)}</div></div>
    <div className="actions"><span className="grow" /><button className="primary" onClick={save}><Save size={14} /> Enregistrer</button></div>
  </section>;
}
