// Logique commune des catalogues admin (objets, sorts, parchemins…) : liste chargée depuis l'API, formulaire d'édition ou de
// création, enregistrement (POST / PUT), suppression confirmée, messages de succès et d'erreur (toast de l'admin).
import { useLatest } from '../lib/latest.js'; import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Ad } from '../store/admin.js';
import { api } from '../lib/api.js';
import { confirmDel } from './ui.jsx'; import { useDraft, useSave, leave } from './saveHook.js';

/**
 * `url` : collection (`/admin/content/spells`) ; `query` : filtres (rechargés à chaque changement, édition fermée) ;
 * `draft(row)` : ligne de l'API → formulaire (row null = nouveau) ; `toBody(f)` : formulaire → corps envoyé ;
 * `what(row)` : libellé de la confirmation de suppression ; `saved` : [message de création].
 */
export function useCrud({ url, query = '', draft, toBody, what, saved = ['Créé', 'Enregistré'], onSaved }) {
  const d = useDispatch();
  const [rows, setRows] = useState(null), [edit, setEdit] = useState(null), dr = useDraft(() => draft(null)), f = dr.v, setF = dr.set, isNew = edit === 'new';
  const fail = e => d(Ad.msg(e.message));
  const ask = useLatest(), load = () => ask(api(`${url}${query ? `?${query}` : ''}`), setRows, fail);
  useEffect(() => { load(); setEdit(null); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [url, query]);
  /** Ouvre une ligne (ou un nouvel élément si `row` est null) ; `init` remplace le brouillon calculé. */
  const open = (row, init) => { if (!leave(url)) return; setEdit(row ? row.id : 'new'); dr.load(init ?? draft(row)); };
  const set = (k, v) => setF(x => ({ ...x, [k]: v }));
  const done = () => { setEdit(null); load(); onSaved?.(); };
  /** Création seulement : une fiche existante est enregistrée par la barre unique (seulement si elle a changé). */
  const create = async () => { try { await api(url, toBody(f), 'POST'); d(Ad.ok(saved[0])); done(); } catch (e) { fail(e); } };
  const row = rows?.find(r => r.id === edit);
  useSave(row ? what(row) : f?.name ? `« ${f.name} »` : 'fiche', { on: !!edit && !isNew, dirty: dr.dirty, scope: url, reset: dr.reset, after: done, send: async () => { await api(`${url}/${edit}`, toBody(f), 'PUT'); dr.keep(); } });
  const del = async row => {
    if (!confirmDel(what(row))) return;
    try { await api(`${url}/${row.id}`, undefined, 'DELETE'); d(Ad.ok('Supprimé')); setEdit(null); load(); } catch (e) { fail(e); }
  };
  return { rows, load, edit, setEdit, close: () => setEdit(null), f, setF, set, open, save: isNew ? create : undefined, del, fail };
}
