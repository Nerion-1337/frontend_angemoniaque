"""Végétation, rochers, plantes et cristaux du décor (un seul fichier, une seule texture). Le jeu les instancie et les TEINTE
(essence, roche, plante) : leurs matières sont donc claires et peu colorées, sauf tiges et troncs déjà teintés par le jeu aussi.
Noms attendus par front/src/three/nature.js."""
import math
import random
import sys

sys.path.insert(0, "/in")
import forge as F
import kit3d as K
from kit3d import TAU
from mathutils import Vector

K.reset()
R = random.Random(7)
leaf = F.organic("feuilles", 0xF4F4F0, 0xC4C8BC, "cells", 17, bump=0.8, dist=0.03, detail=0.25, dark=0x7C8474)
needle = F.organic("aiguilles", 0xF6F6F2, 0xC8CCC0, "noise", 30, stretch=(1, 1, 0.4), bump=0.7, dist=0.02, detail=0.3)
bark = F.organic("ecorce", 0xE8E4DE, 0xA8A098, "wave", 9, stretch=(3, 3, 0.35), bump=0.9, dist=0.03, dark=0x5C544C)
rock = F.organic("roche", 0xF4F2EE, 0xA8A49E, "noise", 7, bump=1.0, dist=0.06, contrast=1.6, detail=0.45)
blade = F.organic("herbe", 0xFFFFFF, 0xC8CCB8, "noise", 14, bump=0.1, detail=0.2)
stem = F.organic("tige", 0x5E8A3A, 0x3E6A28, "noise", 14, bump=0.1)
petal = F.organic("petale", 0xFFFFFF, 0xDCDCDC, "noise", 25, bump=0.2, detail=0.2)
gem = F.organic("cristal", 0xFFFFFF, 0xB0B4C0, "noise", 6, stretch=(1, 1, 0.3), bump=0.15, detail=0.4)
P = {}


def leafcard(b, p, d, w, L, mat, droop=0.35):
    """Feuille ou rameau : deux pans pliés le long de l'axe, pointe tombante."""
    d = Vector(d).normalized()
    s = d.cross(Vector((0, 0, 1)))
    s = (s if s.length > 0.05 else Vector((1, 0, 0))).normalized()
    p, up = Vector(p), s.cross(d).normalized()
    mid, tip = p + d * L * 0.5 + up * L * 0.06, p + d * L - Vector((0, 0, L * droop))
    b.add([p, mid + s * w / 2 - up * w * 0.25, tip, mid - s * w / 2 - up * w * 0.25, mid], [(0, 1, 4), (1, 2, 4), (2, 3, 4), (3, 0, 4)], mat)


# ── Pins : étages de rameaux tombants ───────────────────────────────────────
for v in range(2):
    t = P[f"pin{v}_tronc"] = K.Mesh()
    F.tube(t, [(0, 0, -0.05), (0.004, 0, 0.12), (0, 0.004, 0.6), (0, 0, 1.45)], [0.085, 0.052, 0.036, 0.008], bark, 6)
    for i in range(4):
        a = TAU * i / 4 + v
        F.tube(t, [(0, 0, 0.09), (0.09 * math.cos(a), 0.09 * math.sin(a), 0.0)], [0.04, 0.012], bark, 4, cap=False)
    c = P[f"pin{v}_feuilles"] = K.Mesh()
    n = 7
    for k in range(n):
        u = k / (n - 1)
        z, rad = 0.36 + u * 1.08, (0.42 - 0.33 * u) * (1.0 if v else 0.9)
        br = 11 - round(5 * u)
        c.lathe(0, 0, [(rad * 0.62, z - 0.04), (rad * 0.32, z + 0.1), (0.0, z + 0.26)], 7, needle, k)
        for i in range(br):
            a = TAU * (i + 0.5 * (k % 2)) / br + R.uniform(-0.12, 0.12)
            L = rad * R.uniform(0.88, 1.12)
            leafcard(c, (0.02 * math.cos(a), 0.02 * math.sin(a), z + 0.12), (math.cos(a), math.sin(a), -0.22), rad * 0.52, L, needle, 0.3)
    leafcard(c, (0, 0, 1.42), (0.05, 0, 1), 0.07, 0.22, needle, 0)

