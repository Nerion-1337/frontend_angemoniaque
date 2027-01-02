// Admin « Monstres » › Apparence : design 3D (catalogue de 177 créatures, aperçu animé) et icône (médaillon + initiales).
// Vide = automatique : design reconnu par le nom, sinon tiré dans le milieu ; icône du design.
import { useState } from 'react'; import { Preview } from '../components/LookPreview.jsx';
import { CREATURES, HABITATS, designFor } from '../lib/creatureCatalog.js'; import { ICONS } from '../lib/creatureIcons.js';
import CreatureIcon, { Glyph } from '../components/CreatureIcon.jsx';
export { Preview };   // aperçu partagé avec le jeu : components/LookPreview.jsx (le paquet joueur n'importe rien de src/admin/)
export default function Appearance({ draft, set }) {
  const [hab, setHab] = useState(() => designFor({ model: draft?.model, name: draft?.name, loco: draft?.locomotion }).hab), [iq, setIq] = useState(''), [kind, setKind] = useState('img');
  const D = designFor({ model: draft?.model, name: draft?.name, loco: draft?.locomotion }), auto = !draft?.model;
  const plain = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(), icons = ICONS.filter(i => !!i.img === (kind === 'img') && (!iq || plain(i.label).includes(plain(iq))));
  return <div className="look">
    <div className="lookhead"><Preview design={D} />
      <div className="lookinfo"><b>{D.name}</b><small>{auto ? 'Automatique (d’après le nom ou le milieu)' : 'Design choisi'} · {HABITATS.find(h => h[0] === D.hab)?.[1]}</small>
        <div className="lookicon"><CreatureIcon c={{ ...draft, model: D.key }} size={56} /><small>Icône affichée pour une invocation, montée ou non (initiales du nom).</small></div>
        {!auto && <button className="sm" onClick={() => set('model', '')}>Revenir à l’automatique</button>}</div></div>
    <div className="seg2">{HABITATS.map(([k, l]) => <button key={k} type="button" className={`chip${hab === k ? ' on' : ''}`} onClick={() => setHab(k)}>{l} ({CREATURES.filter(c => c.hab === k).length})</button>)}</div>
    <div className="lookgrid">{CREATURES.filter(c => c.hab === hab).map(c => <button key={c.key} type="button" className={`lookcard${draft?.model === c.key ? ' on' : ''}`} onClick={() => set('model', c.key)} title={c.name}>
      <Glyph k={`p_${c.key}`} size={36} /><span>{c.name}</span></button>)}</div>
    <h5 className="looksub">Icône <small>{draft?.icon ? '' : '(automatique : celle du design)'}</small></h5>
    <div className="row">{[['img', 'Portraits'], ['trait', 'Symboles']].map(([k, l]) => <button key={k} type="button" className={`chip${kind === k ? ' on' : ''}`} onClick={() => setKind(k)}>{l}</button>)}<input placeholder="Filtrer les icônes" value={iq} onChange={e => setIq(e.target.value)} />{draft?.icon && <button className="sm" onClick={() => set('icon', '')}>Automatique</button>}</div>
    <div className="iconpick">{icons.map(i => <button key={i.key} type="button" className={`iconcell${draft?.icon === i.key ? ' on' : ''}`} title={i.label} aria-label={i.label} onClick={() => set('icon', i.key)}><Glyph k={i.key} size={i.img ? 48 : 26} /><small>{i.label}</small></button>)}</div>
  </div>;
}
