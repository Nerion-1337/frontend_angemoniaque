"""Architecture des cinq races : matières et éléments (tours, toits, créneaux, baies, portes) assemblés par structures.py.

Hommes : pierre et ardoise (style de la Citadelle, modèle de référence). Démons : basalte, os, lave. Anges : marbre blanc, colonnes, or.
Néphilims : pierre mauve, toits violets, cristaux en lévitation.
Spectres : ardoise funéraire, stèles et grilles de fer, flammes d'âmes. Repère kit3d : façade vers -Y, pieds à z = 0."""
import math

import forge as F
import kit3d as K
from kit3d import TAU, place
from mathutils import Vector

GLOW = {"human": 0xFFC766, "demon": 0xFF5A1F, "angel": 0xFFE9A8, "nephilim": 0xB066FF, "spectre": 0x4FF0C8}
FLAG = {"human": 0x2B4F86, "demon": 0x7A1A14, "angel": 0xD9B45A, "nephilim": 0x6E1830, "spectre": 0x2E4A50}


class Mesh(K.Mesh):
    ogive = False

    def arch(self, w, h, n=8):
        if not self.ogive:
            return K.Mesh.arch(w, h, n)
        r, m = min(0.95 * w, 0.55 * h), n // 2
        half = [(-w / 2 * (1 - t ** 1.7), h - r + r * t ** 0.8) for t in (i / m for i in range(m + 1))]
        return [(-w / 2, 0)] + half + [(-x, y) for x, y in half[-2::-1]] + [(w / 2, 0)]


