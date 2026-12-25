"""Structures du catalogue (front/src/lib/structureCatalog.js) : 7 familles × 4 races × 3 variantes (usines : × 6 ressources).

    ./aictl blender workspace/ia_agent/front/modeles/structures.py --out data/blender/structures -- [motif…] [--part=i/n]
Sans motif : tout, sauf la Citadelle des Hommes (citadelle_humaine.py). `--part` partage le travail entre plusieurs lancements."""
import fnmatch
import math
import os
import sys

sys.path.insert(0, "/in")
import forge as F
import kit3d as K
from architecture import Site
from kit3d import TAU, place
from mathutils import Matrix

PI = math.pi
SIDE = [0, PI / 2, PI, -PI / 2]


def on(x, y, a, d, u, z):
    """Repère posé sur une face : centre (x, y), orientation a, distance d, décalage latéral u, hauteur z."""
    return place(x + u * math.cos(a) + d * math.sin(a), y + u * math.sin(a) - d * math.cos(a), z, a)


# ── Capitales (~2 cases) ────────────────────────────────────────────────────
def capitale(s, v):
    b = s.b
    if v == 0:                                                      # citadelle
        b.box(0, 0, 0, 2.02, 2.02, 0.07, s.dark, top=0.98)
        s.hall(0, 0.04, 1.02, 1.02, 1.3, z=0.07)
        b.box(0, 0.04, 1.36, 1.14, 1.14, 0.09, s.stone, bottom=True)
        s.crenel_rect(0, 0.04, 1.14, 1.14, 1.45)
        b.box(0, 0.04, 1.44, 0.84, 0.84, 0.18, s.stone)
        s.roof_square(0, 0.04, 0.43, 1.62)
        for sx in (-1, 1):
            for sy in (-1, 1):
                s.tower(sx * 0.85, sy * 0.85, 0.235, 0.98)
        for a in SIDE:
            for x0, x1 in (((-0.64, -0.27), (0.27, 0.64)) if a == 0 else ((-0.64, 0.64),)):
                w, u = x1 - x0, (x0 + x1) / 2
                x, y = u * math.cos(a) + 0.85 * math.sin(a), u * math.sin(a) - 0.85 * math.cos(a)
                b.box(x, y, 0.05, w, 0.16, 0.57, s.stone, a)
                b.box(x, y, 0.62, w, 0.2, 0.03, s.trim, a, bottom=True)
                c, e = math.cos(a), math.sin(a)
                s.crenels(x0 * c + 0.93 * e, x0 * e - 0.93 * c, x1 * c + 0.93 * e, x1 * e - 0.93 * c, 0.65)
                for i in range(3 if w > 1 else 0):
                    s.slit(on(0, 0, a, 0.93, -0.4 + 0.4 * i, 0.3))
            for u in (-0.27, 0.27):
                s.window(on(0, 0.04, a, 0.512, u, 0.98), 0.1, 0.24)
            s.window(on(0, 0.04, a, 0.512, 0, 0.95), 0.13, 0.32)
        s.hall(0, -0.9, 0.56, 0.36, 0.78, corners=False)
        s.crenel_rect(0, -0.9, 0.6, 0.4, 0.78)
        s.door(place(0, -1.083, 0.06), 0.28, 0.44, 0.045)
        for q in (-1, 1):
            s.banner(place(q * 0.215, -1.081, 0.42), 0.07, 0.26)
            s.flag(q * 0.5, -0.46, 1.45, 0.75)
            s.brazier(q * 0.36, -1.12, 0, 1.0)
    elif v == 1:                                                    # palais
        b.box(0, 0, 0, 2.06, 1.3, 0.06, s.dark, top=0.98)
        s.hall(0, 0.05, 1.5, 0.92, 0.82, z=0.06)
        s.gable(0, 0.05, 1.5, 0.92, 0.88)
        s.tower(0, -0.05, 0.3, 1.75, seg=20)
        for q in (-1, 1):
            s.hall(q * 0.8, 0.0, 0.5, 0.98, 1.12, z=0.06)
            b.box(q * 0.8, 0.0, 1.18, 0.56, 1.04, 0.05, s.stone, bottom=True)
            s.crenel_rect(q * 0.8, 0, 0.56, 1.04, 1.23)
            s.roof_square(q * 0.8, 0.0, 0.235, 1.26)
            for z in (0.3, 0.72):
                s.window(place(q * 0.8 - 0.1, -0.495, z), 0.09, 0.22)
                s.window(place(q * 0.8 + 0.1, -0.495, z), 0.09, 0.22)
                for u in (-0.25, 0.05, 0.3):
                    s.window(on(q * 0.8, 0, q * PI / 2, 0.255, u, z), 0.08, 0.2)
            for u in (0.4, 0.18):
                s.window(place(q * u - 0.0 if u > 0.3 else q * 0.42, -0.415, 0.34 if u > 0.3 else 0.62), 0.08, 0.18)
            s.flag(q * 1.0, -0.42, 1.23, 0.5)
            s.window(place(q * 0.35, 0.515, 0.4, PI), 0.12, 0.3)
        s.hall(0, -0.42, 0.5, 0.36, 0.62, z=0.06, corners=False)   # avant-corps et perron
        s.crenel_rect(0, -0.42, 0.54, 0.4, 0.68)
        s.door(place(0, -0.602, 0.1), 0.26, 0.42, 0.04)
        for i in range(3):
            b.box(0, -0.66 - i * 0.05, 0, 0.56 + i * 0.05, 0.12, 0.09 - i * 0.03, s.trim)
        for q in (-1, 1):
            b.lathe(q * 0.21, -0.63, [(0.045, 0.06), (0.045, 0.1), (0.03, 0.12), (0.027, 0.58), (0.045, 0.62), (0.045, 0.66)], 12, s.stone)
        for i, u in enumerate((-0.12, 0.12)):
            s.window(place(u, -0.05 - 0.3, 1.2), 0.07, 0.2)
    else:                                                           # cité étagée
        z = 0.0
        for i, (w, h) in enumerate(((2.0, 0.46), (1.46, 0.46), (0.96, 0.5))):
            s.hall(0, 0, w, w, h, z=z, mat=s.dark if i == 1 and s.race != "angel" else None)
            for a in SIDE:
                n = 3 - i
                for k in range(n):
                    u = (k - (n - 1) / 2) * 0.5
                    if a == 0 and abs(u) < 0.1 and i < 2:
                        s.door(on(0, 0, a, w / 2, u, z + 0.03), 0.2, 0.3)
                    else:
                        s.window(on(0, 0, a, w / 2, u, z + h * 0.32), 0.09, 0.19)
                if i < 2:                                           # maisons adossées à la terrasse
                    for q in (-1, 1):
                        u, d = q * w * 0.36, w / 2 - 0.13
                        x, y = u * math.cos(a) + d * math.sin(a), u * math.sin(a) - d * math.cos(a)
                        s.b.box(x, y, z + h, 0.2, 0.15, 0.15, s.stone, a)
                        M = Matrix.Translation((x, y, z + h + 0.15)) @ Matrix.Rotation(a, 4, "Z")
                        s.b.add([(-0.12, -0.1, 0), (0.12, -0.1, 0), (0.12, 0.1, 0), (-0.12, 0.1, 0), (-0.12, 0, 0.12), (0.12, 0, 0.12)], [(0, 1, 5, 4), (2, 3, 4, 5), (0, 4, 3), (1, 2, 5)], s.roof, M)
                        s.lit.panel(on(x, y, a, 0.075, 0, z + h + 0.03), 0.05, 0.08, 0.003, s.glow)
            z += h
            s.crenel_rect(0, 0, w + 0.03, w + 0.03, z)
        for sx in (-1, 1):
            for sy in (-1, 1):
                s.tower(sx * 0.93, sy * 0.93, 0.13, 0.72, seg=12, slits=False, parapet=False)
        s.b.lathe(0, 0, [(0.27, z), (0.24, z + 0.05), (0.21, z + 0.6), (0.27, z + 0.63), (0.27, z + 0.68), (0, z + 0.68)], 16, s.stone)
        for i in range(6):
            a = TAU * i / 6
            s.window(place(0.235 * math.sin(a), -0.235 * math.cos(a), z + 0.22, a), 0.06, 0.2)
        s.roof_round(0, 0, 0.27, z + 0.7)
        for q in (-1, 1):
            s.flag(q * 0.62, -0.62, 0.92, 0.6)
        for i in range(4):                                          # rampe d'accès
            b.box(0, -1.03 - i * 0.045, 0, 0.42 + i * 0.05, 0.1, 0.1 - i * 0.025, s.trim)


