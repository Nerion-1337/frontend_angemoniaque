"""Atelier des êtres vivants (créatures, héros) : chair sculptée (volumes fondus par remaillage), pièces dures, squelette, mouvements.

Coordonnées DU JEU partout ici (x = gauche/droite, y = haut, z = vers l'avant), converties à la construction. Les os n'ont pas de
rotation au repos : une rotation de mouvement se lit directement sur les axes du jeu. Les mouvements sont des données lues par
src/three/hd.js : `mouv` (au repos), `marche` (en déplacement), `assis` (cavalier)."""
import json
import math

import bpy
import forge as F
import kit3d as K
import numpy as np
from kit3d import TAU, rgb
from mathutils import Euler, Matrix, Vector

V = Vector
PI = math.pi


def g2b(p):
    return Vector((p[0], -p[2], p[1]))


GB = Matrix(((1, 0, 0, 0), (0, 0, -1, 0), (0, 1, 0, 0), (0, 0, 0, 1)))


def lerp(a, b, t):
    return a + (b - a) * t


def smooth(x, a, b):
    t = min(1, max(0, (x - a) / (b - a)))
    return t * t * (3 - 2 * t)


def mixc(a, b, t):
    """Mélange de deux couleurs 0xRRGGBB."""
    return sum(int(round(lerp((a >> s) & 255, (b >> s) & 255, t))) << s for s in (16, 8, 0))


def lum(c, k):
    return sum(min(255, int(((c >> s) & 255) * k)) << s for s in (16, 8, 0))


def spline(pts, n):
    """Courbe de Catmull-Rom échantillonnée : listes de nombres de même longueur (position, rayons…)."""
    P = [np.array(p, float) for p in pts]
    if len(P) == 2:
        return [P[0] + (P[1] - P[0]) * i / n for i in range(n + 1)]
    out = []
    for i in range(n + 1):
        u = i / n * (len(P) - 1)
        k = min(int(u), len(P) - 2)
        t, a, b = u - k, P[k], P[k + 1]
        p, q = P[k - 1] if k else 2 * a - b, P[k + 2] if k + 2 < len(P) else 2 * b - a
        out.append(0.5 * (2 * a + (b - p) * t + (2 * p - 5 * a + 4 * b - q) * t * t + (3 * a - p - 3 * b + q) * t ** 3))
    return out


