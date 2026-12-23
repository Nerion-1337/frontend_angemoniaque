// Gestion des personnages du compte, partagée par l'écran de choix (après connexion) et les paramètres du jeu : choisir, créer,
// supprimer, se transformer (changer de race). Races proposées à la création : celles du serveur (une race réservée à la transformation n'y figure pas ; son
// design n'apparaît que sur un personnage qui l'a atteinte).
import { useEffect, useState } from 'react'; import { Flame, Feather, User } from 'lucide-react'; import { api } from '../lib/api'; import CharCard from './CharCard'; import { BuySlot, useOnPaid } from './Shop'; import { armTutorial } from '../lib/tutorial.js';
const PSEUDO_MAX = 20;   // même borne que le serveur (POST /characters)
const RACES = [['human', 'Humain', User, 'Forgerons et fidèles. Un seul pacte, des Artefacts à conquérir.'], ['demon', 'Démon', Flame, 'Puissance brute, pactes multiples. Gardien des Arcanes.'], ['angel', 'Ange', Feather, 'Porteur des Reliques, il guide les mortels par ses pactes.']];
export default function CharManager({ play, activeId, onChanged }) {
  const [list, setList] = useState(null), [info, setInfo] = useState(null), [f, set] = useState({ pseudo: '', race: '' }), [err, setErr] = useState('');
  const load = () => { api('/characters').then(setList).catch(e => setErr(e.message)); api('/characters/races').then(setInfo).catch(() => setInfo({ races: [] })); };
  useEffect(() => { load(); }, []);   // corps de bloc
  useOnPaid(load);   // place achetée : limite relue
  const changed = id => { load(); onChanged?.(id); };
  const races = info?.races ?? [], allowed = races.filter(r => r.allowed);
  const race = allowed.some(r => r.key === f.race) ? f.race : info?.locked ?? allowed[0]?.key ?? '';
  const cur = races.find(r => r.key === (info?.locked ?? race)), max = info?.admin ? null : cur?.max ?? null;
  const create = async e => { e.preventDefault(); try { setErr(''); await api('/characters', { pseudo: f.pseudo.trim(), race }); armTutorial(list?.length ?? 1); set({ ...f, pseudo: '' }); changed(); } catch (er) { setErr(er.message); } };
  const meta = k => RACES.find(r => r[0] === k) ?? [k, races.find(r => r.key === k)?.name ?? k, User, ''];
  return <div className="charmgr">
    <h2>Vos personnages <small>{list?.length ?? 0}{max != null ? ` sur ${max}` : info?.admin ? ' · administrateur, sans limite' : ''}</small></h2>
    <div className="chars">{list?.map(c => { const [, label, I] = meta(c.race); return <CharCard key={c.id} c={c} label={label} Icon={I} active={c.id === activeId} play={() => play(c)} changed={() => changed(c.id)} setErr={setErr} />; })}</div>
    {allowed.length > 0 && <form onSubmit={create}><h3>Nouveau personnage</h3>
      <div className="races">{races.map(r => { const [, l, I, desc] = meta(r.key); return <button type="button" key={r.key} disabled={!r.allowed} title={r.reason ?? ''} className={`race race-${r.key}${race === r.key ? ' on' : ''}`} onClick={() => set({ ...f, race: r.key })}><I size={26} /><b>{r.name ?? l}</b><small>{r.reason ?? desc}</small></button>; })}</div>
      {info?.locked && <small className="note">Tous vos personnages partagent la même race.</small>}
      <label className="pseudofield">Pseudo<input value={f.pseudo} onChange={e => set({ ...f, pseudo: e.target.value })} minLength={3} maxLength={PSEUDO_MAX} placeholder="Nom de votre personnage" aria-describedby="pseudo-help" />
        <small id="pseudo-help" className={f.pseudo.length >= PSEUDO_MAX ? 'full' : ''}>3 à {PSEUDO_MAX} caractères (lettres, chiffres, _ et -) · définitif · {f.pseudo.length}/{PSEUDO_MAX}</small></label>
      <div className="createrow"><button className="primary" disabled={!race || !f.pseudo.trim()}>Créer le personnage</button></div></form>}
    {info && !allowed.length && <p className="note">Aucune nouvelle création possible pour ce compte{info.slots?.next ? ' sans place supplémentaire' : ''}.</p>}
    {info?.slots?.next && <div className="createrow"><BuySlot slots={info.slots} /></div>}
    {err && <p className="err" role="alert">{err}</p>}
  </div>;
}