# ── Portes ──────────────────────────────────────────────────────────────────
def herse(s, w, h, y):
    for i in range(-2, 3):
        F.tube(s.b, [(i * w / 5.4, y, 0.06), (i * w / 5.4, y, h)], [0.012, 0.012], s.metal, 5)
        s.b.lathe(i * w / 5.4, y, [(0.0, 0.0), (0.018, 0.06), (0.0, 0.08)], 5, s.metal)
    for z in (0.28, 0.52, 0.76):
        s.b.box(0, y, z * h, w, 0.018, 0.022, s.metal, bottom=True)


def porte(s, v):
    b = s.b
    if v == 0:                                                      # arche entre deux tours
        for q in (-1, 1):
            s.tower(q * 0.6, 0, 0.2, 1.45, seg=16)
            b.box(q * 0.375, 0, 0, 0.16, 0.26, 1.1, s.stone)
            s.banner(place(q * 0.375, -0.131, 0.52), 0.09, 0.32)
        n = 9
        for i in range(n):                                          # claveaux de l'arc
            a = PI * (i + 0.5) / n
            M = Matrix.Translation((0.35 * math.cos(a), -0.15, 0.78 + 0.35 * math.sin(a))) @ Matrix.Rotation(-a + PI / 2, 4, "Y")
            b.add([(-0.055, 0, -0.05), (0.055, 0, -0.05), (0.068, 0, 0.07), (-0.068, 0, 0.07), (-0.055, 0.3, -0.05), (0.055, 0.3, -0.05), (0.068, 0.3, 0.07), (-0.068, 0.3, 0.07)], [(0, 1, 2, 3), (7, 6, 5, 4), (0, 4, 5, 1), (3, 2, 6, 7), (1, 5, 6, 2), (0, 3, 7, 4)], s.trim if i % 2 else s.stone, M)
        b.box(0, 0, 1.17, 1.0, 0.28, 0.24, s.stone, bottom=True)
        b.box(0, 0, 1.41, 1.02, 0.32, 0.03, s.trim, bottom=True)
        s.crenel_rect(0, 0, 0.86, 0.32, 1.44)
        herse(s, 0.56, 1.0, 0.0)
        s.veil(lambda m, t: m.add([(-0.3, 0, -0.5), (0.3, 0, -0.5), (0.3, 0, 0.5), (-0.3, 0, 0.5)], [(0, 1, 2, 3)], t), (0, 0.05, 0.52), op=0.35)
        b.box(0, 0, 0, 0.7, 0.5, 0.03, s.dark)
    elif v == 1:                                                    # corps de garde
        s.hall(0, 0.05, 1.2, 0.62, 1.2)
        b.box(0, 0.05, 1.2, 1.3, 0.72, 0.06, s.stone, bottom=True)
        s.crenel_rect(0, 0.05, 1.3, 0.72, 1.26)
        G = place(0, -0.262, 0.0)
        b.frame(G, 0.46, 0.76, 0.06, 0.05, s.trim)
        b.panel(G, 0.46, 0.76, 0.004, s.hole)
        s.veil(lambda m, t: m.panel(place(0, 0, -0.38), 0.44, 0.75, 0, t), (0, -0.27, 0.38), op=0.3)
        for q in (-1, 1):
            b.box(q * 0.31, -0.38, 0.01, 0.23, 0.035, 0.6, s.wood, q * -0.95, bottom=True)
            for z in (0.12, 0.42):
                b.box(q * 0.31, -0.38, z, 0.235, 0.045, 0.025, s.metal, q * -0.95, bottom=True)
            s.tower(q * 0.62, -0.2, 0.15, 1.42, seg=14, slits=False)
            s.window(place(q * 0.4, -0.262, 0.86), 0.07, 0.17)
            s.brazier(q * 0.44, -0.55, 0, 0.8)
        for u in (-0.17, 0, 0.17):
            s.window(place(u, -0.262, 0.93), 0.06, 0.14)
        s.flag(0, 0.1, 1.26, 0.55)
        s.window(place(0, 0.362, 0.6, PI), 0.12, 0.26)
    else:                                                           # pylônes et vantaux de métal
        for q in (-1, 1):
            b.pyramid(q * 0.58, 0, [(0.25, 0.0), (0.235, 0.1), (0.21, 0.12), (0.145, 1.78), (0.18, 1.82), (0.18, 1.9), (0.0, 1.9)], s.stone)
            for i in range(4):
                s.lit.panel(place(q * 0.58, -0.203 + i * 0.0145, 0.35 + i * 0.34), 0.05, 0.16, 0.012, s.glow)
            b.box(q * 0.19, 0, 0.0, 0.355, 0.06, 1.55, s.metal)
            for z in (0.2, 0.62, 1.04, 1.4):
                b.box(q * 0.19, 0, z, 0.36, 0.085, 0.045, s.trim, bottom=True)
                for u in (-0.12, 0.0, 0.12):
                    b.lathe(q * 0.19 + u, -0.045, [(0.016, z + 0.006), (0.02, z + 0.02), (0.0, z + 0.036)], 6, s.gold)
            s.roof_square(q * 0.58, 0, 0.13, 2.13)
        b.box(0, 0, 1.58, 0.9, 0.24, 0.1, s.dark, bottom=True)
        b.box(0, 0, 1.9, 1.56, 0.42, 0.2, s.stone, bottom=True)
        b.box(0, 0, 2.1, 1.64, 0.48, 0.04, s.trim, bottom=True)
        b.box(0, 0, 1.68, 0.8, 0.2, 0.23, s.stone)
        s.lit.box(0, 0, 0.02, 0.014, 0.08, 1.52, s.glow)
        s.sign(0, 0, 2.14, 0.24)