def chair_mat(motif, scale=1.0, tache=None, creux=None):
    """Peau, fourrure, écailles… : la teinte vient des sommets (`teinte`), le grain et le relief du motif ; `tache` = (couleur, genre, échelle)."""
    m = bpy.data.materials.new("chair_" + motif)
    m.use_nodes = True
    N, L = m.node_tree.nodes, m.node_tree.links
    b = N["Principled BSDF"]
    b.inputs["Roughness"].default_value = 0.85

    def node(t, ins=None, **kw):
        n = N.new("ShaderNode" + t)
        for k, v in kw.items():
            setattr(n, k, v)
        for k, v in (ins or {}).items():
            L.new(v, n.inputs[k]) if hasattr(v, "links") else setattr(n.inputs[k], "default_value", v)
        return n

    def ramp(src, a, c, lo, hi):
        return node("MapRange", {0: src, 1: a, 2: c, 3: lo, 4: hi}).outputs[0]

    def mix(a, c, f, mode="MIX"):
        return node("Mix", {0: f, 6: a, 7: c}, data_type="RGBA", blend_type=mode).outputs[2]
    pos = node("NewGeometry").outputs["Position"]
    col = node("Attribute", attribute_name="teinte").outputs["Color"]
    st = {"fourrure": (1, 0.22, 0.45), "ecorce": (3, 3, 0.35), "poil": (1, 0.3, 0.6)}.get(motif, (1, 1, 1))
    vec = node("Mapping", {0: pos, "Scale": st}).outputs[0]
    fin = node("TexNoise", {"Vector": vec, "Scale": {"fourrure": 60, "poil": 80, "ecorce": 16, "roche": 14}.get(motif, 34) * scale, "Detail": 6}).outputs[0]
    gros = node("TexNoise", {"Vector": pos, "Scale": 5 * scale, "Detail": 3}).outputs[0]
    bump, h = 0.35, fin
    if motif in ("ecailles", "roche", "lave", "glace", "crapaud"):
        cr = motif in ("roche", "lave", "glace")
        vo = node("TexVoronoi", {"Vector": pos, "Scale": {"ecailles": 30, "crapaud": 17}.get(motif, 9) * scale}, feature="DISTANCE_TO_EDGE" if cr or motif == "ecailles" else "F1").outputs["Distance"]
        w = {"ecailles": 0.16, "crapaud": 0.6}.get(motif, 0.09)
        e = ramp(vo, 0.0, w, 0.0, 1.0) if motif != "crapaud" else ramp(vo, 0.1, 0.42, 1.0, 0.0)
        dark = creux if creux is not None else None
        low = rgb(dark) if dark is not None else mix(col, (0.32, 0.3, 0.34, 1) if motif != "crapaud" else (0.7, 0.7, 0.6, 1), 1.0, "MULTIPLY")
        col = mix(low, col, e)
        h = node("Math", {0: fin, 1: 0.25, 2: e}, operation="MULTIPLY_ADD").outputs[0]
        bump = 0.7
    elif motif in ("fourrure", "ecorce", "poil"):
        col = mix(col, ramp(fin, 0.3, 0.7, 0.5 if motif != "poil" else 0.8, 1.35 if motif != "poil" else 1.12), 1.0, "MULTIPLY")
        bump = 0.9 if motif != "poil" else 0.3
    elif motif == "lisse":
        bump = 0.08
    if tache:
        c, genre, ech = tache
        if genre == "rayures":
            f = node("TexWave", {"Vector": pos, "Scale": 3.2 * ech, "Distortion": 5.0, "Detail": 2.0}, bands_direction="Y").outputs["Fac"]
            f = ramp(f, 0.66, 0.78, 0.0, 0.92)
        else:
            f = node("TexVoronoi", {"Vector": pos, "Scale": 9 * ech}).outputs["Distance"]
            f = ramp(f, 0.26, 0.36, 0.95, 0.0)
        z = node("SeparateXYZ", {0: node("NewGeometry").outputs["Normal"]}).outputs[2]
        f = node("Math", {0: f, 1: ramp(z, -0.35, 0.1, 0.0, 1.0)}, operation="MULTIPLY").outputs[0]
        col = mix(col, rgb(c), f)
    col = mix(col, ramp(gros, 0.3, 0.7, 0.8, 1.14), 1.0, "MULTIPLY")
    L.new(col, b.inputs["Base Color"])
    L.new(node("Bump", {"Strength": bump, "Distance": 0.012, "Height": h}).outputs[0], b.inputs["Normal"])
    return m


