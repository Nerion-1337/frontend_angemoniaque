// Éditeur HTML d'un email : code source ou rendu isolé (MailFrame) ; `children` : boutons en plus dans la barre.
import { useState } from 'react'; import { Eye, Code } from 'lucide-react'; import MailFrame from './MailFrame.jsx';
export default function HtmlEditor({ value, onChange, children }) {
  const [view, setView] = useState(false);
  return <>
    <div className="row"><b className="grow">Message (HTML)</b>{children}
      <button className="sm" onClick={() => setView(v => !v)}>{view ? <><Code size={14} /> Code HTML</> : <><Eye size={14} /> Voir le rendu</>}</button></div>
    {view ? <MailFrame html={value} title="Aperçu de l’email" /> : <textarea className="mailcode" value={value} onChange={e => onChange(e.target.value)} spellCheck={false} aria-label="Code HTML du message" />}
    <small>Aperçu isolé : scripts bloqués ; seules les images intégrées ou hébergées sur {window.location.host} s’y affichent.</small>
  </>;
}
