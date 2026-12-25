// Décor HD (modeles/nature.py, modeles/sols.py) : pièces de végétation instanciées et teintées par le jeu, sol texturé, eau à vaguelettes.
import * as THREE from 'three'; import { hdFile } from '../lib/graphics.js'; import { loadHD } from './hd.js';
/** Tuile de texture par type de case (ordre de modeles/sols.py) ; `side` = parois. */
export const SOL = { plain: 0, forest: 1, arid: 2, shallow: 2, deep: 2, mountain: 3, ether: 3, volcano: 3, snow: 4, side: 5 };
const LAYERS = 6, texs = new THREE.TextureLoader();
/** Bande verticale de tuiles (tuile 0 en bas) → tableau de textures avec mipmaps. */
async function strip(url) {
  const im = (await texs.loadAsync(url)).image, n = im.width, c = document.createElement('canvas'); c.width = n; c.height = im.height; const g = c.getContext('2d', { willReadFrequently: true });
  g.translate(0, im.height); g.scale(1, -1); g.drawImage(im, 0, 0); const t = new THREE.DataArrayTexture(new Uint8Array(g.getImageData(0, 0, n, im.height).data.buffer), n, n, LAYERS);   // ligne 0 = bas de l'image
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; return t;
}
let once = null;
/** Pièces et textures du décor, chargées une seule fois : { parts: { nom: géométrie }, mat, wind, sol, solN, eau }. */
export function loadNature() {
  once ??= Promise.all([loadHD(hdFile('nature')), strip(hdFile('sols_couleur')), strip(hdFile('sols_normale')), texs.loadAsync(hdFile('eau_normale'))]).then(([g, sol, solN, eau]) => {
    const parts = {}; let mat; g.traverse(o => { if (o.isMesh) { parts[o.name] = o.geometry; mat = o.material; } });
    mat.side = THREE.DoubleSide; eau.wrapS = eau.wrapT = THREE.RepeatWrapping;
    const wind = { value: 0 }, leaf = mat.clone();   // feuillages et herbes : balancement léger, plus fort en hauteur
    leaf.onBeforeCompile = sh => { sh.uniforms.vent = wind; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float vent;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\n#ifdef USE_INSTANCING\nvec3 pi = instanceMatrix[3].xyz; float b = sin(vent * 1.7 + pi.x * 0.9 + pi.z * 1.3) + 0.4 * sin(vent * 3.9 + pi.x * 2.1);\ntransformed.xz += vec2(b, b * 0.6) * 0.022 * position.y;\n#endif'); };
    return { parts, mat, leaf, wind, sol, solN, eau };
  }).catch(e => { once = null; throw e; });
  return once;
}
/** Complète le shader du sol : couleur relative et relief de la tuile de la case (attribut `sol`), projetés selon l'orientation de la face. */
export function groundShader(sh, n) {
  Object.assign(sh.uniforms, { solC: { value: n.sol }, solN: { value: n.solN } });
  sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float sol; varying float vSol; varying vec3 vNw;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvSol = sol; vNw = normal;');
  sh.fragmentShader = sh.fragmentShader.replace('#include <map_pars_fragment>', `#include <map_pars_fragment>
    precision highp sampler2DArray; uniform sampler2DArray solC, solN; varying float vSol; varying vec3 vNw;
    vec3 solUV() { vec3 a = abs(vNw); return vec3((a.y > 0.4 ? vec2(vWp.x, -vWp.z) : a.x > a.z ? vWp.zy : vWp.xy) * 0.5, floor(vSol + 0.5)); }`)
    .replace('#include <map_fragment>', '#include <map_fragment>\nvec3 sc = texture(solC, solUV()).rgb; diffuseColor.rgb *= sc * sc * 1.3;')
    .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      { vec3 m = texture(solN, solUV()).xyz * 2.0 - 1.0, a = abs(vNw), T = a.y > 0.4 ? vec3(1, 0, 0) : a.x > a.z ? vec3(0, 0, 1) : vec3(1, 0, 0), B = a.y > 0.4 ? vec3(0, 0, -1) : vec3(0, 1, 0);
        normal = normalize((viewMatrix * vec4(normalize(T * m.x + B * m.y + normalize(vNw) * m.z), 0.0)).xyz); }`);
}
