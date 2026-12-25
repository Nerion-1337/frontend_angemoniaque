"""Atelier des modèles HD du jeu (complète kit3d, fourni par `./aictl blender`) : export compressé et lots en parallèle.

Repère : 1 unité = 1 case, pieds à z = 0, façade vers -Y. Tout script de ce dossier écrit <clé>.glb dans /out ; publier.py les met dans
le jeu. Objet animé = nom `drapeau*`, `flamme*`, `tourne*`, `flotte*`, `orbite*`, `balance*` (front : src/three/hd.js) et réglages en propriétés.
"""
import os
import sys

import bpy

ARGS = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []


def export(key, quality=76, anims=False):
    """/out/<key>.glb : géométrie Draco, textures WebP."""
    path = f"/out/{key}.glb"
    bpy.ops.export_scene.gltf(filepath=path, export_format="GLB", export_yup=True, export_apply=not anims, export_extras=True,
                              export_image_format="WEBP", export_image_quality=quality, export_animations=False, export_cameras=False, export_lights=False,
                              export_draco_mesh_compression_enable=True, export_draco_mesh_compression_level=6,
                              export_draco_position_quantization=13, export_draco_normal_quantization=9, export_draco_texcoord_quantization=12)
    print(f"EXPORT {key} {os.path.getsize(path) // 1000} Ko")


# ── Matières organiques ─────────────────────────────────────────────────────
def organic(name, c1, c2, pattern="noise", scale=8.0, stretch=(1, 1, 1), bump=0.4, dist=0.02, contrast=1.0, rough=0.85, detail=0.35, dark=None):
    """Matière procédurale en coordonnées du monde : mélange c1 → c2 selon le motif (`noise`, `cells` = écailles ou feuilles, `cracks`,
    `wave` = écorce, bois) ; relief cuit dans les normales ; `dark` = couleur des creux."""
    from kit3d import rgb
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    N, L = m.node_tree.nodes, m.node_tree.links
    b = N["Principled BSDF"]
    b.inputs["Roughness"].default_value = rough
    geo, mp = N.new("ShaderNodeNewGeometry"), N.new("ShaderNodeMapping")
    mp.inputs["Scale"].default_value = stretch
    L.new(geo.outputs["Position"], mp.inputs[0])
    nz = N.new("ShaderNodeTexNoise")
    nz.inputs["Scale"].default_value, nz.inputs["Detail"].default_value = scale * (1 if pattern == "noise" else 0.35), 6
    L.new(mp.outputs[0], nz.inputs["Vector"])
    if pattern in ("cells", "cracks"):
        t = N.new("ShaderNodeTexVoronoi")
        t.inputs["Scale"].default_value = scale
        t.feature = "DISTANCE_TO_EDGE" if pattern == "cracks" else "F1"
        h = t.outputs["Distance"]
        L.new(mp.outputs[0], t.inputs["Vector"])
        r = N.new("ShaderNodeMapRange")
        for i, v in ((1, 0.0), (2, 0.16 if pattern == "cracks" else 0.75), (3, 0.0 if pattern == "cracks" else 1.0), (4, 1.0 if pattern == "cracks" else 0.0)):
            r.inputs[i].default_value = v
        L.new(h, r.inputs[0])
        h = r.outputs[0]
    elif pattern == "wave":
        t = N.new("ShaderNodeTexWave")
        t.inputs["Scale"].default_value, t.inputs["Distortion"].default_value, t.inputs["Detail"].default_value = scale, 5, 3
        L.new(mp.outputs[0], t.inputs["Vector"])
        h = t.outputs["Fac"]
    else:
        h = nz.outputs[0]

    def rmap(src, a, c, lo=0.0, hi=1.0):
        r = N.new("ShaderNodeMapRange")
        for i, v in ((1, a), (2, c), (3, lo), (4, hi)):
            r.inputs[i].default_value = v
        L.new(src, r.inputs[0])
        return r.outputs[0]

    def mix(a, c, f, mode="MIX"):
        x = N.new("ShaderNodeMix")
        x.data_type, x.blend_type = "RGBA", mode
        for s, v in ((x.inputs[0], f), (x.inputs[6], a), (x.inputs[7], c)):
            L.new(v, s) if hasattr(v, "links") else setattr(s, "default_value", v)
        return x.outputs[2]
    k = 0.5 / max(contrast, 0.05) * 0.5
    col = mix(rgb(c1), rgb(c2), rmap(nz.outputs[0], 0.5 - k, 0.5 + k))
    if pattern != "noise":
        col = mix(rgb(dark) if dark is not None else tuple(x * 0.45 for x in rgb(c1)[:3]) + (1,), col, rmap(h, 0.0, 0.55))
    col = mix(col, rmap(nz.outputs[0], 0.3, 0.7, 1 - detail, 1 + detail * 0.5), 1.0, "MULTIPLY")
    L.new(col, b.inputs["Base Color"])
    bu = N.new("ShaderNodeBump")
    bu.inputs["Strength"].default_value, bu.inputs["Distance"].default_value = bump, dist
    if pattern == "noise":
        L.new(h, bu.inputs["Height"])
    else:
        a = N.new("ShaderNodeMath")
        a.operation = "MULTIPLY_ADD"
        L.new(nz.outputs[0], a.inputs[0])
        a.inputs[1].default_value = 0.4
        L.new(h, a.inputs[2])
        L.new(a.outputs[0], bu.inputs["Height"])
    L.new(bu.outputs[0], b.inputs["Normal"])
    return m