# ── Portails ────────────────────────────────────────────────────────────────
def portail(s, v):
    b = s.b
    if v == 0:                                                      # anneau de passage
        for j in range(3):
            b.lathe(0, 0, [(0.95 - j * 0.13, j * 0.07), (0.92 - j * 0.13, j * 0.07 + 0.07), (0, j * 0.07 + 0.07)], 24, s.dark if j % 2 == 0 else s.stone)
        n = 16
        for i in range(n):                                          # voussoirs de l'anneau
            a = TAU * i / n
            M = Matrix.Translation((0.7 * math.cos(a), 0, 1.0 + 0.7 * math.sin(a))) @ Matrix.Rotation(-a, 4, "Y")
            d, h, e = 0.12 if i % 2 else 0.1, 0.09 if i % 2 else 0.075, 0.132
            b.add([(-h, -d, -e), (h, -d, -e * 1.14), (h, d, -e * 1.14), (-h, d, -e), (-h, -d, e), (h, -d, e * 1.14), (h, d, e * 1.14), (-h, d, e)], [(0, 1, 2, 3), (7, 6, 5, 4), (0, 4, 5, 1), (1, 5, 6, 2), (2, 6, 7, 3), (3, 7, 4, 0)], s.stone if i % 2 else s.trim, M)
            if i % 2 == 0:
                for q in (-1, 1):
                    s.lit.add([(-0.02, q * 0.103, -0.05), (0.02, q * 0.103, -0.05), (0.02, q * 0.103, 0.05), (-0.02, q * 0.103, 0.05)], [(0, 1, 2, 3)[::q]], s.glow, M)
        for q in (-1, 1):
            b.box(q * 0.78, 0, 0.18, 0.2, 0.34, 0.72, s.stone, top=0.7)
            s.brazier(q * 0.72, -0.5, 0.07, 0.9)

        def disc(m, t):
            m.add([(0, 0, 0)] + [(0.61 * math.cos(TAU * i / 32), 0, 0.61 * math.sin(TAU * i / 32)) for i in range(32)], [(0, i + 1, (i + 1) % 32 + 1) for i in range(32)], t)

        def spiral(m, t):
            for k in range(3):
                pts = [(0.12 + 0.46 * u, TAU * (k / 3 + u * 0.55)) for u in (i / 14 for i in range(15))]
                m.add([(r * math.cos(a + e), -0.02, r * math.sin(a + e)) for r, a in pts for e in (-0.09 - r * 0.1, 0.09 + r * 0.1)], [(2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2) for i in range(14)], t)
        s.veil(disc, (0, 0, 1.0), op=0.5)
        s.veil(spiral, (0, 0, 1.0), "tourne", op=0.5, axe="z", v=-1.4)
        s.sign(0, 0, 1.78, 0.2)
    elif v == 1:                                                    # trilithe
        b.box(0, 0, 0, 1.7, 0.75, 0.05, s.dark, top=0.97)
        b.box(0, 0, 0.05, 1.5, 0.58, 0.05, s.stone)
        for q in (-1, 1):
            b.box(q * 0.55, 0, 0.1, 0.36, 0.4, 0.12, s.dark, top=0.92)
            b.box(q * 0.55, 0, 0.22, 0.31, 0.34, 1.62, s.stone, top=0.88)
            for j in range(5):
                z = 0.36 + j * 0.29
                M = place(q * 0.55, -0.172 + 0.012 * j * 0.9, z)
                s.lit.add([(-0.05, 0, 0.004), (0.0, -0.05, 0.004), (0.05, 0, 0.004), (0.0, 0.05, 0.004)] if j % 2 else [(-0.045, -0.04, 0.004), (0.045, -0.04, 0.004), (0.045, -0.015, 0.004), (-0.045, 0.045, 0.004)], [(0, 1, 2, 3)], s.glow, M)
            s.roof_square(q * 0.55, 0, 0.15, 2.1)
        b.box(0, 0, 1.84, 1.5, 0.42, 0.24, s.stone, bottom=True)
        b.box(0, 0, 1.9, 1.54, 0.46, 0.04, s.trim, bottom=True)
        b.box(0, 0, 2.06, 1.56, 0.48, 0.04, s.trim, bottom=True)
        s.veil(lambda m, t: m.add([(-0.4, 0, -0.87), (0.4, 0, -0.87), (0.4, 0, 0.87), (-0.4, 0, 0.87)], [(0, 1, 2, 3)], t), (0, 0, 0.97), op=0.5)
    else:                                                           # vortex d'éclats
        b.lathe(0, 0, [(0.98, 0), (0.94, 0.08), (0.8, 0.1), (0.8, 0.13), (0, 0.13)], 24, s.dark)
        s.ring(s.lit, 0.68, 0.018, s.glow, 40, 5, M=Matrix.Translation((0, 0, 0.135)))
        for i in range(6):
            a = TAU * i / 6 + PI / 6
            b.box(0.87 * math.cos(a), 0.87 * math.sin(a), 0, 0.14, 0.14, 0.3, s.stone, a, top=0.75)
            s.crystal(0.87 * math.cos(a), 0.87 * math.sin(a), 0.29, 0.2, 0.045) if s.race == "nephilim" else s.brazier(0.87 * math.cos(a), 0.87 * math.sin(a), 0.29, 0.5)

        def vortex(m, t):
            n = 14
            for k in range(4):
                pts = [((0.16 + 0.22 * abs(u - 0.5) * 2), TAU * (k / 4 + u * 0.8), -0.85 + 1.7 * u) for u in (i / n for i in range(n + 1))]
                m.add([(r * math.cos(a + e), r * math.sin(a + e), z) for r, a, z in pts for e in (-0.42, 0.42)], [(2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2) for i in range(n)], t)
        s.veil(vortex, (0, 0, 1.05), "tourne", op=0.5, axe="y", v=2.0)
        s.crystal(0, 0, -0.16, 0.32, 0.1, s.light("flotte", (0, 0, 1.0), amp=0.1, v=1.5))
        for j in range(6):
            a = TAU * j / 6
            m = s.part("orbite", (0.75 * math.cos(a), 0.75 * math.sin(a), 0.9 + 0.12 * (j % 3)), v=0.5)
            F.blob(m, (0, 0, 0), (0.07, 0.09, 0.22), s.trim if j % 2 else s.stone, 1, 0.5, 1.4, j)


