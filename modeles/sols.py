"""Textures de sol raccordables : deux bandes verticales WebP (couleur, normales), une tuile de 512 px par type, 1 tuile = 2 cases.
Ordre (front/src/three/nature.js, SOL) : herbe, sous-bois, sable, roche, neige, terre des parois. La couleur est RELATIVE (moyenne
ramenée à un gris fixe) : le jeu la multiplie par la teinte de la case."""
import math
import os
import random
import sys

import bpy
import numpy as np

sys.path.insert(0, "/in")
import forge as F
import kit3d as K
from mathutils import Vector

N = 512
rng = np.random.default_rng(5)


def noise(freq, oct=4, gain=0.5, ax=1, ay=1):
    """Bruit de valeurs périodique, 0..1."""
    out, amp, tot = np.zeros((N, N)), 1.0, 0.0
    for o in range(oct):
        fx, fy = freq * ax * 2 ** o, freq * ay * 2 ** o
        g = rng.random((fy, fx))
        x, y = np.arange(N) / N * fx, np.arange(N) / N * fy
        xi, yi = x.astype(int), y.astype(int)
        u, v = (t * t * (3 - 2 * t) for t in (x - xi, y - yi))
        a = g[yi % fy][:, xi % fx] * (1 - u) + g[yi % fy][:, (xi + 1) % fx] * u
        b = g[(yi + 1) % fy][:, xi % fx] * (1 - u) + g[(yi + 1) % fy][:, (xi + 1) % fx] * u
        out += amp * (a * (1 - v)[:, None] + b * v[:, None])
        tot += amp
        amp *= gain
    return out / tot


def cells(n):
    """Cellules périodiques : distance au bord 0..1 et identifiant."""
    pts = (np.stack(np.meshgrid(np.arange(n), np.arange(n)), -1).reshape(-1, 2) + rng.random((n * n, 2)) * 0.8 + 0.1) / n
    y, x = np.mgrid[0:N, 0:N] / N
    d = np.stack([np.hypot((x - p[0] + 0.5) % 1 - 0.5, (y - p[1] + 0.5) % 1 - 0.5) for p in pts])
    o = np.argsort(d, 0)[:2]
    a, b = np.take_along_axis(d, o, 0)
    return np.clip((b - a) * n * 1.6, 0, 1), o[0]


def from_height(h, amp):
    """Normales (repère de la texture, v vers le haut) d'une hauteur périodique."""
    dx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * amp * N / 512
    dy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * amp * N / 512
    n = np.stack([-dx, -dy, np.ones_like(h)], -1)
    return n / np.linalg.norm(n, axis=-1, keepdims=True) * 0.5 + 0.5


def tint(v, lo, hi):
    return np.asarray(lo) + (np.asarray(hi) - np.asarray(lo)) * np.clip(v, 0, 1)[..., None]


def blades(kind):
    """Herbe ou sous-bois : brins et feuilles modélisés, vus d'en haut (couleur puis normales), dupliqués aux bords."""
    K.reset()
    R = random.Random(3 if kind == "herbe" else 4)
    b = K.Mesh()

    def em(name, node):
        m = bpy.data.materials.new(name)
        m.use_nodes = True
        t = m.node_tree
        e, o = t.nodes.new("ShaderNodeEmission"), t.nodes["Material Output"]
        node(t, e)
        t.links.new(e.outputs[0], o.inputs[0])
        return m

    def normals(t, e):
        g, a, c = t.nodes.new("ShaderNodeNewGeometry"), t.nodes.new("ShaderNodeVectorMath"), t.nodes.new("ShaderNodeVectorMath")
        a.operation, c.operation = "SCALE", "ADD"
        a.inputs[3].default_value, c.inputs[1].default_value = 0.5, (0.5, 0.5, 0.5)
        t.links.new(g.outputs["Normal"], a.inputs[0])
        t.links.new(a.outputs[0], c.inputs[0])
        t.links.new(c.outputs[0], e.inputs[0])

    def shade(col):
        def f(t, e):
            ao = t.nodes.new("ShaderNodeAmbientOcclusion")
            ao.inputs["Distance"].default_value, ao.inputs["Color"].default_value = 0.09, col
            t.links.new(ao.outputs[0], e.inputs[0])
        return f
    pal = [0.62, 0.8, 1.0, 0.72, 0.9] if kind == "herbe" else [0.5, 0.62, 0.8, 0.95, 0.7]
    mats = [em(f"m{i}", shade((g, g * 1.02, g * 0.86, 1) if kind == "herbe" or i < 3 else (g * 1.15, g * 0.9, g * 0.62, 1))) for i, g in enumerate(pal)]
    base = em("fond", shade((0.4, 0.4, 0.34, 1)))
    b.add([(-1, -1, 0), (3, -1, 0), (3, 3, 0), (-1, 3, 0)], [(0, 1, 2, 3)], base)
    for i in range(5200 if kind == "herbe" else 2600):
        x, y, a = R.random() * 2, R.random() * 2, R.random() * math.tau
        if kind == "herbe":
            L, w, h, lean = R.uniform(0.05, 0.13), 0.011, R.uniform(0.05, 0.12), 1
        else:
            L, w, h, lean = R.uniform(0.05, 0.1), R.uniform(0.02, 0.045), R.uniform(0.0, 0.03), 0.2
        d, s = Vector((math.cos(a), math.sin(a), 0)), Vector((-math.sin(a), math.cos(a), 0)) * w / 2
        z0 = R.uniform(0.0, 0.04)
        for ox in (-2, 0, 2):
            for oy in (-2, 0, 2):
                p = Vector((x + ox, y + oy, z0))
                if -0.2 < p.x < 2.2 and -0.2 < p.y < 2.2:
                    m = p + d * L * 0.55 + Vector((0, 0, h))
                    b.add([p - s * 0.6, p + s * 0.6, m + s, m - s, p + d * L + Vector((0, 0, h * (0.75 if lean == 1 else 0.3)))], [(0, 1, 2, 3), (3, 2, 4)], mats[R.randrange(5)])
    import bmesh  # noqa: F401
    me = bpy.data.meshes.new("sol")
    me.from_pydata([tuple(p) for p in b.v], [], b.f)
    for m in b.mats:
        me.materials.append(m)
    me.polygons.foreach_set("material_index", b.m)
    o = bpy.data.objects.new("sol", me)
    s = bpy.context.scene
    s.collection.objects.link(o)
    cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam"))
    cam.data.type, cam.data.ortho_scale, cam.location = "ORTHO", 2, (1, 1, 5)
    s.collection.objects.link(cam)
    s.camera = cam
    s.render.resolution_x = s.render.resolution_y = N
    s.view_settings.view_transform = "Raw"
    s.render.image_settings.file_format = "PNG"
    s.cycles.use_denoising = False
    res = []
    for k, n in (("c", 32), ("n", 24)):
        s.cycles.samples = n
        if k == "n":
            nm = em("normales", normals)
            for i in range(len(me.materials)):
                me.materials[i] = nm
        s.render.filepath = f"/tmp/{kind}-{k}.png"
        bpy.ops.render.render(write_still=True)
        im = bpy.data.images.load(s.render.filepath)
        im.colorspace_settings.name = "Non-Color"
        res.append(np.array(im.pixels[:], dtype=np.float32).reshape(N, N, 4)[..., :3])
    c, n = res
    n = n * 2 - 1
    n[..., 2] = np.abs(n[..., 2]) + 0.6      # relief adouci : l'herbe reste lisible de loin
    n /= np.linalg.norm(n, axis=-1, keepdims=True)
    return c ** 0.6, n * 0.5 + 0.5


