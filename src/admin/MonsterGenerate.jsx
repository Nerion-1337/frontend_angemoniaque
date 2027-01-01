// Admin Monstres : création aléatoire d'un nombre choisi de monstres dans une ou plusieurs zones ; ils forment un groupe (MonsterGroup.jsx).
import { useState } from 'react'; import { useDispatch } from 'react-redux'; import { Dices, MousePointer2, Move, Trash2 } from 'lucide-react';
import { api } from '../lib/api.js'; import { Ad } from '../store/admin.js'; import Pick from './Pick.jsx'; import ResourceMap from './ResourceMap.jsx'; import { Empty } from './ui.jsx'; import { KINDS } from './deposits.js'; import { WORLD_LABEL } from './tiles.js';
import { genDraft, genWrong, genBody, genDone, genZoneLabel } from './monsterGroup.js';
/** `types` : types de monstre ; `maps` : cartes (taille) ; `groups` : groupes existants ; `onDone(résultat)` après la création. */
export default function MonsterGenerate({ types, maps, groups, onDone }) {
  const d = useDispatch(), [open, setOpen] = useState(false), [f, setF] = useState(genDraft), [world, setWorld] = useState(1), [tool, setTool] = useState('select'), [busy, setBusy] = useState(false);
  const up = v => setF(o => ({ ...o, ...v })), m = maps.find(x => x.id === world) ?? maps[0], nameOf = id => types.find(t => t.id === Number(id))?.name ?? `n°${id}`, wrong = genWrong(f);
  const addZone = z => up({ zones: [...f.zones, { mapId: m.id, ...z }] });
  const run = async () => { if (wrong) return d(Ad.msg(wrong)); setBusy(true);
    try { const r = await api('/admin/bestiary/generate', genBody(f)); d(r.created < r.asked ? Ad.msg(genDone(r)) : Ad.ok(genDone(r))); up({ groupName: '' }); await onDone(r, f.types); } catch (e) { d(Ad.msg(e.message)); } setBusy(false); };
  return <details className="apanel xprank mgen" onToggle={e => setOpen(e.currentTarget.open)}><summary className="headrow"><Dices size={16} /><b>Créer des monstres au hasard dans des zones</b><span className="grow" /></summary>
    {open && m && <>
      <p className="note">Les monstres sont tirés au hasard parmi les types choisis, répartis à parts égales entre les zones, et posés sur des cases libres. Ils forment un groupe, que vous pourrez régler d’un coup dans « Sur les cartes ».</p>
      <div className="form">
        <div className="cell span2"><small>Types de monstre</small><Pick options={types.filter(t => !f.types.includes(t.id))} value="" onPick={v => up({ types: [...f.types, Number(v)] })} labelOf={t => `${t.name} · n°${t.id}`} placeholder="+ Ajouter un type" /></div>
        <div className="cell"><small>Nombre de monstres (500 au plus)</small><input type="number" min="1" max="500" value={f.count} onChange={e => up({ count: e.target.value })} /></div></div>
      <div className="chips">{f.types.map(t => <span key={t} className="chip on">{nameOf(t)}<button className="x-in" aria-label={`Retirer ${nameOf(t)}`} onClick={() => up({ types: f.types.filter(x => x !== t) })}>×</button></span>)}</div>
      <h5>Zones</h5>
      <div className="genmap"><div>
        <div className="filterrow"><select aria-label="Carte" value={m.id} onChange={e => setWorld(Number(e.target.value))}>{maps.map(x => <option key={x.id} value={x.id}>{WORLD_LABEL[x.id] ?? x.name_file}</option>)}</select>
          <button type="button" className={`chip${tool === 'select' ? ' on' : ''}`} aria-pressed={tool === 'select'} onClick={() => setTool('select')}><MousePointer2 size={13} /> Tracer</button>
          <button type="button" className={`chip${tool === 'pan' ? ' on' : ''}`} aria-pressed={tool === 'pan'} onClick={() => setTool('pan')}><Move size={13} /> Déplacer</button>
          <button type="button" className="sm" onClick={() => addZone({})}>+ Toute la carte</button></div>
        <ResourceMap width={m.width} height={m.height} mapId={m.id} showRes={false} tool={tool} draft={null} selected={null} onZone={addZone}
          sectors={f.zones.map((z, i) => ({ id: i + 1, active: true, map: z.mapId, x_min: z.xMin ?? 0, y_min: z.yMin ?? 0, x_max: z.xMax ?? m.width - 1, y_max: z.yMax ?? m.height - 1 })).filter(z => z.map === m.id)} />
        <small className="note">Glissez sur la carte pour tracer une zone ; recommencez pour en ajouter, y compris dans un autre monde. Molette : zoom.</small></div>
      <div>{f.zones.length ? <ul className="genzones">{f.zones.map((z, i) => <li key={i}>{genZoneLabel(z)}<button className="sm danger" aria-label={`Retirer la zone ${i + 1}`} onClick={() => up({ zones: f.zones.filter((_, j) => j !== i) })}><Trash2 size={13} /></button></li>)}</ul> : <Empty>Aucune zone tracée.</Empty>}
        <small>Seulement sur ces cases (aucune cochée : toutes)</small>
        <div className="chips">{KINDS.map(([k, l]) => <button key={k} type="button" className={`chip${f.kinds.includes(k) ? ' on' : ''}`} aria-pressed={f.kinds.includes(k)} onClick={() => up({ kinds: f.kinds.includes(k) ? f.kinds.filter(x => x !== k) : [...f.kinds, k] })}>{l}</button>)}</div>
        <label className="check"><input type="checkbox" checked={f.avoidPeace} onChange={e => up({ avoidPeace: e.target.checked })} /> Éviter les zones de paix (capitales…)</label>
        <p className="note">Eau : types aquatiques seulement. Volcan : types volants ou insensibles aux cases.</p></div></div>
      <h5>Réglages de départ</h5>
      <div className="form">
        <div className="cell"><small>Groupe</small><select value={f.groupId} onChange={e => up({ groupId: e.target.value })}><option value="">Nouveau groupe</option>{groups.map(g => <option key={g.id} value={g.id}>{g.name} ({g.n})</option>)}</select></div>
        {!f.groupId && <div className="cell"><small>Nom du groupe (vide = automatique)</small><input value={f.groupName} maxLength={80} onChange={e => up({ groupName: e.target.value })} /></div>}
        {f.respawn && <div className="cell"><small>Réapparition après (heures, 0 = aussitôt)</small><input type="number" min="0" value={f.delay} onChange={e => up({ delay: e.target.value })} /></div>}
        <div className="cell span-all"><label className="check"><input type="checkbox" checked={f.respawn} onChange={e => up({ respawn: e.target.checked })} /> Recréés après leur mort</label>
          <label className="check"><input type="checkbox" checked={f.ai} onChange={e => up({ ai: e.target.checked })} /> IA attribuée : ils défendent leur zone (sinon ils restent passifs)</label>
          <label className="check"><input type="checkbox" checked={f.loot} onChange={e => up({ loot: e.target.checked })} /> Copier le butin et l’objet divin du type (l’or est toujours copié)</label></div></div>
      <div className="actions"><small className="note">{wrong ?? ''}</small><span className="grow" /><button className="primary" disabled={busy || !!wrong} onClick={run}><Dices size={14} /> {busy ? 'Création…' : `Créer ${f.count || 0} monstre(s)`}</button></div></>}
  </details>;
}
