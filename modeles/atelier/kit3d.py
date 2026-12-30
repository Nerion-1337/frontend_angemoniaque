"""Atelier autonome (sans `./aictl`) : la partie de kit3d dont se servent forge.py, vivant.py, creatures.py, heros.py,
architecture.py et structures.py.

    docker build -t ange-blender modeles/atelier
    docker run --rm --network none -u $(id -u) -e HOME=/tmp -e PYTHONPATH=/in/atelier -v $PWD/modeles:/in:ro -v <sortie>:/out ange-blender \
        /in/heros.py -- [motif…] [--part=i/n]        puis  python3 modeles/publier.py <sortie>
"""
import math

import bpy
import numpy as np
from mathutils import Matrix, Vector

TAU = math.tau


def rgb(c):
    """0xRRGGBB (sRGB) → couleur linéaire (r, g, b, 1)."""
    f = lambda v: v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4
    return tuple(f(((c >> s) & 255) / 255) for s in (16, 8, 0)) + (1.0,)


def place(x, y, z, yaw=0.0):
    """Repère d'une façade : u vers la droite, v vers le haut, w vers l'extérieur (-Y quand yaw = 0)."""
    c, s = math.cos(yaw), math.sin(yaw)
    return Matrix(((c, 0, s, x), (s, 0, -c, y), (0, 1, 0, z), (0, 0, 0, 1)))


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    sc.render.engine = "CYCLES"
    sc.cycles.device = "CPU"
    sc.render.threads_mode, sc.render.threads = "FIXED", 1            # plusieurs lots en parallèle : un cœur chacun
    if not sc.world:
        sc.world = bpy.data.worlds.new("monde")


def select(o):
    bpy.ops.object.select_all(action="DESELECT")
    o.select_set(True)
    bpy.context.view_layer.objects.active = o


def flat(name, c, rough=0.8, emit=0.0, double=False):
    """Matière unie (non cuite) ; emit = force de la lumière propre."""
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    m.use_backface_culling = not double
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value, b.inputs["Roughness"].default_value = rgb(c), rough
    if emit:
        b.inputs["Emission Color"].default_value, b.inputs["Emission Strength"].default_value = rgb(c), emit
    return m


class Mesh:
    """Accumulateur de faces par matière ; l'ordre des sommets est gardé."""

    def __init__(self):
        self.v, self.f, self.m, self.mats = [], [], [], []

    def add(self, verts, faces, mat, M=None, uvs=None):
        n = len(self.v)
        self.v += [tuple(M @ Vector(p)) if M else tuple(p) for p in verts]
        if mat not in self.mats:
            self.mats.append(mat)
        k = self.mats.index(mat)
        self.f += [tuple(n + i for i in q) for q in faces]
        self.m += [k] * len(faces)

    def box(self, x, y, z, w, d, h, mat, yaw=0.0, top=1.0, bottom=False):
        """Pavé posé à z (dessus rétréci par `top`) ; le dessous n'est fait que s'il se voit."""
        c, s = math.cos(yaw), math.sin(yaw)
        v = [(x + (u * k) * c - (q * k) * s, y + (u * k) * s + (q * k) * c, z + e) for e, k in ((0, 1.0), (h, top)) for u, q in ((-w / 2, -d / 2), (w / 2, -d / 2), (w / 2, d / 2), (-w / 2, d / 2))]
        self.add(v, [(4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)] + ([(3, 2, 1, 0)] if bottom else []), mat)

    def lathe(self, x, y, pts, seg, mat, rot=0.0):
        """Solide de révolution : profil [(rayon, z)] ; rayon nul = pointe."""
        v, rows = [], []
        for r, z in pts:
            n = 1 if r < 1e-6 else seg
            rows.append([len(v) + i for i in range(n)])
            v += [(x + r * math.cos(rot + TAU * i / seg), y + r * math.sin(rot + TAU * i / seg), z) for i in range(n)]
        f = []
        for a, b in zip(rows, rows[1:]):
            for i in range(seg):
                j = (i + 1) % seg
                q = [a[i % len(a)], a[j % len(a)], b[j % len(b)], b[i % len(b)]]
                q = [p for k, p in enumerate(q) if p not in q[:k]]
                if len(q) > 2:
                    f.append(tuple(q))
        self.add(v, f, mat)

    def pyramid(self, x, y, pts, mat):
        """Comme `lathe`, à plan carré : profil [(demi-largeur, z)]."""
        self.lathe(x, y, [(r * math.sqrt(2), z) for r, z in pts], 4, mat, math.pi / 4)

    @staticmethod
    def arch(w, h, n=8):
        """Contour d'une baie en plein cintre, du pied gauche au pied droit."""
        r = min(w / 2, h)
        return [(-w / 2, 0)] + [(-w / 2 * math.cos(math.pi * i / n), h - r + r * math.sin(math.pi * i / n)) for i in range(n + 1)] + [(w / 2, 0)]

    def panel(self, M, w, h, off, mat):
        P = self.arch(w, h)
        self.add([(u, v, off) for u, v in P], [tuple(range(len(P)))[::-1]], mat, M)

    def frame(self, M, w, h, t, depth, mat):
        """Encadrement d'épaisseur t autour d'une baie, en saillie de `depth`."""
        a, b = self.arch(w, h), self.arch(w + 2 * t, h + t)
        n = len(a)
        v = [(u, q, e) for P, e in ((a, 0), (a, depth), (b, depth), (b, 0)) for u, q in P]
        self.add(v, [(k * n + i, k * n + i + 1, (k + 1) * n + i + 1, (k + 1) * n + i) for k in range(3) for i in range(n - 1)], mat, M)

    def build(self, name, smooth=40):
        me = bpy.data.meshes.new(name)
        me.from_pydata(self.v, [], self.f)
        for m in self.mats:
            me.materials.append(m)
        me.polygons.foreach_set("material_index", self.m)
        me.uv_layers.new(name="tex")
        o = bpy.data.objects.new(name, me)
        bpy.context.scene.collection.objects.link(o)
        select(o)
        bpy.ops.object.mode_set(mode="EDIT")                        # faces vers l'extérieur, quel que soit l'ordre de construction
        bpy.ops.mesh.select_all(action="SELECT")
        bpy.ops.mesh.normals_make_consistent(inside=False)
        bpy.ops.object.mode_set(mode="OBJECT")
        bpy.ops.object.shade_smooth_by_angle(angle=math.radians(smooth))
        return o