# ── Feuillus : masses de feuilles et rameaux qui dépassent ──────────────────
for v in range(2):
    t = P[f"feuillu{v}_tronc"] = K.Mesh()
    F.tube(t, [(0, 0, -0.05), (0.01, 0, 0.1), (0.03 * (1 - 2 * v), 0.01, 0.34), (0, 0, 0.62)], [0.105, 0.062, 0.048, 0.036], bark, 7)
    for i in range(5):
        a = TAU * i / 5 + v
        F.tube(t, [(0.02 * math.cos(a), 0.02 * math.sin(a), 0.1), (0.12 * math.cos(a), 0.12 * math.sin(a), -0.01)], [0.045, 0.012], bark, 4, cap=False)
    for i in range(3):
        a = TAU * i / 3 + 0.6
        F.tube(t, [(0, 0, 0.42), (0.13 * math.cos(a), 0.13 * math.sin(a), 0.6), (0.2 * math.cos(a), 0.2 * math.sin(a), 0.75)], [0.03, 0.02, 0.01], bark, 4, cap=False)
    c = P[f"feuillu{v}_feuilles"] = K.Mesh()
    masses = [((0, 0, 0.92), 0.3), ((0.2, 0.05, 0.76), 0.22), ((-0.17, 0.12, 0.78), 0.22), ((-0.03, -0.2, 0.75), 0.21)] if v == 0 else [((0.03, 0, 1.0), 0.25), ((0.17, -0.1, 0.8), 0.23), ((-0.17, -0.06, 0.82), 0.24), ((0.0, 0.19, 0.77), 0.22)]
    for i, (p, r) in enumerate(masses):
        F.blob(c, p, (r, r, r * 0.86), leaf, 2, 0.3, 2.6, i * 5 + v * 11)
        for j in range(34):
            d = Vector((R.gauss(0, 1), R.gauss(0, 1), R.gauss(0.2, 0.8))).normalized()
            side = Vector((R.uniform(-1, 1), R.uniform(-1, 1), R.uniform(-1, 0.4)))
            leafcard(c, Vector(p) + Vector((d.x, d.y, d.z * 0.86)) * r * 0.97, d * 0.75 + side * 0.8, 0.1, 0.15, leaf, 0.2)

# ── Arbre nu (essences mortes) ──────────────────────────────────────────────
t, c = P["nu_tronc"], P["nu_feuilles"] = K.Mesh(), K.Mesh()


def branch(p, d, L, r, depth):
    p, d = Vector(p), Vector(d).normalized()
    m = p + d * L * 0.5 + Vector((R.uniform(-1, 1), R.uniform(-1, 1), 0.4)) * L * 0.1
    e = p + d * L
    F.tube(t, [p, m, e], [r, r * 0.8, r * 0.5], bark, 5 if depth > 1 else 4, cap=False)
    if depth:
        for i in range(3 if depth > 1 else 2):
            a = TAU * i / 3 + R.uniform(-0.5, 0.5)
            branch(e if i else m, d * 0.8 + Vector((math.cos(a), math.sin(a), 0.35)) * 0.75, L * R.uniform(0.55, 0.72), r * 0.5, depth - 1)
    else:
        for _ in range(2):
            leafcard(c, e, (R.uniform(-1, 1), R.uniform(-1, 1), 0.1), 0.05, 0.09, leaf, 0.3)


branch((0, 0, -0.04), (0.06, 0, 1), 0.55, 0.075, 3)

# ── Herbe, plantes à récolter ───────────────────────────────────────────────
for v in range(2):
    g = P[f"herbe{v}"] = K.Mesh()
    for i in range(11):
        a, r = TAU * i / 11 + R.uniform(-0.3, 0.3), R.uniform(0.0, 0.07)
        x, y, h, lean = r * math.cos(a), r * math.sin(a), R.uniform(0.12, 0.26), R.uniform(0.03, 0.11)
        s = Vector((-math.sin(a), math.cos(a), 0)) * 0.011
        d = Vector((math.cos(a), math.sin(a), 0))
        q = Vector((x, y, -0.01))
        m = q + d * lean * 0.35 + Vector((0, 0, h * 0.6))
        g.add([q - s, q + s, m + s * 0.8, m - s * 0.8, q + d * lean + Vector((0, 0, h))], [(0, 1, 2, 3), (3, 2, 4)], blade)


