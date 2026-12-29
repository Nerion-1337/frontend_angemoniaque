// Modification groupée (prix des articles, réglages des ressources) : fonctions pures, testées dans test/bulkEdit.test.js.
import { activationBody } from './building.js'; import { cellBody } from './deposits.js';
const flat = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
/** Ressources affichées : texte cherché dans le nom (sans accents) et groupe. */
export const filterRes = (list, q, group) => list.filter(r => (!group || r.group === group) && flat(r.name).includes(flat(q).trim()));
/** Coche ou décoche toutes les lignes affichées, sans toucher aux autres. */
export const toggleView = (ids, view) => { const s = new Set(ids), all = view.every(r => s.has(r.id)); for (const r of view) all ? s.delete(r.id) : s.add(r.id); return s; };
/** Noms cochés, 12 au plus. */
export const namesOf = (names, max = 12) => `${names.slice(0, max).join(', ')}${names.length > max ? ` … et ${names.length - max} de plus` : ''}`;
/** Réglages communs : chaque partie n'est envoyée que si sa case « Modifier » est cochée. */
export const resBulkDraft = () => ({ stackOn: false, stack: 20, cellOn: false, cell: '', regen: 0, rulesOn: false, groups: [] });
export const resBulkOn = f => f.stackOn || f.cellOn || f.rulesOn;
export const resBulkBody = (ids, f) => ({ resources: ids, ...(f.stackOn ? { stackMax: Math.trunc(Number(f.stack)) } : {}), ...(f.cellOn ? { cell: cellBody(f) } : {}), ...(f.rulesOn ? { harvest: activationBody(f.groups) } : {}) });
/** Motif de refus avant envoi, ou null. */
export const resBulkWrong = (n, f) => (!n ? 'cochez au moins une ressource' : f.stackOn && !(Number(f.stack) >= 1) ? 'quantité par emplacement : 1 au minimum' : null);
