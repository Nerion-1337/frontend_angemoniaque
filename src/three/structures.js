// Designs 3D des structures (catalogue : lib/structureCatalog.js). Chaque design = une FAMILLE (capitale, porte, portail, mur, tour,
// obélisque, usine) × une VARIANTE (silhouette) × un THÈME de race (matériaux et ornements) ; usine : + la machine de son groupe de
// ressources. Repère : pieds à y = 0, façade vers +z, emprise d'environ une case (capitale : ~2 cases). `userData.tick(t)` anime,
// `userData.height` = hauteur réelle (étiquette).
import * as THREE from 'three';
const TH = {
  human: { body: 0x8a867f, body2: 0x6f6a62, trim: 0x5a3a22, roof: 0x3e4654, metal: 0x8f969e, glow: 0xffd27a, flag: 0x24406b },
  demon: { body: 0x4a2c30, body2: 0x2a161b, trim: 0xd9cdb4, roof: 0x1b1014, metal: 0x4a3434, glow: 0xff5a1f, flag: 0x6a1a14 },
  angel: { body: 0xf3f1ea, body2: 0xdcd6c8, trim: 0xe0b54a, roof: 0xe0b54a, metal: 0xe0b54a, glow: 0xfff0c0, flag: 0xd9b45a },
  nephilim: { body: 0xcdbfc4, body2: 0x2a2030, trim: 0x5e1424, roof: 0x3a2448, metal: 0xb08cd8, glow: 0xb066ff, flag: 0x5e1424 },
  spectre: { body: 0x66727d, body2: 0x323c46, trim: 0xbfc5b8, roof: 0x26323c, metal: 0x4c4a46, glow: 0x4ff0c8, flag: 0x2e4a50 },
};
const { BoxGeometry: Box, CylinderGeometry: Cyl, ConeGeometry: Cone, SphereGeometry: Sph, TorusGeometry: Tor, OctahedronGeometry: Oct } = THREE;
const PI = Math.PI;
/** Matériaux du thème, ajout de pièces, animations. */
function kit(race) {
  const T = TH[race] ?? TH.human, g = new THREE.Group(), anims = [];
  const M = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.8, metalness: 0, ...o });
  const gold = { roughness: 0.25, metalness: 0.9, emissive: 0x6a4a10, emissiveIntensity: 0.3 };
  const wall = race === 'demon' ? { roughness: 0.4, metalness: 0.25, emissive: 0x3a0806, emissiveIntensity: 0.35 } : race === 'angel' ? { roughness: 0.35 } : { roughness: 0.9 };
  const m = {
    body: M(T.body, wall), body2: M(T.body2, wall), trim: M(T.trim, race === 'angel' ? gold : { roughness: 0.6 }),
    roof: M(T.roof, race === 'angel' ? gold : race === 'nephilim' ? { roughness: 0.3, metalness: 0.2, emissive: T.glow, emissiveIntensity: 0.2 } : { roughness: 0.8 }),
    metal: M(T.metal, { roughness: 0.4, metalness: 0.7 }), glow: M(T.glow, { emissive: T.glow, emissiveIntensity: 2.2 }), flag: M(T.flag, { side: THREE.DoubleSide }),
    pole: M(race === 'human' ? 0x5a3a22 : T.trim, race === 'angel' ? gold : {}), wood: M(0x6a4a2a, { roughness: 0.9 }), dark: M(0x0c0a0e, { roughness: 1 }),
    water: M(0x2a6a9a, { roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.85 }), hay: M(0xd9b45a), sand: M(0xd9c08a, { roughness: 1 }),
    ore: M(0xb08d57, { roughness: 0.4, metalness: 0.6 }), cloth: M(0xe8dcc0, { side: THREE.DoubleSide }), mirror: M(0xdff4ff, { roughness: 0.05, metalness: 1 }),
  };
  const add = (geo, mat, x = 0, y = 0, z = 0, parent = g) => { const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); o.castShadow = o.receiveShadow = mat !== m.glow; parent.add(o); return o; };
  return { race, T, m, g, add, anim: f => anims.push(f), anims };
}

