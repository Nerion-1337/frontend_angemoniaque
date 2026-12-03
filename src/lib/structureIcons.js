// Icônes de structures (médaillon + initiales, voir components/StructureIcon.jsx) : glyphes au trait 24×24 (`d` = tracés SVG).
// L'admin en attribue une à chaque structure (buildings.icon) ; sans choix : celle du design 3D, sinon selon le type de construction.
import { structureFor } from './structureCatalog.js';
const I = (key, label, d) => ({ key, label, d });
export const SICONS = [
  I('capitale', 'Capitale / château', ['M3 21V9l3 2V7l3 2V5l3-2 3 2v4l3-2v4l3-2v12z', 'M10 21v-4a2 2 0 0 1 4 0v4']),
  I('bastion', 'Bastion à cornes', ['M4 21V10l4-6v5h8V4l4 6v11z', 'M10 21v-5h4v5']),
  I('sanctuaire', 'Sanctuaire', ['M3 9l9-6 9 6z', 'M5 9v10', 'M9 9v10', 'M15 9v10', 'M19 9v10', 'M3 21h18']),
  I('porte', 'Porte fortifiée', ['M4 21V6l2-2 2 2v15', 'M16 21V6l2-2 2 2v15', 'M8 9h8', 'M8 21v-6a4 4 0 0 1 8 0v6', 'M12 13v8']),
  I('portail', 'Portail', ['M12 2c4 0 7 4.5 7 10s-3 10-7 10-7-4.5-7-10 3-10 7-10z', 'M12 7c2 0 3 2 3 5s-1 5-3 5-3-2-3-5 1-5 3-5z']),
  I('mur', 'Mur / rempart', ['M2 10V5h3v2h3V5h3v2h2V5h3v2h3V5h3v5', 'M2 10h20v10H2z', 'M2 15h20', 'M8 10v5', 'M16 10v5', 'M12 15v5']),
  I('tour', 'Tour', ['M8 22V9h8v13', 'M6 9V4h2v2h2V4h4v2h2V4h2v5z', 'M11 22v-4h2v4', 'M12 12v2']),
  I('tour_mage', 'Tour de mage', ['M9 22l1-12h4l1 12z', 'M8 10l4-8 4 8z', 'M12 14v2', 'M5 6h.01', 'M19 6h.01']),
  I('obelisque', 'Obélisque', ['M10 21l1-15 1-3 1 3 1 15z', 'M7 21h10', 'M11 6h2']),
  I('cristal', 'Cristal / totem', ['M12 2l5 6-5 14-5-14z', 'M7 8h10', 'M12 2v20']),
  I('usine', 'Usine', ['M2 21V11l6-4v4l6-4v4l6-4v14z', 'M6 16h2', 'M11 16h2', 'M16 16h2', 'M18 7V3h2v5']),
  I('scierie', 'Scierie (bois)', ['M12 4l1.5 2.5 2.9-.5.6 2.9 2.5 1.5-1.5 2.6 1.5 2.6-2.5 1.5-.6 2.9-2.9-.5L12 20l-1.5-2.5-2.9.5-.6-2.9-2.5-1.5L6 11 4.5 8.4 7 6.9l.6-2.9 2.9.5z', 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z']),
  I('forge', 'Forge (minerais)', ['M3 8h13c0 3 2 4 5 4v2h-6l-2 3h2v3H7v-3h2l-2-3c-2 0-4-2-4-6z']),
  I('pompe', 'Pompe (abysses)', ['M8 21l4-18 4 18', 'M9 16h6', 'M10 11h4', 'M4 21h16', 'M12 3h6v3']),
  I('moulin_eau', 'Moulin à eau (eaux)', ['M12 4a8 8 0 1 0 .01 0z', 'M12 4v16', 'M4 12h16', 'M6.3 6.3l11.4 11.4', 'M17.7 6.3 6.3 17.7']),
  I('moulin', 'Moulin à vent (plaines)', ['M10 21l1-10h2l1 10z', 'M12 11 5 4', 'M12 11l7-7', 'M12 11l-7 5', 'M12 11l7 5', 'M8 21h8']),
  I('four', 'Four (terres arides)', ['M4 18a8 8 0 0 1 16 0z', 'M3 18h18v3H3z', 'M10 18v-3a2 2 0 0 1 4 0v3', 'M12 4v3', 'M8 5l1 2', 'M16 5l-1 2']),
  I('bouclier', 'Bouclier / garnison', ['M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z', 'M12 8v8', 'M8 12h8']),
];
export const SICON = Object.fromEntries(SICONS.map(i => [i.key, i]));
/** Icône d'une structure : choisie, sinon celle du design (choisi ou classique de son type). */
export const structIconKey = b => (b?.icon && SICON[b.icon] ? b.icon : structureFor({ model: b?.model, kind: b?.kind, race: b?.race }).icon ?? 'tour');
