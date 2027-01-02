// SVG (svg.json) → images PNG 512×512 numérotées, du premier article : node png.mjs <dossier> ; puis gif.sh.
import { chromium } from 'playwright'; import fs from 'node:fs';
const dir = process.argv[2], L = JSON.parse(fs.readFileSync(`${dir}/svg.json`))[0].svg, b = await chromium.launch(), p = await b.newPage({ viewport: { width: 512, height: 512 } });
fs.rmSync(`${dir}/png`, { recursive: true, force: true }); fs.mkdirSync(`${dir}/png`); await p.setContent('<body style="margin:0"></body>');
for (const [i, s] of L.entries()) { await p.evaluate(x => { document.body.innerHTML = x; }, s); await p.screenshot({ path: `${dir}/png/${String(i).padStart(2, '0')}.png` }); }
await b.close();
