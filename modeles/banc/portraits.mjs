// Portraits des créatures (icônes d'admin et d'invocation) : node portraits.mjs <banc construit> <public du jeu> <sortie> [clé…]. WebP 128×128, fond transparent,
// modèle HD vu de trois quarts ; à refaire pour tout nouveau design. Lancé dans l'image Playwright.
import { chromium } from 'playwright'; import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const [banc, jeu, out, ...only] = process.argv.slice(2), T = { '.html': 'text/html', '.js': 'text/javascript' };
http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]), f = [banc, jeu].map(d => path.join(d, u === '/' ? 'index.html' : u)).find(f => fs.existsSync(f) && fs.statSync(f).isFile()); if (!f) return r.writeHead(404).end(); r.writeHead(200, { 'content-type': T[path.extname(f)] ?? 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(8124);
const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 2048, height: 1024 } });
await p.goto('http://localhost:8124/'); await p.waitForFunction(() => window.bancPret); const keys = only.length ? only : await p.evaluate(() => banc.CREATURES);
for (let i = 0; i < keys.length; i += 24) {
  const K = keys.slice(i, i + 24), l = await p.evaluate(async K => { await banc.planche({ K, kind: 'creature', C: 8, taille: 256, fond: false, vue: 0.2, tour: 0.62, dist: 0.86 }); const src = document.querySelector('canvas'), out = [];
    for (let j = 0; j < K.length; j++) { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(src, (j % 8) * 256, Math.floor(j / 8) * 256, 256, 256, 0, 0, 128, 128); out.push(c.toDataURL('image/webp', 0.86).split(',')[1]); } return out; }, K);
  K.forEach((k, j) => fs.writeFileSync(`${out}/${k}.webp`, Buffer.from(l[j], 'base64')));
}
console.log(keys.length, 'portraits'); await b.close(); process.exit(0);