// ── Ornements du thème ──────────────────────────────────────────────────────────────────────────────────────────────
/** Âme : flamme froide qui flotte (Spectres). */
function wisp(k, x, y, z, r) { const f = k.add(new Sph(r, 10, 8), k.m.glow, x, y, z); f.scale.y = 1.7; k.anim(t => { f.position.y = y + Math.sin(t * 1.5 + x * 4) * r * 0.5; f.scale.x = f.scale.z = 0.9 + Math.sin(t * 6 + z) * 0.12; }); }
/** Toit d'un fût de rayon r dont le sommet est à y : ardoise (Hommes), flèche à pointes (Démons), dôme d'or (Anges), cristal flottant (Néphilims), flèche penchée et âme (Spectres). */
function top(k, r, y, x = 0, z = 0, sq = false) {
  const { race, m, add } = k, seg = sq ? 4 : 12, rot = sq ? PI / 4 : 0;
  if (race === 'human') { add(new Cone(r * 1.25, r * 2.2, seg), m.roof, x, y + r * 1.1, z).rotation.y = rot; return; }
  if (race === 'demon') {
    add(new Cone(r * 1.05, r * 2.6, sq ? 4 : 6), m.roof, x, y + r * 1.3, z).rotation.y = rot;
    for (let j = 0; j < 4; j++) { const a = j * PI / 2 + PI / 4, s = add(new Cone(r * 0.18, r * 1.1, 5), m.trim, x + Math.cos(a) * r * 0.95, y + r * 0.35, z + Math.sin(a) * r * 0.95); s.rotation.set(Math.sin(a) * 0.6, 0, -Math.cos(a) * 0.6); }
    return;
  }
  if (race === 'spectre') {   // flèche penchée, grille à fers de lance, âme en flamme
    add(new Cone(r * 1.12, r * 2.5, sq ? 4 : 9), m.roof, x + r * 0.08, y + r * 1.25, z).rotation.set(0, rot, sq ? 0 : -0.08);
    for (let j = 0; j < 4; j++) { const a = j * PI / 2 + PI / 4; add(new Cone(r * 0.07, r * 0.9, 4), m.metal, x + Math.cos(a) * r * 1.02, y + r * 0.45, z + Math.sin(a) * r * 1.02); }
    return wisp(k, x + (sq ? 0 : r * 0.35), y + r * 2.8, z, r * 0.3);
  }
  if (race === 'angel') { add(new Cyl(r * 1.05, r * 1.05, r * 0.18, 20), m.body, x, y + r * 0.09, z); add(new Sph(r * 0.9, 20, 10, 0, PI * 2, 0, PI / 2), m.roof, x, y + r * 0.18, z); add(new Cone(r * 0.08, r * 0.9, 8), m.roof, x, y + r * 1.4, z); return; }
  add(new Cone(r * 1.1, r * 1.4, seg), m.roof, x, y + r * 0.7, z).rotation.y = rot;
  const c = add(new Oct(r * 0.4), m.glow, x, y + r * 2.1, z); c.scale.y = 1.8;
  k.anim(t => { c.rotation.y = t * 0.8; c.position.y = y + r * 2.1 + Math.sin(t * 1.6 + x) * r * 0.12; });
}
/** Couronnement du bord d'une terrasse w × d à la hauteur y : merlons, pointes, balustres dorés ou éclats de cristal. */
function crenels(k, w, d, y, x0 = 0, z0 = 0) {
  const { race, m, add } = k, s = 0.11;
  const piece = (x, z) => {
    if (race === 'human') add(new Box(s, s * 1.2, s), m.body, x0 + x, y + s * 0.6, z0 + z);
    else if (race === 'demon') add(new Cone(s * 0.45, s * 2.4, 5), m.trim, x0 + x, y + s * 1.2, z0 + z);
    else if (race === 'angel') { add(new Cyl(s * 0.18, s * 0.18, s, 6), m.body, x0 + x, y + s * 0.5, z0 + z); add(new Sph(s * 0.3, 10, 8), m.trim, x0 + x, y + s * 1.1, z0 + z); }
    else if (race === 'spectre') { if (Math.round((x + z) / s) % 4 < 2) { add(new Box(s * 0.9, s * 0.8, s * 0.4), m.body, x0 + x, y + s * 0.4, z0 + z); add(new Cyl(s * 0.45, s * 0.45, s * 0.4, 10).rotateX(PI / 2), m.body, x0 + x, y + s * 0.8, z0 + z); } else add(new Cone(s * 0.2, s * 1.9, 4), m.metal, x0 + x, y + s * 0.95, z0 + z); }   // stèles et grilles
    else add(new Oct(s * 0.55), m.glow, x0 + x, y + s * 0.7, z0 + z).scale.y = 1.6;
  };
  const side = (n, f) => { for (let i = 0; i < n; i += 2) f(-0.5 + (i + 0.5) / n); };
  const nx = Math.max(3, Math.round(w / s)) | 1, nz = Math.max(3, Math.round(d / s)) | 1;
  side(nx, u => { piece(u * w, -d / 2); piece(u * w, d / 2); });
  if (d > 0.3) side(nz, u => { if (Math.abs(u) < 0.45) { piece(-w / 2, u * d); piece(w / 2, u * d); } });
}
/** Toit d'un corps de bâtiment w (x) × d (z) dont le haut est à y. */
function hallRoof(k, w, d, y, x = 0, z = 0) {
  const { race, m, add } = k;
  if (race === 'human') return gable(k, w, d, d * 0.55, y, x, z, m.roof);
  if (race === 'spectre') { gable(k, w, d, d * 0.95, y, x, z, m.roof); for (let i = -2; i <= 2; i++) add(new Cone(0.018, 0.16, 4), m.metal, x + i * w * 0.2, y + d * 0.95 + 0.06, z); return; }
  if (race === 'nephilim') { gable(k, w, d, d * 0.8, y, x, z, m.roof); for (let i = -1; i <= 1; i++) add(new Oct(0.07), m.glow, x + i * w * 0.3, y + d * 0.8 + 0.07, z).scale.y = 1.8; return; }
  if (race === 'angel') { add(new Box(w + 0.1, 0.08, d + 0.1), m.trim, x, y + 0.04, z); gable(k, w, d, d * 0.25, y + 0.08, x, z, m.body); return; }
  add(new Box(w + 0.06, 0.08, d + 0.06), m.roof, x, y + 0.04, z); crenels(k, w, d, y + 0.08, x, z);   // démon : terrasse à pointes
}
function gable(k, w, d, h, y, x, z, mat) {
  const sh = new THREE.Shape([new THREE.Vector2(-d / 2 - 0.04, 0), new THREE.Vector2(d / 2 + 0.04, 0), new THREE.Vector2(0, h)]);
  return k.add(new THREE.ExtrudeGeometry(sh, { depth: w + 0.08, bevelEnabled: false }).translate(0, 0, -(w + 0.08) / 2).rotateY(PI / 2), mat, x, y, z);
}
/** Signe de la race au sommet : brasero (Hommes), cornes et flamme (Démons), auréole (Anges), auréole brisée (Néphilims), faux croisées (Spectres). */
function sig(k, x, y, z, r = 0.3) {
  const { race, m, add } = k;
  if (race === 'angel' || race === 'nephilim') {
    const h = add(new Tor(r, r * 0.07, 8, 40, race === 'angel' ? PI * 2 : PI * 1.4), m.glow, x, y + r * 0.4, z); h.rotation.x = PI / 2;
    k.anim(t => { h.rotation.z = t * 0.7; h.position.y = y + r * 0.4 + Math.sin(t * 1.5) * r * 0.1; });
    if (race === 'angel') return;
  }
  if (race === 'spectre') {   // faux croisées, ronde d'âmes
    for (const s of [-1, 1]) { add(new Cyl(r * 0.05, r * 0.05, r * 2, 6), m.wood, x, y + r * 0.8, z).rotation.z = s * 0.5; const b = add(new Tor(r * 0.45, r * 0.06, 4, 12, PI * 0.6), m.metal, x + s * r * 0.15, y + r * 1.35, z); b.rotation.y = s > 0 ? PI : 0; }
    const w = [0, 1, 2].map(() => add(new Sph(r * 0.13, 8, 6), m.glow)); k.anim(t => w.forEach((o, i) => { const a = t * 0.8 + i * PI * 2 / 3; o.position.set(x + Math.cos(a) * r * 1.1, y + r * 0.8 + Math.sin(t * 1.4 + i) * r * 0.15, z + Math.sin(a) * r * 1.1); }));
  }
  if (race === 'demon') for (const s of [-1, 1]) add(new Cone(r * 0.18, r * 1.1, 8), m.trim, x + s * r * 0.45, y + r * 0.4, z).rotation.z = -s * 0.7;
  add(new Cyl(r * 0.35, r * 0.2, r * 0.3, 10), m.metal, x, y + r * 0.15, z);
  const f = add(new Cone(r * 0.28, r * 0.7, 8), m.glow, x, y + r * 0.65, z); k.anim(t => { f.scale.y = 0.85 + Math.sin(t * 9 + x * 5) * 0.2; });
}
const win = (k, x, y, z, w = 0.1, h = 0.16, ry = 0) => { k.add(new Box(w, h, 0.02), k.m.glow, x, y, z).rotation.y = ry; };
function flag(k, x, y, z, h = 0.6) {
  k.add(new Cyl(0.012, 0.012, h, 6), k.m.pole, x, y + h / 2, z);
  const f = k.add(new Box(0.24, 0.15, 0.008), k.m.flag, x + 0.12, y + h - 0.1, z); k.anim(t => { f.rotation.y = Math.sin(t * 2.4 + x * 3) * 0.3; });
}
/** Voile d'énergie (portes, portails) : couleur du thème, transparent, pulsé. */
function veil(k, geo, x, y, z, op = 0.5) {
  const mat = new THREE.MeshBasicMaterial({ color: k.T.glow, transparent: true, opacity: op, side: THREE.DoubleSide, depthWrite: false }), o = k.add(geo, mat, x, y, z);
  o.castShadow = o.receiveShadow = false; k.anim(t => { mat.opacity = op * (0.75 + Math.sin(t * 2.2) * 0.25); }); return o;
}

