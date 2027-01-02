// Aperçu 3D tournant (admin Monstres / Structures / apparences, et choix d'apparence en jeu). Hors de src/admin/ : le paquet joueur l'importe.
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { buildCreature } from '../three/creatures.js'; import { withHD, freeTree } from '../three/hd.js';
const creatureHD = D => withHD(D.key, () => buildCreature(D));   // modèle HD si le joueur l'a choisi
// Un rendu sert à tous les aperçus successifs (repris au suivant) : ouvrir un contexte WebGL par aperçu finissait par couper le fond du jeu.
const spare = [];
function renderer() {
  for (let r; (r = spare.pop());) if (!r.getContext().isContextLost()) return r;
  const r = new THREE.WebGLRenderer({ antialias: true, alpha: true }); r.toneMapping = THREE.ACESFilmicToneMapping; return r;
}
const giveBack = r => { r.domElement.remove(); if (spare.length < 2) spare.push(r); else { r.dispose(); r.forceContextLoss(); } };
/** Aperçu 3D tournant d'un design (`make` : constructeur, créature par défaut ; structures : admin/StructureLook). */
export function Preview({ design, size = 220, make = creatureHD }) {
  const el = useRef();
  useEffect(() => {
    if (!design) return; let r; try { r = renderer(); } catch { return; }   // 3D refusée par le navigateur : pas d'aperçu, le reste de la page s'affiche
    r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.setSize(size, size); el.current.appendChild(r.domElement);
    const sc = new THREE.Scene(); sc.add(new THREE.HemisphereLight(0xdde8ff, 0x3a3040, 1.5)); const dl = new THREE.DirectionalLight(0xffffff, 2.4); dl.position.set(3, 6, 5); sc.add(dl);
    const g = make(design), piv = new THREE.Group(); piv.add(g); sc.add(piv);
    const disc = new THREE.Mesh(new THREE.CircleGeometry(0.55, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.25 })); sc.add(disc);
    const cam = new THREE.PerspectiveCamera(30, 1, 0.05, 100);
    const frame = () => { g.position.set(0, 0, 0); piv.rotation.y = 0; piv.updateMatrixWorld(true); const box = new THREE.Box3().setFromObject(g), c = box.getCenter(new THREE.Vector3()), R = box.getSize(new THREE.Vector3()).length();
      g.position.set(-c.x, 0, -c.z); disc.scale.setScalar(R); cam.position.set(0, c.y + R * 0.6, R * 2.15); cam.lookAt(0, c.y, 0); };
    frame(); g.userData.onSwap = frame;   // le modèle HD arrivé n'a pas la taille du modèle léger : recadré
    let raf, t0 = performance.now(); const loop = () => { const t = (performance.now() - t0) / 1000; piv.rotation.y = t * 0.5; g.userData.tick?.(t); r.render(sc, cam); raf = requestAnimationFrame(loop); }; loop();
    return () => { cancelAnimationFrame(raf); freeTree(sc); giveBack(r); };
  }, [design?.key, size]);
  return <div className="lookpreview" ref={el} style={{ width: size, height: size }} />;
}