class Dur(K.Mesh):
    """Pièces dures ou étoffes, en coordonnées du jeu ; `os_` = os porteur, ou fonction (point) -> {os: poids}."""

    def __init__(self, os_):
        super().__init__()
        self.os, self.poids = os_, []

    def add(self, verts, faces, mat, M=None, uvs=None, os_=None):
        pts = [M @ V(p) if M else V(p) for p in verts]
        o = os_ or self.os
        self.poids += [o(p) if callable(o) else {o: 1.0} for p in pts]
        super().add([g2b(p) for p in pts], faces, mat, None, uvs)

    def tube(self, pts, r, mat, seg=8, n=None, plat=None, os_=None, bout=True):
        """Tube effilé (rayon par point) ; `plat` = aplatissement (largeur x, épaisseur)."""
        r = r if hasattr(r, "__len__") else [r] * len(pts)
        P = spline([tuple(p) + (q,) for p, q in zip(pts, r)], n or (len(pts) - 1) * 3 if len(pts) > 2 else n or 1)
        v, f = anneaux(P, seg, plat or (1, 1))
        if bout:
            f += [tuple(range(seg))[::-1], tuple(range(len(v) - seg, len(v)))]
        self.add(v, f, mat, os_=os_)

    def cone(self, p, d, r, mat, seg=6, courbe=(0, 0, 0), os_=None, plat=None):
        """Pointe, griffe, corne : du point p vers p + d, courbée."""
        p, d, c = V(p), V(d), V(courbe)
        n = 3 if c.length else 1
        self.tube([p + d * t + c * (t * (1 - t) * 4) for t in [i / (n + 1) for i in range(n + 2)]], [r * (1 - i / (n + 1)) + 0.0008 for i in range(n + 2)], mat, seg, n + 1, plat, os_)

    def boule(self, c, r, mat, seg=12, rot=(0, 0, 0), demi=False, os_=None):
        r = V(r if hasattr(r, "__len__") else (r, r, r))
        M = Matrix.Translation(V(c)) @ Euler(rot).to_matrix().to_4x4()
        nl = max(4, seg // 2)
        ang = [(-PI / 2 if not demi else 0) + (PI if not demi else PI / 2) * i / nl for i in range(nl + 1)]
        v = [(r.x * math.cos(a) * math.cos(TAU * j / seg), r.y * math.sin(a), -r.z * math.cos(a) * math.sin(TAU * j / seg)) for a in ang for j in range(seg)]
        f = [(i * seg + j, i * seg + (j + 1) % seg, (i + 1) * seg + (j + 1) % seg, (i + 1) * seg + j) for i in range(nl) for j in range(seg)]
        self.add(v, f, mat, M, os_=os_)

    def boite(self, c, s, mat, rot=(0, 0, 0), top=1.0, os_=None):
        x, y, z = (q / 2 for q in s)
        t = top
        v = [(-x, -y, z), (x, -y, z), (x, -y, -z), (-x, -y, -z), (-x * t, y, z * t), (x * t, y, z * t), (x * t, y, -z * t), (-x * t, y, -z * t)]
        self.add(v, [(4, 5, 6, 7), (3, 2, 1, 0), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)], mat, Matrix.Translation(V(c)) @ Euler(rot).to_matrix().to_4x4(), os_=os_)

    def tore(self, c, R, r, mat, rot=(0, 0, 0), seg=24, sec=6, arc=TAU, ech=(1, 1, 1), os_=None):
        """Anneau à plat (axe y) avant rotation."""
        full = arc >= TAU - 1e-6
        n = seg if full else seg + 1
        v = [(ech[0] * (R + r * math.cos(TAU * j / sec)) * math.cos(arc * i / seg), ech[1] * r * math.sin(TAU * j / sec), ech[2] * (R + r * math.cos(TAU * j / sec)) * math.sin(arc * i / seg)) for i in range(n) for j in range(sec)]
        self.add(v, [(i * sec + j, i * sec + (j + 1) % sec, (i + 1) % n * sec + (j + 1) % sec, (i + 1) % n * sec + j) for i in range(seg) for j in range(sec)], mat, Matrix.Translation(V(c)) @ Euler(rot).to_matrix().to_4x4(), os_=os_)

    def tour(self, prof, mat, seg=18, c=(0, 0, 0), ech=(1, 1), rot=(0, 0, 0), plis=0.0, nplis=9, arc=(0, TAU), os_=None):
        """Révolution autour de y : prof = [(rayon, hauteur)…] ; plis = ondulation du bas (ou (haut, bas))."""
        full = arc[1] - arc[0] >= TAU - 1e-6
        n = seg if full else seg + 1
        v, pl = [], plis if hasattr(plis, "__len__") else (0, plis)
        for i, (r, y) in enumerate(prof):
            for j in range(n):
                a = arc[0] + (arc[1] - arc[0]) * j / seg
                k = r * (1 + lerp(*pl, i / (len(prof) - 1)) * math.sin(a * nplis))
                v.append((k * math.sin(a) * ech[0], y, k * math.cos(a) * ech[1]))
        self.add(v, [(i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j) for i in range(len(prof) - 1) for j in range(seg)], mat, Matrix.Translation(V(c)) @ Euler(rot).to_matrix().to_4x4(), os_=os_)

    def lame(self, pts, ep, mat, M=None, os_=None):
        """Plaque épaisse découpée : contour (u, v) dans le plan xy, arête centrale plus épaisse (lames, plumes, nageoires)."""
        n = len(pts)
        cx, cy = sum(p[0] for p in pts) / n, sum(p[1] for p in pts) / n
        v = [(x, y, 0) for x, y in pts] + [(cx, cy, ep), (cx, cy, -ep)]
        self.add(v, [(i, (i + 1) % n, n) for i in range(n)] + [((i + 1) % n, i, n + 1) for i in range(n)], mat, M, os_=os_)

    def nappe(self, grille, mat, ep=0.006, os_=None, fin=False):
        """Étoffe ou membrane à deux faces : grille[i][j] = point ; `fin` = nageoire (bords et bout amincis)."""
        h, w = len(grille), len(grille[0])
        pts = [V(p) for r in grille for p in r]
        nr = []
        for i in range(h):
            for j in range(w):
                a = pts[min(i + 1, h - 1) * w + j] - pts[max(i - 1, 0) * w + j]
                b = pts[i * w + min(j + 1, w - 1)] - pts[i * w + max(j - 1, 0)]
                c = a.cross(b)
                nr.append(c.normalized() if c.length > 1e-9 else V((0, 0, 1)))
        E = [ep / 2 * ((4 * (i / (h - 1)) * (1 - i / (h - 1)) * (1 - 0.6 * j / (w - 1)) + 0.12) if fin else 1) for i in range(h) for j in range(w)]
        v = [p + q * t for p, q, t in zip(pts, nr, E)] + [p - q * t for p, q, t in zip(pts, nr, E)]
        q, k = [], h * w
        for i in range(h - 1):
            for j in range(w - 1):
                a, b, c, d = i * w + j, i * w + j + 1, (i + 1) * w + j + 1, (i + 1) * w + j
                q += [(a, d, c, b), (k + a, k + b, k + c, k + d)]
        bord = [j for j in range(w)] + [i * w + w - 1 for i in range(1, h)] + [(h - 1) * w + j for j in range(w - 2, -1, -1)] + [i * w for i in range(h - 2, 0, -1)]
        q += [(a, b, k + b, k + a) for a, b in zip(bord, bord[1:] + bord[:1])]
        self.add(v, q, mat, os_=os_)