def masonry(name, c1, c2, joint, size=(0.15, 0.08), gap=0.005, bump=0.5, bevel=0.0, grain=0.3, stain=None):
    """Appareil de pierres (ou tuiles, planches) : assises selon la hauteur, largeur selon la face ; `stain` = (couleur, force) des salissures."""
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    N, L = m.node_tree.nodes, m.node_tree.links
    out = N["Principled BSDF"]

    def math_(op, a, b=0.0, c=0.0):
        x = N.new("ShaderNodeMath")
        x.operation = op
        for s, v in zip(x.inputs, (a, b, c)):
            L.new(v, s) if hasattr(v, "links") else setattr(s, "default_value", v)
        return x.outputs[0]

    def mix(a, b, f, mode="MIX"):
        x = N.new("ShaderNodeMix")
        x.data_type, x.blend_type = "RGBA", mode
        for s, v in ((x.inputs[0], f), (x.inputs[6], a), (x.inputs[7], b)):
            L.new(v, s) if hasattr(v, "links") else setattr(s, "default_value", v)
        return x.outputs[2]
    geo, p, q, uv = N.new("ShaderNodeNewGeometry"), N.new("ShaderNodeSeparateXYZ"), N.new("ShaderNodeSeparateXYZ"), N.new("ShaderNodeCombineXYZ")
    L.new(geo.outputs["Position"], p.inputs[0])
    L.new(geo.outputs["True Normal"], q.inputs[0])
    ax, ay, az = (math_("ABSOLUTE", q.outputs[i]) for i in range(3))
    cote, plat = math_("GREATER_THAN", ax, ay), math_("GREATER_THAN", az, 0.92)
    lerp = lambda a, b, f: math_("ADD", math_("MULTIPLY", a, math_("SUBTRACT", 1.0, f)), math_("MULTIPLY", b, f))
    L.new(lerp(lerp(p.outputs[0], p.outputs[1], cote), p.outputs[0], plat), uv.inputs[0])
    L.new(lerp(p.outputs[2], p.outputs[1], plat), uv.inputs[1])
    br = N.new("ShaderNodeTexBrick")
    L.new(uv.outputs[0], br.inputs["Vector"])
    lisse = size[0] >= 1
    for k, v in (("Color1", rgb(c1)), ("Color2", rgb(c2)), ("Mortar", rgb(joint)), ("Scale", 1.0), ("Mortar Size", 0.0 if lisse else gap), ("Mortar Smooth", 0.3), ("Bias", 0.0), ("Brick Width", size[0]), ("Row Height", size[1])):
        br.inputs[k].default_value = v
    nz, gros = N.new("ShaderNodeTexNoise"), N.new("ShaderNodeTexNoise")
    nz.inputs["Scale"].default_value, nz.inputs["Detail"].default_value = 26, 6
    gros.inputs["Scale"].default_value, gros.inputs["Detail"].default_value = 3.2, 5
    for t in (nz, gros):
        L.new(geo.outputs["Position"], t.inputs["Vector"])

    def rmap(src, a, b, lo, hi):
        r = N.new("ShaderNodeMapRange")
        for i, v in ((1, a), (2, b), (3, lo), (4, hi)):
            r.inputs[i].default_value = v
        L.new(src, r.inputs[0])
        return r.outputs[0]
    col = mix(br.outputs["Color"], rmap(nz.outputs[0], 0.3, 0.7, 1 - grain, 1 + grain * 0.4), 1.0, "MULTIPLY")
    if stain:
        col = mix(col, rgb(stain[0]), rmap(gros.outputs[0], 0.45, 0.72, 0.0, min(1.0, stain[1] * 3)))
    L.new(col, out.inputs["Base Color"])
    out.inputs["Roughness"].default_value = 0.85
    b = N.new("ShaderNodeBump")
    b.inputs["Strength"].default_value, b.inputs["Distance"].default_value = min(1.0, bump), 0.012 + bevel
    L.new(math_("MULTIPLY_ADD", nz.outputs[0], 0.35, math_("SUBTRACT", 1.0, br.outputs["Fac"])), b.inputs["Height"])
    L.new(b.outputs[0], out.inputs["Normal"])
    return m


