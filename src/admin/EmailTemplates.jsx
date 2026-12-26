// Admin › Emails › Modèles (migration 9B) : objet et HTML réutilisables, insérés depuis « Écrire » ou avec « Utiliser ».
import { Send } from 'lucide-react'; import { useCrud } from './crud.js'; import { ListBar, Editor, EditToggle, Empty } from './ui.jsx'; import HtmlEditor from './HtmlEditor.jsx';
const draft = r => ({ name: r?.name ?? '', subject: r?.subject ?? '', html: r?.html ?? '' });
export default function EmailTemplates({ onUse }) {
  const { rows, edit, close, f, set, open, save, del } = useCrud({ url: '/admin/emails/templates', draft, toBody: x => x, what: r => `le modèle « ${r.name} »`, saved: ['Modèle créé', 'Modèle enregistré'] });
  return <>
    <ListBar count={rows ? `${rows.length} modèle(s)` : 'Chargement…'} onNew={() => open(null)} newLabel="Nouveau modèle" />
    {edit && <Editor title={edit === 'new' ? 'Nouveau modèle' : `Modifier « ${rows?.find(r => r.id === edit)?.name ?? ''} »`} onSave={save} onCancel={close}>
      <div className="mailgrid"><label>Nom du modèle<input value={f.name} maxLength={80} onChange={e => set('name', e.target.value)} /></label>
        <label>Objet (facultatif)<input value={f.subject} maxLength={250} onChange={e => set('subject', e.target.value)} /></label></div>
      <HtmlEditor key={edit} value={f.html} onChange={v => set('html', v)} />
    </Editor>}
    {rows && !rows.length && <Empty>Aucun modèle.</Empty>}
    {rows?.length > 0 && <div className="tablewrap"><table><thead><tr><th>Nom</th><th>Objet</th><th>Modifié le</th><th /></tr></thead><tbody>{rows.map(r => <tr key={r.id}>
      <td><b>{r.name}</b></td><td>{r.subject || <small>—</small>}</td><td><small>{new Date(r.updated_at).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })}</small></td>
      <td className="accbtns"><button className="sm" onClick={() => onUse(r)}><Send size={13} /> Utiliser</button> <EditToggle open={edit === r.id} onClick={() => (edit === r.id ? close() : open(r))} /> <button className="sm danger" onClick={() => del(r)}>Supprimer</button></td></tr>)}</tbody></table></div>}
  </>;
}
