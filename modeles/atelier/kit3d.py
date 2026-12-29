"""Atelier autonome (sans `./aictl`) : la partie de kit3d dont se servent forge.py, vivant.py, creatures.py et heros.py.

    docker build -t ange-blender modeles/atelier
    docker run --rm --network none -u $(id -u) -e HOME=/tmp -e PYTHONPATH=/in/atelier -v $PWD/modeles:/in:ro -v <sortie>:/out ange-blender \
        /in/heros.py -- [motif…] [--part=i/n]        puis  python3 modeles/publier.py <sortie>
"""
import math

import bpy
import numpy as np

TAU = math.tau


def rgb(c):
    """0xRRGGBB (sRGB) → couleur linéaire (r, g, b, 1)."""
    f = lambda v: v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4
    return tuple(f(((c >> s) & 255) / 255) for s in (16, 8, 0)) + (1.0,)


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
        self.v += [tuple(M @ p) if M else tuple(p) for p in verts]
        if mat not in self.mats:
            self.mats.append(mat)
        k = self.mats.index(mat)
        self.f += [tuple(n + i for i in q) for q in faces]
        self.m += [k] * len(faces)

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
