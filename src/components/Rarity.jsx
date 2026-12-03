// Rareté visible en jeu (objets, sorts) : pastille colorée + liseré des cases d'inventaire (classe `rar-<clé>`).
// Raretés réglables dans l'admin (lib/rarities.js).
import { rarKey, RARITY_LABEL, RARITY_COLOR } from '../lib/rarities';
export { RARITY_LABEL, RARITY_COLOR };
export const rarClass = r => `rar-${rarKey(r)}`;
export const Rarity = ({ r }) => <span className={`rtag ${rarClass(r)}`} title={`Rareté : ${RARITY_LABEL[rarKey(r)]}`}>{RARITY_LABEL[rarKey(r)]}</span>;