def petals(b, c0, n, r, w, cup, mat, tilt=(0, 0, 1)):
    T = Vector(tilt).normalized()
    X = T.cross(Vector((0.3, 1, 0.1))).normalized()
    Y = T.cross(X)
    for i in range(n):
        a = TAU * i / n
        d, s = X * math.cos(a) + Y * math.sin(a), -X * math.sin(a) + Y * math.cos(a)
        c0 = Vector(c0)
        b.add([c0, c0 + d * r * 0.6 + s * w / 2 + T * cup * 0.5, c0 + d * r + T * cup, c0 + d * r * 0.6 - s * w / 2 + T * cup * 0.5], [(0, 1, 2), (0, 2, 3)], mat)


g, q = P["fleur0_tige"], P["fleur0_petale"] = K.Mesh(), K.Mesh()          # fleurs en boule (pissenlit…)
for x, y, h, s in ((0, 0, 0.21, 1.0), (0.08, 0.05, 0.15, 0.8), (-0.06, 0.075, 0.12, 0.7)):
    F.tube(g, [(x * 0.5, y * 0.5, -0.01), (x, y, h)], [0.008, 0.006], stem, 4, cap=False)
    petals(q, (x, y, h), 9, 0.062 * s, 0.034 * s, 0.012, petal, (x, y - 0.1, 1))
    petals(q, (x, y, h + 0.006), 7, 0.045 * s, 0.03 * s, 0.03 * s, petal, (x, y - 0.1, 1))
    F.blob(q, (x, y, h + 0.018), 0.02 * s, petal, 1, 0.0)
for i in range(6):
    a = TAU * i / 6
    leafcard(g, (0, 0, 0.005), (math.cos(a), math.sin(a), 0.35), 0.035, 0.12, stem, 0.25)

g, q = P["fleur1_tige"], P["fleur1_petale"] = K.Mesh(), K.Mesh()          # rosettes au ras du sol (trèfle, rose des sables)
for x, y, h, s in ((0, 0, 0.08, 1.0), (0.12, 0.03, 0.055, 0.75), (-0.05, 0.12, 0.05, 0.7), (-0.09, -0.08, 0.06, 0.8)):
    F.tube(g, [(x * 0.6, y * 0.6, -0.01), (x, y, h)], [0.007, 0.006], stem, 4, cap=False)
    petals(q, (x, y, h), 6, 0.075 * s, 0.062 * s, 0.012, petal)
    petals(q, (x, y, h + 0.012), 5, 0.04 * s, 0.034 * s, 0.022, petal)

g, q = P["nenuphar_tige"], P["nenuphar_petale"] = K.Mesh(), K.Mesh()      # sur l'eau
for x, y, r, a0 in ((0, 0, 0.17, 0.3), (0.2, 0.1, 0.1, 2.0), (-0.12, 0.19, 0.085, 4.0)):
    n = 14
    q.add([(x, y, 0.004)] + [(x + r * math.cos(a0 + 0.22 + (TAU - 0.44) * i / n), y + r * math.sin(a0 + 0.22 + (TAU - 0.44) * i / n), 0.013) for i in range(n + 1)],
          [(0, i + 1, i + 2) for i in range(n)], petal)
lotus = F.organic("lotus", 0xFFF2F6, 0xF0B8D0, "noise", 12, bump=0.1)
petals(g, (0.02, 0.02, 0.015), 8, 0.07, 0.036, 0.03, lotus)
petals(g, (0.02, 0.02, 0.02), 6, 0.045, 0.03, 0.05, lotus)

g, q = P["fleur2_tige"], P["fleur2_petale"] = K.Mesh(), K.Mesh()          # épis (lavande, chardon)
for i in range(6):
    a = TAU * i / 6 + 0.2
    r, h = (0.0, 0.3) if i == 0 else (0.085, R.uniform(0.2, 0.27))
    x, y = r * math.cos(a), r * math.sin(a)
    F.tube(g, [(x * 0.3, y * 0.3, -0.01), (x, y, h * 0.6)], [0.007, 0.005], stem, 4, cap=False)
    for k in range(4):
        z = h * (0.5 + 0.14 * k)
        q.lathe(x * (1 + k * 0.05), y * (1 + k * 0.05), [(0.0, z - 0.012), (0.021 - 0.003 * k, z + 0.008), (0.0, z + 0.042)], 5, petal, k)
