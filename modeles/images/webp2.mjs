// SVG (svg.json) → WebP 256×256, fixes ou animés : node webp2.mjs <dossier>. Chromium ne sait pas écrire un WebP animé : les images sont encodées une
// à une puis réunies ici (blocs VP8X / ANIM / ANMF, https://developers.google.com/speed/webp/docs/riff_container).
import { chromium } from 'playwright'; import fs from 'node:fs';
const dir = process.argv[2], L = JSON.parse(fs.readFileSync(`${dir}/svg.json`)), N = 256, DUREE = 110;
const u24 = n => Buffer.from([n & 255, (n >> 8) & 255, (n >> 16) & 255]), u32 = n => { const b = Buffer.alloc(4); b.writeUInt32LE(n); return b; };
const bloc = (id, d) => Buffer.concat([Buffer.from(id), u32(d.length), d, Buffer.alloc(d.length % 2)]);
/** Blocs d'image (ALPH, VP8, VP8L) d'un WebP fixe. */
const images = b => { const out = []; for (let p = 12; p < b.length;) { const id = b.toString('latin1', p, p + 4), n = b.readUInt32LE(p + 4); if (['ALPH', 'VP8 ', 'VP8L'].includes(id)) out.push(bloc(id, b.subarray(p + 8, p + 8 + n))); p += 8 + n + n % 2; } return Buffer.concat(out); };
function anime(frames, alpha) {
  const corps = Buffer.concat([bloc('VP8X', Buffer.concat([Buffer.from([2 | (alpha ? 16 : 0), 0, 0, 0]), u24(N - 1), u24(N - 1)])), bloc('ANIM', Buffer.from([0, 0, 0, 0, 0, 0])),
    ...frames.map(f => bloc('ANMF', Buffer.concat([u24(0), u24(0), u24(N - 1), u24(N - 1), u24(DUREE), Buffer.from([2 | 1]), images(f)])))]);   // sans mélange, effacée avant la suivante
  return Buffer.concat([Buffer.from('RIFF'), u32(corps.length + 4), Buffer.from('WEBP'), corps]);
}
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 512, height: 512 } }); await p.setContent('<body style="margin:0;background:transparent"></body>');
for (const x of L) {
  const crest = x.kind === 'crest', anim = x.svg.length > 1, F = [];
  for (const svg of x.svg) { await p.evaluate(s => { document.body.innerHTML = s; }, svg); const png = (await p.screenshot({ omitBackground: crest })).toString('base64');
    F.push(Buffer.from((await p.evaluate(async ({ d, crest, q }) => { const i = new Image(); i.src = 'data:image/png;base64,' + d; await i.decode(); const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d', { alpha: crest }); g.imageSmoothingQuality = 'high'; g.drawImage(i, 0, 0, 256, 256); return c.toDataURL('image/webp', q); }, { d: png, crest, q: anim ? 0.62 : 0.88 })).split(',')[1], 'base64')); }
  x.i = 'data:image/webp;base64,' + (anim ? anime(F, crest) : F[0]).toString('base64'); x.a = anim; delete x.svg;
}
fs.writeFileSync(`${dir}/img${process.argv[3] ?? ''}.json`, JSON.stringify(L)); console.log(L.length, 'images', Math.max(...L.map(x => x.i.length)), 'max', L.reduce((a, x) => a + x.i.length, 0), 'total'); await b.close();