# ── Murs, tours, obélisques ─────────────────────────────────────────────────
def mur(s, v):
    b, d, h = s.b, (0.34, 0.26, 0.28)[v], (0.82, 0.92, 0.74)[v]
    b.box(0, 0, 0, 1.0, d + 0.08, 0.1, s.dark)
    b.box(0, 0, 0.1, 1.0, d, h - 0.1, s.stone)
    b.box(0, 0, h, 1.0, d + 0.06, 0.035, s.trim, bottom=True)
    for q in (-1, 1):
        s.crenels(-0.5, q * (d / 2 + 0.005), 0.5, q * (d / 2 + 0.005), h + 0.035)
    if v == 0:
        for a, y in ((0, -d / 2), (PI, d / 2)):
            for u in (-0.25, 0.25):
                s.slit(place(u, y, 0.4, a), 0.16)
            for i in range(8):
                b.box(-0.4375 + i * 0.125, y * 1.07, h - 0.07, 0.04, 0.05, 0.07, s.trim, bottom=True)
        b.box(0, 0, h * 0.62, 1.0, d + 0.02, 0.025, s.trim, bottom=True)
    elif v == 1:
        for q in (-1, 1):
            for x in (-0.34, 0.34):
                b.box(x, q * (d / 2 + 0.07), 0, 0.15, 0.2, 0.42, s.dark, top=0.86)
                b.box(x, q * (d / 2 + 0.04), 0.42, 0.13, 0.12, 0.34, s.stone, top=0.7)
        s.window(place(0, -d / 2, 0.4), 0.1, 0.24)
        s.window(place(0, d / 2, 0.4, PI), 0.1, 0.24)
    else:
        s.tower(0, 0, 0.2, 1.12, seg=16)


def tour(s, v):
    b = s.b
    if v == 0:
        s.tower(0, 0, 0.4, 1.75, seg=22)
        s.door(place(0, -0.425, 0.02), 0.18, 0.32)
        for i, a in enumerate((0, 1.2, -1.2, PI, 2.2, -2.2)):
            z = 0.66 if i % 2 else 1.22
            r = 0.4 * (1.06 - 0.12 * (z - 0.12) / 1.56)
            s.window(place(r * math.sin(a), -r * math.cos(a), z, a), 0.085, 0.2)
        for q in (-1, 1):
            s.banner(place(0.4 * math.sin(q * 0.55), -0.4 * math.cos(q * 0.55), 0.66, q * 0.55), 0.1, 0.42)
    elif v == 1:
        s.hall(0, 0, 0.74, 0.74, 1.86)
        for a in SIDE:
            for i in range(5):
                x, y = on(0, 0, a, 0.39, -0.28 + i * 0.14, 0).translation[:2]
                b.box(x, y, 1.74, 0.045, 0.09, 0.12, s.trim, a, bottom=True)
            for z in ((0.62, 1.2) if a == 0 else (0.45, 0.95, 1.35)):
                s.window(on(0, 0, a, 0.372, 0 if a or z < 1 else 0, z), 0.1, 0.24)
            if a:
                s.slit(on(0, 0, a, 0.372, 0.22, 0.7))
        s.door(place(0, -0.372, 0.04), 0.2, 0.34)
        b.box(0, 0, 1.86, 0.88, 0.88, 0.14, s.stone, bottom=True)
        b.box(0, 0, 2.0, 0.92, 0.92, 0.03, s.trim, bottom=True)
        s.crenel_rect(0, 0, 0.9, 0.9, 2.03)
        s.tower(0.2, 0.2, 0.13, 2.45, seg=12, slits=False, parapet=False)
        s.flag(-0.28, -0.28, 2.0, 0.65)
    else:                                                           # tour de mage
        b.lathe(0, 0, [(0.4, 0), (0.37, 0.08), (0.29, 0.14)], 14, s.dark)
        b.lathe(0, 0, [(0.29, 0.13), (0.22, 0.7), (0.175, 1.3), (0.17, 1.7), (0.27, 1.95), (0.3, 2.0), (0.3, 2.08), (0, 2.08)], 14, s.stone)
        for z, r in ((0.7, 0.225), (1.3, 0.182)):
            b.lathe(0, 0, [(r, z - 0.02), (r + 0.025, z - 0.01), (r + 0.025, z + 0.02), (r, z + 0.03)], 14, s.trim)
        for j in range(4):
            a = TAU * j / 4 + PI / 4
            c, e = math.cos(a), math.sin(a)
            F.tube(b, [(0.42 * c, 0.42 * e, 0), (0.4 * c, 0.4 * e, 0.5), (0.3 * c, 0.3 * e, 0.9), (0.17 * c, 0.17 * e, 1.25)], [0.055, 0.045, 0.036, 0.022], s.trim, 6)
        s.door(place(0, -0.262, 0.05), 0.15, 0.28, 0.026)
        for i in range(5):
            a = i * 1.35 + 0.5
            z = 0.5 + i * 0.22
            r = 0.25 - 0.02 * i if i < 3 else 0.176
            s.window(place(r * math.sin(a), -r * math.cos(a), z, a), 0.06, 0.15)
        for i in range(8):
            a = TAU * i / 8
            s.window(place(0.262 * math.sin(a) * 0.72, -0.262 * math.cos(a) * 0.72, 2.1, a), 0.07, 0.19, 0.012)
        b.lathe(0, 0, [(0.185, 2.08), (0.185, 2.33)], 14, s.stone)
        t = s.roof_round(0, 0, 0.25, 2.33)
        r = s.part("tourne", (0, 0, 1.72), axe="y", v=0.6)
        s.ring(r, 0.42, 0.022, s.trim, 32, 6)
        for i in range(4):
            a = TAU * i / 4
            r.lathe(0.42 * math.cos(a), 0.42 * math.sin(a), [(0, -0.07), (0.04, 0), (0, 0.07)], 6, s.gold)
        if s.race != "nephilim":
            s.crystal(0, 0, -0.12, 0.26, 0.08, s.light("flotte", (0, 0, t + 0.14), amp=0.06, v=1.0))