tiles = [blades("herbe"), blades("sousbois")]
r = noise(3, 5)                                                              # sable : rides, grains
y, x = np.mgrid[0:N, 0:N] / N
rip = 0.5 + 0.5 * np.sin(math.tau * (9 * y + 2 * x + 1.6 * noise(2, 3) + 0.5 * r))
g = rng.random((N, N))
rip *= noise(3, 2)
tiles.append((tint(0.2 * rip + 0.55 * r + 0.3 * g, (0.7, 0.68, 0.64), (0.98, 0.96, 0.92)), from_height(rip * 0.4 + r * 0.9 + g * 0.05, 4)))
e, i = cells(5)                                                              # roche : blocs fracturés
e2, _ = cells(13)
w = noise(5, 4)                                                              # joints irréguliers, effacés par endroits
h = np.minimum(e, 0.12 + 0.2 * w) * 1.1 * np.clip(w * 3 - 0.9, 0, 1) + rng.random(25)[i] * 0.22 + noise(5, 6, 0.6) * 1.1 + np.minimum(e2, 0.1) * w
tiles.append((tint((h - 0.35) / 1.1, (0.4, 0.4, 0.42), (1.0, 0.98, 0.95)), from_height(h, 7)))
h = noise(3, 5, 0.45)                                                        # neige : ondulations douces, éclats
tiles.append((tint(h * 0.7 + (g > 0.985) * 0.5, (0.86, 0.89, 0.95), (1.0, 1.0, 1.0)), from_height(h * 1.4 + g * 0.02, 5)))
st = noise(2, 5, 0.55, ax=1, ay=5)                                           # paroi : strates et cailloux
e, i = cells(9)
peb = np.where(rng.random(81)[i] > 0.6, np.minimum(e, 0.4), 0)
tiles.append((tint(st * 0.75 + peb * 0.6 + 0.1 * g, (0.42, 0.38, 0.34), (1.0, 0.96, 0.9)), from_height(st * 1.1 + peb * 1.2 + noise(12, 3) * 0.2, 6)))

s = bpy.context.scene
s.view_settings.view_transform = "Raw"
s.render.image_settings.file_format, s.render.image_settings.quality = "WEBP", 78
for k, nom in enumerate(("sols_couleur", "sols_normale")):
    bande = np.concatenate([t[k] / (t[k].mean() / 0.72 if k == 0 else 1) for t in tiles], 0)   # tuile 0 en bas de l'image
    im = bpy.data.images.new(nom, N, N * len(tiles), alpha=False)
    im.colorspace_settings.name = "Non-Color"
    im.pixels.foreach_set(np.concatenate([np.clip(bande, 0, 1), np.ones(bande.shape[:2] + (1,))], -1).astype(np.float32).ravel())
    im.save_render(f"/out/{nom}.webp", scene=s)
    print("EXPORT", nom, os.path.getsize(f"/out/{nom}.webp") // 1000, "Ko")
eau = from_height(noise(4, 4) + 0.5 * noise(9, 3), 9)                        # vaguelettes de l'eau (normales)
im = bpy.data.images.new("eau", N, N, alpha=False)
im.colorspace_settings.name = "Non-Color"
im.pixels.foreach_set(np.concatenate([eau, np.ones((N, N, 1))], -1).astype(np.float32).ravel())
im.save_render("/out/eau_normale.webp", scene=s)
