// Banc d'essai : les vrais composants 3D du jeu, sans serveur. `banc.galerie([...entités])` = modèles côte à côte ; `banc.jeu(pos, entités)`
// = la scène du jeu. Construit à part (jamais dans le jeu) : vite build modeles/banc --outDir /tmp/banc.
import * as THREE from 'three'; import { Sky } from 'three/examples/jsm/objects/Sky.js';
import { makeEntity } from '../../src/three/entities.js'; import { createScene } from '../../src/three/scene.js'; import { setGfx } from '../../src/lib/graphics.js'; import { hdProgress } from '../../src/three/hd.js';
const el = document.getElementById('v'), pret = async () => { for (let i = 0; i < 600; i++) { const p = hdProgress(); await new Promise(r => setTimeout(r, 100)); if (i > 3 && p.done >= p.total) return p; } throw new Error('modèles non chargés'); };
let stop = () => {};
window.banc = { setGfx, pret, THREE,
  async galerie(list, { cols = 4, gap = 2.2, dist = 1, haut = 0.55, t = 1, tour = 0.45 } = {}) {
    stop(); el.replaceChildren(); const r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }), W = innerWidth, H = innerHeight; r.setSize(W, H); el.append(r.domElement);
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.1;
    const sc = new THREE.Scene(), sky = new Sky(), ss = new THREE.Scene(); sky.scale.setScalar(1000); ss.add(sky); const dir = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(42), THREE.MathUtils.degToRad(35));
    Object.assign(sky.material.uniforms.turbidity, { value: 4 }); sky.material.uniforms.rayleigh.value = 1.4; sky.material.uniforms.sunPosition.value.copy(dir); sc.environment = new THREE.PMREMGenerator(r).fromScene(ss).texture; sc.background = new THREE.Color(0xa9c0d8);
    const rows = Math.ceil(list.length / cols), S = Math.max(cols, rows) * gap; sc.add(new THREE.HemisphereLight(0xdfeeff, 0x6b5a45, 0.95)); const sun = new THREE.DirectionalLight(0xfff1d6, 3.1); sun.position.copy(dir).multiplyScalar(30); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = 0.03; Object.assign(sun.shadow.camera, { left: -S, right: S, top: S, bottom: -S }); sc.add(sun);
    const sol = new THREE.Mesh(new THREE.PlaneGeometry(200, 200).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x5d7a35, roughness: 1 })); sol.receiveShadow = true; sc.add(sol);
    const gs = list.map((e, i) => { const g = makeEntity(e, false); g.position.set((i % cols - (cols - 1) / 2) * gap, 0, (Math.floor(i / cols) - (rows - 1) / 2) * gap); g.rotation.y = tour; sc.add(g); return g; });
    await pret(); gs.forEach(g => g.userData.tick?.(t));
    const cam = new THREE.PerspectiveCamera(30, W / H, 0.1, 200), D = Math.max(cols * gap * H / W * 1.2, rows * gap) * 2.1 * dist; cam.position.set(0, Math.sin(haut) * D + 0.6, Math.cos(haut) * D); cam.lookAt(0, 0.6, 0); r.render(sc, cam); r.info.autoReset = false;
    let tri = 0; gs.forEach(g => g.traverse(o => { if (o.isMesh) tri += (o.geometry.index?.count ?? o.geometry.attributes.position.count) / 3; })); stop = () => r.dispose(); return { appels: r.info.render.calls, triangles: tri };
  },
  async jeu({ x, y, map = 1, see = 6, me = {} }, ents = [], attente = 2500) { stop(); el.replaceChildren(); const s = createScene(el), m = { actor: { kind: 'hero', see, loco: {}, pos: { x, y, map_id: map } }, ...me };
    s.update({ id: 'moi', ...m }, [{ kind: 'character', char_id: 'moi', name: 'Moi', race: 'human', rank: 1, x, y }, ...ents]); stop = () => s.dispose(); await pret(); await new Promise(r => setTimeout(r, attente)); return hdProgress(); } };
window.bancPret = true;