// ── Familles ────────────────────────────────────────────────────────────────────────────────────────────────────────
const FAM = {
  capitale(k, v) {
    const { m, add } = k;
    if (v === 0) {   // citadelle : donjon, quatre tours d'angle, courtines
      add(new Box(1.1, 1.5, 1.1), m.body, 0, 0.75, 0); top(k, 0.55, 1.5, 0, 0, true);
      for (const [x, z] of [[-0.85, -0.85], [0.85, -0.85], [-0.85, 0.85], [0.85, 0.85]]) { add(new Cyl(0.24, 0.28, 1.15, 12), m.body, x, 0.575, z); top(k, 0.26, 1.15, x, z); }
      for (const s of [-1, 1]) { add(new Box(1.45, 0.65, 0.16), m.body2, 0, 0.325, s * 0.85); add(new Box(0.16, 0.65, 1.45), m.body2, s * 0.85, 0.325, 0); }
      crenels(k, 1.45, 0.16, 0.65, 0, 0.85); crenels(k, 1.45, 0.16, 0.65, 0, -0.85);
      win(k, 0, 0.22, 0.94, 0.32, 0.42); win(k, -0.25, 1.1, 0.56); win(k, 0.25, 1.1, 0.56); flag(k, 0.45, 1.5, 0.45);
    } else if (v === 1) {   // palais : grande salle, tour centrale, deux ailes
      add(new Box(1.9, 0.85, 1.0), m.body, 0, 0.425, 0); hallRoof(k, 1.9, 1.0, 0.85);
      add(new Cyl(0.3, 0.34, 2.2, 14), m.body, 0, 1.1, 0.1); top(k, 0.34, 2.2, 0, 0.1);
      for (const s of [-1, 1]) { add(new Box(0.5, 1.25, 0.5), m.body2, s * 0.85, 0.625, 0); top(k, 0.3, 1.25, s * 0.85, 0, true); }
      add(new Box(0.6, 0.06, 0.25), m.body2, 0, 0.03, 0.62); win(k, 0, 0.25, 0.51, 0.3, 0.45);
      for (const x of [-0.7, -0.4, 0.4, 0.7]) win(k, x, 0.5, 0.51);
      if (k.race === 'angel') for (let i = 0; i < 6; i++) add(new Cyl(0.04, 0.045, 0.8, 10), m.body, -0.8 + i * 0.32, 0.4, 0.56);
    } else {   // cité étagée : trois terrasses et une flèche
      let y = 0;
      [[2.0, 0.45], [1.45, 0.45], [0.95, 0.5]].forEach(([w, h], i) => { add(new Box(w, h, w), i % 2 ? m.body2 : m.body, 0, y + h / 2, 0); win(k, 0, y + h * 0.4, w / 2 + 0.005, 0.2, 0.26); y += h; if (i === 1) crenels(k, w, w, y); });
      add(new Cyl(0.18, 0.24, 0.9, 10), m.body, 0, y + 0.45, 0); top(k, 0.24, y + 0.9);
      for (const s of [-1, 1]) flag(k, s * 0.9, 0.45, 0.9);
    }
  },
  porte(k, v) {
    const { m, add } = k;
    if (v === 0) {   // arche entre deux tours, herse
      for (const s of [-1, 1]) { add(new Cyl(0.2, 0.24, 1.7, 12), m.body, s * 0.6, 0.85, 0); top(k, 0.24, 1.7, s * 0.6, 0); add(new Box(0.16, 1.05, 0.22), m.body2, s * 0.4, 0.525, 0); }
      add(new Tor(0.35, 0.09, 8, 20, PI), m.body2, 0, 1.05, 0); add(new Box(1.1, 0.25, 0.26), m.body, 0, 1.55, 0); crenels(k, 1.1, 0.26, 1.675);
      for (let i = -2; i <= 2; i++) add(new Cyl(0.012, 0.012, 1.0, 5), m.metal, i * 0.12, 0.5, 0);
      for (const y of [0.35, 0.75]) add(new Box(0.6, 0.02, 0.02), m.metal, 0, y, 0);
      veil(k, new THREE.PlaneGeometry(0.6, 1.0), 0, 0.5, -0.04, 0.3);
    } else if (v === 1) {   // corps de garde massif, vantaux entrouverts, échauguettes
      add(new Box(1.3, 1.35, 0.7), m.body, 0, 0.675, 0); crenels(k, 1.3, 0.7, 1.35);
      add(new Box(0.5, 0.8, 0.72), m.dark, 0, 0.4, 0); veil(k, new THREE.PlaneGeometry(0.48, 0.78), 0, 0.4, 0, 0.35);
      for (const s of [-1, 1]) { add(new Box(0.24, 0.76, 0.04), m.wood, s * 0.2, 0.38, 0.4).rotation.y = s * 0.5; add(new Cyl(0.17, 0.17, 1.7, 10), m.body2, s * 0.66, 0.85, 0.36); top(k, 0.18, 1.7, s * 0.66, 0.36); }
      win(k, 0, 1.05, 0.355, 0.3, 0.08);
    } else {   // deux pylônes, linteau, vantaux de métal à joint lumineux
      for (const s of [-1, 1]) add(new Cyl(0.2, 0.32, 2.0, 4), m.body, s * 0.58, 1.0, 0).rotation.y = PI / 4;
      add(new Box(1.6, 0.22, 0.4), m.trim, 0, 2.05, 0); sig(k, 0, 2.16, 0, 0.3);
      for (const s of [-1, 1]) add(new Box(0.36, 1.6, 0.06), m.metal, s * 0.19, 0.8, 0);
      add(new Box(0.02, 1.6, 0.07), m.glow, 0, 0.8, 0);
    }
  },
  portail(k, v) {
    const { m, add, T } = k;
    k.g.add(new THREE.PointLight(T.glow, 3, 4).translateY(1));
    if (v === 0) {   // anneau dressé sur des degrés, disque tourbillonnant
      for (let j = 0; j < 2; j++) add(new Cyl(0.9 - j * 0.15, 0.95 - j * 0.15, 0.1, 24), m.body2, 0, 0.05 + j * 0.1, 0);
      for (const s of [-1, 1]) add(new Box(0.18, 0.75, 0.25), m.body, s * 0.72, 0.55, 0);
      add(new Tor(0.7, 0.1, 10, 40), m.body, 0, 1.0, 0);
      for (let j = 0; j < 8; j++) { const a = (j / 8) * PI * 2; add(new Box(0.06, 0.06, 0.22), m.glow, Math.cos(a) * 0.7, 1 + Math.sin(a) * 0.7, 0); }
      veil(k, new THREE.CircleGeometry(0.62, 40), 0, 1, 0, 0.45);
      const sw = veil(k, new THREE.RingGeometry(0.15, 0.6, 40, 1, 0, PI * 1.2), 0, 1, 0.01, 0.6); k.anim(t => { sw.rotation.z = -t * 1.5; });
      sig(k, 0, 1.8, 0, 0.22);
    } else if (v === 1) {   // trilithe : deux pierres levées runiques et un linteau
      add(new Box(1.6, 0.08, 0.6), m.body2, 0, 0.04, 0);
      for (const s of [-1, 1]) { add(new Box(0.3, 1.8, 0.35), m.body, s * 0.55, 0.98, 0); for (let j = 0; j < 4; j++) win(k, s * 0.55, 0.45 + j * 0.35, 0.18, 0.12, 0.08); top(k, 0.17, 2.08, s * 0.55, 0, true); }
      add(new Box(1.5, 0.22, 0.42), m.body2, 0, 1.97, 0);
      veil(k, new THREE.PlaneGeometry(0.8, 1.8), 0, 0.98, 0, 0.5);
    } else {   // vortex vertical entouré d'éclats en orbite
      add(new Cyl(0.9, 1.0, 0.12, 24), m.body2, 0, 0.06, 0); add(new Tor(0.7, 0.03, 6, 40), m.glow, 0, 0.13, 0).rotation.x = PI / 2;
      const vx = veil(k, new Cyl(0.32, 0.18, 1.8, 20, 1, true), 0, 1.05, 0, 0.45), core = add(new Sph(0.12, 14, 10), m.glow, 0, 1, 0);
      const shards = Array.from({ length: 6 }, () => { const o = add(new Oct(0.16), k.race === 'nephilim' ? m.glow : m.roof); o.scale.y = 2.6; return o; });
      k.anim(t => { vx.rotation.y = t * 2; core.position.y = 1 + Math.sin(t * 2) * 0.15;
        shards.forEach((o, j) => { const a = t * 0.5 + (j / 6) * PI * 2; o.position.set(Math.cos(a) * 0.75, 1 + Math.sin(t * 1.3 + j) * 0.15, Math.sin(a) * 0.75); o.rotation.y = -a; }); });
    }
  },
  mur(k, v) {
    const { m, add } = k;
    if (v === 0) { add(new Box(1.0, 0.9, 0.36), m.body, 0, 0.45, 0); add(new Box(1.02, 0.12, 0.4), m.body2, 0, 0.06, 0); crenels(k, 1.0, 0.36, 0.9); }
    else if (v === 1) {
      add(new Box(1.0, 1.0, 0.28), m.body, 0, 0.5, 0); crenels(k, 1.0, 0.28, 1.0);
      const wedge = new THREE.ExtrudeGeometry(new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(0.28, 0), new THREE.Vector2(0, 0.9)]), { depth: 0.14, bevelEnabled: false }).rotateY(-PI / 2).translate(0.07, 0, 0);
      for (const x of [-0.35, 0.35]) add(wedge, m.body2, x, 0, 0.14);   // contreforts en biseau contre la façade
      win(k, 0, 0.6, 0.145, 0.04, 0.18);
    } else {
      add(new Box(1.0, 0.8, 0.3), m.body, 0, 0.4, 0); crenels(k, 1.0, 0.3, 0.8);
      add(new Cyl(0.2, 0.22, 1.3, 12), m.body2, 0, 0.65, 0); top(k, 0.22, 1.3); win(k, 0, 1.0, 0.215, 0.04, 0.14);
    }
  },
  tour(k, v) {
    const { m, add } = k;
    if (v === 0) {   // tour ronde
      add(new Cyl(0.38, 0.46, 2.0, 16), m.body, 0, 1, 0); add(new Cyl(0.43, 0.43, 0.08, 16), m.body2, 0, 1.3, 0); top(k, 0.42, 2.0);
      for (let j = 0; j < 3; j++) win(k, 0, 0.7 + j * 0.45, 0.45 - j * 0.03 - 0.01 * j); win(k, 0, 0.2, 0.46, 0.18, 0.3);
    } else if (v === 1) {   // donjon carré à mâchicoulis
      add(new Box(0.75, 2.0, 0.75), m.body, 0, 1, 0); add(new Box(0.9, 0.14, 0.9), m.body2, 0, 2.07, 0); crenels(k, 0.9, 0.9, 2.14); flag(k, 0, 2.14, 0, 0.7);
      win(k, 0, 0.75, 0.38); win(k, 0, 1.35, 0.38); win(k, 0, 0.2, 0.38, 0.2, 0.3);
    } else {   // tour de mage : fût élancé, ailerons, anneau et orbe en lévitation
      add(new Cyl(0.18, 0.3, 2.2, 10), m.body, 0, 1.1, 0); top(k, 0.2, 2.2);
      for (let j = 0; j < 3; j++) { const a = (j / 3) * PI * 2; add(new Box(0.05, 1.1, 0.32), m.body2, Math.cos(a) * 0.3, 0.55, Math.sin(a) * 0.3).rotation.y = -a; }
      const ring = add(new Tor(0.38, 0.03, 8, 40), m.trim, 0, 1.9, 0), orb = add(new Sph(0.13, 16, 12), m.glow, 0, 3, 0);
      k.anim(t => { ring.rotation.set(PI / 2 + Math.sin(t) * 0.2, 0, t); orb.position.y = 3 + Math.sin(t * 1.8) * 0.1; });
    }
  },
  obelisque(k, v) {
    const { m, add } = k;
    if (v === 0) {   // obélisque à degrés, pyramidion et runes
      add(new Box(0.8, 0.12, 0.8), m.body2, 0, 0.06, 0); add(new Box(0.6, 0.12, 0.6), m.body2, 0, 0.18, 0);
      add(new Cyl(0.12, 0.24, 2.0, 4), m.body, 0, 1.24, 0).rotation.y = PI / 4; add(new Cone(0.12, 0.3, 4), m.trim, 0, 2.39, 0).rotation.y = PI / 4;
      for (let j = 0; j < 5; j++) { const y = 0.55 + j * 0.32, r = 0.24 - ((y - 0.24) / 2) * 0.12; win(k, 0, y, r * 0.707 + 0.006, 0.06, 0.12); }
      sig(k, 0, 2.55, 0, 0.2);
    } else if (v === 1) {   // monolithe en lévitation, cubes runiques en orbite
      add(new Box(0.7, 0.25, 0.7), m.body2, 0, 0.125, 0); add(new Box(0.4, 0.01, 0.4), m.glow, 0, 0.255, 0);
      const mono = add(new Box(0.34, 1.5, 0.16), m.body, 0, 1.25, 0); add(new Box(0.04, 1.2, 0.01), m.glow, 0, 0, 0.085, mono);
      const cubes = [0, 1, 2].map(() => add(new Box(0.09, 0.09, 0.09), m.glow));
      k.anim(t => { mono.position.y = 1.25 + Math.sin(t * 1.2) * 0.08; mono.rotation.y = Math.sin(t * 0.4) * 0.3;
        cubes.forEach((c, j) => { const a = t + (j / 3) * PI * 2; c.position.set(Math.cos(a) * 0.45, 1.2 + Math.sin(t * 2 + j) * 0.25, Math.sin(a) * 0.45); c.rotation.set(t, t, 0); }); });
      sig(k, 0, 2.15, 0, 0.18);
    } else {   // triple aiguille
      add(new Cyl(0.6, 0.66, 0.14, 6), m.body2, 0, 0.07, 0);
      for (const [x, z, h] of [[0, 0, 2.3], [0.28, 0.1, 1.5], [-0.22, 0.2, 1.2], [0.05, -0.3, 1.7]]) {
        add(new Cyl(0.03, 0.11, h, 4), m.body, x, 0.14 + h / 2, z); add(new Cone(0.035, 0.12, 4), m.trim, x, 0.14 + h + 0.06, z);
      }
      sig(k, 0, 2.55, 0, 0.18);
    }
  },
  usine(k, v, group) {
    const { m, add } = k;
    if (v === 0) { add(new Box(0.8, 0.6, 0.6), m.body, -0.15, 0.3, -0.15); hallRoof(k, 0.8, 0.6, 0.6, -0.15, -0.15); win(k, -0.15, 0.2, 0.156, 0.16, 0.26); }
    else if (v === 1) { add(new Cyl(0.28, 0.32, 1.2, 12), m.body, -0.25, 0.6, -0.25); top(k, 0.32, 1.2, -0.25, -0.25); add(new Box(0.45, 0.4, 0.4), m.body2, 0.2, 0.2, -0.3); win(k, -0.25, 0.25, 0.07, 0.14, 0.22); }
    else { add(new Box(1.0, 0.1, 1.0), m.body2, 0, 0.05, 0); add(new Box(0.9, 0.45, 0.3), m.body, 0, 0.325, -0.33); hallRoof(k, 0.9, 0.3, 0.55, 0, -0.33); }
    const [x, y, z] = [[0.25, 0, 0.25], [0.2, 0, 0.2], [0, 0.1, 0.2]][v];
    MACHINE[group]?.(k, v, x, y, z);
  },
};
// ── Machines des usines, par groupe de ressources ─────────────────────────────────────────────────────────────────────
const MACHINE = {
  bois(k, v, x, y, z) {   // pile de grumes et scie circulaire
    const { m, add } = k;
    for (let i = 0; i < 3 + v; i++) { const row = i < 3 ? 0 : i < 5 ? 1 : 2, col = row === 0 ? i : row === 1 ? i - 2.5 : 1;
      add(new Cyl(0.055, 0.055, 0.45, 8), m.wood, x - 0.12, y + 0.055 + row * 0.095, z + 0.05 + (col - 1) * 0.11).rotation.z = PI / 2; }
    add(new Box(0.3, 0.2, 0.14), m.wood, x + 0.2, y + 0.1, z - 0.2);
    const blade = add(new Cyl(0.12 + v * 0.02, 0.12 + v * 0.02, 0.012, 20), m.metal, x + 0.2, y + 0.27, z - 0.2); blade.rotation.x = PI / 2;
    k.anim(t => { blade.rotation.y = t * 6; });
  },
  minerai(k, v, x, y, z) {   // fourneau, cheminée, wagonnet de minerai sur rails
    const { m, add } = k, ch = 0.55 + v * 0.15;
    add(new Cyl(0.16, 0.2, 0.4, 10), m.body2, x, y + 0.2, z - 0.1); add(new Cyl(0.05, 0.07, ch, 8), m.metal, x + 0.08, y + 0.4 + ch / 2, z - 0.15);
    const mouth = add(new Box(0.12, 0.1, 0.02), m.glow, x, y + 0.14, z + 0.09);
    for (const s of [-1, 1]) add(new Box(0.6, 0.012, 0.015), m.metal, x, y + 0.006, z + 0.25 + s * 0.05);
    for (let c = 0; c < (v === 2 ? 2 : 1); c++) { const cx = x - 0.15 + c * 0.28;
      add(new Box(0.2, 0.1, 0.13), m.metal, cx, y + 0.09, z + 0.25); for (let j = 0; j < 3; j++) add(new Sph(0.035, 8, 6), m.ore, cx - 0.05 + j * 0.05, y + 0.15, z + 0.25); }
    k.anim(t => { mouth.scale.y = 0.8 + Math.sin(t * 7) * 0.2; });
  },
  abysses(k, v, x, y, z) {   // derrick, balancier de pompe, bassin à bulles
    const { m, add } = k, h = 0.8 + v * 0.15;
    add(new Cyl(0.2, 0.2, 0.03, 20), m.water, x, y + 0.015, z + 0.05);
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const l = add(new Cyl(0.012, 0.012, h, 5), m.metal, x + sx * 0.09, y + h / 2, z + sz * 0.09); l.rotation.set(-sz * 0.1, 0, sx * 0.1); }
    const arm = new THREE.Group(); arm.position.set(x, y + h, z); k.g.add(arm); add(new Box(0.5, 0.04, 0.04), m.trim, 0.05, 0, 0, arm); add(new Box(0.08, 0.12, 0.06), m.metal, 0.28, -0.04, 0, arm);
    const bubbles = [0, 1, 2].map(() => add(new Sph(0.022, 8, 6), m.glow));
    k.anim(t => { arm.rotation.z = Math.sin(t * 1.5) * 0.25; bubbles.forEach((b, j) => { const u = (t * 0.4 + j / 3) % 1; b.position.set(x - 0.08 + j * 0.08, y + 0.03 + u * 0.35, z + 0.05); b.scale.setScalar(1 - u * 0.6); }); });
  },
  eaux(k, v, x, y, z) {   // roue à aubes au-dessus d'un bief
    const { m, add } = k, r = 0.24 + v * 0.03;
    add(new Box(0.7, 0.04, 0.16), m.water, x, y + 0.03, z + 0.22); for (const s of [-1, 1]) add(new Box(0.7, 0.09, 0.02), m.wood, x, y + 0.045, z + 0.22 + s * 0.09);
    const wheel = new THREE.Group(); wheel.position.set(x, y + r + 0.04, z + 0.22); k.g.add(wheel);
    add(new Tor(r, 0.022, 6, 24), m.wood, 0, 0, 0, wheel);
    for (let j = 0; j < 4; j++) add(new Box(r * 2, 0.02, 0.02), m.wood, 0, 0, 0, wheel).rotation.z = (j * PI) / 4;
    for (let j = 0; j < 8; j++) { const a = (j / 8) * PI * 2; add(new Box(0.06, 0.08, 0.1), m.wood, Math.cos(a) * r, Math.sin(a) * r, 0, wheel).rotation.z = a; }
    add(new Cyl(0.02, 0.02, 0.3, 6), m.metal, x, y + r + 0.04, z + 0.1).rotation.x = PI / 2;
    k.anim(t => { wheel.rotation.z = -t * 0.8; });
  },
  plaines(k, v, x, y, z) {   // moulin à vent, bottes de foin, sacs de grain
    const { m, add } = k, s = [1, 0.8, 0.65][v];
    add(new Cyl(0.12 * s, 0.18 * s, 0.7 * s, 8), m.body, x, y + 0.35 * s, z); add(new Cone(0.16 * s, 0.2 * s, 8), m.roof, x, y + 0.8 * s, z);
    const sails = new THREE.Group(); sails.position.set(x, y + 0.65 * s, z + 0.17 * s); k.g.add(sails);
    for (let j = 0; j < 4; j++) { const b = new THREE.Group(); b.rotation.z = (j * PI) / 2; sails.add(b); add(new Box(0.03, 0.42 * s, 0.01), m.wood, 0, 0.21 * s, 0, b); add(new Box(0.1 * s, 0.32 * s, 0.005), m.cloth, 0.06 * s, 0.24 * s, 0, b); }
    for (let j = 0; j <= v; j++) add(new Cyl(0.08, 0.08, 0.15, 12), m.hay, x - 0.3 + j * 0.18, y + 0.08, z + 0.28).rotation.z = PI / 2;
    for (let j = 0; j < 2; j++) add(new Sph(0.06, 10, 8), m.cloth, x + 0.22, y + 0.05, z - 0.05 + j * 0.13).scale.y = 1.2;
    k.anim(t => { sails.rotation.z = t * 1.2; });
  },
  arides(k, v, x, y, z) {   // four en coupole, miroir solaire tournant, sable et cristaux
    const { m, add } = k;
    add(new Sph(0.2, 16, 8, 0, PI * 2, 0, PI / 2), m.body2, x - 0.1, y, z - 0.05); const mouth = add(new Box(0.1, 0.08, 0.02), m.glow, x - 0.1, y + 0.05, z + 0.15);
    const dish = new THREE.Group(); dish.position.set(x + 0.2, y + 0.3, z + 0.2); k.g.add(dish);
    add(new Cyl(0.015, 0.015, 0.3, 6), m.metal, x + 0.2, y + 0.15, z + 0.2); add(new Cyl(0.13, 0.13, 0.015, 16), m.mirror, 0, 0, 0, dish).rotation.x = 0.9;
    add(new Cone(0.15, 0.08, 10), m.sand, x - 0.25, y + 0.04, z + 0.25);
    for (let j = 0; j <= v; j++) add(new Oct(0.05), m.glow, x - 0.3 + j * 0.06, y + 0.1, z + 0.25 + (j % 2) * 0.04).scale.y = 1.6;
    k.anim(t => { dish.rotation.y = t * 0.4; mouth.scale.y = 0.8 + Math.sin(t * 6) * 0.2; });
  },
};
/** Construit un design du catalogue (non classique). */
export function buildStructure(D) {
  const k = kit(D.race); FAM[D.fam]?.(k, D.v ?? 0, D.group);
  const g = k.g, gm = k.m.glow; g.userData.design = D.key;
  g.userData.tick = t => { gm.emissiveIntensity = 2 + Math.sin(t * 2) * 0.4; k.anims.forEach(f => f(t)); };
  g.userData.height = new THREE.Box3().setFromObject(g).max.y;
  return g;
}