for i in range(7):
    a = TAU * i / 7
    leafcard(g, (0, 0, 0.0), (math.cos(a), math.sin(a), 0.7), 0.026, 0.13, stem, 0.2)

# ── Rochers, aiguilles, cristaux ────────────────────────────────────────────
for v in range(2):
    b = P[f"rocher{v}"] = K.Mesh()
    F.blob(b, (0, 0, 0.02), (0.31, 0.26, 0.22), rock, 2, 0.55, 1.5, 3 + v * 9, True)
    F.blob(b, (0.25 - v * 0.42, 0.13, -0.04), (0.14, 0.12, 0.11), rock, 1, 0.5, 1.7, 20 + v, True)
    F.blob(b, (-0.1, -0.24, -0.05), 0.08, rock, 1, 0.5, 1.7, 30 + v, True)
b = P["aiguille"] = K.Mesh()
for x, y, r, h, s in ((0, 0, 0.21, 1.0, 1), (0.17, 0.06, 0.13, 0.62, 5), (-0.13, 0.12, 0.12, 0.48, 8), (-0.05, -0.17, 0.11, 0.36, 3)):
    from mathutils import noise as N
    v, f, seg, rows = [], [], 7, 7
    for k in range(rows):
        u = k / (rows - 1)
        for i in range(seg):
            a = TAU * i / seg + u * 0.5
            rr = r * (1 - u) ** 0.85 * (1 + 0.45 * N.noise(Vector((math.cos(a) * 1.4 + s, math.sin(a) * 1.4, u * 3)))) + 0.006
            v.append((x * (1 + 0.5 * u) + rr * math.cos(a), y * (1 + 0.5 * u) + rr * math.sin(a), h * u - 0.05))
    for k in range(rows - 1):
        f += [(k * seg + i, k * seg + (i + 1) % seg, (k + 1) * seg + (i + 1) % seg, (k + 1) * seg + i) for i in range(seg)]
    f.append(tuple(range((rows - 1) * seg, rows * seg)))
    b.add(v, f, rock)
b, base = P["cristal"], P["cristal_socle"] = K.Mesh(), K.Mesh()
F.blob(base, (0, 0, -0.02), (0.2, 0.17, 0.085), rock, 2, 0.5, 2.0, 4, True)
for x, y, h, r, lx, ly in ((0, 0, 0.36, 0.05, 0.02, 0), (0.09, 0.02, 0.24, 0.038, 0.09, 0.0), (-0.08, 0.05, 0.27, 0.04, -0.09, 0.03), (0.01, -0.09, 0.2, 0.035, 0.0, -0.09), (0.05, 0.1, 0.16, 0.028, 0.05, 0.08), (-0.1, -0.05, 0.14, 0.026, -0.09, -0.05)):
    seg = 6
    v = [(x + lx * u + r * k * math.cos(TAU * i / seg), y + ly * u + r * k * math.sin(TAU * i / seg), h * u) for u, k in ((0.0, 0.75), (0.7, 1.0)) for i in range(seg)] + [(x + lx, y + ly, h)]
    b.add(v, [(i, (i + 1) % seg, seg + (i + 1) % seg, seg + i) for i in range(seg)] + [(seg + i, seg + (i + 1) % seg, 2 * seg) for i in range(seg)], gem)

for nom, b in P.items():
    print("PIECE", nom, sum(len(f) - 2 for f in b.f))
objs = F.bake_parts(P, 1024 if "--rapide" not in F.ARGS else 512, samples=48, ao=0.55, ao_dist=0.18)
F.export("nature", 78)
for i, (nom, o) in enumerate(objs.items()):
    o.location = ((i % 8) * 0.95 - 3.3, (i // 8) * -1.5 + 1.8, 0)
if "--apercu" in F.ARGS:
    K.preview("nature", {"vue": (0, -9.5, 6.5)}, target=(0, -0.4, 0.3), size=(1500, 1000), samples=24)
