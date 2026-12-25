"""Citadelle des Hommes (design `capitale_human_1` du jeu) : donjon, quatre tours, courtines et châtelet.

    Modèle validé par l’humain (2026-12-25) : ne pas le modifier sans demande.
Même emprise que la version en code (~2 cases, hauteur ~2,7). `drapeau*` et `flamme*` restent des objets séparés : le jeu les anime.
"""
import math
import sys

import bpy
sys.path.insert(0, "/in")
import forge
import kit3d as K
from kit3d import TAU, place

FAST = "--rapide" in sys.argv
K.reset()
stone = K.masonry("pierre", 0xB3AB9B, 0x958D7F, 0x625B52, stain=(0x5B6040, 0.22))
dark = K.masonry("pierre_sombre", 0x918979, 0x7A7366, 0x524C44, size=(0.17, 0.08), stain=(0x4C5238, 0.2))
trim = K.masonry("pierre_taille", 0xC2B8A3, 0xAEA490, 0x8A8172, size=(0.3, 0.3), gap=0.003, bump=0.25, grain=0.2)
slate = K.masonry("ardoise", 0x4A5872, 0x36425A, 0x1C2230, size=(0.075, 0.055), gap=0.005, bump=0.9, bevel=0.004)
wood = K.masonry("bois", 0x6E4A2A, 0x573820, 0x2A1A0E, size=(0.6, 0.045), gap=0.004, bump=0.6)
pave = K.masonry("paves", 0x8E8674, 0x776F60, 0x4E483E, size=(0.1, 0.1))
iron = K.masonry("fer", 0x3A3D42, 0x33363B, 0x222428, size=(1, 1), bump=0.1)
gold = K.masonry("dore", 0xD9A93F, 0xC99A34, 0x9A7424, size=(1, 1), bump=0.1, grain=0.15)
hole = K.masonry("ombre", 0x14110F, 0x100E0C, 0x0C0A09, size=(1, 1), bump=0.0)
b = K.Mesh()

R0 = 0.85          # axe des courtines et des tours
b.box(0, 0, 0, 2.02, 2.02, 0.07, dark, top=0.98)
b.box(0, 0, 0.07, 1.6, 1.6, 0.012, pave)


def merlons_line(x0, y0, x1, y1, z, n, s=0.1, mat=stone):
    yaw = math.atan2(y1 - y0, x1 - x0)
    for i in range(n):
        u = (i + 0.5) / n
        x, y = x0 + (x1 - x0) * u, y0 + (y1 - y0) * u
        b.box(x, y, z, s, 0.05, 0.085, mat, yaw)
        b.box(x, y, z + 0.085, s + 0.018, 0.068, 0.018, trim, yaw, top=0.8)


def window(M, w, h, glow, t=0.022):
    b.frame(M, w, h, t, 0.025, trim)
    glow.panel(M, w, h, 0.004, light)
    b.add([(-w / 2 - t * 1.6, -0.022, 0), (w / 2 + t * 1.6, -0.022, 0), (w / 2 + t * 1.6, 0, 0), (-w / 2 - t * 1.6, 0, 0),
           (-w / 2 - t * 1.6, -0.022, 0.04), (w / 2 + t * 1.6, -0.022, 0.04), (w / 2 + t * 1.6, 0, 0.04), (-w / 2 - t * 1.6, 0, 0.04)],
          [(4, 5, 6, 7), (0, 1, 5, 4), (3, 7, 6, 2), (0, 4, 7, 3), (1, 2, 6, 5)], trim, M)      # appui
    for x, y0, y1, hw in ((0, 0, h, 0.006),):                                                # meneau
        b.add([(x - hw, y0, 0.008), (x + hw, y0, 0.008), (x + hw, y1, 0.008), (x - hw, y1, 0.008)], [(0, 1, 2, 3)], iron, M)


light = K.flat("lumiere", 0xFFC766, 0.6, emit=2.2)
lit = K.Mesh()