class Site:
    """Un chantier : corps cuit (`b`), lumières (`lit`), étoffes, pièces animées cuites (`parts`) ou non (`free`)."""

    def __init__(self, race):
        K.reset()
        self.race, r = race, race
        self.b, self.lit, self.cloth = Mesh(), Mesh(), Mesh()
        for m in (self.b, self.lit, self.cloth):
            m.ogive = r in ("demon", "nephilim", "spectre")
        self.parts, self.free, self.n = {}, {}, 0
        ma = K.masonry
        if r == "human":
            self.stone = ma("pierre", 0xB3AB9B, 0x958D7F, 0x625B52, stain=(0x5B6040, 0.2))
            self.dark = ma("sombre", 0x918979, 0x7A7366, 0x524C44, size=(0.17, 0.08), stain=(0x4C5238, 0.16))
            self.trim = ma("taille", 0xC2B8A3, 0xAEA490, 0x8A8172, size=(0.3, 0.3), gap=0.003, bump=0.25, grain=0.2)
            self.roof = ma("ardoise", 0x4A5872, 0x36425A, 0x1C2230, size=(0.075, 0.055), gap=0.005, bump=0.9, bevel=0.004)
            self.metal = ma("fer", 0x4A4E55, 0x3E4248, 0x222428, size=(1, 1), bump=0.1)
        elif r == "demon":
            self.stone = ma("basalte", 0x5E3A3C, 0x43262A, 0x1C0C0E, size=(0.15, 0.09), gap=0.008, bump=0.9, stain=(0x1A0C0C, 0.25), grain=0.5)
            self.dark = ma("obsidienne", 0x33191E, 0x241014, 0x120608, size=(0.22, 0.14), gap=0.006, bump=0.8, grain=0.5)
            self.trim = F.organic("os", 0xDCCFB2, 0xA8946E, "noise", 9, bump=0.5, dark=0x4A3A24)
            self.roof = ma("ecailles", 0x3A1E24, 0x2A1218, 0x0C0406, size=(0.09, 0.075), gap=0.007, bump=1.0, bevel=0.004)
            self.metal = ma("fer_noir", 0x4A3A3A, 0x382A2A, 0x1C1212, size=(1, 1), bump=0.3)
        elif r == "angel":
            self.stone = ma("marbre", 0xE2DCCE, 0xD3CCBC, 0xA89F8A, size=(0.26, 0.13), gap=0.003, bump=0.25, grain=0.1, stain=(0xC8C0A8, 0.08))
            self.dark = ma("marbre_gris", 0xC4BCAA, 0xB4AB98, 0x8A806C, size=(0.32, 0.12), gap=0.003, bump=0.25, grain=0.14)
            self.trim = ma("or", 0xE6BC52, 0xD8A93E, 0xA87C28, size=(1, 1), bump=0.12, grain=0.18)
            self.roof = ma("tuiles_or", 0xE8C05A, 0xD2A038, 0x8E6820, size=(0.1, 0.07), gap=0.004, bump=0.7, bevel=0.004, grain=0.2)
            self.metal = self.trim
        elif r == "spectre":
            self.stone = ma("tombale", 0x76838E, 0x5C6873, 0x2A3138, size=(0.17, 0.09), gap=0.006, bump=0.8, stain=(0x35524A, 0.24), grain=0.45)
            self.dark = ma("caveau", 0x35404A, 0x28313A, 0x10151A, size=(0.22, 0.12), gap=0.006, bump=0.8, stain=(0x1E3A34, 0.2), grain=0.45)
            self.trim = F.organic("ossement", 0xCBD0C2, 0x949C8E, "noise", 11, bump=0.5, dark=0x3A4238)
            self.roof = ma("ardoise_noire", 0x2C3A44, 0x202B34, 0x0A0E12, size=(0.08, 0.06), gap=0.006, bump=1.0, bevel=0.004, grain=0.4)
            self.metal = ma("fer_rouille", 0x4C4A46, 0x3A3632, 0x1A1816, size=(1, 1), bump=0.35, stain=(0x5A3A26, 0.2))
        else:
            self.stone = ma("pierre_mauve", 0xCDBFC8, 0xB3A2B2, 0x7A6A80, size=(0.15, 0.08), gap=0.005, bump=0.5, stain=(0x5A4868, 0.2))
            self.dark = ma("pierre_nuit", 0x443650, 0x33273E, 0x1A1222, size=(0.19, 0.1), gap=0.005, bump=0.6)
            self.trim = ma("pourpre", 0x8A2440, 0x741A34, 0x3E0A1A, size=(0.4, 0.4), gap=0.003, bump=0.25, grain=0.25)
            self.roof = ma("ardoise_violette", 0x5C3E78, 0x472C60, 0x1E1030, size=(0.08, 0.06), gap=0.005, bump=0.9, bevel=0.004)
            self.metal = ma("argent", 0xA890C8, 0x8E78AE, 0x584870, size=(1, 1), bump=0.12)
        self.wood = ma("bois", 0x7A5230, 0x5E3E22, 0x2A1A0E, size=(0.6, 0.045), gap=0.004, bump=0.6)
        self.gold = self.metal if r in ("nephilim", "spectre") else ma("dore", 0xD9A93F, 0xC99A34, 0x9A7424, size=(1, 1), bump=0.1, grain=0.15) if r != "demon" else self.trim
        self.hole = ma("ombre", 0x14110F, 0x100E0C, 0x0C0A09, size=(1, 1), bump=0.0)
        self.glow = K.flat("lumiere", GLOW[r], 0.6, emit=2.0 if r == "human" else 1.4 if r == "angel" else 0.9)
        self.stuff = K.flat("tissu", FLAG[r], 0.85, double=True)

    def name(self, base):
        self.n += 1
        return f"{base}_{self.n}"

    def part(self, base, pivot, **props):
        """Pièce animée cuite avec le corps, construite autour de son pivot."""
        m = Mesh()
        self.parts[self.name(base)] = (m, pivot, props)
        return m

    def light(self, base, pivot, **props):
        """Pièce animée lumineuse ou en étoffe (matière simple, non cuite)."""
        m = Mesh()
        self.free[self.name(base)] = (m, pivot, props)
        return m

    # ── éléments ────────────────────────────────────────────────────────────
    def crystal(self, x, y, z, h, r=None, mesh=None, lean=(0, 0)):
        r = r or h * 0.28
        v = [(x + r * k * math.cos(TAU * i / 5) + lean[0] * u, y + r * k * math.sin(TAU * i / 5) + lean[1] * u, z + h * u) for u, k in ((0.0, 0.35), (0.35, 1.0)) for i in range(5)] + [(x + lean[0], y + lean[1], z + h)]
        (mesh or self.lit).add(v, [(i, (i + 1) % 5, 5 + (i + 1) % 5, 5 + i) for i in range(5)] + [(5 + i, 5 + (i + 1) % 5, 10) for i in range(5)] + [(4, 3, 2, 1, 0)], self.glow)

    def stele(self, x, y, z, yaw, h=0.13, w=0.085):
        """Pierre tombale arrondie, en merlon."""
        M = place(x, y, z, yaw)
        P = K.Mesh.arch(w, h, 6)
        n = len(P)
        self.b.add([(u, v, e) for e in (0.024, -0.024) for u, v in P], [tuple(range(n)), tuple(range(2 * n - 1, n - 1, -1))] + [(i, n + i, n + i + 1, i + 1) for i in range(n - 1)], self.stone, M)

    def pike(self, x, y, z, h=0.19):
        """Barreau de grille à fer de lance."""
        self.b.lathe(x, y, [(0.008, z), (0.008, z + h * 0.62), (0.022, z + h * 0.7), (0.0, z + h)], 5, self.metal)

    def wisp(self, x, y, z, s=1.0, base="flotte", **props):
        """Âme : flamme froide qui flotte."""
        m = self.light(base, (x, y, z), **(props or dict(amp=0.05 * s, v=0.7)))
        m.lathe(0, 0, [(0.0, -0.06 * s), (0.055 * s, -0.01 * s), (0.06 * s, 0.03 * s), (0.034 * s, 0.1 * s), (0.012 * s, 0.17 * s), (0.0, 0.24 * s)], 8, self.glow)

    def horn(self, p, out, L, r, up=0.9):
        """Corne ou croc d'os courbé vers le haut."""
        p, o = Vector(p), Vector((out[0], out[1], 0))
        F.tube(self.b, [p, p + o * L * 0.38 + Vector((0, 0, L * 0.22 * up)), p + o * L * 0.5 + Vector((0, 0, L * 0.6 * up)), p + o * L * 0.36 + Vector((0, 0, L * up))], [r, r * 0.8, r * 0.48, 0.003], self.trim, 6, cap=False)

    def crenels(self, x0, y0, x1, y1, z):
        """Couronnement d'un bord droit."""
        b, L, yaw = self.b, math.hypot(x1 - x0, y1 - y0), math.atan2(y1 - y0, x1 - x0)
        n = max(2, round(L / (0.17 if self.race != "angel" else 0.075)))
        cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
        P = [(x0 + (x1 - x0) * (i + 0.5) / n, y0 + (y1 - y0) * (i + 0.5) / n) for i in range(n)]
        if self.race == "human":
            for x, y in P:
                b.box(x, y, z, 0.095, 0.05, 0.08, self.stone, yaw)
                b.box(x, y, z + 0.08, 0.112, 0.068, 0.018, self.trim, yaw, top=0.8)
        elif self.race == "demon":
            b.box(cx, cy, z, L, 0.05, 0.03, self.dark, yaw)
            for i, (x, y) in enumerate(P):
                h = 0.17 if i % 2 else 0.11
                b.lathe(x, y, [(0.03, z + 0.02), (0.022, z + 0.02 + h * 0.45), (0.0, z + 0.02 + h)], 5, self.trim, i)
        elif self.race == "angel":
            b.box(cx, cy, z, L, 0.05, 0.016, self.stone, yaw)
            for x, y in P:
                b.lathe(x, y, [(0.011, z + 0.016), (0.019, z + 0.034), (0.009, z + 0.055), (0.013, z + 0.075)], 6, self.stone)
            b.box(cx, cy, z + 0.075, L, 0.05, 0.02, self.trim, yaw, bottom=True)
        elif self.race == "spectre":                                # stèles et grille de cimetière
            for i, (x, y) in enumerate(P):
                self.pike(x, y, z) if i % 2 else self.stele(x, y, z, yaw, 0.12 + 0.03 * ((i // 2) % 2))
            b.box(cx, cy, z + 0.085, L, 0.012, 0.012, self.metal, yaw, bottom=True)
        else:
            for i, (x, y) in enumerate(P):
                b.box(x, y, z, 0.09, 0.05, 0.05, self.stone, yaw)
                if i % 2:
                    self.crystal(x, y, z + 0.045, 0.13, 0.024)
                else:
                    b.box(x, y, z + 0.05, 0.09, 0.05, 0.08, self.trim, yaw, top=0.1)

    def crenel_rect(self, x, y, w, d, z):
        a, c = w / 2 - 0.028, d / 2 - 0.028
        self.crenels(x - a, y - c, x + a, y - c, z)
        self.crenels(x - a, y + c, x + a, y + c, z)
        if d > 0.32:
            self.crenels(x - a, y - c + 0.06, x - a, y + c - 0.06, z)
            self.crenels(x + a, y - c + 0.06, x + a, y + c - 0.06, z)

    def crenel_ring(self, x, y, r, z):
        n = max(6, round(TAU * r / 0.17))
        for i in range(n):
            a, e = TAU * i / n, TAU * 0.32 / n
            self.crenels(x + r * math.cos(a - e), y + r * math.sin(a - e), x + r * math.cos(a + e), y + r * math.sin(a + e), z) if self.race == "angel" else self._merlon(x + r * math.cos(a), y + r * math.sin(a), z, a + math.pi / 2, i)

    def _merlon(self, x, y, z, yaw, i):
        b = self.b
        if self.race == "human":
            b.box(x, y, z, 0.085, 0.045, 0.075, self.stone, yaw)
            b.box(x, y, z + 0.075, 0.1, 0.06, 0.016, self.trim, yaw, top=0.8)
        elif self.race == "demon":
            self.horn((x, y, z - 0.01), (math.cos(yaw - math.pi / 2), math.sin(yaw - math.pi / 2)), 0.17, 0.024)
        elif self.race == "spectre":
            self.pike(x, y, z) if i % 2 else self.stele(x, y, z, yaw)
        else:
            b.box(x, y, z, 0.08, 0.045, 0.05, self.stone, yaw)
            if i % 2:
                self.crystal(x, y, z + 0.045, 0.12, 0.022)
            else:
                b.box(x, y, z + 0.05, 0.08, 0.045, 0.07, self.trim, yaw, top=0.1)

    def finial(self, x, y, z, s=1.0):
        self.b.lathe(x, y, [(0.014 * s, z - 0.03), (0.012 * s, z + 0.03 * s), (0.03 * s, z + 0.05 * s), (0.03 * s, z + 0.075 * s), (0.0, z + 0.14 * s)], 8, self.gold)

    def roof_round(self, x, y, r, z, seg=18):
        """Toit d'une tour ronde ; renvoie la hauteur du sommet."""
        b, R = self.b, self.race
        if R == "human":
            b.lathe(x, y, [(r * 0.8, z), (r * 1.12, z - 0.02), (r * 1.07, z + 0.012), (r * 0.76, z + r * 0.62), (r * 0.45, z + r * 1.3), (r * 0.18, z + r * 1.95), (0.0, z + r * 2.45)], seg, self.roof)
            self.finial(x, y, z + r * 2.35, 0.7 + r)
            return z + r * 2.6
        if R == "demon":
            b.lathe(x, y, [(r * 0.9, z), (r * 1.08, z + r * 0.06), (r * 0.98, z + r * 0.22), (r * 0.6, z + r * 0.95), (r * 0.34, z + r * 1.9), (r * 0.12, z + r * 2.7), (0.0, z + r * 3.1)], 8, self.roof)
            for i in range(5):
                a = TAU * (i + 0.5) / 5
                self.horn((x + r * 0.92 * math.cos(a), y + r * 0.92 * math.sin(a), z + r * 0.05), (math.cos(a), math.sin(a)), r * 1.25, r * 0.13)
                self.lit.panel(place(x + r * 0.76 * math.cos(a + 0.63), y + r * 0.76 * math.sin(a + 0.63), z + r * 0.4, a + 0.63 + math.pi / 2), r * 0.2, r * 0.42, 0.022, self.glow)
            return z + r * 3.1
        if R == "angel":
            b.lathe(x, y, [(r * 1.0, z), (r * 1.1, z + r * 0.08), (r * 1.1, z + r * 0.18), (r * 0.94, z + r * 0.2), (r * 0.94, z + r * 0.36)], seg, self.stone)
            b.lathe(x, y, [(r * 0.98, z + r * 0.34), (r * 0.98, z + r * 0.42)] + [(r * 0.94 * math.cos(t * math.pi / 14), z + r * 0.42 + r * 0.98 * math.sin(t * math.pi / 14)) for t in range(7)], seg, self.roof)
            t = z + r * 1.34
            b.lathe(x, y, [(r * 0.24, t), (r * 0.24, t + r * 0.24), (r * 0.3, t + r * 0.28), (r * 0.12, t + r * 0.5), (0.0, t + r * 1.0)], 10, self.trim)
            return t + r
        if R == "spectre":                                          # flèche tordue et sa flamme d'âme
            b.lathe(x, y, [(r * 0.85, z), (r * 1.16, z - 0.015), (r * 1.1, z + 0.02), (r * 0.7, z + r * 0.75), (r * 0.42, z + r * 1.6)], 10, self.roof)
            F.tube(b, [(x, y, z + r * 1.55), (x + r * 0.05, y, z + r * 2.1), (x + r * 0.22, y, z + r * 2.6), (x + r * 0.5, y, z + r * 2.85), (x + r * 0.66, y, z + r * 2.7)], [r * 0.43, r * 0.27, r * 0.15, r * 0.07, 0.003], self.roof, 9)
            for i in range(4):
                a = TAU * (i + 0.5) / 4
                self.lit.panel(place(x + r * 0.84 * math.cos(a), y + r * 0.84 * math.sin(a), z + r * 0.3, a + math.pi / 2), r * 0.2, r * 0.4, 0.02, self.glow)
            self.wisp(x + r * 0.68, y, z + r * 2.4, max(0.45, r * 2.2))
            return z + r * 2.9
        b.lathe(x, y, [(r * 0.85, z), (r * 1.12, z), (r * 1.06, z + r * 0.08), (r * 0.62, z + r * 0.6), (r * 0.32, z + r * 1.25), (r * 0.17, z + r * 1.8), (r * 0.22, z + r * 1.86), (0.0, z + r * 1.92)], seg, self.roof)
        for i in range(3):
            a = TAU * i / 3
            F.tube(b, [(x + r * 0.17 * math.cos(a), y + r * 0.17 * math.sin(a), z + r * 1.75), (x + r * 0.36 * math.cos(a), y + r * 0.36 * math.sin(a), z + r * 2.05), (x + r * 0.2 * math.cos(a), y + r * 0.2 * math.sin(a), z + r * 2.4)], [r * 0.05, r * 0.04, 0.002], self.metal, 5)
        self.crystal(0, 0, -r * 0.42, r * 0.95, r * 0.22, self.light("flotte", (x, y, z + r * 2.5), amp=r * 0.12, v=0.8))
        return z + r * 3.1

    def roof_square(self, x, y, r, z):
        """Toit d'un corps carré de demi-largeur r."""
        b, R = self.b, self.race
        if R == "human":
            b.pyramid(x, y, [(r * 0.85, z), (r * 1.1, z - 0.02), (r * 1.06, z + 0.012), (r * 0.76, z + r * 0.42), (r * 0.48, z + r * 0.95), (r * 0.24, z + r * 1.5), (r * 0.08, z + r * 1.95)], self.roof)
            b.pyramid(x, y, [(r * 0.09, z + r * 1.92), (r * 0.14, z + r * 1.96), (r * 0.14, z + r * 2.02), (0.0, z + r * 2.2)], self.gold)
            return z + r * 2.2
        if R == "demon":
            b.pyramid(x, y, [(r * 0.95, z), (r * 1.08, z + r * 0.06), (r * 0.96, z + r * 0.18), (r * 0.56, z + r * 0.75), (r * 0.3, z + r * 1.5), (r * 0.1, z + r * 2.2), (0.0, z + r * 2.6)], self.roof)
            for sx in (-1, 1):
                for sy in (-1, 1):
                    self.horn((x + sx * r * 0.9, y + sy * r * 0.9, z + 0.02), (sx * 0.7, sy * 0.7), r * 1.05, r * 0.11)
            for k in range(4):
                a = k * math.pi / 2
                self.lit.panel(place(x + r * 0.8 * math.sin(a), y - r * 0.8 * math.cos(a), z + r * 0.3, a), r * 0.28, r * 0.5, 0.015, self.glow)
            return z + r * 2.6
        if R == "angel":
            b.box(x, y, z, r * 2.16, r * 2.16, r * 0.12, self.trim, bottom=True)
            b.box(x, y, z + r * 0.12, r * 1.9, r * 1.9, r * 0.2, self.stone)
            return self.roof_round(x, y, r * 0.82, z + r * 0.3, 20)
        if R == "spectre":
            b.pyramid(x, y, [(r * 0.9, z), (r * 1.12, z - 0.015), (r * 1.06, z + 0.02), (r * 0.62, z + r * 0.6), (r * 0.34, z + r * 1.35), (r * 0.12, z + r * 2.1), (0.0, z + r * 2.4)], self.roof)
            for sx in (-1, 1):
                for sy in (-1, 1):
                    self.pike(x + sx * r * 0.9, y + sy * r * 0.9, z, r * 0.95)
            self.wisp(x, y, z + r * 2.6, max(0.45, r * 1.8))
            return z + r * 2.7
        b.pyramid(x, y, [(r * 0.9, z), (r * 1.1, z), (r * 1.04, z + r * 0.08), (r * 0.6, z + r * 0.55), (r * 0.3, z + r * 1.1), (r * 0.14, z + r * 1.6), (0.0, z + r * 1.7)], self.roof)
        self.crystal(0, 0, -r * 0.35, r * 0.8, r * 0.19, self.light("flotte", (x, y, z + r * 2.15), amp=r * 0.1, v=0.8))
        return z + r * 2.7

    def gable(self, x, y, w, d, z, h=None):
        """Toit à deux pans (faîte selon x) sur un corps w × d ; démon : terrasse à pointes."""
        b, R = self.b, self.race
        if R == "demon":
            b.box(x, y, z, w + 0.07, d + 0.07, 0.05, self.dark, bottom=True)
            self.crenel_rect(x, y, w + 0.05, d + 0.05, z + 0.05)
            return z + 0.2
        h = h or d * {"human": 0.62, "angel": 0.32, "nephilim": 0.85, "spectre": 1.0}[R]
        if R == "angel":
            b.box(x, y, z, w + 0.09, d + 0.09, 0.045, self.trim, bottom=True)
            z += 0.045
        a, c, o, t = w / 2, d / 2, 0.055, 0.028
        b.add([(x - a, y - c, z), (x + a, y - c, z), (x + a, y + c, z), (x - a, y + c, z), (x - a, y, z + h), (x + a, y, z + h)], [(0, 3, 4), (2, 1, 5)], self.stone)
        k = h / c
        for s in (-1, 1):                                            # pans épais, débordants
            e = [(x - a - o, y + s * (c + o), z - o * k), (x + a + o, y + s * (c + o), z - o * k), (x + a + o, y, z + h), (x - a - o, y, z + h)]
            v = e + [(p[0], p[1], p[2] + t) for p in e]
            b.add(v, [(4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (3, 0, 4, 7), (3, 2, 1, 0)], self.roof)
        b.box(x, y, z + h + t * 0.4, w + 2 * o + 0.02, 0.035, 0.035, self.trim)
        if R == "nephilim":
            for i in range(3):
                self.crystal(x + (i - 1) * w * 0.32, y, z + h + t + 0.02, 0.16, 0.035)
        elif R == "spectre":
            for i in range(max(3, round(w / 0.16))):
                self.pike(x - w / 2 + (i + 0.5) * w / max(3, round(w / 0.16)), y, z + h + t * 1.6, 0.13)
        else:
            for s in (-1, 1):
                self.finial(x + s * (a + o - 0.01), y, z + h + t + 0.04, 0.7)
        return z + h + t

    def window(self, M, w=0.08, h=0.17, t=0.016):
        self.b.frame(M, w, h, t, 0.02, self.trim)
        self.lit.panel(M, w, h, 0.004, self.glow)
        a = w / 2 + t * 1.5
        self.b.add([(-a, -0.018, 0), (a, -0.018, 0), (a, 0, 0), (-a, 0, 0), (-a, -0.018, 0.03), (a, -0.018, 0.03), (a, 0, 0.03), (-a, 0, 0.03)], [(4, 5, 6, 7), (0, 1, 5, 4), (3, 7, 6, 2), (0, 4, 7, 3), (1, 2, 6, 5)], self.trim, M)
        if w > 0.06:
            for q in ([(-0.004, 0, 0.008), (0.004, 0, 0.008), (0.004, h * 0.97, 0.008), (-0.004, h * 0.97, 0.008)], [(-w / 2, h * 0.5, 0.008), (w / 2, h * 0.5, 0.008), (w / 2, h * 0.5 + 0.008, 0.008), (-w / 2, h * 0.5 + 0.008, 0.008)]):
                self.b.add(q, [(0, 1, 2, 3)], self.metal, M)

    def slit(self, M, h=0.13):
        self.lit.panel(M, 0.024, h, 0.003, self.glow) if self.race in ("demon", "nephilim", "spectre") else self.b.panel(M, 0.022, h, 0.003, self.hole)

    def door(self, M, w=0.2, h=0.34, t=0.035):
        b = self.b
        b.frame(M, w, h, t, 0.03, self.trim)
        b.panel(M, w, h, 0.004, self.metal if self.race == "angel" else self.wood)
        for y in (0.22, 0.6):                                        # pentures
            b.add([(-w * 0.44, h * y, 0.009), (w * 0.44, h * y, 0.009), (w * 0.44, h * y + 0.016, 0.009), (-w * 0.44, h * y + 0.016, 0.009)], [(0, 1, 2, 3)], self.stone if self.race == "angel" else self.metal, M)
        b.add([(-0.003, 0, 0.0075), (0.003, 0, 0.0075), (0.003, h * 0.98, 0.0075), (-0.003, h * 0.98, 0.0075)], [(0, 1, 2, 3)], self.hole, M)
        b.add([(-w * 0.75, -0.03, 0), (w * 0.75, -0.03, 0), (w * 0.75, -0.03, 0.09), (-w * 0.75, -0.03, 0.09), (-w * 0.75, 0, 0), (w * 0.75, 0, 0), (w * 0.75, 0, 0.09), (-w * 0.75, 0, 0.09)],
              [(4, 5, 6, 7)[::-1], (3, 2, 6, 7), (0, 3, 7, 4), (2, 1, 5, 6)], self.dark, M)

    def hall(self, x, y, w, d, h, z=0.0, mat=None, corners=True):
        """Corps de bâtiment : soubassement, murs, chaînes d'angle ou colonnes, corniche."""
        b, m = self.b, mat or self.stone
        if z == 0:
            b.box(x, y, 0, w + 0.06, d + 0.06, min(0.1, h * 0.2), self.dark, top=0.97)
        b.box(x, y, z, w, d, h, m)
        if corners:
            for sx in (-1, 1):
                for sy in (-1, 1):
                    px, py = x + sx * (w / 2 - 0.02), y + sy * (d / 2 - 0.02)
                    if self.race == "angel":
                        b.lathe(px, py, [(0.045, z + 0.02), (0.045, z + 0.06), (0.032, z + 0.08), (0.028, z + h - 0.07), (0.044, z + h - 0.03), (0.044, z + h)], 10, self.stone)
                    elif self.race == "demon":
                        b.box(px, py, z, 0.085, 0.085, h, self.dark, top=0.8)
                    else:
                        n = max(2, round(h / 0.1))
                        for i in range(n):
                            lx, ly = (0.12, 0.075) if i % 2 else (0.075, 0.12)
                            b.box(x + sx * (w / 2 - lx / 2 + 0.01), y + sy * (d / 2 - ly / 2 + 0.01), z + i * h / n + 0.004, lx, ly, h / n - 0.008, self.trim if self.race == "human" else self.dark)
        b.box(x, y, z + h - 0.03, w + 0.035, d + 0.035, 0.03, self.trim, bottom=True)

    def tower(self, x, y, r, h, roof=True, parapet=True, seg=18, slits=True):
        """Tour ronde complète ; renvoie la hauteur du sommet."""
        b, R = self.b, self.race
        b.lathe(x, y, [(r * 1.22, 0), (r * 1.18, 0.07), (r * 1.06, 0.13)], seg, self.dark)
        b.lathe(x, y, [(r * 1.06, 0.12), (r * 0.94, h * 0.96)], seg, self.stone)
        b.lathe(x, y, [(r * 0.97, h * 0.6), (r * 1.05, h * 0.6 + 0.01), (r * 1.05, h * 0.6 + 0.035), (r * 0.96, h * 0.6 + 0.045)], seg, self.trim)
        n = max(6, round(TAU * r / 0.11))
        if R in ("human", "nephilim", "spectre"):
            for i in range(n):
                a = TAU * i / n
                b.box(x + r * 1.0 * math.cos(a), y + r * 1.0 * math.sin(a), h - 0.09, 0.034, 0.07, 0.07, self.trim, a + math.pi / 2, bottom=True)
        elif R == "angel":
            for i in range(n):
                a = TAU * i / n
                b.lathe(x + r * 1.05 * math.cos(a), y + r * 1.05 * math.sin(a), [(0.02, h * 0.64), (0.014, h * 0.67), (0.013, h - 0.05), (0.022, h - 0.02)], 6, self.stone)
        else:
            for i in range(6):
                a = TAU * i / 6 + 0.3
                b.box(x + r * 0.98 * math.cos(a), y + r * 0.98 * math.sin(a), 0.0, 0.05, 0.09, h * 0.95, self.dark, a + math.pi / 2, top=0.55)
        k = 1.14
        b.lathe(x, y, [(r * 0.9, h - 0.02), (r * k, h - 0.02), (r * k, h + 0.05), (r * k - 0.045, h + 0.05), (r * k - 0.045, h + 0.025), (0.0, h + 0.025)], seg, self.stone)
        if slits:
            for i, (a, u) in enumerate(((-math.pi / 2, 0.32), (0.2, 0.42), (math.pi - 0.2, 0.42), (math.pi / 2, 0.36))):
                rr = r * (1.06 - 0.12 * (u * h - 0.12) / (h * 0.96 - 0.12))
                self.slit(place(x + rr * math.cos(a), y + rr * math.sin(a), u * h, a + math.pi / 2), min(0.13, h * 0.12))
        if parapet:
            self.crenel_ring(x, y, r * k - 0.022, h + 0.05)
        if not roof:
            return h + 0.15
        z = h + 0.025
        if parapet:
            b.lathe(x, y, [(r * 0.78, z), (r * 0.78, z + 0.2)], seg, self.stone)
            for i in range(4):
                a = math.pi / 4 + i * math.pi / 2
                self.lit.panel(place(x + r * 0.775 * math.sin(a), y - r * 0.775 * math.cos(a), z + 0.05, a), min(0.055, r * 0.25), 0.11, 0.003, self.glow)
            return self.roof_round(x, y, r * 0.86, z + 0.2, seg)
        return self.roof_round(x, y, r * 0.98, z + 0.03, seg)

    def flag(self, x, y, z, h=0.6, s=1.0):
        self.b.lathe(x, y, [(0.011, z), (0.009, z + h), (0.0, z + h + 0.02)], 6, self.wood if self.race == "human" else self.metal)
        f, n = self.light("drapeau", (x, y, z + h - 0.12)), 6
        v = [(0.3 * s * j / n, 0.018 * math.sin(j * 1.3), q) for q in (-0.09 * s, 0.09 * s) for j in range(n + 1)]
        v[n], v[2 * n + 1] = (0.24 * s, v[n][1], v[n][2]), (0.24 * s, v[2 * n + 1][1], v[2 * n + 1][2])
        f.add(v, [(j, j + 1, n + 2 + j, n + 1 + j) for j in range(n)], self.stuff)

    def banner(self, M, w=0.08, h=0.24):
        self.cloth.add([(-w / 2, h, 0.012), (w / 2, h, 0.012), (w / 2, h * 0.18, 0.012), (0, 0, 0.012), (-w / 2, h * 0.18, 0.012)], [(0, 4, 3, 2, 1)], self.stuff, M)
        self.b.add([(-w * 0.62, h, 0), (w * 0.62, h, 0), (w * 0.62, h + 0.014, 0), (-w * 0.62, h + 0.014, 0), (-w * 0.62, h, 0.02), (w * 0.62, h, 0.02), (w * 0.62, h + 0.014, 0.02), (-w * 0.62, h + 0.014, 0.02)], [(4, 5, 6, 7), (3, 7, 6, 2), (0, 1, 5, 4)], self.gold, M)

    def flame(self, x, y, z, s=1.0):
        f = self.light("flamme", (x, y, z))
        f.lathe(0, 0, [(0.0, -0.01), (0.05 * s, 0.04 * s), (0.042 * s, 0.1 * s), (0.016 * s, 0.18 * s), (0.0, 0.25 * s)], 7, self.glow)

    def brazier(self, x, y, z, s=1.0):
        self.b.lathe(x, y, [(0.05 * s, z), (0.022 * s, z + 0.03 * s), (0.022 * s, z + 0.08 * s), (0.08 * s, z + 0.13 * s), (0.085 * s, z + 0.16 * s), (0.0, z + 0.14 * s)], 10, self.metal)
        self.flame(x, y, z + 0.15 * s, s)

    def ring(self, mesh, R, r, mat, seg=32, sec=6, arc=TAU, M=None):
        n = seg if arc >= TAU - 1e-6 else seg + 1
        v = [((R + r * math.cos(TAU * j / sec)) * math.cos(arc * i / seg), (R + r * math.cos(TAU * j / sec)) * math.sin(arc * i / seg), r * math.sin(TAU * j / sec)) for i in range(n) for j in range(sec)]
        mesh.add(v, [(i * sec + j, (i + 1) % n * sec + j, (i + 1) % n * sec + (j + 1) % sec, i * sec + (j + 1) % sec) for i in range(seg) for j in range(sec)], mat, M)

    def sign(self, x, y, z, r=0.25):
        """Signe de la race au sommet : brasero, cornes et flamme, auréole, auréole brisée."""
        if self.race in ("angel", "nephilim"):
            self.ring(self.light("flotte", (x, y, z + r * 0.5), amp=0.04, v=0.7), r, r * 0.07, self.glow, arc=TAU if self.race == "angel" else TAU * 0.72)
            self.crystal(x, y, z, r * 0.9, r * 0.16) if self.race == "nephilim" else self.finial(x, y, z + 0.02, r * 5)
            return
        if self.race == "spectre":                                  # faux croisées et ronde d'âmes
            for s in (-1, 1):
                F.tube(self.b, [(x - s * r * 0.55, y, z - 0.02), (x + s * r * 0.55, y, z + r * 1.7)], [0.012, 0.01], self.wood, 5)
                F.tube(self.b, [(x + s * r * 0.55, y, z + r * 1.7), (x + s * r * 0.1, y, z + r * 1.98), (x - s * r * 0.35, y, z + r * 1.78)], [0.03, 0.022, 0.002], self.metal, 4)
            for i in range(3):
                a = TAU * i / 3
                self.wisp(x + r * 1.1 * math.cos(a), y + r * 1.1 * math.sin(a), z + r * 0.8, 0.5, "orbite", v=0.8)
        if self.race == "demon":
            for s in (-1, 1):
                self.horn((x + s * r * 0.35, y, z), (s, 0), r * 1.5, r * 0.2)
        self.brazier(x, y, z, r * 4)

    def veil(self, mesh_fn, pivot=(0, 0, 0), base="voile", op=0.5, **props):
        """Voile d'énergie translucide (le jeu le fait pulser)."""
        m = self.mats_veil = getattr(self, "mats_veil", None) or K.flat("voile", GLOW[self.race], 0.5, emit=1.2, double=True)
        m.node_tree.nodes["Principled BSDF"].inputs["Alpha"].default_value = op
        mesh_fn(self.light(base, pivot, **props), m)

    # ── fin de chantier ─────────────────────────────────────────────────────
    def finish(self, key, size=768, quality=74, samples=40):
        meshes = {"corps": self.b, **{n: m for n, (m, _, _) in self.parts.items()}}
        objs = F.bake_parts(meshes, size, samples=samples, ao=0.65, ao_dist=0.4, step=4.5, smooth=35)
        for n, (_, p, props) in self.parts.items():
            objs[n].location = p
            for k, v in props.items():
                objs[n][k] = v
        for n, (m, p, props) in self.free.items():
            o = m.build(n)
            o.location = p
            for k, v in props.items():
                o[k] = v
        if self.lit.v:
            self.lit.build("lumieres")
        if self.cloth.v:
            self.cloth.build("etoffes")
        F.export(key, quality)
