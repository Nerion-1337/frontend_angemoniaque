// Pagination commune (jeu, forum, classement, guilde, admin) : « ‹ [page] / total › ». Flèches précédente / suivante, champ de
// la page actuelle modifiable (Entrée ou perte du focus → page demandée, bornée à 1..total), total des pages. Rien sur une seule page.
import { useEffect, useState } from 'react'; import { ChevronLeft, ChevronRight } from 'lucide-react';
/** Nombre de pages pour `total` éléments, `size` par page (au moins 1). */
export const pagesOf = (total, size) => Math.max(1, Math.ceil((Number(total) || 0) / size));
/** Page demandée (texte saisi) ramenée dans 1..pages ; saisie vide ou invalide → null (on garde la page actuelle). */
export const clampPage = (v, pages) => { const n = Math.round(Number(String(v).trim())); return String(v).trim() === '' || Number.isNaN(n) ? null : Math.min(pages, Math.max(1, n)); };
export default function Pager({ page, pages, onPage, label = 'Pagination', small = false }) {
  const p = Math.min(Math.max(1, page), pages), [v, setV] = useState(String(p));
  useEffect(() => setV(String(p)), [p]);   // resynchronise le champ quand la page change (flèches, données)
  if (pages <= 1) return null;
  const go = n => { if (n != null && n !== p) onPage(n); else setV(String(p)); };
  return <div role="navigation" className={`pager${small ? ' small' : ''}`} aria-label={label}>
    <button type="button" className="pg-arrow" aria-label="Page précédente" disabled={p <= 1} onClick={() => go(p - 1)}><ChevronLeft size={small ? 14 : 17} /></button>
    <input className="pg-input" inputMode="numeric" aria-label={`Page (1 à ${pages})`} value={v} onChange={e => setV(e.target.value.replace(/[^0-9]/g, ''))}
      onBlur={() => go(clampPage(v, pages))} onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); e.currentTarget.blur(); } }} />
    <span className="pg-total">/ {pages}</span>
    <button type="button" className="pg-arrow" aria-label="Page suivante" disabled={p >= pages} onClick={() => go(p + 1)}><ChevronRight size={small ? 14 : 17} /></button>
  </div>;
}