def anneaux(P, seg, plat=(1, 1)):
    """Anneaux le long d'un chemin [(x, y, z, r) ou (x, y, z, rx, ry)] ; rx = largeur (axe x du jeu), ry = épaisseur."""
    v, f = [], []
    C = [V(p[:3]) for p in P]
    for i, p in enumerate(P):
        d = (C[min(i + 1, len(C) - 1)] - C[max(i - 1, 0)])
        d = d.normalized() if d.length > 1e-9 else V((0, 1, 0))
        a = V((1, 0, 0)) - d * d.x
        a = a.normalized() if a.length > 0.25 else (V((0, 0, 1)) - d * d.z).normalized()
        b = a.cross(d)
        rx, ry = p[3] * plat[0], (p[4] if len(p) > 4 else p[3]) * plat[1]
        v += [C[i] + a * rx * math.cos(TAU * j / seg) + b * ry * math.sin(TAU * j / seg) for j in range(seg)]
    for i in range(len(P) - 1):
        f += [(i * seg + j, i * seg + (j + 1) % seg, (i + 1) * seg + (j + 1) % seg, (i + 1) * seg + j) for j in range(seg)]
    return v, f


class Chair:
    """Volumes fondus en une seule peau ; chaque volume suit un os et porte sa teinte (dos, ventre)."""

    def __init__(self, etre, nom, mat, dos, ventre, tris):
        self.e, self.nom, self.mat, self.dos, self.ventre, self.tris = etre, nom, mat, dos, ventre, tris
        self.v, self.f, self.prims = [], [], []

    def _add(self, v, f):
        b = len(self.v)
        self.v += [g2b(p) for p in v]
        self.f += [tuple(b + i for i in q) for q in f]

    def tube(self, os_, pts, r, dos=None, ventre=None, seg=16, n=None):
        """Membre : `os_` = un os, ou un os par segment ; r = rayon, ou (largeur, épaisseur), par point."""
        R = [(q, q) if not hasattr(q, "__len__") else tuple(q) for q in r]
        n = n or max(4, (len(pts) - 1) * 5)
        P = spline([tuple(p) + q for p, q in zip(pts, R)], n)
        P = [np.maximum(p, [-9, -9, -9, 0.002, 0.002]) for p in P]
        tete, queue = [], []
        d0, d1 = P[0][:3] - P[1][:3], P[-1][:3] - P[-2][:3]
        d0, d1 = d0 / (np.linalg.norm(d0) + 1e-9), d1 / (np.linalg.norm(d1) + 1e-9)
        for a in (80, 55, 28):
            s, c = math.sin(math.radians(a)), math.cos(math.radians(a))
            tete.append(np.concatenate([P[0][:3] + d0 * min(P[0][3:]) * s, P[0][3:] * c]))
            queue.insert(0, np.concatenate([P[-1][:3] + d1 * min(P[-1][3:]) * s, P[-1][3:] * c]))
        v, f = anneaux(tete + P + queue, seg)
        self._add(v, f + [tuple(range(seg))[::-1], tuple(range(len(v) - seg, len(v)))])
        O = [os_] * (len(pts) - 1) if isinstance(os_, str) else list(os_)
        for i, o in enumerate(O):
            a, b = int(round(i * n / len(O))), int(round((i + 1) * n / len(O)))
            self.prims.append(("seg", o, np.array(P[a:b + 1]), dos or self.dos, ventre or self.ventre))

    def boule(self, os_, c, r, dos=None, ventre=None, rot=(0, 0, 0), seg=18):
        r = V(r if hasattr(r, "__len__") else (r, r, r))
        M = Euler(rot).to_matrix()
        nl = seg // 2 + 1
        v = [V(c) + M @ V((r.x * math.cos(a) * math.cos(TAU * j / seg), r.y * math.sin(a), -r.z * math.cos(a) * math.sin(TAU * j / seg))) for a in [math.radians(-86 + 172 * i / nl) for i in range(nl + 1)] for j in range(seg)]
        f = [(i * seg + j, i * seg + (j + 1) % seg, (i + 1) * seg + (j + 1) % seg, (i + 1) * seg + j) for i in range(nl) for j in range(seg)]
        self._add(v, f + [tuple(range(seg))[::-1], tuple(range(nl * seg, (nl + 1) * seg))])
        self.prims.append(("boule", os_, (np.array(c, float), np.array(r), np.array(M)), dos or self.dos, ventre or self.ventre))

    def dist(self, P):
        """Distance de chaque point (n × 3, jeu) à chaque volume, et hauteur relative (-1 = dessous, 1 = dessus) sur ce volume."""
        D, U = [], []
        haut = lambda q: q[:, 1] / (np.linalg.norm(q, axis=1) + 1e-9)
        for kind, _, g, _, _ in self.prims:
            if kind == "seg":
                best, up = np.full(len(P), 9.0), np.zeros(len(P))
                for a, b in zip(g[:-1], g[1:]):
                    ab = b[:3] - a[:3]
                    t = np.clip(((P - a[:3]) @ ab) / (ab @ ab + 1e-12), 0, 1)
                    r = (a[3:].mean() * (1 - t) + b[3:].mean() * t)
                    q = P - a[:3] - t[:, None] * ab
                    d = np.linalg.norm(q, axis=1) - r
                    up = np.where(d < best, haut(q), up)
                    best = np.minimum(best, d)
                D.append(best)
                U.append(up)
            else:
                c, r, M = g
                q = ((P - c) @ M) / r
                D.append((np.linalg.norm(q, axis=1) - 1) * r.min() ** 0.5 * r.mean() ** 0.5)
                U.append(haut(P - c))
        return np.array(D).T, np.array(U).T

    def build(self, voxel, lissage, k, relief):
        me = bpy.data.meshes.new(self.nom)
        me.from_pydata([tuple(p) for p in self.v], [], self.f)
        o = bpy.data.objects.new(self.nom, me)
        bpy.context.scene.collection.objects.link(o)
        K.select(o)
        bpy.ops.object.mode_set(mode="EDIT")
        bpy.ops.mesh.select_all(action="SELECT")
        bpy.ops.mesh.normals_make_consistent(inside=False)
        bpy.ops.object.mode_set(mode="OBJECT")
        m = o.modifiers.new("fusion", "REMESH")
        m.mode, m.voxel_size, m.use_smooth_shade = "VOXEL", voxel, True
        m = o.modifiers.new("lisse", "SMOOTH")
        m.factor, m.iterations = 0.5, lissage
        if relief:                                                  # bosses de la fourrure ou de la roche
            t = bpy.data.textures.new("bosses", "CLOUDS")
            t.noise_scale = relief[1]
            m = o.modifiers.new("bosses", "DISPLACE")
            m.texture, m.strength, m.texture_coords = t, relief[0], "GLOBAL"
        dg = bpy.context.evaluated_depsgraph_get()
        n = len(o.evaluated_get(dg).data.polygons) * 2
        m = o.modifiers.new("allege", "DECIMATE")
        m.ratio = min(1, self.tris / max(n, 1))
        dg = bpy.context.evaluated_depsgraph_get()
        me2 = bpy.data.meshes.new_from_object(o.evaluated_get(dg))
        o.modifiers.clear()
        o.data = me2
        me2.polygons.foreach_set("use_smooth", [True] * len(me2.polygons))
        me2.materials.clear()
        me2.materials.append(self.mat)
        co, no = np.empty(len(me2.vertices) * 3), np.empty(len(me2.vertices) * 3)
        me2.vertices.foreach_get("co", co)
        me2.vertices.foreach_get("normal", no)
        co, no = co.reshape(-1, 3), no.reshape(-1, 3)
        P = np.stack([co[:, 0], co[:, 2], -co[:, 1]], 1)
        D, U = self.dist(P)
        W = np.exp(-(D - D.min(1, keepdims=True)) / k)
        W2 = W ** 0.5
        t = np.clip(((U * W2).sum(1) / W2.sum(1) + 0.55) / 0.8, 0, 1)
        t = (t * t * (3 - 2 * t))[:, None]
        top = np.array([rgb(p[3])[:3] for p in self.prims])
        bot = np.array([rgb(p[4])[:3] for p in self.prims])
        Wc = W ** 2 / (W ** 2).sum(1, keepdims=True)
        col = (Wc @ top) * t + (Wc @ bot) * (1 - t)
        for peint in self.e.peintures.get(self.nom, []):             # taches peintes : f(P, N) -> (masque, couleur)
            q, c = peint(P, np.stack([no[:, 0], no[:, 2], -no[:, 1]], 1))
            col = col * (1 - q[:, None]) + np.array(rgb(c)[:3]) * q[:, None]
        a = me2.color_attributes.new("teinte", "FLOAT_COLOR", "POINT")
        a.data.foreach_set("color", np.concatenate([col, np.ones((len(col), 1))], 1).astype(np.float32).ravel())
        noms = sorted({p[1] for p in self.prims})
        B = np.stack([W[:, [i for i, p in enumerate(self.prims) if p[1] == n]].max(1) for n in noms], 1)
        poser_poids(o, noms, B)
        me2.uv_layers.new(name="tex")
        return o