# ── Courtines (avant : interrompue par le châtelet) ─────────────────────────
H = 0.62
for yaw, spans in ((0, ((-0.66, -0.26), (0.26, 0.66))), (math.pi / 2, ((-0.66, 0.66),)), (math.pi, ((-0.66, 0.66),)), (-math.pi / 2, ((-0.66, 0.66),))):
    c, s = math.cos(yaw), math.sin(yaw)

    def P(x, y):
        return x * c - y * s, x * s + y * c
    for a, e in spans:
        x, y = P((a + e) / 2, -R0)
        w = e - a
        b.box(x, y, 0.05, w, 0.2, 0.1, dark, yaw, top=1)          # soubassement
        b.box(x, y, 0.15, w, 0.16, H - 0.15, stone, yaw)
        x, y = P((a + e) / 2, -R0 - 0.012)
        b.box(x, y, H, w, 0.2, 0.03, trim, yaw, bottom=True)      # chemin de ronde en encorbellement
        n = max(2, round(w / 0.19))
        merlons_line(*P(a, -R0 - 0.085), *P(e, -R0 - 0.085), H + 0.03, n)
        for i in range(round(w / 0.44) + 1 if w > 1 else 0):      # contreforts
            u = a + 0.22 + i * 0.44
            if u < e:
                b.box(*P(u, -R0 - 0.1), 0.05, 0.09, 0.09, 0.45, dark, yaw, top=0.55)
        for i in range(round(w / 0.44) if w > 1 else 1):          # archères
            u = (a + e) / 2 if w < 1 else a + 0.44 + i * 0.44
            b.panel(place(*P(u, -R0 - 0.0805), 0.33, yaw), 0.022, 0.13, 0.001, hole)

# ── Tours d'angle ───────────────────────────────────────────────────────────
SEG = 20
for sx in (-1, 1):
    for sy in (-1, 1):
        x, y = sx * R0, sy * R0
        b.lathe(x, y, [(0.31, 0.0), (0.3, 0.1), (0.265, 0.16), (0.235, 0.98)], SEG, stone)
        b.lathe(x, y, [(0.238, 0.6), (0.255, 0.61), (0.255, 0.64), (0.236, 0.65)], SEG, trim)
        for i in range(14):                                       # corbeaux
            a = TAU * i / 14
            b.box(x + 0.25 * math.cos(a), y + 0.25 * math.sin(a), 0.92, 0.035, 0.075, 0.08, trim, a + math.pi / 2, bottom=True)
        b.lathe(x, y, [(0.225, 1.0), (0.292, 1.0), (0.292, 1.09), (0.24, 1.09), (0.24, 1.05), (0.0, 1.05)], SEG, stone)
        for i in range(10):
            a = TAU * (i + 0.5) / 10
            b.box(x + 0.266 * math.cos(a), y + 0.266 * math.sin(a), 1.09, 0.09, 0.05, 0.08, stone, a + math.pi / 2)
            b.box(x + 0.266 * math.cos(a), y + 0.266 * math.sin(a), 1.17, 0.105, 0.064, 0.016, trim, a + math.pi / 2, top=0.8)
        b.lathe(x, y, [(0.185, 1.05), (0.185, 1.28)], SEG, stone)
        b.lathe(x, y, [(0.17, 1.27), (0.245, 1.25), (0.235, 1.275), (0.17, 1.4), (0.105, 1.58), (0.045, 1.76), (0.0, 1.9)], SEG, slate)
        b.lathe(x, y, [(0.014, 1.84), (0.012, 1.92), (0.03, 1.94), (0.03, 1.965), (0.0, 2.02)], 8, gold)
        for i in range(4):
            a = math.pi / 4 + i * math.pi / 2
            lit.panel(place(x + 0.1845 * math.sin(a), y - 0.1845 * math.cos(a), 1.12, a), 0.05, 0.1, 0.002, light)
        for a, z in ((math.atan2(sx, -sy), 0.36), (math.atan2(sx, -sy) - 0.7, 0.72), (math.atan2(sx, -sy) + 0.7, 0.72)):
            r = 0.265 - (z + 0.05 - 0.16) * 0.0366
            b.panel(place(x + r * math.sin(a), y - r * math.cos(a), z, a), 0.024, 0.13, 0.003, hole)

# ── Châtelet d'entrée ───────────────────────────────────────────────────────
b.box(0, -0.89, 0.05, 0.56, 0.36, 0.77, stone)
b.box(0, -0.89, 0.82, 0.64, 0.44, 0.035, trim, bottom=True)
for y in (-1.085, -0.695):
    merlons_line(-0.31, y, 0.31, y, 0.855, 4, 0.09)