def obelisque(s, v):
    b = s.b
    if v == 0:
        for i, (w, z) in enumerate(((0.84, 0.0), (0.68, 0.1), (0.52, 0.2))):
            b.box(0, 0, z, w, w, 0.1, s.dark if i != 1 else s.stone, top=0.97)
        b.pyramid(0, 0, [(0.2, 0.3), (0.2, 0.36), (0.168, 0.38), (0.105, 2.05)], s.stone)
        b.pyramid(0, 0, [(0.105, 2.05), (0.125, 2.06), (0.125, 2.1), (0.1, 2.12), (0.0, 2.38)], s.trim)
        for a in SIDE:
            for j in range(6):
                z = 0.52 + j * 0.25
                d = 0.168 - 0.063 * (z + 0.05 - 0.38) / 1.67
                pts = [[(-0.035, 0), (0.035, 0), (0, 0.13)], [(-0.035, 0.065), (0, 0), (0.035, 0.065), (0, 0.13)], [(-0.012, 0), (0.012, 0), (0.035, 0.13), (-0.035, 0.13)]][j % 3]
                s.lit.add([(p, q, 0.004) for p, q in pts], [tuple(range(len(pts)))], s.glow, on(0, 0, a, d + 0.002, 0, z))
        for sx in (-1, 1):
            for sy in (-1, 1):
                s.brazier(sx * 0.34, sy * 0.34, 0.1, 0.55)
        s.sign(0, 0, 2.36, 0.15)
    elif v == 1:
        b.box(0, 0, 0, 0.8, 0.8, 0.1, s.dark, top=0.96)
        b.box(0, 0, 0.1, 0.62, 0.62, 0.13, s.stone, top=0.9)
        s.lit.box(0, 0, 0.225, 0.34, 0.34, 0.012, s.glow)
        for sx in (-1, 1):
            for sy in (-1, 1):
                F.tube(b, [(sx * 0.32, sy * 0.32, 0.05), (sx * 0.36, sy * 0.36, 0.35), (sx * 0.24, sy * 0.24, 0.62)], [0.05, 0.04, 0.006], s.trim, 6)
        m = s.part("flotte", (0, 0, 1.3), amp=0.07, v=0.35)
        m.box(0, 0, -0.62, 0.36, 0.19, 1.2, s.stone, top=0.86, bottom=True)
        m.pyramid(0, 0, [(0.0, -0.95), (0.13, -0.62)], s.dark)
        m.box(0, 0, 0.58, 0.33, 0.18, 0.05, s.trim, bottom=True)
        m.pyramid(0, 0, [(0.12, 0.63), (0.0, 0.88)], s.trim)
        g = s.light("flotte", (0, 0, 1.3), amp=0.07, v=0.35)
        for q in (-1, 1):
            for j in range(4):
                z = -0.45 + j * 0.27
                g.add([(-0.05, q * 0.099, z), (0.05, q * 0.099, z), (0.05 - 0.03 * (j % 2), q * 0.097, z + 0.17), (-0.05 + 0.03 * (j % 2), q * 0.097, z + 0.17)], [(0, 1, 2, 3)[::-q]], s.glow)
        for j in range(4):
            a = TAU * j / 4
            s.crystal(0, 0, -0.09, 0.2, 0.05, s.light("orbite", (0.48 * math.cos(a), 0.48 * math.sin(a), 1.2 + 0.1 * (j % 2)), v=0.9))
    else:
        b.lathe(0, 0, [(0.68, 0), (0.64, 0.09), (0.54, 0.11), (0.54, 0.16), (0, 0.16)], 8, s.dark)
        for i, (x, y, h, r) in enumerate(((0, 0, 2.15, 0.13), (0.3, -0.1, 1.4, 0.09), (-0.25, -0.2, 1.1, 0.085), (0.05, 0.32, 1.6, 0.095))):
            b.lathe(x, y, [(r * 1.5, 0.14), (r * 1.4, 0.24), (r, 0.27), (r * 0.8, h * 0.6), (r * 0.42, h), (r * 0.62, h + 0.015), (r * 0.62, h + 0.05), (0, h + 0.22)], 6, s.stone if i % 2 == 0 else s.dark, i)
            for j in range(3):
                z = 0.4 + j * h * 0.22
                s.ring(s.lit, r * (1 - 0.24 * z / h) + 0.004, 0.009, s.glow, 6, 4, M=Matrix.Translation((x, y, z)) @ Matrix.Rotation(i, 4, "Z"))
        s.sign(0, 0, 2.34, 0.16)