def poser_poids(o, noms, B):
    """Quatre os au plus par sommet, somme 1."""
    if B.shape[1] > 4:
        B = np.where(B >= np.sort(B, 1)[:, [-4]], B, 0)
    B = B / B.sum(1, keepdims=True)
    B = np.where(B < 0.03, 0, B)
    B = B / B.sum(1, keepdims=True)
    for j, n in enumerate(noms):
        vg = o.vertex_groups.new(name=n)
        for i in np.nonzero(B[:, j])[0]:
            vg.add([int(i)], float(B[i, j]), "REPLACE")


class Etre:
    def __init__(self):
        K.reset()
        self.os_, self.chairs, self.durs, self.lum, self.peintures = {}, {}, [], [], {}
        self.mouv, self.marche, self.assis, self.selle, self.long, self._m = [], [], [], None, None, {}
        self.os("racine", (0, 0, 0), None)

    def os(self, nom, p, parent="racine"):
        self.os_[nom] = (V(p), parent)
        return nom

    def chair(self, nom, mat, dos, ventre=None, tris=5000):
        self.chairs[nom] = Chair(self, nom, mat, dos, ventre if ventre is not None else dos, tris)
        return self.chairs[nom]

    def dur(self, os_, noeud="corps"):
        """Pièce dure ; `noeud` autre que « corps » = objet séparé (ornement de rang : rang_<min>_<max>…)."""
        d = Dur(os_)
        self.durs.append((noeud, d))
        return d

    def lueur(self, os_):
        d = Dur(os_)
        self.lum.append(d)
        return d

    def mat(self, nom, c, c2=None, motif="noise", echelle=14, **kw):
        k = (nom, c, c2)
        if k not in self._m:
            kw.setdefault("bump", 0.25)
            self._m[k] = F.organic(nom, c, c2 if c2 is not None else lum(c, 0.78), motif, echelle, **kw)
        return self._m[k]

    def glow(self, c, k=1.6):
        n = ("glow", c, k)
        if n not in self._m:
            self._m[n] = K.flat("lumiere_%06x" % c, c, 0.4, emit=k * 0.55)
        return self._m[n]

    def bouge(self, os_, axe, base=0.0, amp=0.0, v=1.4, ph=0.0):
        """Au repos : rotation[axe] = base + sin(t·v + ph)·amp (axe « py » : hauteur)."""
        self.mouv.append([os_, axe, round(base, 4), round(amp, 4), round(v, 3), round(ph, 3)])

    def pas(self, os_, axe, amp, ph=0.0, base=0.0):
        """En marche, ajouté au repos : (sin(pas + ph) + base)·amp."""
        self.marche.append([os_, axe, round(amp, 4), round(ph, 3), round(base, 3)])

    def finish(self, key, size=512, voxel=0.011, lissage=6, k=0.03, relief=None, quality=74, samples=32, ao=0.6, ao_dist=0.25, extra=None):
        objs = []
        for c in self.chairs.values():
            objs.append(("corps", c.build(voxel, lissage, k, relief)))
        for noeud, d in self.durs:
            if d.v:
                objs.append((noeud, self._dur(d, noeud)))
        noeuds = list(dict.fromkeys(n for n, _ in objs))
        bpy.ops.object.select_all(action="DESELECT")
        for n, o in objs:
            a = o.data.attributes.new("piece", "INT", "FACE")
            a.data.foreach_set("value", [noeuds.index(n)] * len(o.data.polygons))
            o.data.transform(Matrix.Translation((4 * noeuds.index(n), 0, 0)))   # cuit à l'écart : une pièce cachée n'ombre pas le corps
            o.select_set(True)
        bpy.context.view_layer.objects.active = objs[0][1]
        bpy.ops.object.join()
        o = objs[0][1]
        o.name = "corps"
        K.bake(o, size, ao=ao, samples=samples, ao_dist=ao_dist)
        me = o.data
        for a in [a.name for a in me.color_attributes]:
            me.color_attributes.remove(me.color_attributes[a])
        sorties = []
        if len(noeuds) > 1:
            import bmesh
            for i, n in enumerate(noeuds):
                c = o.copy()
                c.data = me.copy()
                bpy.context.scene.collection.objects.link(c)
                bm = bmesh.new()
                bm.from_mesh(c.data)
                lay = bm.faces.layers.int["piece"]
                bmesh.ops.delete(bm, geom=[f for f in bm.faces if f[lay] != i], context="FACES")
                bm.to_mesh(c.data)
                bm.free()
                c.data.transform(Matrix.Translation((-4 * i, 0, 0)))
                sorties.append((n, c))
            bpy.data.objects.remove(o)
            for n, c in sorties:
                c.name = n
        else:
            sorties = [("corps", o)]
        for _, c in sorties:
            c.data.attributes.remove(c.data.attributes["piece"])
        L = [self._dur(d, "lumieres") for d in self.lum if d.v]
        if L:
            K.select(L[0])
            for q in L:
                q.select_set(True)
            if len(L) > 1:
                bpy.ops.object.join()
            L[0].name = "lumieres"
            sorties.append(("lumieres", L[0]))
        ar = bpy.data.armatures.new("squelette")
        ao_ = bpy.data.objects.new("squelette", ar)
        bpy.context.scene.collection.objects.link(ao_)
        K.select(ao_)
        bpy.ops.object.mode_set(mode="EDIT")
        for n, (p, parent) in self.os_.items():
            b = ar.edit_bones.new(n)
            b.head = g2b(p)
            b.tail = g2b(p + V((0, 0.05, 0)))
            b.roll = 0
            if parent:
                b.parent = ar.edit_bones[parent]
        bpy.ops.object.mode_set(mode="OBJECT")
        for _, c in sorties:
            c.parent = ao_
            c.modifiers.new("os", "ARMATURE").object = ao_
        for n, val in (("mouv", self.mouv), ("marche", self.marche), ("assis", self.assis), ("selle", self.selle and [round(q, 3) for q in self.selle])):
            if val:
                ao_[n] = json.dumps(val)
        for n, val in (extra or {}).items():
            ao_[n] = val
        q = [p.z for n, (p, _) in self.os_.items() if n.startswith("queue_")]
        if q:                                                       # emprise au sol : la queue ne compte que pour moitié
            z = [-v.co.y for _, c in sorties for v in c.data.vertices]
            ao_["long"] = round(max(z) - min(z) - 0.55 * (max(q) - min(z)), 3)
        elif self.long:
            ao_["long"] = round(self.long, 3)
        F.export(key, quality, anims=True)
        tri = 0
        for _, c in sorties:
            c.data.calc_loop_triangles()
            tri += len(c.data.loop_triangles)
        print("TRIANGLES", key, tri)

    def _dur(self, d, nom):
        o = d.build(nom, 40)
        noms = sorted({n for p in d.poids for n in p})
        # build() garde l'ordre des sommets (from_pydata) : les poids suivent
        B = np.zeros((len(o.data.vertices), len(noms)))
        for i, p in enumerate(d.poids[:len(B)]):
            for n, w in p.items():
                B[i, noms.index(n)] = w
        poser_poids(o, noms, B)
        return o
