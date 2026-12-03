// Rareté visible en jeu (objets, sorts) : pastille colorée + liseré des cases d'inventaire (classe `rar-<clé>`).
// Mêmes clés et couleurs que l'admin (admin/rarity.js), recopiées ici : le code admin n'est pas livré aux joueurs.
import { rarKey } from '../lib/shopFilter';
export const RARITY_LABEL = { commun: 'Commun', rare: 'Rare', epique: 'Épique', legendaire: 'Légendaire', divin: 'Divin', unique: 'Unique' };
export const RARITY_COLOR = { commun: '#b9c0cc', rare: '#59b7ff', epique: '#c678f5', legendaire: '#ffb347', divin: '#ff5f7a', unique: '#7ff5e1' };
export const rarClass = r => `rar-${rarKey(r)}`;
export const Rarity = ({ r }) => <span className={`rtag ${rarClass(r)}`} title={`Rareté : ${RARITY_LABEL[rarKey(r)]}`}>{RARITY_LABEL[rarKey(r)]}</span>;
