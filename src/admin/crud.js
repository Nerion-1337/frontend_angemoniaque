// Logique commune des catalogues admin (objets, sorts, parchemins…) : liste chargée depuis l'API, formulaire d'édition ou de
// création, enregistrement (POST / PUT), suppression confirmée, messages de succès et d'erreur (toast de l'admin).
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Ad } from '../store/admin.js';
import { api } from '../lib/api.js';
import { confirmDel } from './ui.jsx';

/**
 * `url` : collection (`/admin/content/spells`) ; `query` : filtres (rechargés à chaque changement, édition fermée) ;
 * `draft(row)` : ligne de l'API → formulaire (row null = nouveau) ; `toBody(f)` : formulaire → corps envoyé ;
 * `what(row)` : libellé de la confirmation de suppression ; `saved` : [message de création, message de mise à jour].
 */
export function useCrud({ url, query = '', draft, toBody, what, saved = ['Créé', 'Enregistré'], onSaved }) {
  const d = useDispatch();
  const [rows, setRows] = useState(null), [edit, setEdit] = useState(null), [f, setF] = useState(() => draft(null));
  const fail = e => d(Ad.msg(e.message));
  const load = () => api(`${url}${query ? `?${query}` : ''}`).then(setRows).catch(fail);
  useEffect(() => { load(); setEdit(null); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [url, query]);
  /** Ouvre une ligne (ou un nouvel élément si `row` est null) ; `init` remplace le brouillon calculé. */
  const open = (row, init) => { setEdit(row ? row.id : 'new'); setF(init ?? draft(row)); };
  const set = (k, v) => setF(x => ({ ...x, [k]: v }));
  const save = async () => {
    const isNew = edit === 'new';
    try { await api(isNew ? url : `${url}/${edit}`, toBody(f), isNew ? 'POST' : 'PUT'); d(Ad.ok(saved[isNew ? 0 : 1])); setEdit(null); load(); onSaved?.(); }
    catch (e) { fail(e); }
  };
  const del = async row => {
    if (!confirmDel(what(row))) return;
    try { await api(`${url}/${row.id}`, undefined, 'DELETE'); d(Ad.ok('Supprimé')); setEdit(null); load(); } catch (e) { fail(e); }
  };
  return { rows, load, edit, setEdit, close: () => setEdit(null), f, setF, set, open, save, del, fail };
}
