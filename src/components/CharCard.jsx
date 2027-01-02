// Carte d'un personnage (écran des personnages) : jouer, se transformer en une autre race (migration 54 : combinaisons de conditions,
// ce qui manque), supprimer avec confirmation (pseudo à retaper).
import { useEffect, useState } from 'react'; import { Trash2, Sparkles, Play } from 'lucide-react'; import { api } from '../lib/api';
export default function CharCard({ c, label, Icon, play, changed, setErr, active = false }) {
  const [evo, setEvo] = useState(null), [open, setOpen] = useState(false), [del, setDel] = useState(false), [typed, setTyped] = useState('');
  useEffect(() => { api(`/characters/${c.id}/evolutions`).then(setEvo).catch(() => setEvo([])); }, [c.id, c.race]);
  const run = async f => { try { setErr(''); await f(); changed(); } catch (e) { setErr(e.message); } };
  return <div className={`charcard race-${c.race}${active ? ' on' : ''}`}>
    <button className="char" onClick={play}><Icon size={22} />{c.pseudo}<small>{label} · {active ? 'En jeu' : <><Play size={11} /> Jouer</>}</small></button>
    <div className="characts">
      {evo?.length > 0 && <button className={`sm${open ? ' on' : ''}`} onClick={() => setOpen(!open)} title={`Transformation : changer de race (${evo.map(e => e.name ?? e.key ?? e.race).join(', ')}) si les conditions sont remplies`} aria-label="Transformation : changer de race"><Sparkles size={13} /></button>}
      {!active && <button className="sm ghost" aria-label={`Supprimer ${c.pseudo}`} title="Supprimer ce personnage" onClick={() => { setDel(!del); setTyped(''); }}><Trash2 size={13} /></button>}
    </div>
    {open && <div className="charpanel">{evo.map(r => <div key={r.key} className="evo">
      <b>{r.name}</b>
      {r.options.map((o, i) => <small key={i} className={o.missing.length ? '' : 'ok'}>{r.options.length > 1 ? `Option ${i + 1} : ` : ''}{o.missing.length ? `il manque ${o.missing.join(', ')}` : `conditions remplies${o.consume ? ' (consommées)' : ''}`}</small>)}
      {r.full && <small className="err">Rang {r.rank} complet : plus personne ne peut devenir {r.name} pour le moment</small>}
      <button className="primary sm" disabled={!r.ok} onClick={() => window.confirm(`${c.pseudo} deviendra ${r.name} (1er rang de la race, apparition dans sa zone). Continuer ?`) && run(() => api(`/characters/${c.id}/evolve`, { race: r.key }))}>Devenir {r.name}</button>
    </div>)}</div>}
    {del && <div className="charpanel danger">
      <small>Suppression <b>définitive</b> de {c.pseudo} : objets, sorts, ressources, pactes et fidélités. Tapez son pseudo pour confirmer.</small>
      <input value={typed} onChange={e => setTyped(e.target.value)} placeholder={c.pseudo} aria-label="Pseudo à retaper" />
      <div className="row"><button className="danger sm" disabled={typed !== c.pseudo} onClick={() => run(() => api(`/characters/${c.id}`, undefined, 'DELETE'))}><Trash2 size={13} /> Supprimer</button>
        <button className="sm" onClick={() => setDel(false)}>Annuler</button></div>
    </div>}
  </div>;
}
