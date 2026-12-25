// Niveaux (migration 81) : un onglet par niveau au-dessus de la fiche (objet, sort, type de structure, type de monstre). Chaque niveau est une
// fiche complète (toutes les caractéristiques), éditée par le même formulaire ; « + Niveau n » copie le dernier niveau ; un niveau > 1 a son coût en XP.
import { useEffect, useState } from 'react'; import { useDispatch } from 'react-redux'; import { api } from '../lib/api'; import { Ad } from '../store/admin.js';
import { levelXpBody } from './levels.js';
export default function LevelTabs({ kind, id, onOpen }) {
  const d = useDispatch(), [lv, setLv] = useState(null), [xp, setXp] = useState('');
  const load = () => api(`/admin/levels/${kind}/${id}`).then(r => { setLv(r); setXp(r.levels.find(l => l.id === id)?.xp_cost ?? ''); }).catch(e => d(Ad.msg(e.message)));
  useEffect(() => { if (id && id !== 'new') load(); }, [kind, id]);   // eslint-disable-line react-hooks/exhaustive-deps
  if (!lv) return null;
  const cur = lv.levels.find(l => l.id === id), last = lv.levels[lv.levels.length - 1];
  const run = async (f, ok) => { try { await f(); d(Ad.ok(ok)); } catch (e) { d(Ad.msg(e.message)); } };
  const add = () => run(async () => { const r = await api(`/admin/levels/${kind}/${id}`, {}, 'POST'); onOpen(r.id); }, `Niveau ${last.level + 1} créé : copie du niveau ${last.level}, à modifier`);
  const saveXp = () => run(async () => { await api(`/admin/levels/${kind}/${id}`, levelXpBody(xp), 'PUT'); load(); }, 'Coût du niveau enregistré');
  const drop = () => window.confirm(`Retirer le niveau ${cur.level} ?`) && run(async () => { await api(`/admin/levels/${kind}/${id}`, undefined, 'DELETE'); onOpen(lv.base); }, 'Niveau retiré');
  return <div className="leveltabs">
    <div className="tabs">{lv.levels.map(l => <button key={l.id} className={l.id === id ? 'on' : ''} onClick={() => l.id !== id && onOpen(l.id)}>Niveau {l.level}{l.level > 1 ? ` · ${l.xp_cost} XP` : ''}</button>)}
      <button className="sm" onClick={add} title="Copie toutes les caractéristiques du dernier niveau">+ Niveau {last.level + 1}</button></div>
    {cur?.level > 1 && <div className="row wrap"><label className="cell"><small>XP du joueur pour passer au niveau {cur.level}</small><input type="number" min="0" value={xp} onChange={e => setXp(e.target.value)} /></label>
      <button className="sm primary" onClick={saveXp}>Enregistrer le coût</button>{cur.id === last.id && <button className="sm danger" onClick={drop}>Retirer ce niveau</button>}</div>}
    <small className="note">Niveau {cur?.level ?? 1} : la fiche ci-dessous ne vaut que pour ce niveau. Le joueur passe au niveau suivant avec son XP (objet du sac, sort appris, sa structure, son invocation).</small>
  </div>;
}
