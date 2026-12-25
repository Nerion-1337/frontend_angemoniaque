"""Yggdrasil, l'arbre-monde (4 × 2 cases, ~12 cases de haut), chargé seulement quand il est en vue."""
import math
import random
import sys

sys.path.insert(0, "/in")
import forge as F
import kit3d as K
from kit3d import TAU
from mathutils import Vector

K.reset()
R = random.Random(11)
bark = F.organic("ecorce", 0x8A6846, 0x5A4128, "wave", 1.6, stretch=(2.2, 2.2, 0.35), bump=1.0, dist=0.12, dark=0x2A1C10)
leaf = F.organic("feuilles", 0x63B848, 0x2F7A2C, "cells", 4.2, bump=0.9, dist=0.08, detail=0.35, dark=0x123A14)
b, c = K.Mesh(), K.Mesh()
F.tube(b, [(0, 0, -0.2), (0, 0, 0.7), (0.1, 0.05, 2.4), (-0.1, 0, 4.4), (0.05, 0, 6.6)], [1.75, 1.15, 0.9, 0.78, 0.6], bark, 16, cap=False)
for i in range(11):                                                 # racines, larges à l'est et à l'ouest
    a = TAU * i / 11 + R.uniform(-0.15, 0.15)
    L = 1.5 + 1.1 * abs(math.cos(a))
    F.tube(b, [(0.75 * math.cos(a), 0.75 * math.sin(a), 0.9), (1.15 * math.cos(a), 1.0 * math.sin(a), 0.4), (L * 0.85 * math.cos(a + 0.1), L * 0.6 * math.sin(a + 0.1), 0.16), (L * math.cos(a + 0.2), L * 0.7 * math.sin(a + 0.2), -0.1)], [0.42, 0.34, 0.2, 0.06], bark, 8, cap=False)
masses = []
for i in range(9):                                                  # branches maîtresses et leurs masses de feuilles
    a = TAU * i / 9 + R.uniform(-0.2, 0.2)
    z, L = 4.6 + 0.25 * (i % 4) + R.uniform(0, 0.6), R.uniform(2.0, 2.9)
    e = Vector((L * math.cos(a), L * 0.8 * math.sin(a), z + R.uniform(1.5, 2.6)))
    F.tube(b, [(0, 0, z - 0.6), (0.45 * e.x, 0.45 * e.y, z + 0.4), e], [0.42, 0.26, 0.1], bark, 8, cap=False)
    masses.append((e, R.uniform(1.25, 1.6)))
masses += [(Vector((0, 0, 9.3)), 2.0), (Vector((0.9, 0.5, 8.4)), 1.7), (Vector((-1.0, -0.4, 8.5)), 1.75), (Vector((0.1, -0.9, 10.4)), 1.25)]
for i, (p, r) in enumerate(masses):
    F.blob(c, p, (r, r, r * 0.72), leaf, 3, 0.35, 2.4, i * 3.1)
    for _ in range(36):
        d = Vector((R.gauss(0, 1), R.gauss(0, 1), R.gauss(0.1, 0.8))).normalized()
        q, t = p + Vector((d.x, d.y, d.z * 0.72)) * r, (d + Vector((R.uniform(-1, 1), R.uniform(-1, 1), -0.3)) * 0.6).normalized()
        s = t.cross(Vector((0, 0, 1))).normalized() * 0.16
        c.add([q, q + t * 0.28 + s, q + t * 0.62 - Vector((0, 0, 0.12)), q + t * 0.28 - s], [(0, 1, 2), (0, 2, 3)], leaf)
for i in range(10):                                                 # lianes
    p, r = masses[i % 9]
    a = R.uniform(0, TAU)
    q = p + Vector((math.cos(a) * r * 0.6, math.sin(a) * r * 0.6, -r * 0.5))
    F.tube(c, [q, q + Vector((0.05, 0, -0.8)), q + Vector((0, 0.06, -R.uniform(1.3, 2.4)))], [0.035, 0.03, 0.015], leaf, 4)
F.bake_parts({"tronc": b, "feuilles": c}, 1024, samples=48, ao=0.7, ao_dist=0.8, step=9)
F.export("yggdrasil", 76)
for o in K.bpy.data.objects:
    o.location = (0, 0, 0)
if "--apercu" in F.ARGS:
    K.preview("yggdrasil", {"vue": (9, -20, 14)}, target=(0, 0, 5), size=(800, 900), samples=24)
