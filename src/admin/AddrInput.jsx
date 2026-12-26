// Champ d'adresses (séparées par des virgules) avec 5 joueurs inscrits proposés, affinés au fil de la frappe (email ou pseudo).
// Clavier : flèches, Entrée ou Tab pour choisir, Échap pour fermer. Une adresse hors liste reste possible.
import { useEffect, useId, useRef, useState } from 'react'; import { api } from '../lib/api.js'; import { typing, pickAddr } from '../lib/emails.js';
export default function AddrInput({ label, value, onChange, placeholder }) {
  const [open, setOpen] = useState(false), [rows, setRows] = useState([]), [at, setAt] = useState(-1), input = useRef(null), id = useId(), { word, done } = typing(value), skip = done.join(',');
  useEffect(() => {
    if (!open) return undefined; let live = true;
    const t = setTimeout(() => api(`/admin/emails/recipients?q=${encodeURIComponent(word)}&skip=${encodeURIComponent(skip)}`).then(r => { if (live) { setRows(r.accounts); setAt(-1); } }).catch(() => { if (live) setRows([]); }), word ? 150 : 0);
    return () => { live = false; clearTimeout(t); };   // réponse d'une frappe précédente : ignorée
  }, [open, word, skip]);
  const pick = a => { onChange(pickAddr(value, a.email)); setRows([]); setAt(-1); input.current?.focus(); };
  const key = e => {
    if (!open || !rows.length) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); setAt(i => (i + (e.key === 'ArrowDown' ? 1 : i < 0 ? 0 : -1) + rows.length) % rows.length); }
    else if ((e.key === 'Enter' || e.key === 'Tab') && at >= 0) { e.preventDefault(); pick(rows[at]); }
    else if (e.key === 'Escape') setOpen(false);
  };
  return <div className="addr"><label htmlFor={id}>{label}</label>
    <input id={id} ref={input} value={value} placeholder={placeholder} autoComplete="off" spellCheck={false} role="combobox" aria-expanded={open && rows.length > 0} aria-controls={`${id}l`} aria-activedescendant={at >= 0 ? `${id}o${at}` : undefined}
      onFocus={() => setOpen(true)} onClick={() => setOpen(true)} onBlur={() => setOpen(false)} onChange={e => { onChange(e.target.value); setOpen(true); }} onKeyDown={key} />
    {open && rows.length > 0 && <ul id={`${id}l`} role="listbox" className="addrlist">{rows.map((a, i) =>
      <li key={a.email} id={`${id}o${i}`} role="option" aria-selected={i === at} className={i === at ? 'on' : ''} onMouseDown={e => { e.preventDefault(); pick(a); }}>
        <b>{a.email}</b><small>{[a.pseudos.join(', '), !a.verified && 'email non vérifié', a.blocked && 'bloqué'].filter(Boolean).join(' · ')}</small></li>)}</ul>}
  </div>;
}
