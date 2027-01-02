import { Fragment, useEffect, useState } from 'react'; import { api } from '../lib/api'; import { loadRaceColors, RACE_COLOR } from '../lib/raceColors';
import XpRank from './XpRank.jsx'; import CombatXp from './CombatXp.jsx'; import { COMBAT_KEYS, rankCombatValue } from './combatXp.js';
import { useDispatch } from 'react-redux'; import { Ad } from '../store/admin.js';
import { FIELDS, jsonOr, jsonText } from './entityFields.js';
import { confirmDel } from './ui.jsx'; import { ActivationEditor } from './BuildingExtras.jsx'; import { groupDraft, activationBody, groupSummary } from './building.js'; import { RaceRules, rulesDraft, rulesBody, rulesLabel } from './raceRules.jsx'; import StartKit from './StartKit.jsx'; import HeroLookPick from './HeroLook.jsx'; import { capDraft, capBody, capLabel } from './rankCap.js'; import RankReq from './RankReq.jsx'; import GuideEdit from './GuideEdit.jsx'; import { useDraft, useSave, leave } from './saveHook.js'; import { reqSummary } from './rankReq.js'; import { kitSummary, kitDraft } from './startKit.js';
/** Couleur de la race (appliquée partout en jeu) : sélecteur + code #rrggbb. */
/** Avatar par défaut de la race (personnages sans image) : aperçu, envoi d'une image (128 px), retour à l'avatar dessiné du jeu. */
function RaceAvatar({ race, done }) {
  const d = useDispatch(), [v, setV] = useState(0), save = async data => { try { await api(`/admin/content/races/${race.id}`, { name: race.name, default_portrait: data }, 'PUT'); d(Ad.ok('Avatar de la race enregistré')); setV(v + 1); done?.(); } catch (e) { d(Ad.msg(e.message)); } };
  const pick = e => { const f = e.target.files?.[0]; if (!f) return; if (f.size > 2e6) { d(Ad.msg('Image trop lourde (2 Mo max)')); return; } const img = new Image(); img.onload = () => { const c = document.createElement('canvas'); c.width = c.height = 128; c.getContext('2d').drawImage(img, 0, 0, 128, 128); save(c.toDataURL('image/jpeg', 0.85)); }; img.src = URL.createObjectURL(f); };
  return <div className="cell raceav"><small>Avatar par défaut (personnages sans image)</small>
    <span className="row"><img alt="" src={`/api/ranking/race-avatar/${race.key}?v=${v}`} width="56" height="56" />
      <label className="sm btnlike">Changer<input type="file" accept="image/*" hidden onChange={pick} /></label>
      <button type="button" className="sm" onClick={() => save(null)}>Avatar du jeu</button></span></div>;
}
const ColorCell = ({ label, value, set }) => <div className="cell racecolor"><small>{label} (appliquée en jeu)</small>
  <span className="row"><input type="color" value={/^#[0-9a-f]{6}$/i.test(value ?? '') ? value : '#888888'} onChange={e => set(e.target.value)} aria-label="Choisir la couleur" />
    <input value={value ?? ''} placeholder="#rrggbb" maxLength={7} onChange={e => set(e.target.value)} /></span></div>;
/** Races (stats de base) + arbre des rangs : paliers d'évolution, prérequis, multiplicateurs de caractéristiques. */
export default function Races() {
  const d = useDispatch(), [cat, setCat] = useState(null), [kitFor, setKitFor] = useState(null), [reqFor, setReqFor] = useState(null), [guideFor, setGuideFor] = useState(null), maps = cat?.maps ?? [], [races, setRaces] = useState(null), [sel, setSel] = useState(null), rd = useDraft(null), raceDraft = rd.v, setRaceDraft = rd.set, rk = useDraft(null), rank = rk.v, setRank = rk.set;
  const [gen, setGen] = useState(null), [tab, setTab] = useState(null);   // onglet = clé de la race affichée   // valeurs générales (XP de combat / entraînement) : indication sur les rangs
  useEffect(() => { api("/admin/content/combat-xp").then(setGen).catch(() => {}); }, []);
  const load = () => api('/admin/content/races').then(setRaces).catch(e => d(Ad.msg(e.message)));
  useEffect(() => { load(); }, []);
  useEffect(() => { api('/admin/catalog').then(setCat).catch(() => {}); }, []);   // corps de bloc : l'effet ne retourne jamais la Promise du loader (crash unmount « destroy is not a function »)
  const openRace = r => { if (!leave('race/fiche')) return; setSel(r.key); rd.load({ id: r.id, key: r.key, name: r.name, color: r.color ?? '', active: r.active, base_stats: jsonText(r.base_stats ?? null), ...rulesDraft(r), selectable: r.selectable !== false, accessGroups: (r.access?.groups ?? []).map(groupDraft), look: r.look ?? null, phys_pct: r.phys_pct ?? 100, magic_pct: r.magic_pct ?? 100 }); };
  const newRace = () => { if (!leave('race/fiche')) return; setSel(null); rd.load({ id: null, key: '', name: '', color: '', active: true, base_stats: '', ...rulesDraft(null), selectable: true, accessGroups: [] }); };
  const delRace = async r => { if (!confirmDel(`la race « ${r.name} » et ses paliers`)) return; try { await api(`/admin/content/races/${r.id}`, undefined, 'DELETE'); d(Ad.ok('Race supprimée')); load(); } catch (e) { d(Ad.msg(e.message)); } };
  const raceBody = () => ({ key: raceDraft.key, name: raceDraft.name, color: raceDraft.color || undefined, active: raceDraft.active,
      base_stats: raceDraft.base_stats ? jsonOr(raceDraft.base_stats, undefined) : null, ...rulesBody(raceDraft),
      selectable: raceDraft.selectable !== false, access: activationBody(raceDraft.accessGroups ?? []), look: raceDraft.look ?? null,
      ...(raceDraft.id ? { phys_pct: Number(raceDraft.phys_pct ?? 100) || 0, magic_pct: Number(raceDraft.magic_pct ?? 100) || 0 } : {}) });
  const raceErr = () => (raceDraft.base_stats && jsonOr(raceDraft.base_stats, undefined) === undefined ? 'JSON invalide : base_stats' : null);
  const createRace = async () => { if (raceErr()) return d(Ad.msg(raceErr())); try { await api('/admin/content/races', raceBody(), 'POST'); d(Ad.ok('Race créée')); rd.load(null); load(); loadRaceColors(); } catch (e) { d(Ad.msg(e.message)); } };
  // Fiches existantes : enregistrées par la barre unique, puis refermées.
  useSave(`race ${raceDraft?.name ?? ''}`, { on: !!raceDraft?.id, dirty: rd.dirty, reset: rd.reset, scope: 'race/fiche', check: raceErr, after: () => { rd.load(null); loadRaceColors(); return load(); },
    send: async () => { await api(`/admin/content/races/${raceDraft.id}`, raceBody(), 'PUT'); rd.keep(); } });
  const openRank = (r, s) => { if (!leave('race/rang')) return; const m = s ?? r.ranks.at(-1); rk.load({ open: Date.now(), id: s?.id ?? null, values: { race: s?.race ?? r.key, name: s?.name ?? '', current_rank: s?.current_rank ?? Math.max(0, ...r.ranks.map(x => x.current_rank)) + 1, cap: capDraft(s), gain_xp_hour: m?.gain_xp_hour ?? 1, hp_max: m?.hp_max, recovery: m?.recovery, see: m?.see, strength: m?.strength, agility: m?.agility, energy_max: m?.energy_max, divine_energy_max: m?.divine_energy_max, prereq_xp: m?.prereq_xp, xp_hit_player: s?.xp_hit_player ?? '', xp_dodge: s?.xp_dodge ?? '', train_energy: s?.train_energy ?? '', train_xp: s?.train_xp ?? '', multipliers: jsonText(s?.multipliers ?? null), evolution: s?.evolution ?? '', look: s?.look ?? null } }); };   // nouveau palier : caractéristiques reprises du palier le plus haut de la race, à ajuster
  useEffect(() => { if (rank?.open) document.querySelector('.rankeditor')?.scrollIntoView({ block: 'start' }); }, [rank?.open]);
  /** Rang → corps envoyé, ou `error`. */
  const rankBody = () => {
    const v = rank.values, body = { race: v.race, ...capBody(v.cap) };   // race : hors de FIELDS.rank, exigée à la création
    if (!String(v.name ?? '').trim()) return { error: 'donnez un nom au rang' };
    for (const [k, , t] of FIELDS.rank) {
      if (COMBAT_KEYS.includes(k)) { if (rank.id || v[k] !== '') body[k] = rankCombatValue(v[k]); continue; }   // vide = valeur générale (null)
      if (k === 'cap' || v[k] == null || v[k] === '') continue;
      if (k === 'multipliers') { const m = jsonOr(v[k], undefined); if (m === undefined && v[k]) return { error: 'JSON invalide : multipliers' }; if (v[k]) body.multipliers = m; continue; }
      body[k] = t === 'number' ? Number(v[k]) : v[k];
    }
    if (rank.id) body.look = v.look ?? null;   // apparence 3D du rang (null = celle de la race)
    return { body };
  };
  const createRank = async () => { const { error, body } = rankBody(); if (error) return d(Ad.msg(error)); try { await api('/admin/content/ranks', body, 'POST'); d(Ad.ok('Palier créé')); rk.load(null); load(); } catch (e) { d(Ad.msg(e.message)); } };
  useSave(`rang ${rank?.values.name ?? ''}`, { on: !!rank?.id, dirty: rk.dirty, reset: rk.reset, scope: 'race/rang', check: () => rankBody().error, after: () => { rk.load(null); return load(); },
    send: async () => { await api(`/admin/content/ranks/${rank.id}`, rankBody().body, 'PUT'); rk.keep(); } });
  const delRank = async s => { if (!confirmDel(`le palier « ${s.name} »`)) return; try { await api(`/admin/content/ranks/${s.id}`, undefined, 'DELETE'); d(Ad.ok('Palier supprimé')); load(); } catch (e) { d(Ad.msg(e.message)); } };
  const cur = races?.find(r => r.key === tab) ?? races?.[0];
  return <section>
    <XpRank />
    <CombatXp onSaved={setGen} />
    {races && <div className="racetabs" role="tablist" aria-label="Races">{races.map(r => <button key={r.id} role="tab" aria-selected={cur?.id === r.id} className={cur?.id === r.id ? 'on' : ''}
      style={{ '--c': (/^#[0-9a-f]{6}$/i.test(r.color ?? '') ? r.color : RACE_COLOR[r.key]) ?? '#8a8aa0' }} onClick={() => { if (r.key === cur?.key || !leave('race')) return; rd.load(null); rk.load(null); setTab(r.key); setKitFor(null); setReqFor(null); setGuideFor(null); }}><i aria-hidden="true" />{r.name}{r.active ? '' : ' (inactive)'}</button>)}
      <button className="sm" onClick={newRace}>+ Race</button></div>}
    {cur && [cur].map(r => <div key={r.id} className="race apanel racepane">
      <div className="headrow"><b>{r.name}</b><small>({r.key}){r.active ? '' : ' · inactive'}{r.selectable === false ? ' · par transformation seulement' : ''}{r.access?.groups?.length ? ` · transformation : ${r.access.groups.map(groupSummary).join(' ou ')}` : ''} · {rulesLabel(r)}</small>
        <button className={`sm${kitFor === r.id ? ' on' : ''}`} title={kitSummary(kitDraft(r.start_kit))} onClick={() => leave('race/kit') && setKitFor(kitFor === r.id ? null : r.id)}>Départ</button>
        <button className={`sm${guideFor === r.id ? ' on' : ''}`} title="Page publique « Races & rangs » : texte et éléments masqués" onClick={() => leave('race/guide') && setGuideFor(guideFor === r.id ? null : r.id)}>Présentation</button>
        <button className="sm" onClick={() => openRace(r)}>✎</button>
        <button className="sm danger" onClick={() => delRace(r)}>×</button></div>
      {guideFor === r.id && <GuideEdit key={r.ranks.map(s => s.id).join()} race={r} onSaved={load} />}
      {kitFor === r.id && <StartKit race={r} catalog={cat} onSaved={load} />}
      {raceDraft?.id === r.id && <div className="form">
        {FIELDS.race.map(([k, label, t]) => t === 'check'
          ? <label key={k} className="sm check"><input type="checkbox" checked={!!raceDraft[k]} onChange={e => setRaceDraft({ ...raceDraft, [k]: e.target.checked })} /> {label}</label>
          : t === 'json'
            ? <div key={k} className="cell span-all"><small>{label}</small><textarea rows="4" className="mono" value={raceDraft[k] ?? ''} onChange={e => setRaceDraft({ ...raceDraft, [k]: e.target.value })} /></div>
            : k === 'color' ? [<ColorCell key={k} label={label} value={raceDraft.color} set={v => setRaceDraft({ ...raceDraft, color: v })} />, raceDraft.id && <RaceAvatar key="av" race={raceDraft} />]
            : <div key={k} className="cell"><small>{label}</small><input value={raceDraft[k] ?? ''} onChange={e => setRaceDraft({ ...raceDraft, [k]: e.target.value })} /></div>)}
        <RaceRules draft={raceDraft} set={setRaceDraft} maps={maps} />
        <h5 className="looksub span-all">Sensibilité aux dégâts reçus <small>(en % : 100 = normale, 150 = +50 %, 50 = moitié ; résultat arrondi au supérieur)</small></h5>
        {[['phys_pct', 'Dégâts physiques (corps à corps et distance) %'], ['magic_pct', 'Dégâts magiques (sorts) %']].map(([k, l]) => <div key={k} className="cell"><small>{l}</small><input type="number" min="0" max="1000" value={raceDraft[k] ?? 100} onChange={e => setRaceDraft({ ...raceDraft, [k]: e.target.value })} /></div>)}
        <h5 className="looksub span-all">Apparence 3D de la race <small>(chaque rang peut avoir la sienne ; le joueur peut en acheter une autre)</small></h5>
        <HeroLookPick value={raceDraft.look} set={v => setRaceDraft({ ...raceDraft, look: v })} race={raceDraft.key} autoLabel="Apparence d'origine de la race" />
        <label className="sm check"><input type="checkbox" checked={raceDraft.selectable !== false} onChange={e => setRaceDraft({ ...raceDraft, selectable: e.target.checked })} /> Choisissable à la création d'un personnage</label>
        <ActivationEditor groups={raceDraft.accessGroups ?? []} set={v => setRaceDraft({ ...raceDraft, accessGroups: v })} cat={{ ...(cat ?? {}), races: (races ?? []).filter(x => x.key !== raceDraft.key) }} raceFields
          title="Accès par transformation" consumeLabel="Consommés à la transformation (objets, ressources, or ; objets divins rendus)"
          note="Conditions pour qu'un personnage d'une autre race DEVIENNE de cette race. Il suffit de remplir UNE option ; dans une option, tout ce qui est renseigné est exigé (race actuelle, sort connu, ressources, XP totale, rang, objets…). Une option dont la « race actuelle » ne contient pas la race du personnage ne lui est pas proposée. Aucune option = pas de transformation vers cette race (par défaut)." />
        <div className="row"><button className="sm" onClick={() => leave('race/fiche') && rd.load(null)}>Fermer</button></div>
      </div>}
      <div className="ranks">{r.ranks.map(s => <Fragment key={s.id}><div className="rank">
        <small>Palier {s.current_rank}</small><b>{s.name}</b>
        <small>{capLabel(s)} · {s.hp_max} PV · {s.strength} F · {s.agility} A{s.prereq_xp != null ? ` · prérequis ${s.prereq_xp} XP` : ''}{s.multipliers && Object.keys(s.multipliers).length ? ` · ×${JSON.stringify(s.multipliers)}` : ''}{reqSummary(s.requirements) ? ` · passage : ${reqSummary(s.requirements)}` : ''}</small>
        <span className="rankbtns"><button className={`sm${reqFor === s.id ? ' on' : ''}`} title="Conditions pour passer à ce rang" onClick={() => leave('race/req') && setReqFor(reqFor === s.id ? null : s.id)}>Passage</button>
        <button className="sm" onClick={() => openRank(r, s)}>✎</button>
        <button className="sm danger" onClick={() => delRank(s)}>×</button></span>
      </div>{reqFor === s.id && <RankReq rank={s} previous={r.ranks.filter(x => x.current_rank < s.current_rank).at(-1)?.name} catalog={cat} onSaved={load} />}</Fragment>)}
        <button className="sm" onClick={() => openRank(r, null)}>+ Palier</button>
      </div>
    </div>)}
    {raceDraft && !raceDraft.id && <div className="editor">
      <h3>Nouvelle race</h3>
      <div className="form">{FIELDS.race.map(([k, label, t]) => t === 'check'
        ? <label key={k} className="sm check"><input type="checkbox" checked={!!raceDraft[k]} onChange={e => setRaceDraft({ ...raceDraft, [k]: e.target.checked })} /> {label}</label>
        : t === 'json'
          ? <div key={k} className="cell span-all"><small>{label}</small><textarea rows="4" className="mono" value={raceDraft[k] ?? ''} onChange={e => setRaceDraft({ ...raceDraft, [k]: e.target.value })} /></div>
          : k === 'color' ? [<ColorCell key={k} label={label} value={raceDraft.color} set={v => setRaceDraft({ ...raceDraft, color: v })} />, raceDraft.id && <RaceAvatar key="av" race={raceDraft} />]
            : <div key={k} className="cell"><small>{label}</small><input value={raceDraft[k] ?? ''} onChange={e => setRaceDraft({ ...raceDraft, [k]: e.target.value })} /></div>)}
        <RaceRules draft={raceDraft} set={setRaceDraft} maps={maps} />
        <label className="sm check"><input type="checkbox" checked={raceDraft.selectable !== false} onChange={e => setRaceDraft({ ...raceDraft, selectable: e.target.checked })} /> Choisissable à la création d'un personnage</label>
        <ActivationEditor groups={raceDraft.accessGroups ?? []} set={v => setRaceDraft({ ...raceDraft, accessGroups: v })} cat={{ ...(cat ?? {}), races: (races ?? []).filter(x => x.key !== raceDraft.key) }} raceFields
          title="Accès par transformation" consumeLabel="Consommés à la transformation (objets, ressources, or ; objets divins rendus)"
          note="Conditions pour qu'un personnage d'une autre race DEVIENNE de cette race. Il suffit de remplir UNE option ; dans une option, tout ce qui est renseigné est exigé (race actuelle, sort connu, ressources, XP totale, rang, objets…). Une option dont la « race actuelle » ne contient pas la race du personnage ne lui est pas proposée. Aucune option = pas de transformation vers cette race (par défaut)." />
        <div className="row"><button onClick={createRace}>Créer</button>
          <button className="sm" onClick={() => setRaceDraft(null)}>Annuler</button></div>
      </div>
    </div>}
    {rank && <div className="editor rankeditor">
      <h3>{rank.id ? `Rang « ${rank.values.name} »` : `Nouveau palier (${rank.values.race})`}</h3>
      <div className="form">{FIELDS.rank.map(([k, label, t]) =>
        t === 'json' ? <div key={k} className="cell span-all"><small>{label}</small><textarea rows="4" className="mono" value={rank.values[k] ?? ''} onChange={e => setRank({ ...rank, values: { ...rank.values, [k]: e.target.value } })} /></div>
          : t === 'cap'
            ? <div key={k} className="cell"><small title="Le % porte sur tous les personnages du jeu, arrondi au supérieur">{label}</small><span className="row">
              <input type="number" min="0" step={rank.values.cap.unit === 'count' ? 1 : 'any'} aria-label={label} value={rank.values.cap.value} onChange={e => setRank({ ...rank, values: { ...rank.values, cap: { ...rank.values.cap, value: e.target.value } } })} />
              <select aria-label="Unité de la capacité" value={rank.values.cap.unit} onChange={e => setRank({ ...rank, values: { ...rank.values, cap: { ...rank.values.cap, unit: e.target.value } } })}><option value="percent">% des joueurs</option><option value="count">places (quantité fixe)</option></select></span></div>
            : <div key={k} className="cell"><small>{label}</small><input type={t === 'number' ? 'number' : 'text'} placeholder={COMBAT_KEYS.includes(k) && gen ? `générale : ${gen[k]}` : undefined} value={rank.values[k] ?? ''} onChange={e => setRank({ ...rank, values: { ...rank.values, [k]: e.target.value } })} disabled={!rank.id && false} /></div>)}
        {rank.id ? <><h5 className="looksub span-all">Apparence 3D du rang</h5>
          <HeroLookPick value={rank.values.look} set={v => setRank({ ...rank, values: { ...rank.values, look: v } })} race={rank.values.race} rank={Number(rank.values.current_rank) || 1} autoLabel="Apparence de la race" /></>
          : <small className="note span-all">Apparence 3D : réglable une fois le palier créé.</small>}
        <div className="row">{!rank.id && <button onClick={createRank}>Créer</button>}
          <button className="sm" onClick={() => leave('race/rang') && rk.load(null)}>{rank.id ? 'Fermer' : 'Annuler'}</button></div>
      </div>
    </div>}
  </section>;
}