def raccorder(me, img, size):
    """Une facette plus petite qu'un texel ne reçoit rien à la cuisson (point noir) : elle emprunte les coordonnées d'une voisine."""
    n = len(me.loops)
    uv, vi = np.empty(n * 2, np.float32), np.empty(n, np.int32)
    couche = me.uv_layers.active.data
    couche.foreach_get("uv", uv)
    me.loops.foreach_get("vertex_index", vi)
    uv = uv.reshape(-1, 2)
    peint = img[..., :3].max(2) > 0
    ok = lambda q: peint[min(size - 1, max(0, int(q[1] * size))), min(size - 1, max(0, int(q[0] * size)))]
    bon, mauvaises = {}, []
    for f in me.polygons:
        L = list(f.loop_indices)
        c = uv[L].mean(0)
        if ok(c) and all(ok(uv[l] * .9 + c * .1) for l in L):
            for l in L:
                bon.setdefault(int(vi[l]), uv[l].copy())
        else:
            mauvaises.append(L)
    for L in mauvaises:
        q = [bon.get(int(vi[l])) for l in L]
        r = next((x for x in q if x is not None), None)
        if r is not None:
            for l in L:                                             # une seule voisine : la facette (infime) prend sa couleur
                uv[l] = r
    couche.foreach_set("uv", uv.ravel())
    print("RACCORD", len(mauvaises), "facettes sur", len(me.polygons))


def bake(o, size, ao=0.6, samples=32, ao_dist=0.25):
    """Déplie, cuit couleur × ombre ambiante et relief, puis remplace les matières par un atlas unique."""
    sc, me = bpy.context.scene, o.data
    select(o)
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.uv.smart_project(angle_limit=math.radians(66), island_margin=0.0015, area_weight=0.3)
    bpy.ops.object.mode_set(mode="OBJECT")
    img = {n: bpy.data.images.new(n, size, size, alpha=False) for n in ("couleur", "normale", "ao")}
    for n in ("normale", "ao"):
        img[n].colorspace_settings.name = "Non-Color"
    noeuds = []
    for m in me.materials:
        N = m.node_tree.nodes
        t = N.new("ShaderNodeTexImage")
        N.active = t
        noeuds.append((m, t))
    sc.world.light_settings.distance = ao_dist
    marge = dict(margin=6, use_clear=True)
    for n, spp, kw in (("couleur", 4, dict(type="DIFFUSE", pass_filter={"COLOR"})), ("normale", 4, dict(type="NORMAL")), ("ao", samples, dict(type="AO"))):
        sc.cycles.samples = spp
        for _, t in noeuds:
            t.image = img[n]
        bpy.ops.object.bake(**kw, **marge)
    px = {n: np.empty(size * size * 4, np.float32) for n in ("couleur", "ao")}
    for n, a in px.items():
        img[n].pixels.foreach_get(a)
    raccorder(me, px["couleur"].reshape(size, size, 4), size)
    k = 1 - ao + ao * np.clip(px["ao"].reshape(-1, 4)[:, :1], 0, 1)
    c = px["couleur"].reshape(-1, 4)
    c[:, :3] *= k ** (1 / 2.2)
    img["couleur"].pixels.foreach_set(c.ravel())
    for n in ("couleur", "normale"):
        img[n].pack()
    m = bpy.data.materials.new(o.name + "_atlas")
    m.use_nodes = True
    m.use_backface_culling = True
    N, L = m.node_tree.nodes, m.node_tree.links
    b = N["Principled BSDF"]
    b.inputs["Roughness"].default_value = 0.88
    tc, tn, nm = N.new("ShaderNodeTexImage"), N.new("ShaderNodeTexImage"), N.new("ShaderNodeNormalMap")
    tc.image, tn.image = img["couleur"], img["normale"]
    L.new(tc.outputs[0], b.inputs["Base Color"])
    L.new(tn.outputs[0], nm.inputs["Color"])
    L.new(nm.outputs[0], b.inputs["Normal"])
    me.materials.clear()
    me.materials.append(m)
    me.polygons.foreach_set("material_index", [0] * len(me.polygons))
    me.update()