# ── Usines ──────────────────────────────────────────────────────────────────
def usine(s, v, grp):
    b = s.b
    b.box(0, 0, 0, 1.0, 1.0, 0.03, s.dark, top=0.98)
    if v == 0:                                                      # atelier à toit
        s.hall(-0.12, 0.18, 0.7, 0.52, 0.5, z=0.03)
        s.gable(-0.12, 0.18, 0.7, 0.52, 0.53)
        s.door(place(-0.12, -0.082, 0.04), 0.17, 0.29)
        for u in (-0.36, 0.12):
            s.window(place(u, -0.082, 0.22), 0.075, 0.15)
        s.window(on(-0.12, 0.18, PI / 2, 0.352, 0, 0.22), 0.09, 0.17)
        s.window(on(-0.12, 0.18, -PI / 2, 0.352, 0, 0.22), 0.09, 0.17)
        x, y, z = 0.22, -0.26, 0.03
    elif v == 1:                                                    # tour et appentis
        s.tower(-0.2, 0.2, 0.23, 0.95, seg=16, slits=False)
        s.hall(0.22, 0.24, 0.46, 0.4, 0.38, z=0.03)
        s.gable(0.22, 0.24, 0.46, 0.4, 0.41)
        s.door(place(-0.2, -0.042, 0.04), 0.15, 0.27)
        s.window(place(-0.2, -0.018, 0.62), 0.08, 0.17)
        s.window(place(0.26, 0.038, 0.17), 0.09, 0.15)
        x, y, z = 0.17, -0.26, 0.03
    else:                                                           # halle et quai
        b.box(0, 0, 0.03, 0.98, 0.98, 0.05, s.stone)
        s.hall(0, 0.28, 0.9, 0.36, 0.42, z=0.08)
        s.gable(0, 0.28, 0.9, 0.36, 0.5)
        for u in (-0.32, 0.32):
            s.window(place(u, 0.098, 0.22), 0.08, 0.16)
        s.door(place(0, 0.098, 0.09), 0.2, 0.28)
        x, y, z = 0.0, -0.22, 0.08
    MACHINE[grp](s, v, x, y, z)


def m_bois(s, v, x, y, z):                                          # grumes, scie
    b = s.b
    bark = F.organic("grume", 0x7A5636, 0x54381F, "wave", 14, stretch=(0.3, 3, 3), bump=0.8, dark=0x2C1C0E)
    cut = F.organic("coupe", 0xDDB67C, 0xC49A5E, "noise", 20, bump=0.1)
    for i in range(3 + v):
        row = 0 if i < 3 else 1 if i < 5 else 2
        col = i - 1 if row == 0 else i - 3.5
        py, pz = y - 0.08 + col * 0.115, z + 0.056 + row * 0.1
        F.tube(b, [(x - 0.42, py, pz), (x - 0.2, py, pz + 0.004), (x + 0.02, py, pz)], [0.055, 0.057, 0.053], bark, 9, cap=False)
        for q, e in ((x - 0.42, -1), (x + 0.02, 1)):
            b.add([(q, py + 0.054 * math.cos(TAU * j / 9), pz + 0.054 * math.sin(TAU * j / 9)) for j in range(9)], [tuple(range(9))[::e]], cut)
    b.box(x + 0.2, y + 0.02, z, 0.3, 0.17, 0.018, s.wood)
    for sx in (-1, 1):
        for sy in (-1, 1):
            b.box(x + 0.2 + sx * 0.12, y + 0.02 + sy * 0.065, z, 0.03, 0.03, 0.17, s.wood)
    b.box(x + 0.2, y + 0.02, z + 0.17, 0.32, 0.19, 0.03, s.wood, bottom=True)
    r, n = 0.12 + v * 0.015, 18
    m = s.part("tourne", (x + 0.2, y + 0.02, z + 0.21), axe="z", v=-6.0)
    ring = [(r * (1.0 if i % 2 else 0.88) * math.cos(TAU * i / (2 * n)), r * (1.0 if i % 2 else 0.88) * math.sin(TAU * i / (2 * n))) for i in range(2 * n)]
    m.add([(p, -0.005, q) for p, q in ring] + [(p, 0.005, q) for p, q in ring], [tuple(range(2 * n)), tuple(range(2 * n, 4 * n))[::-1]] + [(i, (i + 1) % (2 * n), 2 * n + (i + 1) % (2 * n), 2 * n + i)[::-1] for i in range(2 * n)], s.metal)


