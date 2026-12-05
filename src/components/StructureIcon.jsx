// Médaillon d'une structure : glyphe de lib/structureIcons en fond, initiales du nom par-dessus, teinte de la race (couleur réglée
// en admin, classes `race-<clé>` de lib/raceColors). `b` = { name, icon, model, kind, race }.
import { SICON, structIconKey } from '../lib/structureIcons.js'; import { STRUCT } from '../lib/structureCatalog.js'; import { initials } from '../lib/creatureIcons.js';
export function SGlyph({ k, size = 24 }) {
  const ic = SICON[k] ?? SICON.tour;
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ic.d.map((d, i) => <path key={i} d={d} />)}</svg>;
}
export default function StructureIcon({ b, size = 30, title }) {
  const race = b?.race || STRUCT[b?.model]?.race || 'none';
  return <span className={`cicon sicon race-${race}`} style={{ '--s': `${size}px` }} title={title ?? b?.name} aria-label={b?.name}>
    <span className="cicon-g"><SGlyph k={structIconKey(b)} size={Math.round(size * 0.78)} /></span><b>{initials(b?.name)}</b></span>;
}
