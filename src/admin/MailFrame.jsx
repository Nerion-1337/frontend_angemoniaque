// Rendu isolé d'un email en HTML : iframe « sandbox » sans aucun droit (ni script, ni formulaire, ni lien, ni accès au site) + CSP (lib/emails.js).
import { frameDoc } from '../lib/emails.js';
export default function MailFrame({ html, title = 'Contenu de l’email' }) {
  return <iframe className="mailframe" title={title} sandbox="" referrerPolicy="no-referrer" srcDoc={frameDoc(html, window.location.origin)} />;
}
