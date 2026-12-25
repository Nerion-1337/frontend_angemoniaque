// Chargement des modèles HD (paquet à part, téléchargé seulement en mode HD) : GLB compressés (géométrie Draco, textures WebP).
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'; import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { TextureLoader } from 'three'; import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js';
// Décodeur en JavaScript : la version WebAssembly est refusée par la politique de sécurité du site (CSP script-src 'self').
const draco = new DRACOLoader().setDecoderPath('/hd/').setDecoderConfig({ type: 'js' }).setWorkerLimit(2);
const loader = new GLTFLoader().setDRACOLoader(draco);
// Textures lues par <img> (img-src blob: autorisé) et non par fetch(blob:), refusé par la CSP (connect-src).
loader.register(p => { p.textureLoader = new TextureLoader(p.options.manager); return { name: 'ANGE_textures_img' }; });
export const loadGLB = async url => (await loader.loadAsync(url)).scene;
export { clone };