for x in (-0.295, 0.295):
    merlons_line(x, -1.03, x, -0.75, 0.855, 2, 0.08)
G = place(0, -1.07, 0.07)
b.frame(G, 0.29, 0.44, 0.05, 0.035, trim)
b.panel(G, 0.29, 0.44, 0.003, hole)
for i in range(-2, 3):                                            # herse
    x = i * 0.052
    top = 0.44 - 0.145 + math.sqrt(max(0, 0.145 ** 2 - x * x))
    b.add([(x - 0.007, 0.13, 0.012), (x + 0.007, 0.13, 0.012), (x + 0.007, top, 0.012), (x - 0.007, top, 0.012), (x, 0.1, 0.012)], [(4, 1, 2, 3, 0)], iron, G)
for h in (0.18, 0.25, 0.32):
    b.add([(-0.14, h, 0.014), (0.14, h, 0.014), (0.14, h + 0.012, 0.014), (-0.14, h + 0.012, 0.014)], [(0, 1, 2, 3)], iron, G)
for s in (-1, 1):                                                 # vantaux ouverts, tourelles, lanternes
    b.box(s * 0.215, -1.125, 0.07, 0.15, 0.022, 0.3, wood, s * -1.05)
    b.lathe(s * 0.29, -1.05, [(0.115, 0.0), (0.105, 0.08), (0.095, 0.14), (0.09, 0.93)], 14, stone)
    b.lathe(s * 0.29, -1.05, [(0.09, 0.9), (0.118, 0.94), (0.118, 0.99), (0.0, 0.99)], 14, trim)
    b.lathe(s * 0.29, -1.05, [(0.08, 1.0), (0.135, 0.985), (0.125, 1.005), (0.075, 1.12), (0.03, 1.26), (0.0, 1.36)], 14, slate)
    b.lathe(s * 0.29, -1.05, [(0.01, 1.31), (0.02, 1.36), (0.0, 1.41)], 8, gold)
    b.panel(place(s * 0.29, -1.05 - 0.0925, 0.62, 0), 0.022, 0.12, 0.003, hole)
    b.box(s * 0.215, -1.115, 0.4, 0.03, 0.05, 0.012, iron, bottom=True)
    lit.box(s * 0.215, -1.13, 0.412, 0.03, 0.03, 0.045, light)
    b.lathe(s * 0.215, -1.13, [(0.026, 0.457), (0.0, 0.485)], 6, iron)
b.box(0, -1.16, 0, 0.5, 0.2, 0.035, trim)
b.box(0, -1.14, 0.035, 0.42, 0.14, 0.035, trim)

# ── Donjon ──────────────────────────────────────────────────────────────────
b.box(0, 0.04, 0.07, 1.14, 1.14, 0.16, dark, top=0.94)
b.box(0, 0.04, 0.23, 1.02, 1.02, 1.27, stone, top=0.97)
for sx in (-1, 1):
    for sy in (-1, 1):                                            # chaînes d'angle : gros blocs alternés
        for i in range(11):
            z = 0.235 + i * 0.112
            r = 0.51 * (1 - 0.03 * (z - 0.23) / 1.27)
            lx, ly = (0.17, 0.1) if i % 2 else (0.1, 0.17)
            b.box(sx * (r - lx / 2 + 0.012), 0.04 + sy * (r - ly / 2 + 0.012), z, lx, ly, 0.1, trim)
b.box(0, 0.04, 0.86, 1.045, 1.045, 0.035, trim, bottom=True)
for k in range(4):                                                # corbeaux et mâchicoulis
    a = k * math.pi / 2
    for i in range(8):
        u = -0.455 + i * 0.13
        x, y = u * math.cos(a) + 0.525 * math.sin(a), u * math.sin(a) - 0.525 * math.cos(a)
        b.box(x, 0.04 + y, 1.4, 0.05, 0.09, 0.1, trim, a, bottom=True)
b.box(0, 0.04, 1.5, 1.17, 1.17, 0.1, stone, bottom=True)
b.box(0, 0.04, 1.6, 1.19, 1.19, 0.022, trim, bottom=True)
for k in range(4):
    c, s = math.cos(k * math.pi / 2), math.sin(k * math.pi / 2)
    e = 0.56
    merlons_line(-e * c + e * s, 0.04 - e * s - e * c, e * c + e * s, 0.04 + e * s - e * c, 1.622, 6, 0.105)
