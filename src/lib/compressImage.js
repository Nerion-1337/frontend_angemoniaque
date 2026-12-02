// Images des signalements de bug : compressées dans le navigateur jusqu'à 2 Mo au plus (refusées sinon) avant l'envoi.
export const MAX_BYTES = 2 * 1024 * 1024, MAX_IMAGES = 3;
const KEEP = ['image/jpeg', 'image/png', 'image/webp'];
/** Dimensions réduites pour que le grand côté ne dépasse pas `max` (pur). */
export const fitSize = (w, h, max) => { const k = Math.min(1, max / Math.max(w, h)); return { w: Math.max(1, Math.round(w * k)), h: Math.max(1, Math.round(h * k)) }; };
/** Essais successifs (pur) : grand côté puis qualité JPEG, du plus fidèle au plus léger. */
export const ATTEMPTS = [1920, 1600, 1280, 1024, 800].flatMap(max => [0.85, 0.7, 0.55].map(q => ({ max, q })));
const toBase64 = blob => new Promise((ok, ko) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(',')[1]); r.onerror = ko; r.readAsDataURL(blob); });
/**
 * Fichier image → { mime, data (base64), size, url (aperçu) } d'au plus 2 Mo. Une image déjà légère (JPEG, PNG, WebP ≤ 2 Mo) est
 * gardée telle quelle ; sinon elle est redessinée en JPEG de plus en plus petite. Erreur si 2 Mo restent impossibles.
 */
export async function compressImage(file) {
  if (!file.type.startsWith('image/')) throw new Error(`${file.name} : ce n'est pas une image`);
  if (KEEP.includes(file.type) && file.size <= MAX_BYTES) return { mime: file.type, data: await toBase64(file), size: file.size, url: URL.createObjectURL(file), name: file.name };
  const bmp = await createImageBitmap(file).catch(() => { throw new Error(`${file.name} : image illisible`); });
  const canvas = document.createElement('canvas'), ctx = canvas.getContext('2d');
  for (const { max, q } of ATTEMPTS) {
    const { w, h } = fitSize(bmp.width, bmp.height, max); canvas.width = w; canvas.height = h;
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h); ctx.drawImage(bmp, 0, 0, w, h);
    const blob = await new Promise(ok => canvas.toBlob(ok, 'image/jpeg', q));
    if (blob && blob.size <= MAX_BYTES) return { mime: 'image/jpeg', data: await toBase64(blob), size: blob.size, url: URL.createObjectURL(blob), name: file.name };
  }
  throw new Error(`${file.name} : impossible de descendre sous 2 Mo`);
}
