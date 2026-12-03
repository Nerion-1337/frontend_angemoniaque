let token = localStorage.getItem('token');
export const setToken = t => { token = t; t ? localStorage.setItem('token', t) : localStorage.removeItem('token'); };
export const hasToken = () => !!token;
export async function api(path, body, method) {
  let r; try { r = await fetch('/api' + path, { method: method ?? (body ? 'POST' : 'GET'), headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}) }, body: body ? JSON.stringify(body) : undefined }); }
  catch { throw new Error('Serveur injoignable'); }
  const j = await r.json().catch(() => null);
  if (!r.ok) throw new Error(typeof j?.error === 'string' ? j.error : r.status === 413 ? 'Envoi trop volumineux pour le serveur' : `Erreur ${r.status}`); return j;
}
/** Fichier protégé (image d'un signalement) → URL locale affichable (une balise <img> ne peut pas envoyer le jeton). */
export async function apiBlobUrl(path) {
  const r = await fetch('/api' + path, { headers: token ? { Authorization: 'Bearer ' + token } : {} });
  if (!r.ok) throw new Error(`Erreur ${r.status}`); return URL.createObjectURL(await r.blob());
}
