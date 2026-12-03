// Admin « Structures » › Apparence, sur le modèle de Monstres › Apparence : design 3D (catalogue lib/structureCatalog, aperçu animé
// et tournant ; filtres famille / race / ressource) et icône (médaillon + initiales). Vide = automatique (rendu classique du type).
import { useState } from 'react';
import { STRUCTURES, FAMILIES, RACES, FACTORY_GROUPS, STRUCT, structureFor } from '../lib/structureCatalog.js'; import { SICONS } from '../lib/structureIcons.js';
import { building } from '../three/entities.js'; import { Preview } from './Appearance.jsx'; import StructureIcon, { SGlyph } from '../components/StructureIcon.jsx';
const make = D => building({ building_model: D.key, building_kind: D.legacy ? undefined : D.fam });
const RACE_TABS = [...RACES.map(([k, l]) => [k, l]), ['classic', 'Classiques']];
/** `hint(k)` : marque « type : … / individuel ↺ » d'une structure posée (StructuresTab). */
export default function StructureLook({ draft, set, hint = () => null }) {
  const D = structureFor({ model: draft?.model, kind: draft?.kind, race: draft?.race }), auto = !STRUCT[draft?.model];
  const [fam, setFam] = useState(D.fam), [race, setRace] = useState(D.race ?? 'classic'), [grp, setGrp] = useState(D.group ?? ''), [iq, setIq] = useState('');
  const list = STRUCTURES.filter(s => s.fam === fam && (race === 'classic' ? s.legacy : s.race === race) && (!grp || !s.group || s.group === grp));
  const icons = SICONS.filter(i => !iq || i.label.toLowerCase().includes(iq.toLowerCase()));
  return <div className="look">
    <h5 className="looksub">Apparence {hint('model')}</h5>
    <div className="lookhead"><Preview design={D} make={make} />
      <div className="lookinfo"><b>{D.name}</b><small>{auto ? 'Automatique (rendu classique du type de construction)' : 'Design choisi'}</small>
        <div className="lookicon"><StructureIcon b={{ ...draft, model: D.key }} size={56} /><small>Icône de la structure (carte de case, fenêtre de la structure), avec les initiales du nom.</small></div>
        {!auto && <button className="sm" onClick={() => set('model', '')}>Revenir à l’automatique</button>}</div></div>
    <div className="seg2">{FAMILIES.map(([k, l]) => <button key={k} type="button" className={`chip${fam === k ? ' on' : ''}`} onClick={() => setFam(k)}>{l}</button>)}</div>
    <div className="seg2">{RACE_TABS.map(([k, l]) => <button key={k} type="button" className={`chip${race === k ? ' on' : ''}`} onClick={() => setRace(k)}>{l}</button>)}</div>
    {fam === 'usine' && race !== 'classic' && <div className="seg2"><button type="button" className={`chip${!grp ? ' on' : ''}`} onClick={() => setGrp('')}>Toutes ressources</button>
      {FACTORY_GROUPS.map(([k, l]) => <button key={k} type="button" className={`chip${grp === k ? ' on' : ''}`} onClick={() => setGrp(k)}>{l}</button>)}</div>}
    <div className="lookgrid">{list.map(s => <button key={s.key} type="button" className={`lookcard${draft?.model === s.key ? ' on' : ''}`} onClick={() => set('model', s.key)} title={s.name}>
      <SGlyph k={s.icon} size={22} /><span>{s.name}</span></button>)}</div>
    <h5 className="looksub">Icône {hint('icon')} <small>{draft?.icon ? '' : '(automatique : celle du design)'}</small></h5>
    <div className="row"><input placeholder="Filtrer les icônes" value={iq} onChange={e => setIq(e.target.value)} />{draft?.icon && <button className="sm" onClick={() => set('icon', '')}>Automatique</button>}</div>
    <div className="iconpick">{icons.map(i => <button key={i.key} type="button" className={`iconcell${draft?.icon === i.key ? ' on' : ''}`} title={i.label} aria-label={i.label} onClick={() => set('icon', i.key)}><SGlyph k={i.key} size={26} /><small>{i.label}</small></button>)}</div>
  </div>;
}