def m_minerai(s, v, x, y, z):                                       # fourneau, cheminée, wagonnets
    b, ch = s.b, 0.42 + v * 0.13
    b.lathe(x + 0.12, y + 0.05, [(0.19, z), (0.18, z + 0.05), (0.15, z + 0.26), (0.09, z + 0.36), (0.065, z + 0.38), (0.055, z + 0.38 + ch), (0.075, z + 0.4 + ch), (0.075, z + 0.44 + ch), (0.04, z + 0.44 + ch)], 12, s.dark)
    for h in (0.1, 0.27):
        b.lathe(x + 0.12, y + 0.05, [(0.185 - h * 0.12, z + h), (0.195 - h * 0.12, z + h + 0.006), (0.193 - h * 0.12, z + h + 0.024), (0.18 - h * 0.12, z + h + 0.03)], 12, s.metal)
    M = place(x + 0.12, y - 0.133, z + 0.03)
    b.frame(M, 0.1, 0.12, 0.022, 0.03, s.trim)
    s.lit.panel(M, 0.1, 0.12, 0.012, s.glow)
    s.flame(x + 0.12, y + 0.05, z + 0.42 + ch, 0.5)
    ore = F.organic("minerai", 0xC49A5A, 0x7A5A36, "noise", 18, bump=0.8)
    for q in (-1, 1):
        b.box(x - 0.08, y - 0.2 + q * 0.055, z, 0.76, 0.014, 0.018, s.metal)
    for i in range(7):
        b.box(x - 0.4 + i * 0.107, y - 0.2, z, 0.035, 0.17, 0.008, s.wood)
    for c in range(2 if v == 2 else 1):
        cx = x - 0.26 + c * 0.27
        b.box(cx, y - 0.2, z + 0.045, 0.19, 0.13, 0.1, s.metal, top=1.18, bottom=True)
        for qx in (-1, 1):
            for qy in (-1, 1):
                F.tube(b, [(cx + qx * 0.055, y - 0.2 + qy * 0.05, z + 0.035), (cx + qx * 0.055, y - 0.2 + qy * 0.066, z + 0.035)], [0.028, 0.028], s.metal, 8)
        for j in range(5):
            F.blob(b, (cx - 0.055 + 0.055 * (j % 3), y - 0.225 + 0.05 * (j // 3), z + 0.155), 0.036, ore, 1, 0.5, 2, j)


def m_abysses(s, v, x, y, z):                                       # derrick, balancier, bassin
    b, h = s.b, 0.62 + v * 0.13
    eau = K.masonry("eau_profonde", 0x1E5A86, 0x174A72, 0x174A72, size=(1, 1), bump=0.3, grain=0.4)
    b.lathe(x, y, [(0.25, z), (0.25, z + 0.06), (0.21, z + 0.06), (0.21, z + 0.035)], 18, s.stone)
    b.lathe(x, y, [(0.212, z + 0.04), (0.0, z + 0.042)], 18, eau)
    for sx in (-1, 1):
        for sy in (-1, 1):
            F.tube(b, [(x + sx * 0.17, y + sy * 0.17, z), (x + sx * 0.05, y + sy * 0.05, z + h)], [0.016, 0.012], s.wood, 5)
    for u in (0.3, 0.6):
        e = 0.17 - 0.12 * u
        for a, c in (((-e, -e), (e, -e)), ((e, -e), (e, e)), ((e, e), (-e, e)), ((-e, e), (-e, -e))):
            F.tube(b, [(x + a[0], y + a[1], z + h * u), (x + c[0], y + c[1], z + h * u)], [0.009, 0.009], s.metal, 4)
    b.box(x, y, z + h, 0.13, 0.13, 0.03, s.trim, bottom=True)
    m = s.part("balance", (x, y, z + h + 0.07), axe="z", v=1.5, amp=0.22)
    m.box(0.02, 0, -0.022, 0.56, 0.04, 0.045, s.wood, bottom=True)
    m.box(0.29, 0, -0.08, 0.08, 0.07, 0.14, s.metal, bottom=True)
    F.tube(m, [(-0.24, 0, 0), (-0.24, 0, -0.3)], [0.008, 0.008], s.metal, 5)
    for k in range(3):
        s.crystal(0, 0, -0.03, 0.06, 0.02, s.light("flotte", (x - 0.09 + 0.09 * k, y - 0.1 + 0.03 * k, z + 0.12 + 0.05 * k), amp=0.05, v=1.2))


def m_eaux(s, v, x, y, z):                                          # roue à aubes sur un bief
    b, r = s.b, 0.24 + v * 0.025
    eau = K.masonry("eau_vive", 0x5AA8C8, 0x4896B8, 0x4896B8, size=(1, 1), bump=0.4, grain=0.3)
    b.box(x, y - 0.03, z, 0.74, 0.17, 0.04, eau)
    for q in (-1, 1):
        b.box(x, y - 0.03 + q * 0.1, z, 0.76, 0.035, 0.085, s.stone)
        b.box(x, y - 0.03 + q * 0.12, z, 0.06, 0.05, r + 0.07, s.wood, top=0.7)
    m = s.part("tourne", (x, y - 0.03, z + r + 0.05), axe="z", v=-0.8)
    X = Matrix.Rotation(PI / 2, 4, "X")
    for q in (-0.05, 0.05):
        s.ring(m, r, 0.014, s.wood, 20, 5, M=Matrix.Translation((0, q, 0)) @ X)
    F.tube(m, [(0, -0.13, 0), (0, 0.13, 0)], [0.02, 0.02], s.metal, 7)
    for j in range(10):
        R = Matrix.Rotation(TAU * j / 10, 4, "Y")
        m.add([(-0.007, -0.05, 0), (0.007, -0.05, 0), (0.007, 0.05, 0), (-0.007, 0.05, 0), (-0.007, -0.055, r + 0.035), (0.007, -0.055, r + 0.035), (0.007, 0.055, r + 0.035), (-0.007, 0.055, r + 0.035)],
              [(0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7), (4, 5, 6, 7)] if j % 2 == 0 else [(4, 5, 6, 7)], s.wood, R)
        m.add([(-0.006, -0.055, r - 0.06), (0.006, -0.055, r - 0.06), (0.006, 0.055, r - 0.06), (-0.006, 0.055, r - 0.06), (-0.006, -0.055, r + 0.04), (0.006, -0.055, r + 0.04), (0.006, 0.055, r + 0.04), (-0.006, 0.055, r + 0.04)],
              [(0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7), (4, 5, 6, 7), (3, 2, 1, 0)], s.wood, R)


def m_plaines(s, v, x, y, z):                                       # moulin à vent, foin, sacs
    b, k = s.b, (1.0, 0.85, 0.75)[v]
    hay = F.organic("foin", 0xE2C060, 0xB8903A, "wave", 16, stretch=(1, 1, 2), bump=0.8, dark=0x7A5A20)
    sac = F.organic("toile", 0xDCCBA4, 0xB8A478, "noise", 22, bump=0.3)
    mx = x + 0.08
    b.lathe(mx, y, [(0.19 * k, z), (0.18 * k, z + 0.04), (0.12 * k, z + 0.6 * k)], 10, s.stone)
    b.lathe(mx, y, [(0.1 * k, z + 0.59 * k), (0.155 * k, z + 0.58 * k), (0.1 * k, z + 0.7 * k), (0.0, z + 0.82 * k)], 10, s.roof)
    s.door(place(mx, y - 0.176 * k, z + 0.0), 0.07 * k, 0.15 * k, 0.012)
    s.window(place(mx, y - 0.148 * k, z + 0.3 * k), 0.04 * k, 0.08 * k, 0.01)
    p = (mx, y - 0.19 * k, z + 0.58 * k)
    F.tube(b, [(mx, y, p[2]), (mx, p[1] + 0.01, p[2])], [0.022 * k, 0.018 * k], s.wood, 6)
    m = s.part("tourne", p, axe="z", v=1.0)
    m.lathe(0, 0, [(0, -0.025), (0.03 * k, 0), (0, 0.025)], 6, s.wood)
    toile = K.masonry("voilure", 0xEADFC4, 0xDCCFAE, 0xB8A880, size=(0.05, 0.05), gap=0.002, bump=0.2, grain=0.15)
    for j in range(4):
        R = Matrix.Rotation(PI / 2 * j + 0.3, 4, "Y") @ Matrix.Scale(k, 4)
        m.add([(-0.009, -0.009, 0), (0.009, -0.009, 0), (0.009, 0.009, 0), (-0.009, 0.009, 0), (-0.006, -0.006, 0.46), (0.006, -0.006, 0.46), (0.006, 0.006, 0.46), (-0.006, 0.006, 0.46)], [(0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7), (4, 5, 6, 7)], s.wood, R)
        m.add([(0.008, -0.004, 0.1), (0.11, 0.016, 0.1), (0.11, 0.016, 0.45), (0.008, -0.004, 0.45), (0.008, 0.0, 0.1), (0.11, 0.02, 0.1), (0.11, 0.02, 0.45), (0.008, 0.0, 0.45)], [(0, 1, 2, 3), (7, 6, 5, 4), (1, 5, 6, 2), (3, 2, 6, 7), (0, 4, 5, 1)], toile, R)
    for j in range(2 + v):
        px, py, pz = (x - 0.3 + (j % 2) * 0.17, y - 0.12, z + 0.075) if j < 2 else (x - 0.22, y - 0.12 + 0.02 * j, z + 0.2)
        F.tube(b, [(px - 0.075, py, pz), (px + 0.075, py, pz)], [0.078, 0.078], hay, 12)
        b.add([(px - 0.0755, py + 0.078 * math.cos(TAU * q / 12), pz + 0.078 * math.sin(TAU * q / 12)) for q in range(12)], [tuple(range(12))], hay)
    for j in range(3):
        F.blob(b, (x + 0.28 - 0.04 * (j % 2), y - 0.2 + j * 0.095, z + 0.05), (0.045, 0.045, 0.062), sac, 2, 0.12, 2, j)


def m_arides(s, v, x, y, z):                                        # four en coupole, miroir solaire, cristaux
    b = s.b
    brique = K.masonry("brique", 0xB8794A, 0x9C5F38, 0x5A3820, size=(0.07, 0.035), gap=0.005, bump=0.7)
    sable = F.organic("sable", 0xE2C88E, 0xC8A866, "noise", 24, bump=0.4)
    b.lathe(x - 0.12, y + 0.04, [(0.21, z), (0.21, z + 0.05), (0.19, z + 0.13), (0.14, z + 0.21), (0.06, z + 0.255), (0.05, z + 0.32), (0.06, z + 0.33), (0.03, z + 0.33)], 16, brique)
    M = place(x - 0.12, y - 0.172, z)
    b.frame(M, 0.11, 0.12, 0.025, 0.035, s.trim)
    s.lit.panel(M, 0.11, 0.12, 0.014, s.glow)
    F.tube(b, [(x + 0.2, y - 0.06, z), (x + 0.2, y - 0.06, z + 0.28)], [0.022, 0.014], s.metal, 7)
    b.lathe(x + 0.2, y - 0.06, [(0.06, z), (0.05, z + 0.02), (0.02, z + 0.03)], 10, s.metal)
    d = s.part("balance", (x + 0.2, y - 0.06, z + 0.3), axe="y", v=0.4, amp=0.7)
    miroir = K.masonry("miroir", 0xDDF2FF, 0xCBE6F6, 0x9AB8C8, size=(0.05, 0.05), gap=0.003, bump=0.1, grain=0.1)
    T = Matrix.Rotation(-0.9, 4, "X")
    n = 16
    rim = [(0.15 * math.cos(TAU * i / n), 0.15 * math.sin(TAU * i / n), 0.05) for i in range(n)]
    d.add([(0, 0, 0)] + [(p * 0.55, q * 0.55, 0.014) for p, q, _ in rim] + rim, [(0, i + 1, (i + 1) % n + 1) for i in range(n)] + [(i + 1, n + i + 1, n + (i + 1) % n + 1, (i + 1) % n + 1) for i in range(n)], miroir, Matrix.Rotation(0.9, 4, "X"))
    d.add([(0, 0, -0.012)] + [(p * 1.05, q * 1.05, 0.042) for p, q, _ in rim], [(0, (i + 1) % n + 1, i + 1) for i in range(n)], s.metal, Matrix.Rotation(0.9, 4, "X"))
    F.blob(b, (x - 0.32, y - 0.17, z), (0.13, 0.1, 0.075), sable, 2, 0.2, 2, 1, True)
    for j in range(3 + v):
        s.crystal(x - 0.36 + j * 0.05, y - 0.2 + (j % 2) * 0.06, z + 0.03, 0.12 + 0.02 * (j % 2), 0.022, lean=(0.02 * (j - 1), 0))


MACHINE = {"bois": m_bois, "minerai": m_minerai, "abysses": m_abysses, "eaux": m_eaux, "plaines": m_plaines, "arides": m_arides}
FAM = {"capitale": capitale, "porte": porte, "portail": portail, "mur": mur, "tour": tour, "obelisque": obelisque}
SIZE = {"capitale": 1024, "mur": 512, "obelisque": 512}
jobs = [(f"{f}_{r}_{v + 1}", f, r, v, None) for r in ("human", "demon", "angel", "nephilim") for f in FAM for v in range(3)]
jobs += [(f"usine_{r}_{g}_{v + 1}", "usine", r, v, g) for r in ("human", "demon", "angel", "nephilim") for g in MACHINE for v in range(3)]
pats = [a for a in F.ARGS if not a.startswith("--")] or ["*"]
i, n = next((map(int, a[7:].split("/")) for a in F.ARGS if a.startswith("--part=")), (0, 1))
jobs = [j for j in jobs if j[0] != "capitale_human_1" and any(fnmatch.fnmatch(j[0], p) for p in pats)][i::n]
for key, f, r, v, g in jobs:
    if "--manquants" in F.ARGS and os.path.exists(f"/out/{key}.glb"):
        continue
    s = Site(r)
    usine(s, v, g) if f == "usine" else FAM[f](s, v)
    s.finish(key, SIZE.get(f, 768))