# ── Formes organiques (sur kit3d.Mesh) ──────────────────────────────────────
def tube(b, pts, radii, mat, seg=6, cap=True):
    """Tube effilé le long de points 3D ; `radii` : un rayon par point."""
    import math

    from mathutils import Vector
    P = [Vector(p) for p in pts]
    v, f = [], []
    up = Vector((0.13, 0.31, 0.94)).normalized()
    for i, p in enumerate(P):
        d = (P[min(i + 1, len(P) - 1)] - P[max(i - 1, 0)]).normalized()
        x = d.cross(up)
        x = (x if x.length > 0.05 else d.cross(Vector((1, 0, 0)))).normalized()
        y = d.cross(x)
        v += [p + radii[i] * (x * math.cos(math.tau * j / seg) + y * math.sin(math.tau * j / seg)) for j in range(seg)]
    for i in range(len(P) - 1):
        f += [(i * seg + j, i * seg + (j + 1) % seg, (i + 1) * seg + (j + 1) % seg, (i + 1) * seg + j) for j in range(seg)]
    if cap:
        f.append(tuple(range((len(P) - 1) * seg, len(P) * seg)))
    b.add(v, f, mat)


def blob(b, c, r, mat, sub=2, noise=0.18, freq=2.2, seed=0.0, flat_bottom=False):
    """Boule bosselée (rocher, masse de feuilles) ; r = rayon ou (rx, ry, rz)."""
    import bmesh
    from mathutils import Vector, noise as N
    r = Vector(r if hasattr(r, "__len__") else (r, r, r))
    bm = bmesh.new()
    bmesh.ops.create_icosphere(bm, subdivisions=sub, radius=1)
    v = []
    for p in bm.verts:
        q = p.co.normalized()
        k = 1 + noise * (N.noise(q * freq + Vector((seed, seed * 1.7, -seed))) + 0.5 * N.noise(q * freq * 2.3 + Vector((seed, 3, 1))))
        w = Vector((q.x * r.x, q.y * r.y, q.z * r.z)) * k
        if flat_bottom:
            w.z = max(w.z, -0.25 * r.z)
        v.append(w + Vector(c))
    f = [tuple(x.index for x in t.verts) for t in bm.faces]
    bm.free()
    b.add(v, f, mat)


def bake_parts(parts, size, samples=32, ao=0.6, ao_dist=0.25, step=3.0, smooth=50):
    """Cuit plusieurs pièces {nom: Mesh} dans UNE texture partagée, puis les rend séparées (un objet par nom, même matière)."""
    import kit3d as K
    from mathutils import Matrix
    objs = []
    for i, (name, b) in enumerate(parts.items()):
        o = b.build(name, smooth)
        o.data.transform(Matrix.Translation((i * step, 0, 0)))
        a = o.data.attributes.new("piece", "INT", "FACE")
        a.data.foreach_set("value", [i] * len(o.data.polygons))
        objs.append(o)
    bpy.ops.object.select_all(action="DESELECT")
    for o in objs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    bpy.ops.object.join()
    o = objs[0]
    K.bake(o, size, ao=ao, samples=samples, ao_dist=ao_dist)
    out = {}
    for i, name in enumerate(parts):
        me = o.data.copy()
        import bmesh
        bm = bmesh.new()
        bm.from_mesh(me)
        lay = bm.faces.layers.int["piece"]
        bmesh.ops.delete(bm, geom=[f for f in bm.faces if f[lay] != i], context="FACES")
        bm.to_mesh(me)
        bm.free()
        me.attributes.remove(me.attributes["piece"])
        me.transform(Matrix.Translation((-i * step, 0, 0)))
        n = bpy.data.objects.new(name + "_", me)
        bpy.context.scene.collection.objects.link(n)
        out[name] = n
    bpy.data.objects.remove(o)
    for name, n in out.items():
        n.name = name
    return out
