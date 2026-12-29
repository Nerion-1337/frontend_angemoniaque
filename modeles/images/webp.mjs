import { chromium } from 'playwright'; import fs from 'node:fs';
const L = JSON.parse(fs.readFileSync('svg.json')), b = await chromium.launch(), p = await b.newPage({ viewport: { width: 512, height: 512 } });
await p.setContent('<body style="margin:0;background:transparent"></body>');
for (const x of L) {
  await p.evaluate(s => { document.body.innerHTML = s; }, x.svg); const png = (await p.screenshot({ omitBackground: x.r === 'crest' })).toString('base64');
  x.i = await p.evaluate(async ({ d, x }) => { const i = new Image(); i.src = 'data:image/png;base64,' + d; await i.decode(); const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d', { alpha: x.crest }); g.imageSmoothingQuality = 'high'; g.drawImage(i, 0, 0, 256, 256); return c.toDataURL('image/webp', 0.92); }, { d: png, x: { crest: x.r === 'crest' } }); delete x.svg;
}
fs.writeFileSync('img.json', JSON.stringify(L)); console.log(L.length, L.map(x => x.i.length), L[0].i.slice(0, 24)); await b.close();
