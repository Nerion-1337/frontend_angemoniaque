// Aperçu 3D tournant (admin Monstres / Structures / apparences, et choix d'apparence en jeu). Hors de src/admin/ : le paquet joueur l'importe.
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { buildCreature } from '../three/creatures.js';
/** Aperçu 3D tournant d'un design (`make` : constructeur, créature par défaut ; structures : admin/StructureLook). */
export function Preview({ design, size = 220, make = buildCreature }) {
  const el = useRef();
  useEffect(() => {
    if (!design) return; const r = new THREE.WebGLRenderer({ antialias: true, alpha: true }); r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.setSize(size, size); r.toneMapping = THREE.ACESFilmicToneMapping; el.current.appendChild(r.domElement);
    const sc = new THREE.Scene(); sc.add(new THREE.HemisphereLight(0xdde8ff, 0x3a3040, 1.5)); const dl = new THREE.DirectionalLight(0xffffff, 2.4); dl.position.set(3, 6, 5); sc.add(dl);
    const g = make(design), box = new THREE.Box3().setFromObject(g), c = box.getCenter(new THREE.Vector3()), R = box.getSize(new THREE.Vector3()).length();
    const piv = new THREE.Group(); g.position.sub(new THREE.Vector3(c.x, 0, c.z)); piv.add(g); sc.add(piv);
    const disc = new THREE.Mesh(new THREE.CircleGeometry(R * 0.55, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.25 })); sc.add(disc);
    const cam = new THREE.PerspectiveCamera(30, 1, 0.05, 100); cam.position.set(0, c.y + R * 0.6, R * 2.15); cam.lookAt(0, c.y, 0);
    let raf, t0 = performance.now(); const loop = () => { const t = (performance.now() - t0) / 1000; piv.rotation.y = t * 0.5; g.userData.tick?.(t); r.render(sc, cam); raf = requestAnimationFrame(loop); }; loop();
    return () => { cancelAnimationFrame(raf); r.dispose(); r.domElement.remove(); };
  }, [design?.key, size]);
  return <div className="lookpreview" ref={el} style={{ width: size, height: size }} />;
}