b.box(0, 0.04, 1.6, 0.86, 0.86, 0.2, stone)
b.pyramid(0, 0.04, [(0.4, 1.8), (0.485, 1.775), (0.475, 1.8), (0.36, 1.95), (0.23, 2.18), (0.115, 2.44), (0.055, 2.6)], slate)
b.pyramid(0, 0.04, [(0.05, 2.58), (0.075, 2.6), (0.075, 2.63), (0.0, 2.72)], gold)
for k in range(4):                                                # lucarnes
    a = k * math.pi / 2
    s, c = math.sin(a), math.cos(a)
    b.box(0.31 * s, 0.04 - 0.31 * c, 1.84, 0.15, 0.22, 0.13, trim, a)
    M = place(0.31 * s, 0.04 - 0.31 * c, 1.97, a)
    b.add([(-0.1, -0.015, 0.14), (0.1, -0.015, 0.14), (0, 0.1, 0.14), (-0.1, -0.015, -0.16), (0.1, -0.015, -0.16), (0, 0.1, -0.16)],
          [(0, 3, 5, 2), (1, 2, 5, 4), (0, 2, 1)], slate, M)
    lit.panel(place(0.42 * s, 0.04 - 0.42 * c, 1.855, a), 0.07, 0.1, 0.002, light)
b.box(0.27, 0.3, 1.8, 0.11, 0.11, 0.55, dark)                     # cheminée
b.box(0.27, 0.3, 2.35, 0.14, 0.14, 0.035, trim, bottom=True)
for k in range(4):                                                # fenêtres
    a = k * math.pi / 2

    def F(u, z, d):
        return place(u * math.cos(a) + d * math.sin(a), 0.04 + u * math.sin(a) - d * math.cos(a), z, a)
    for u in (-0.26, 0.26):
        window(F(u, 1.02, 0.501), 0.1, 0.24, lit)
    window(F(0, 1.0, 0.5015), 0.13, 0.32, lit)
    if k:
        for u in (-0.2, 0.2):
            window(F(u, 0.55, 0.506), 0.075, 0.17, lit)
b.box(0, -0.52, 0.07, 0.34, 0.12, 0.05, trim)                     # perron et porte du donjon
D = place(0, 0.04 - 0.509, 0.12)
b.frame(D, 0.2, 0.34, 0.035, 0.03, trim)
b.panel(D, 0.2, 0.34, 0.004, wood)

body = b.build("citadelle")
K.bake(body, 512 if FAST else 1024, samples=8 if FAST else 64)
lit.build("lumieres")

# ── Pièces animées par le jeu ───────────────────────────────────────────────
cloth = K.flat("tissu", 0x2B4F86, 0.85, double=True)
pole = K.Mesh()
for i, (x, y, z, h) in enumerate(((0.47, -0.43, 1.622, 0.75), (-0.47, -0.43, 1.622, 0.75))):
    pole.lathe(x, y, [(0.011, z), (0.009, z + h), (0.0, z + h + 0.02)], 6, bpy.data.materials.get("hampe") or K.flat("hampe", 0x5A3A22))
    f = K.Mesh()                                                  # origine sur la hampe : rotation simple dans le jeu
    n = 6
    v = [(0.32 * j / n, 0.018 * math.sin(j * 1.3), z0) for z0 in (-0.1, 0.1) for j in range(n + 1)]
    v[n] = (0.25, v[n][1], -0.1)
    v[2 * n + 1] = (0.25, v[2 * n + 1][1], 0.1)
    f.add(v, [(j, j + 1, n + 2 + j, n + 1 + j) for j in range(n)], cloth)
    o = f.build(f"drapeau{i}")
    o.location = (x, y, z + h - 0.12)
for i, s in enumerate((-1, 1)):                                   # étendards du châtelet
    M = place(s * 0.125, -1.072, 0.585)
    pole.add([(-0.036, 0.215, 0.012), (0.036, 0.215, 0.012), (0.036, 0.04, 0.012), (0, 0, 0.012), (-0.036, 0.04, 0.012)], [(0, 4, 3, 2, 1)], cloth, M)
pole.build("hampes")
forge.export("capitale_human_1", 80)
