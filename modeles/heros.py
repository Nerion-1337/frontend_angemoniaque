"""Héros : les apparences de src/lib/heroLooks.js et heroLooks2.js (copiées dans catalogue.json), fichiers heros_<apparence>.glb.

    ./aictl blender workspace/ia_agent/front/modeles/heros.py --out data/blender/heros -- [motif…] [--part=i/n] [--manquants]
Objets montrés selon le rang par three/entities.js : `rang_<min>_<max>` (teinté du métal du rang), `vol_<min>_<max>` (ailes, non teinté)."""
import fnmatch
import json
import math
import os
import sys

sys.path.insert(0, "/in")
import forge as F
import heros_lot4 as lot4
import heros_lot5 as lot5
import heros_lot6 as lot6
from creatures import Repere, ailes, visage
from mathutils import Euler, Matrix
from vivant import PI, TAU, V, Etre, chair_mat, lerp, lum, mixc, smooth, spline

FEMMES = {"human_mage", "human_archer", "angel_dawn", "angel_moon", "angel_valkyrie", "angel_star", "nephilim_twilight", "nephilim_dusk", "nephilim_oracle", "demon_frost", "angel_lyre", "angel_justice", "demon_nocturne"}
CAPUCHE = {"human_druid", "human_ranger", "human_archer", "human_mage", "nephilim_oracle"}
ROBE = {"human_druid", "angel_lyre", "angel_phoenix", "demon_nocturne", "human_mage", "nephilim_oracle", "angel", "angel_dawn", "angel_moon", "angel_star", "angel_ember", "angel_storm"}
ARMURE = {"human_ronin", "angel_justice", "demon_nocturne", "human_paladin", "human_mercenary", "angel_valkyrie", "demon_warlord"}
YEUX = {"demon_magma": 0xFFB020, "demon_nocturne": 0xE070FF, "demon_bone": 0x9AFF50, "human_druid": 0x4A8A3A}
IRIS = {"human": 0x4A6A9A, "angel": 0x5AA0E8, "demon": 0xFF3B1A, "nephilim": 0xC04AD0}


def os_corps(e, monte=True):
    e.os("bassin", (0, .46, 0))
    e.os("buste", (0, .58, 0), "bassin")
    e.os("tete", (0, .9, 0), "buste")
    e.bouge("bassin", "py", 0, .004, 1.6)
    e.bouge("buste", "x", 0, .015, 1.6)
    e.bouge("buste", "y", 0, .02, .8)
    e.bouge("tete", "y", 0, .1, .55)
    e.bouge("tete", "x", 0, .025, 1.1)
    e.pas("bassin", "py", .018, 0)
    e.pas("buste", "y", .1, 0)
    for s in (-1, 1):
        c = "g" if s < 0 else "d"
        e.os("jambe_" + c, (s * .075, .45, 0), "bassin")
        e.os("jambe_" + c + "2", (s * .083, .25, .012), "jambe_" + c)
        e.os("bras_" + c, (s * .158, .82, -.005), "buste")
        e.os("bras_" + c + "2", (s * .212, .65, -.018), "bras_" + c)
        e.os("bras_" + c + "3", (s * .236, .5, .045), "bras_" + c + "2")
        ph = 0 if s < 0 else PI
        e.pas("jambe_" + c, "x", .6, ph)
        e.pas("jambe_" + c + "2", "x", .45, ph - 1.3, 1)
        e.pas("bras_" + c, "x", .42, ph + PI)
        e.bouge("bras_" + c, "x", 0, .05, 1.6, ph)
        e.bouge("bras_" + c + "2", "x", -.08, .04, 1.6, ph - .6)
        e.assis += [["jambe_" + c, "x", -1.25], ["jambe_" + c, "z", s * .5], ["jambe_" + c + "2", "x", 1.25], ["bras_" + c, "x", -.45], ["bras_" + c + "2", "x", -.5]]


def poids_jupe(q):
    """Bas de tunique ou de robe : du bassin vers les deux jambes."""
    t, g = smooth(q[1], .1, .47), smooth(q[0], -.07, .07)
    bas = smooth(q[1], .3, .12)
    b = (1 - t) * .75
    return {"bassin": 1 - b + .001, "jambe_g": b * (1 - g) * (1 - bas * .6) + .001, "jambe_d": b * g * (1 - bas * .6) + .001, "jambe_g2": b * (1 - g) * bas * .6 + .0005, "jambe_d2": b * g * bas * .6 + .0005}


def coiffure(e, R, c, style, coiffe=False):
    """`coiffe` : cheveux portés sous un casque ou un chapeau (ni calotte, ni frange)."""
    m, m2 = e.mat("cheveux", c, lum(c, .55), "wave", 34, bump=.7), e.mat("cheveux2", lum(c, .8), lum(c, .45), "wave", 34, bump=.7)
    d = e.dur("tete")
    if style == "crete":                                             # démon : crinière hérissée vers l'arrière
        for i in range(9):
            for s in (-1, 0, 1):
                d.cone(R.p(s * .035, .1 - .012 * i - .012 * abs(s), .05 - .022 * i), R.d(s * .04, .09 - .012 * i, -.1), .024, m if s else m2, 5, R.d(0, .03, 0), plat=(.8, 1))
        for q in range(16):
            a = PI * q / 15
            d.cone(R.p(math.cos(a) * .09, .03 + .05 * math.sin(a), -.05), R.d(math.cos(a) * .03, -.08, -.1), .024, m2, 5, R.d(0, .02, 0))
        return
    if not coiffe:
        d.boule(R.p(0, .042, -.018), (.108, .11, .113), m, 18, (R.rot[0] - .32, 0, 0), True)
    d.boule(R.p(0, .01, -.045), (.1, .1, .085), m2, 14, R.rot)
    longueur = {"court": .06, "long": .3, "queue": .08, "mi": .14}[style]
    ep = min(.022, .008 + .1 * longueur)
    for q in range(22 if not coiffe else 0):                                              # mèches du sommet, couchées sur le crâne
        a = TAU * q / 22
        av = max(0, math.cos(a)) ** 2
        pts = [R.p(math.sin(a) * .115 * math.sin(t), .045 + .118 * math.cos(t), -.018 + math.cos(a) * .118 * math.sin(t)) for t in (.12, .55, 1.0, 1.5 - .75 * av)]
        d.tube(pts, [.012, .019, .02, .006], m if q % 2 else m2, 5, 8, (1, .5))
    n = 26
    for j in range(2 if not coiffe else 1):
        for q in range(n):
            a = PI * (.42 + 1.16 * q / (n - 1))                      # d'une oreille à l'autre, par l'arrière
            x, z = math.sin(a), math.cos(a)
            L = longueur * (1 - .12 * (q % 3)) * (1 if j == 0 else .7)
            o = R.p(x * (.1 + .005 * j), .045 + .02 * j, -.02 + z * .1)
            pts = [o, o + V((x * .008, -L * .45, z * .02 - .002)), o + V((-x * .002, -L * .8, z * .012 - .006)), o + V((-x * .012, -L, -z * .0 - .008))]
            d.tube(pts, [ep, ep, ep * .7, .001], m if (q + j) % 2 else m2, 5, 6, (1, .55), os_=lambda p: {"tete": max(.001, smooth(p[1], .74, .9)), "buste": max(.001, 1 - smooth(p[1], .74, .9))})
    for q in range(9 if not coiffe else 0):                          # frange
        a = (q - 4) / 4
        d.cone(R.p(a * .075, .115 - .03 * abs(a), .055 - .02 * abs(a)), R.d(.03 * (a + .25), -.055 - .035 * abs(a), .045 - .03 * abs(a)), .024, m if q % 2 else m2, 5, R.d(0, .03, .012), plat=(1, .6))
    if style == "queue":
        P = [R.p(0, .06, -.12), R.p(0, .07, -.18), R.p(0, -.05, -.22), R.p(0, -.2, -.2), R.p(0, -.31, -.17)]
        e.os("queue_cheveux", P[1], "tete")
        e.bouge("queue_cheveux", "x", 0, .07, 1.5)
        e.pas("queue_cheveux", "x", .15, 0)
        for q in range(5):
            o = V((math.cos(q * 1.26) * .016, 0, math.sin(q * 1.26) * .016))
            e.dur("queue_cheveux").tube([p + o * (1 + i * .3) for i, p in enumerate(P)], [.016, .026, .03, .024, .001], m if q % 2 else m2, 6, 12)
        d.tore(P[0] + V((0, .004, -.02)), .026, .008, e.mat("cuir", 0x6A4426, 0x3E2614), (PI / 2, 0, 0), 12, 5)


def capuche(e, m, doublure, bord=None):
    """Capuche ouverte sur le visage et pèlerine d'épaules."""
    d = e.dur(lambda p: {"tete": max(.001, smooth(p[1], .84, .95)), "buste": max(.001, 1 - smooth(p[1], .84, .95))})
    tr = [(.098, .118, 1.0), (.05, .134, 1.005), (-.02, .14, 1.005), (-.09, .125, .995), (-.15, .08, .975), (-.2, .012, .95)]
    for k, mm in ((0, m), (.008, doublure)):
        g = []
        for z, r, y in tr:
            g.append([(math.sin(a) * (r - k) * (1 if abs(a) < 1.9 else .92), y + math.cos(a) * (r - k) * (1.0 if abs(a) < PI / 2 else 1.12), z + (.018 * math.cos(a) if z > .08 else 0) + k * .3) for a in [math.radians(-142 + 284 * j / 18) for j in range(19)]])
        d.nappe(g, mm, .007)
    d.tour([(.095, .925), (.13, .885), (.188, .84), (.215, .775)], m, 26, (0, 0, -.005), (1.02, .74), plis=.05, nplis=8)
    d.tour([(.09, .92), (.125, .88), (.183, .835), (.209, .775)], doublure, 26, (0, 0, -.005), (1.02, .74), plis=.05, nplis=8)
    if bord:
        d.tube([(math.sin(a) * .119, 1.0 + math.cos(a) * .119 * (1 if abs(a) < PI / 2 else 1.12), .098 + .018 * math.cos(a)) for a in [math.radians(-140 + 280 * j / 14) for j in range(15)]], .0075, bord, 6, 28)


def cape(e, c, L=.6, bord=None):
    for i in range(3):
        e.os(f"cape_{i}", (0, .83 - L * .33 * i, -.1 - .02 * i), f"cape_{i - 1}" if i else "buste")
        e.bouge(f"cape_{i}", "x", .03, .035, 1.3, -i * .7)
        e.pas(f"cape_{i}", "x", .1, -i, 1.6)
    m = e.mat("cape", c, lum(c, .55), "noise", 9, bump=.35)

    def w(p):
        u = min(1.999, max(0, (.83 - p[1]) / (L * .33)))
        i = int(u)
        t = smooth(u - i, .2, .8)
        return {f"cape_{i}": 1 - t + .001, f"cape_{min(2, i + 1)}": t + .001} if i < 2 else {"cape_2": 1.0}
    g = []
    for t in [j / 9 for j in range(10)]:
        l = lerp(.13, .215, t ** .8)
        g.append([(l * u, .855 - L * t - .02 * abs(u) * (1 - t), -.092 - .055 * t - .028 * (1 - u * u) + .016 * t * math.cos(u * 9) + .045 * u * u * (1 - t)) for u in [k / 6 - 1 for k in range(13)]])
    d = e.dur(w)
    d.nappe(g, m, .01)
    if bord is not None:
        d.tube([g[-1][k] for k in range(13)], .007, bord, 5, 24)
    for s in (-1, 1):
        e.dur("buste").boule((s * .115, .85, .055), (.02, .02, .012), bord or m, 8)
    e.dur("buste").tube([(-.115, .85, .055), (0, .83, .1), (.115, .85, .055)], .007, bord or m, 5, 10)


def lame_epee(d, lu, G, k, metal, garde, poignee, incl=.9, noeud=None):
    """Épée tenue en main, pointe vers l'avant ; `lu` = lame lumineuse."""
    M = Matrix.Translation(G) @ Euler((incl, 0, 0)).to_matrix().to_4x4()
    cible, m = (lu if lu else (d, metal))
    cible.lame([(-.021 * k, .05 * k), (.021 * k, .05 * k), (.019 * k, .42 * k), (0, .53 * k), (-.019 * k, .42 * k)], .008 * k, m, M)
    q = lambda y, x=0.0: M @ V((x * k, y * k, 0))
    d.tube([q(-.055), q(.035)], .0125 * k, poignee, 7, 2)
    d.tube([q(.045, -.07), q(.04), q(.045, .07)], [.008 * k, .014 * k, .008 * k], garde, 6, 6)
    d.boule(q(-.065), .018 * k, garde, 8)


def equipement(e, gear, L, G):
    c2 = L["cloth2"]
    acier, or_, bois, cuir = e.mat("acier", 0xC4CAD4, 0x868E9A, bump=.25), e.mat("or", 0xE6BC52, 0xB88A2C), e.mat("bois", 0x6A4628, 0x3E2614, "wave", 14, bump=.5), e.mat("cuir", 0x6A4426, 0x3E2614)
    D, Gd = G[1], G[-1]
    d, lu = e.dur("bras_d3"), e.lueur("bras_d3")
    X = V((0, 0, .02))
    if gear == "paladin":
        lame_epee(d, None, D, 1.05, acier, or_, cuir)
        b = e.dur("bras_g2")
        C = V((-.262, .57, .06))
        M = Matrix.Translation(C) @ Euler((0, -PI / 2 + .35, 0)).to_matrix().to_4x4()
        ecu = [(-.13, .15), (0, .175), (.13, .15), (.135, -.02), (.08, -.15), (0, -.215), (-.08, -.15), (-.135, -.02)]
        b.lame([(x * 1.1, y * 1.08) for x, y in ecu], .03, or_, M)
        b.lame(ecu, .042, e.mat("ecu", c2, lum(c2, .6)), M)
        blanc = e.mat("blanc_ecu", 0xF4EFE4, 0xCFC6B4)
        b.lame([(-.016, .13), (.016, .13), (.016, -.16), (-.016, -.16)], .052, blanc, M)
        b.lame([(-.1, .055), (.1, .055), (.1, .024), (-.1, .024)], .05, blanc, M)
        b.boule(M @ V((0, .04, .045)), .026, or_, 10)
    elif gear == "bow":
        b = e.dur("bras_g3")
        P = [(-.24, .06, .06), (-.24, .16, .17), (-.24, .33, .19), (-.24, .455, .13), (-.24, .58, .19), (-.24, .75, .17), (-.24, .85, .06)]
        b.tube(P, [.006, .012, .015, .017, .015, .012, .006], bois, 7, 24)
        b.tube([P[0], P[-1]], .0025, e.mat("corde", 0xEEE8DA, 0xC8C0AC), 4, 1)
        b.tube([(-.24, .42, .14), (-.24, .49, .14)], .02, cuir, 8, 1)
        q = e.dur("buste")
        a, z = V((.07, .92, -.165)), V((-.07, .62, -.15))
        q.tube([z, a], [.036, .046], cuir, 10, 2)
        q.tore(a, .046, .007, or_, (-.1, 0, -.45), 12, 5)
        for i in range(6):
            o = a + V((math.cos(i) * .022, 0, math.sin(i) * .022))
            u = (a - z).normalized()
            q.tube([o, o + u * .1], .004, bois, 4, 1)
            for s in (0, PI / 2):
                q.lame([(-.014, .0), (.014, .0), (.014, .05), (-.014, .05)], .001, e.mat(f"empenne{i % 2}", (0xF0ECE0, 0xC83A2A)[i % 2], (0xC8C0B0, 0x8A2018)[i % 2]), Matrix.Translation(o + u * .05) @ Euler((-.05, s, -.42)).to_matrix().to_4x4())
        q.tube([(.13, .86, .06), (0, .73, .135), (-.12, .58, .1)], .011, cuir, 5, 10, (1, .6))
    elif gear in ("spear", "trident"):
        d.tube([(D.x, .02, D.z - .02), (D.x, 1.2, D.z + .05)], .0125, bois, 8, 2)
        T = V((D.x, 1.2, D.z + .05))
        d.tube([T - V((0, .05, 0)), T + V((0, .015, 0))], [.018, .023], or_, 8, 1)
        if gear == "spear":
            d.lame([(0, 0), (.045, .06), (.026, .15), (0, .27), (-.026, .15), (-.045, .06)], .014, acier, Matrix.Translation(T))
            for s in (-1, 1):
                d.cone(T + V((s * .015, .01, 0)), (s * .07, .045, 0), .013, or_, 5, (0, -.02, 0))
            d.nappe([[T + V((.012, -.03 - .13 * u, -.02 * u * w)) + V((.12 * w, -.02 * w, 0)) for w in (0, .5, 1)] for u in (0, 1)], e.mat("fanion", c2, lum(c2, .6)), .004)
        else:
            m = e.mat("givre", mixc(c2, 0xFFFFFF, .3), c2, bump=.4)
            for i in (-1, 0, 1):
                d.tube([T, T + V((i * .075, .035, 0)), T + V((i * .078, .14 if i else .2, 0))], [.013, .014, .002], m, 6, 8)
                lu.boule(T + V((i * .078, .1 if i else .15, 0)), (.009, .03, .009), e.glow(c2, 1.6), 6)
    elif gear == "staff":
        d.tube([(D.x, .02, D.z - .01), (D.x + .006, .6, D.z), (D.x, 1.12, D.z + .03)], [.011, .013, .015], bois, 8, 10)
        T = V((D.x, 1.12, D.z + .03))
        for i in range(4):
            a = TAU * i / 4
            d.tube([T, T + V((math.cos(a) * .06, .045, math.sin(a) * .06)), T + V((math.cos(a) * .055, .13, math.sin(a) * .055)), T + V((math.cos(a) * .02, .17, math.sin(a) * .02))], [.012, .011, .008, .002], or_, 6, 9)
        lu.boule(T + V((0, .085, 0)), (.034, .055, .034), e.glow(c2, 2.4), 8)
    elif gear == "axe":
        u = V((0, .72, .69)).normalized()
        d.tube([D - u * .25, D + u * .5], .0155, bois, 8, 2)
        C = D + u * .4
        M = Matrix.Translation(C) @ Euler((.76, 0, 0)).to_matrix().to_4x4() @ Euler((0, -PI / 2, 0)).to_matrix().to_4x4()
        fer = [(0, -.05), (.06, -.05), (.14, -.15), (.185, -.05), (.19, .05), (.15, .15), (.06, .05), (0, .05)]
        for s in (-1, 1):
            d.lame([(s * x, y) for x, y in fer], .018, acier, M)
        d.cone(D + u * .5, u * .1, .017, acier, 6)
        for i in range(4):
            d.tore(D + u * (.12 + .06 * i), .0165, .004, cuir, (.76, 0, 0), 8, 4)
    elif gear == "twinblades":
        for s in (-1, 1):
            n = "bras_" + ("g" if s < 0 else "d") + "3"
            lame_epee(e.dur(n), (e.lueur(n), e.glow(c2, 1.4)), G[s], .85, acier, acier, cuir, 1.0)
    elif gear == "orb":
        n = e.os("orbe", Gd + V((-.0, .13, .1)), "bras_g3")
        e.bouge(n, "py", 0, .02, 2)
        O = e.os_[n][0]
        e.lueur(n).boule(O, .062, e.glow(c2, 2.0), 14)
        a = e.os("anneau", O, n)
        e.bouge(a, "tour", 0, 0, 1.2)
        e.dur(a).tore(O, .1, .006, or_, (.5, 0, .3), 28, 6)
        e.dur(a).tore(O, .085, .005, or_, (1.4, 0, .9), 28, 6)
        e.mouv += [["bras_g", "x", -.35, 0, 1, 0], ["bras_g2", "x", -.7, 0, 1, 0]]
    elif gear in ("reaper", "death"):
        m = e.mat("manche", 0x3A2C20, 0x1E1610, "wave", 14, bump=.6)
        d.tube([(D.x + .01, .0, D.z + .01), (D.x, .5, D.z), (D.x + .015, 1.0, D.z + .02), (D.x, 1.42, D.z + .02)], [.012, .015, .014, .016], m, 8, 16)
        d.tube([(D.x, .82, D.z), (D.x + .02, .84, D.z + .08)], [.01, .013], m, 6, 2)
        T = V((D.x, 1.4, D.z + .02))
        arc = [T + V((-.02, .03, 0)), T + V((-.2, .09, .0)), T + V((-.4, .03, .0)), T + V((-.56, -.12, .0)), T + V((-.62, -.24, .0))]
        q, larg = spline([tuple(p) for p in arc], 16), [.05, .1, .1, .06, .004]
        g = []
        for i, p in enumerate(q):
            t = i / 16
            w = spline([(x,) for x in larg], 16)[i][0]
            tg = (V(q[min(16, i + 1)]) - V(q[max(0, i - 1)])).normalized()
            nn = V((tg.y, -tg.x, 0)) * -1
            g.append([V(p) + nn * w * (-.15), V(p) + nn * w * .35, V(p) + nn * w])
        if gear == "death":
            lu.nappe(g, e.glow(0xC9B0FF, 1.6), .012)
            d.nappe([[a[0], lerp(a[0], a[1], .5)] for a in g], acier, .02)
        else:
            d.nappe(g, acier, .012)
        d.tube([T - V((0, .06, 0)), T + V((0, .07, 0))], [.02, .024], e.mat("os", 0xDCCFB2, 0xA8946E), 8, 2)
        d.boule(T + V((0, .085, 0)), .026, e.mat("os", 0xDCCFB2, 0xA8946E), 8)
    elif gear in ("soldier", "king"):
        lame_epee(d, (lu, e.glow(0xFFD86A if gear == "king" else 0x8FC4FF, 1.5)), D, 1.1, acier, or_ if gear == "king" else e.mat("fer", 0x4A4E56, 0x2A2C32), cuir, .8)
    elif gear == "lantern":
        fer = e.mat("fer", 0x4A4038, 0x2A2420, bump=.5)
        O = V((D.x, D.y - .13, D.z + .01))
        n = e.os("lanterne", D, "bras_d3")
        e.bouge(n, "z", 0, .12, 1.7)
        l = e.dur(n)
        l.tore(D + V((0, -.02, 0)), .026, .005, fer, (PI / 2, 0, 0), 14, 5)
        l.tour([(.0, .075), (.03, .065), (.066, .04), (.06, .034)], fer, 6, O)
        l.tour([(.055, -.06), (.062, -.066), (.062, -.08), (0, -.084)], fer, 6, O)
        for i in range(6):
            a = TAU * (i + .5) / 6
            l.tube([O + V((math.sin(a) * .054, .04, math.cos(a) * .054)), O + V((math.sin(a) * .054, -.065, math.cos(a) * .054))], .0055, fer, 4, 1)
        e.lueur(n).tour([(.0, .034), (.04, .03), (.044, -.055), (0, -.06)], e.glow(0xFFB040, 2.2), 6, O)
        e.mouv += [["bras_d", "x", -.5, 0, 1, 0], ["bras_d2", "x", -.5, 0, 1, 0]]
    if gear in ("spear", "trident", "staff", "reaper", "death", *lot4.HAMPES):     # hampe : bras presque immobile
        e.marche = [[o, a, v * (.2 if o.startswith("bras_d") else 1), p, b] for o, a, v, p, b in e.marche]
        e.mouv = [[o, a, b, v * (.2 if o.startswith("bras_d") else 1), w, p] for o, a, b, v, w, p in e.mouv]


def ornements(e, R, spectre=False):
    """Pièces de rang en métal clair (teintées dans le jeu) : épaulières, plastron, diadème, genouillères, couronne."""
    m = e.mat("metal_rang", 0xF4F4F4, 0xC4C4C4, bump=.25)
    for s in (-1, 1):
        n = "bras_" + ("g" if s < 0 else "d")
        d = e.dur(n, "rang_2_5")
        for i in range(3):
            d.boule((s * (.172 + .014 * i), .835 - .03 * i, -.002), (.074 - .006 * i, .058, .078 - .005 * i), m, 14, (0, 0, -s * (.35 + .12 * i)), True)
        d.boule((s * .19, .884, 0), .014, m, 8)
        d = e.dur(n + "2", "rang_3_5")
        a, b = V((s * .216, .625, -.008)), V((s * .233, .52, .035))
        d.tube([a, lerp(a, b, .5), b], [.05, .049, .041], m, 12, 2, bout=False)
        for t in (0, 1):
            d.tore(lerp(a, b, t), .05 - .009 * t, .005, m, (.35, 0, s * .15), 14, 5)
        if not spectre:
            k = e.dur("jambe_" + ("g" if s < 0 else "d") + "2", "rang_4_5")
            k.boule((s * .083, .255, .045), (.045, .05, .03), m, 10)
            k.lame([(-.036, -.13), (.036, -.13), (.042, .0), (0, .03), (-.042, .0)], .016, m, Matrix.Translation((s * .086, .2, .055)) @ Euler((.05, s * .1, 0)).to_matrix().to_4x4())
    d = e.dur("buste", "rang_3_5")
    d.tour([(.128, .6), (.158, .68), (.165, .76), (.135, .83), (.085, .86)], m, 22, (0, 0, .002), (1.0, .8), arc=(-1.25, 1.25))
    d.lame([(0, .05), (.03, 0), (0, -.06), (-.03, 0)], .014, m, Matrix.Translation((0, .74, .136)))
    b = e.dur("bassin", "rang_2_5")
    b.boule((0, .487, .118 if not spectre else .15), (.034, .03, .014), m, 12)
    b.tore((0, .487, .13 if not spectre else .16), .021, .005, m, (PI / 2, 0, 0), 14, 5)
    d = e.dur("tete", "rang_3_4")
    d.tore(R.p(0, .062, -.006), .112 if not spectre else .15, .0075, m, (R.rot[0] - .12, 0, 0), 26, 6)
    d.lame([(0, .035), (.018, 0), (0, -.03), (-.018, 0)], .01, m, Matrix.Translation(R.p(0, .078, .104 if not spectre else .138)))
    d = e.dur("tete", "rang_5_5")
    r = .116 if not spectre else .15
    d.tour([(r, .0), (r * 1.03, .02), (r * 1.06, .042)], m, 24, R.p(0, .075, -.008))
    d.tour([(r * .97, .0), (r, .02), (r * 1.03, .042)], m, 24, R.p(0, .075, -.008))
    for i in range(8):
        a = TAU * i / 8
        o = R.p(math.sin(a) * r * 1.045, .112, -.008 + math.cos(a) * r * 1.045)
        d.cone(o, (math.sin(a) * .012, .085 if i % 2 == 0 else .05, math.cos(a) * .012), .017, m, 5)
        if i % 2 == 0:
            d.boule(o + V((math.sin(a) * .014, .092, math.cos(a) * .014)), .0095, m, 6)


def bras_mains(e, peau, tissu, L, nus=False):
    G = {}
    for s in (-1, 1):
        n = "bras_" + ("g" if s < 0 else "d")
        S, C, W = (e.os_[n + x][0] for x in ("", "2", "3"))
        ch = peau if nus else tissu
        k = 1.0 if not nus else 1.08
        ch.boule(n, S + V((s * .008, -.004, 0)), (.054 * k, .058 * k, .054 * k))
        ch.tube([n, n, n + "2", n + "2"], [S, lerp(S, C, .5) + V((0, 0, .006)), C, lerp(C, W, .35), W], [.046 * k, .045 * k, .037 * k, .041 * k, .03 * k], seg=12)
        M = W + V((s * .003, -.034, .014))
        G[s] = M + V((0, 0, .012))
        peau.tube(n + "3", [W, M], [.024, .028], seg=10)
        peau.boule(n + "3", M, (.022, .034, .03))
        for i in range(4):                                           # poing à demi fermé
            q = M + V((s * .006, -.022, (i - 1.4) * .0145 + .006))
            peau.tube(n + "3", [q, q + V((s * .003, -.018, .003)), q + V((-s * .014, -.026, .004))], [.009, .0088, .007], seg=6, n=4)
        peau.tube(n + "3", [M + V((-s * .004, .004, .024)), M + V((-s * .016, -.016, .036))], [.0105, .008], seg=6, n=3)
    return G


def heros(e, L):
    key, body, gear = L["key"], L["body"], L.get("gear")
    if body == "spectre":
        return spectre(e, L)
    kit = L.get("kit") or {}
    f, robe, arm, dem, neph, ang = key in FEMMES or kit.get("f"), key in ROBE or kit.get("r"), key in ARMURE or kit.get("a"), body == "demon", body == "nephilim", body == "angel"
    os_corps(e)
    c1, c2, cs = L["cloth"], L["cloth2"], L["skin"]
    if not dem:                                                      # carnation soutenue : le soleil du jeu éclaircit beaucoup
        cs = mixc(cs, 0xB06A44 if not neph else 0x8A6A78, .32)
    peau = e.chair("peau", lot4.peau(key) or chair_mat("ecailles" if key == "demon_abyss" else "lisse" if not dem else "peau", 1.2), cs, lum(cs, .85), 4200)
    tissu = e.chair("tissu", chair_mat("peau", 1.6), c1, lum(c1, .75), 3200)
    cuir, or_, acier = e.mat("cuir", 0x6A4426, 0x3E2614), e.mat("or", 0xE6BC52, 0xB88A2C), e.mat("acier", 0xC4CAD4, 0x868E9A, bump=.25)
    e2 = e.mat("etoffe2", c2, lum(c2, .6), "noise", 12, bump=.35)
    e1 = e.mat("etoffe1", c1, lum(c1, .65), "noise", 12, bump=.35)
    trim = or_ if ang or key in ("human_corsair", "human_ronin", "human_noble", "human_mage", "human_paladin", "nephilim_eclipse", "nephilim_ivory") or kit.get("au") else e2
    # tête
    peau.tube("tete", [(0, .84, -.01), (0, .92, .0)], [(.05 if not f else .042, .046), (.046 if not f else .038, .042)], seg=12)
    oeil = kit.get("o") or YEUX.get(key, IRIS[body])
    R = visage(e, {"p": {}, "c": [cs, cs, oeil]}, peau, "tete", (0, .99, .008), 0, 1.02 if not f else .97, cs, "human" if not dem else "elfe", oeil=oeil)
    if neph:
        for s, c in ((-1, 0xFFD36A), (1, 0xFF3B1A)):
            e.lueur("tete").boule(R.p(s * .0365, .02, .0935), .0085, e.glow(c, 1.8), 8)
    if key in CAPUCHE:
        capuche(e, e2 if key != "nephilim_oracle" else e1, e.mat("doublure", lum(c2 if key != "nephilim_oracle" else c1, .4), lum(c2, .25)), trim if key not in ("human_ranger", "human_druid") else None)
        if key in ("human_mage", "human_archer", "nephilim_oracle"):
            for s in (-1, 1):
                e.dur("tete").tube([R.p(s * .06, .08, .08), R.p(s * .09, -.02, .09), R.p(s * .075, -.15, .1), R.p(s * .06, -.24, .095)], [.018, .024, .019, .002], e.mat("cheveux", L["hair"], lum(L["hair"], .55), "wave", 34, bump=.7), 6, 9, (1, .7))
        if key == "nephilim_oracle":                                 # voile sur les yeux
            e.dur("tete").nappe([[R.p(math.sin(a) * .103, y, -.008 + math.cos(a) * .108) for a in [-1.5 + 3 * j / 10 for j in range(11)]] for y in (.045, .02, -.006)], e2, .006)
    else:
        style = kit["h"] if kit.get("h") else "long" if key == "demon_nocturne" else "crete" if dem else {"human": "court", "human_noble": "mi", "human_mercenary": "court", "human_paladin": "mi", "angel_valkyrie": "queue", "angel_justice": "queue", "angel_phoenix": "mi", "human_ronin": "court", "human_corsair": "mi", "nephilim_inquisitor": "mi", "angel_storm": "mi", "angel_ember": "mi", "angel": "mi", "nephilim_eclipse": "mi", "nephilim_verdigris": "court"}.get(key, "long" if f or neph else "court")
        if key not in ("demon_magma", "demon_bone") and kit.get("t") not in lot5.SANS_CHEVEUX:                                     # crinière de feu, crâne de bête
            coiffure(e, R, L["hair"], style, key in lot4.COIFFES or kit.get("t") in lot5.CHAPEAUX)
    if key in ("human_mercenary", "human_paladin", "human_corsair", "nephilim_inquisitor") or kit.get("b") == 1:                  # barbe courte
        for q in range(15):
            a = (q % 5 - 2) / 2
            e.dur("tete").cone(R.p(a * .062, -.055 - .014 * (q // 5), .085 - .035 * abs(a)), R.d(a * .01, -.045, .008), .016, e.mat("cheveux", L["hair"], lum(L["hair"], .55), "wave", 34, bump=.7), 4, plat=(1, .6))
    if kit.get("b") == 2:
        lot5.barbe_longue(e, R, L["hair"])
    # torse
    T = tissu if not dem or arm else peau
    lt = .118 if not f else .098
    T.tube(["bassin", "buste", "buste", "buste"], [(0, .44, 0), (0, .56, .004), (0, .7, .008), (0, .81, -.004), (0, .865, -.006)], [(.112, .086), (lt * .94, .076), (.138 if not f else .118, .094 if not f else .088), (.128 if not f else .112, .074), (.06, .05)], seg=20)
    if f:
        for s in (-1, 1):
            T.boule("buste", (s * .048, .715, .07), (.047, .045, .042))
    if dem and not arm:                                              # torse nu musclé, bandoulière
        for s in (-1, 1):
            peau.boule("buste", (s * .055, .745, .066), (.058, .045, .034), rot=(0, 0, s * .15))
            for i in range(3):
                peau.boule("buste" if i else "bassin", (s * .027, .57 + .042 * i, .074), (.026, .02, .016))
            peau.boule("buste", (s * .1, .83, -.02), (.06, .034, .048), rot=(0, 0, -s * .4))
        e.dur("buste").tube([(.1, .845, .055), (.03, .74, .118), (-.07, .6, .092)], .014, cuir, 6, 10, (1, .5))
        e.dur("buste").tube([(.1, .845, -.06), (.03, .74, -.1), (-.07, .6, -.085)], .014, cuir, 6, 10, (1, .5))
        e.dur("buste").boule((.03, .74, .125), (.024, .024, .01), e.mat("os", 0xDCCFB2, 0xA8946E), 8)
        marq = e.glow(oeil, 1.0) if key in ("demon_sulfur", "demon_abyss", "demon_ash", "demon_frost") else None
        if marq:                                                     # runes ardentes
            cc = {"demon_abyss": 0x40D0FF, "demon_frost": 0x9AE8FF, "demon_sulfur": 0xFFC020}.get(key, 0xFF6A20)
            for s in (-1, 1):
                e.lueur("buste").tube([(s * .03, .795, .088), (s * .075, .775, .096), (s * .095, .73, .082)], [.003, .006, .002], e.glow(cc, 1.4), 4, 8)
                e.lueur("bras_" + ("g" if s < 0 else "d")).tube([(s * .206, .79, .036), (s * .235, .75, .03), (s * .232, .7, .03)], [.002, .006, .002], e.glow(cc, 1.4), 4, 6)
    G = bras_mains(e, peau, tissu, L, nus=dem and not arm or key in ("angel_valkyrie",))
    # jambes et bottes
    b = L["boots"]
    for s in (-1, 1):
        n = "jambe_" + ("g" if s < 0 else "d")
        x = s * .078
        tissu.tube([n, n, n + "2"], [(x * .95, .46, 0), (x, .36, .01), (x * 1.05, .25, .014), (x * 1.08, .15, -.002)], [.068, .062, .048, .043], seg=12, dos=lum(c1, .85) if not dem else c1)
        tissu.tube(n + "2", [(x * 1.06, .2, .002), (x * 1.08, .13, -.004), (x * 1.08, .055, .0)], [.052, .047, .043], dos=b, ventre=lum(b, .7), seg=12)
        tissu.tube(n + "2", [(x * 1.08, .038, -.022), (x * 1.1, .036, .03), (x * 1.13, .03, .085)], [(.04, .036), (.043, .034), (.034, .026)], dos=b, ventre=lum(b, .6), seg=12)
        d = e.dur(n + "2")
        d.boule((x * 1.1, .008, .03), (.041, .009, .085), e.mat("semelle", 0x1E1610, 0x120C08))
        d.tour([(.056, .0), (.06, .012), (.057, .036)], e.mat("revers", lum(b, 1.35), b), 14, (x * 1.06, .195, .004))
        d.tour([(.05, .0), (.052, .036)], e.mat("revers", lum(b, 1.35), b), 14, (x * 1.06, .195, .004))
        for y in (.09, .14):
            d.tore((x * 1.08, y, -.002), .0485, .005, cuir, (0, 0, 0), 14, 4)
            d.boite((x * 1.08 + s * .02, y, .046), (.014, .016, .006), or_ if ang else acier)
        if dem:                                                      # jambières d'os
            for i in range(2):
                d.cone((x * 1.08, .17 - .06 * i, .045), (0, .04, .035), .012, e.mat("os", 0xDCCFB2, 0xA8946E), 5)
    # bas de la tenue
    J = e.dur(poids_jupe)
    ombre = e.mat("ombre", lum(c1, .35), lum(c1, .22))
    ox = 1.0, .82
    if robe:
        pr = [(.118, .5), (.135, .4), (.165, .22), (.2, .045)]
        J.tour(pr, e1, 34, ech=ox, plis=.07, nplis=11)
        J.tour([(r - .007, y) for r, y in pr], ombre, 34, ech=ox, plis=.07, nplis=11)
        J.tour([(.1975, .075), (.205, .036)], trim, 34, ech=ox, plis=(.062, .072), nplis=11)
        J.nappe([[(x * (1 + .7 * w), .5 - .42 * w, (.102 + .064 * w) * (1 - .1 * abs(x) * 20 * .1) + .004) for x in (-.034, 0, .034)] for w in (0, .33, .66, 1)], e2, .008)
        for s in (-1, 1):
            J.tube([(s * .036, .5, .1), (s * .044, .3, .135), (s * .062, .08, .168)], .005, trim, 5, 8)
    elif neph:                                                       # long manteau fendu, bicolore
        for s, m in ((-1, e1), (1, e2)):
            a0, a1 = (PI + .02, TAU - .32) if s < 0 else (.32, PI - .02)
            pr = [(.12, .5), (.14, .38), (.17, .22), (.2, .1)]
            J.tour(pr, m, 18, ech=ox, plis=.05, nplis=9, arc=(a0, a1))
            J.tour([(r - .007, y) for r, y in pr], ombre, 18, ech=ox, plis=.05, nplis=9, arc=(a0, a1))
        J.tour([(.112, .49), (.12, .36)], e1, 24, ech=ox)
    else:
        lg = .33 if not dem else .36
        if dem and not arm:                                          # pagne
            for z in (1, -1):
                J.nappe([[(x * (1 - .15 * w), .485 - .23 * w, z * (.1 + .02 * w) + .005 * math.cos(x * 70)) for x in (-.07, -.025, .025, .07)] for w in (0, .5, 1)], e2, .009)
        else:
            pr = [(.118, .5), (.132, .42), (.155, lg)]
            J.tour(pr, e1 if not arm else e2, 30, ech=ox, plis=.06, nplis=9)
            J.tour([(r - .007, y) for r, y in pr], ombre, 30, ech=ox, plis=.06, nplis=9)
            J.tour([(lerp(.132, .155, 1 - .024 / (.42 - lg)) + .004, lg + .024), (.159, lg - .006)], trim, 30, ech=ox, plis=(.046, .06), nplis=9)
    if neph:                                                         # écharpe en travers
        for z in (1, -1):
            e.dur("buste").tube([(-.105, .86, .05 * z), (-.02, .73, .108 * z), (.095, .56, .078 * z)], [.03, .034, .03], e2, 6, 10, (1, .3))
    e.dur("bassin").tour([(.122, .468), (.128, .487), (.122, .508)], cuir if not ang else or_, 26, ech=ox)
    e.dur("bassin").boite((0, .487, .106), (.045, .036, .012), or_ if ang or trim is or_ else acier)
    if not robe and not neph:
        for x, z in ((-.09, .068), (.1, .055)):
            e.dur("bassin").boite((x, .455, z), (.044, .05, .03), cuir, (0, x * 6, 0), .85)
            e.dur("bassin").boite((x, .478, z + .004), (.048, .012, .034), e.mat("revers_cuir", 0x8A5A34, 0x5A3820), (0, x * 6, 0))
    # col, manches, plastron
    if not dem:
        e.dur("buste").tour([(.075, .845), (.062, .875), (.066, .898)], trim, 18, (0, 0, -.004), (1, .88))
        e.dur("buste").tour([(.07, .845), (.057, .875), (.061, .898)], ombre, 18, (0, 0, -.004), (1, .88))
        if not neph and not arm:
            e.dur("buste").tube([(0, .855, .056), (0, .76, .1 if not f else .108), (0, .62, .088), (0, .51, .098)], .0055, trim, 5, 12)
    for s in (-1, 1):
        n = "bras_" + ("g" if s < 0 else "d") + "2"
        W = V((s * .23, .535, .03))
        if robe:                                                     # manches évasées
            a = V((s * .212, .65, -.018))
            e.dur(n).tube([a, W + V((0, .02, 0)), W + V((s * .004, -.03, .008))], [.04, .055, .075], e1, 14, 5, (1, .85), bout=False)
            e.dur(n).tube([a, W + V((0, .02, 0)), W + V((s * .004, -.03, .008))], [.036, .049, .068], ombre, 14, 5, (1, .85), bout=False)
            e.dur(n).tore(W + V((s * .004, -.028, .007)), .073, .006, trim, (.4, 0, s * .15), 18, 5, ech=(1, 1, .85))
        else:
            e.dur(n).tube([(s * .218, .615, -.004), W], [.0445, .037], cuir if not dem else e.mat("os", 0xDCCFB2, 0xA8946E) if not arm else acier, 12, 2)
            for t in (.15, .5, .85):
                e.dur(n).tore(lerp(V((s * .218, .615, -.004)), W, t), .0445 - .0065 * t, .004, trim if not dem else cuir, (.38, 0, s * .15), 12, 4)
    if arm:
        m = {"human_mercenary": e.mat("plate", 0x4A4E56, 0x2A2C32), "demon_warlord": e.mat("plate", 0x5A3A34, 0x301C18), "human_ronin": e.mat("plate", 0x9A1C26, 0x4A0C12), "demon_nocturne": e.mat("plate", 0x4A2A6A, 0x20102E), "angel_justice": e.mat("plate", 0xF4F0E6, 0xC8BFA8)}.get(key, acier if not kit else e.mat("plate", *((0xE0B850, 0x9A7428) if kit.get("au") and body != "human" else (0x3A3A44, 0x1E1E26) if dem or kit.get("noir") else (0xB8C0CC, 0x7A828E)), bump=.3))
        d = e.dur("buste")
        for s, k in ((1, 0), (1, -.006)):
            d.tour([(.112 + k, .54), (.142 + k, .66), (.156 + k, .75), (.14 + k, .825), (.085 + k, .858)], m if k == 0 else ombre, 24, (0, 0, .004), (1, .82))
        d.tube([(-.13, .8, .072), (0, .765, .135), (.13, .8, .072)], .006, trim, 5, 12)
        d.tube([(-.1, .58, .055), (0, .545, .1), (.1, .58, .055)], .006, trim, 5, 12)
        d.lame([(0, .055), (.032, .01), (0, -.05), (-.032, .01)], .012, trim if trim is or_ else e2, Matrix.Translation((0, .69, .13)))
        for s in (-1, 1):
            q = e.dur("bras_" + ("g" if s < 0 else "d"))
            for i in range(2):
                q.boule((s * (.168 + .012 * i), .832 - .03 * i, 0), (.068, .052, .07), m, 12, (0, 0, -s * (.35 + .1 * i)), True)
            t = e.dur("jambe_" + ("g" if s < 0 else "d"))
            t.boule((s * .1, .4, .02), (.05, .075, .068), m, 10, (0, 0, s * .15))
            t = e.dur("jambe_" + ("g" if s < 0 else "d") + "2")
            t.boule((s * .083, .25, .036), (.04, .042, .032), m, 10)
            if key == "demon_warlord":
                q.cone((s * .19, .88, 0), (s * .07, .08, 0), .02, e.mat("os", 0xDCCFB2, 0xA8946E), 6, (s * .02, 0, 0))
    # attributs de race
    if body == "human":
        cape(e, c2 if key not in ("human_noble", "human_paladin", "human_mage", "human_corsair") else {"human_noble": 0x3A1028, "human_paladin": 0x8A1A24, "human_mage": 0x14285E}.get(key, 0x7A1C22), .62 if key not in CAPUCHE else .5, trim if trim is or_ else None)
    if ang:
        D = {"p": {}, "c": [mixc(0xF4F4F8, c2, .08) if key != "angel_star" else 0xC8D4FF, 0xFFFFFF, mixc(c2, 0xFFFFFF, .25)]}
        D = lot4.plumes(key) or ({"p": {}, "c": [0x24202A, 0x3A3442, 0x7A1424]} if kit.get("noir") else None) or D
        ailes(e, D, "feather", .52, lambda s: (s * .045, .78, -.09), "buste", base=.42, amp=.1, v=1.3, sweep=.55, pitch=.95)
        ailes(e, D, "feather", .34, lambda s: (s * .04, .62, -.09), "buste", base=-.15, amp=.1, v=1.3, sweep=.55, pitch=.95, nom="aile2", noeud="vol_5_5")
        h = e.os("halo", (0, 1.19, -.03), "tete")
        e.bouge(h, "py", 0, .008, 1.5)
        e.lueur(h).tore((0, 1.19, -.03), .098, .0085, e.glow(0xFFD98A if not kit.get("noir") else 0xFF3040, 1.8), (-.2, 0, 0), 32, 6)
    if dem or neph:
        corne = lot4.corne(e, key) or (e.mat("corne", 0x3A2A28, 0x1A1010) if key != "demon_frost" else e.mat("corne", 0xBFE4F4, 0x6AA8C8))
        h = e.os("cornes", R.p(0, .08, 0), "tete")
        for s in ((-1, 1) if dem else (1,)):
            P = [R.p(s * .06, .085, .03), R.p(s * .105, .15, .02), R.p(s * .13, .23, -.03), R.p(s * .105, .3, -.05)]
            if key in ("demon_blood", "demon_warlord"):
                P = [R.p(s * .07, .075, .02), R.p(s * .15, .1, .02), R.p(s * .2, .17, .06), R.p(s * .19, .26, .09)]
            elif key == "demon_abyss":
                P = [R.p(s * .07, .08, .0), R.p(s * .13, .12, -.07), R.p(s * .16, .06, -.13), R.p(s * .17, -.02, -.08)]
            P = lot4.trace_cornes(key, R, s) or P
            d = e.dur(h)
            d.tube(P, [.026, .021, .014, .001], corne, 8, 12)
            q = spline([tuple(p) for p in P], 12)
            for i in range(1, 7):
                d.tore(q[i], .0265 - .0022 * i, .003, corne, V((0, 1, 0)).rotation_difference(V(q[i + 1]) - V(q[i - 1])).to_euler(), 8, 4)
    if dem:
        D = {"p": {}, "c": [mixc(cs, c1, .5), c2, mixc(oeil, c1, .3)]}
        ailes(e, D, "bat", .6, lambda s: (s * .05, .79, -.085), "buste", base=.38, amp=.12, v=1.2, sweep=.55, pitch=.95, noeud="vol_3_5")
        P = [V((0, .47, -.075)), V((0, .36, -.18)), V((0, .22, -.27)), V((0, .16, -.4)), V((0, .22, -.52)), V((0, .33, -.56))]
        n = []
        for i in range(5):
            n.append(e.os(f"fouet_{i}", P[i], n[-1] if n else "bassin"))
            e.bouge(n[-1], "y", 0, .16, 1.4, -i * .6)
        peau.tube(n, P, [.03, .024, .019, .015, .012, .009], seg=8, n=20, dos=lum(cs, .7))
        e.dur(n[-1]).lame([(0, .1), (.036, .015), (.012, .0), (-.012, .0), (-.036, .015)], .011, corne, Matrix.Translation(P[-1] - V((0, .01, 0))) @ Euler((-.2, PI / 2, 0)).to_matrix().to_4x4())
        if not arm:
            for s in (-1, 1):
                q = e.dur("bras_" + ("g" if s < 0 else "d"))
                q.boule((s * .17, .84, 0), (.062, .046, .064), e2, 12, (0, 0, -s * .4), True)
                for i in (-1, 0, 1):
                    q.cone((s * .185, .872, i * .032), (s * .035, .055, i * .012), .012, e.mat("os", 0xDCCFB2, 0xA8946E), 5)
    if neph:                                                         # une aile de plumes, une aile de membrane, demi-auréole
        gauche = {"p": {}, "c": [0xF0EEF6, 0xFFFFFF, mixc(c1, 0xFFFFFF, .4)]}
        droite = {"p": {}, "c": [mixc(c2, 0x2A0A14, .5), c2, c2]}
        for s, D, g in ((-1, gauche, "feather"), (1, droite, "bat")):
            avant = (len(e.durs), len(e.mouv), dict(e.os_))
            ailes(UnCote(e, s), D, g, .5 if s < 0 else .56, lambda q: (q * .045, .78, -.088), "buste", base=.4, amp=.1, v=1.3, sweep=.55, pitch=.95)
        h = e.os("halo", (0, 1.17, -.03), "tete")
        e.bouge(h, "py", 0, .008, 1.5)
        e.lueur(h).tore((0, 1.17, -.03), .1, .0085, e.glow(0xFFC766, 1.7), (-.2, PI * .55, 0), 20, 6, PI * .95)
    ornements(e, R)
    if gear:
        equipement(e, gear, L, G)
    lot4.parure(e, L, R, G)
    lot5.parure(e, L, R, G)
    e.selle = None


class UnCote:
    """Ne garde que l'aile d'un côté (Néphilim)."""

    def __init__(self, e, s):
        self.e, self.sfx = e, "aile_" + ("g" if s < 0 else "d")

    def __getattr__(self, n):
        return getattr(self.e, n)

    def os(self, n, *a):
        return self.e.os(n, *a) if n.startswith(self.sfx) else n

    def bouge(self, n, *a):
        if n.startswith(self.sfx):
            self.e.bouge(n, *a)

    def dur(self, os_, noeud="corps"):
        from vivant import Dur
        nom = next(iter(os_(V((0, 0, 0)))))
        return self.e.dur(os_, noeud) if nom.startswith(self.sfx) else Dur(os_)


def spectre(e, L):
    key, gear = L["key"], L.get("gear", "soldier")
    c1, c2, cs = L["cloth"], L["cloth2"], L["skin"]
    if gear == "archange":
        return lot6.archange(e, L, sys.modules[__name__])
    mort = gear == "death"
    os_corps(e)
    e.assis, e.marche = [["bras_g", "x", -.45], ["bras_d", "x", -.45]], [m for m in e.marche if m[0].startswith("bras") or m[0] == "buste"]
    e.bouge("bassin", "py", .05, .03, 1.4)
    e.pas("bassin", "x", .22, PI / 2, 0)
    c1b = mixc(c1, c2, .3)                                           # assez clair pour lire les plis
    drap, trim = e.mat("drap", c1b, lum(c1b, .6), "noise", 10, bump=.5), e.mat("etoffe2", lum(c2, 1.15), lum(c2, .7), "noise", 12, bump=.35)
    ombre, os_ = e.mat("ombre", 0x0A0A0E, 0x050508), e.mat("os", cs, lum(cs, .7), bump=.4)
    tissu = e.chair("tissu", chair_mat("peau", 1.6), c1b, lum(c1b, .7), 2600)
    main = e.chair("peau", chair_mat("lisse", 1.2), cs, lum(cs, .8), 2600)
    tissu.tube(["bassin", "buste", "buste"], [(0, .46, 0), (0, .62, .0), (0, .78, 0), (0, .87, -.005)], [(.125, .1), (.115, .088), (.145, .092), (.075, .06)], seg=18)
    # robe en lambeaux : quatre os qui ondulent
    for i in range(4):
        a = TAU * i / 4
        n = e.os(f"robe_{i}", (math.sin(a) * .1, .42, math.cos(a) * .1), "bassin")
        e.bouge(n, "x", 0, .07, 1.3, i * 1.5)
        e.bouge(n, "z", 0, .06, 1.1, i * 1.5 + 1)

    def w(p):
        t = smooth(p[1], .42, .15)
        a = (math.atan2(p[0], p[2]) / TAU * 4) % 4
        i, u = int(a) % 4, a % 1
        return {"bassin": 1 - t + .001, f"robe_{i}": t * (1 - u) + .001, f"robe_{(i + 1) % 4}": t * u + .001}
    d = e.dur(w)
    N = 40
    for k, m in ((0, drap), (.009, ombre)):
        g = []
        for i, y in enumerate((.52, .4, .28, .17, .08)):
            r = (.13, .15, .185, .225, .25)[i] - k
            g.append([(r * (1 + .07 * i / 4 * math.sin(9 * TAU * j / N)) * math.sin(TAU * j / N), y - (.075 * (j % 4 == 0) + .045 * (j % 4 == 2) + .03 * math.sin(j * 1.7) if i == 4 else 0), r * .86 * (1 + .07 * i / 4 * math.sin(9 * TAU * j / N)) * math.cos(TAU * j / N)) for j in range(N + 1)])
        d.nappe(g, m, .004)
    for i in range(9):                                               # bandelettes déchirées
        a = TAU * i / 9 + .2
        r = .165
        d.nappe([[((r + .075 * t) * math.sin(a + x) * (1 + .05 * t), .43 - .34 * t - .02 * (i % 3), (r + .075 * t) * .88 * math.cos(a + x)) for x in (-.11 * (1 - .7 * t), .11 * (1 - .7 * t))] for t in (0, .35, .7, 1)], trim, .006)
    e.dur("bassin").tour([(.138, .475), (.143, .493), (.138, .512)], e.mat("cuir", 0x4A3828, 0x2A1E14), 24, ech=(1, .82))
    for i in range(3):                                               # chaînes
        for j in range(5):
            a = -.7 + i * .7
            t = j / 4
            e.dur("bassin").tore((math.sin(a) * .15, .47 - .05 * math.sin(PI * t) - .0 * j, .118 * math.cos(a) + .012), .012, .0032, e.mat("fer", 0x5A5E66, 0x2A2C32), (PI / 2 * (j % 2), t * 2, 0), 8, 4) if i == 1 else None
    # tête : crâne sous la capuche
    R = Repere((0, .99, .01), .05, 1.0)
    main.boule("tete", R.p(0, .02, -.005), (.082, .084, .092))
    main.boule("tete", R.p(0, -.035, .045), (.05, .038, .038))
    main.boule("tete", R.p(0, -.082, .046), (.036, .02, .034))
    for s in (-1, 1):
        main.boule("tete", R.p(s * .055, -.015, .045), (.018, .013, .03))
        e.dur("tete").boule(R.p(s * .033, .01, .074), (.0225, .0215, .02), ombre, 10)
        e.lueur("tete").boule(R.p(s * .033, .01, .089), .0105, e.glow(0xC9A8FF if mort else lot4.REGARD[gear] if gear in lot4.REGARD else L["kit"]["x"] if L.get("kit") else 0xFFD070 if gear in ("king", "lantern") else 0x9FDCFF, 2.6), 8)
        for i in range(3):
            e.dur("tete").boite(R.p(s * (.0065 + .0125 * i), -.06, .083 - .005 * i), (.01, .022, .008), e.mat("dents", 0xE8DFC8, 0xB8A888))
    e.dur("tete").cone(R.p(0, -.025, .083), R.d(0, .034, -.004), .012, ombre, 3)
    capuche(e, drap, ombre, trim)
    G = bras_mains(e, main, tissu, L)
    for s in (-1, 1):                                                # larges manches
        n = "bras_" + ("g" if s < 0 else "d")
        a, W = V((s * .205, .67, -.015)), V((s * .23, .53, .03))
        for k, m in ((0, drap), (.007, ombre)):
            e.dur(n + "2").tube([a, lerp(a, W, .6), W + V((s * .006, -.045, .0))], [.044 - k, .064 - k, .092 - k], m, 16, 6, (1, .9), bout=False)
        for i in range(6):
            q = TAU * i / 6
            e.dur(n + "2").cone(W + V((s * .006 + math.cos(q) * .086, -.045, math.sin(q) * .075)), (math.cos(q) * .012, -.05 - .025 * (i % 2), math.sin(q) * .01), .02, drap, 4, plat=(1, .4))
        e.dur(n + "2").tore(W + V((s * .005, -.04, .002)), .09, .005, trim, (.25, 0, s * .12), 18, 4, ech=(1, 1, .9))
    fer = e.mat("fer", 0x5A5E66, 0x2A2C32) if gear != "king" else e.mat("or", 0xE6BC52, 0xB88A2C)
    if gear in ("soldier", "king"):
        for s in (-1, 1):
            q = e.dur("bras_" + ("g" if s < 0 else "d"))
            for i in range(3):
                q.boule((s * (.176 + .013 * i), .83 - .03 * i, 0), (.074 - .004 * i, .056, .078), fer, 12, (0, 0, -s * (.35 + .12 * i)), True)
        e.dur("buste").tour([(.125, .58), (.155, .7), (.16, .77), (.12, .83)], fer, 20, (0, 0, .002), (1, .76), arc=(-1.3, 1.3))
    else:                                                            # pèlerine à breloques d'os
        for i in range(7):
            a = -1.1 + i * .37
            e.dur("buste").tube([(math.sin(a) * .16, .8, math.cos(a) * .118), (math.sin(a) * .172, .73, math.cos(a) * .132)], [.007, .004], os_, 5, 1)
    if gear == "king":
        o = e.mat("or", 0xE6BC52, 0xB88A2C)
        for r in (.15, .143):
            e.dur("tete").tour([(r, 0), (r * 1.03, .045)], o, 22, (0, 1.075, -.01))
        for i in range(7):
            a = TAU * i / 7
            e.dur("tete").cone((math.sin(a) * .152, 1.115, -.01 + math.cos(a) * .152), (math.sin(a) * .015, .08, math.cos(a) * .015), .02, o, 5)
        e.lueur("tete").boule((0, 1.1, .148), .016, e.glow(0xFF4050, 1.6), 8)
    if mort:                                                         # couronne d'épines
        ep = e.mat("epine", 0x3A3044, 0x1A1420)
        e.dur("tete").tore((0, 1.075, -.01), .145, .011, ep, (0, 0, 0), 26, 6)
        for i in range(12):
            a = TAU * i / 12
            e.dur("tete").cone((math.sin(a) * .147, 1.078, -.01 + math.cos(a) * .147), (math.sin(a) * .055, .1 if i % 2 else .06, math.cos(a) * .055), .014, ep, 5, (0, .02, 0))
    ornements(e, R, True)
    equipement(e, gear, L, G)
    lot4.parure(e, L, R, G)
    lot5.parure(e, L, R, G)


if __name__ == "__main__":
    cat = json.load(open("/in/catalogue.json"))["heros"]
    pats = [a for a in F.ARGS if not a.startswith("--")] or ["*"]
    i, n = next((map(int, a[7:].split("/")) for a in F.ARGS if a.startswith("--part=")), (0, 1))
    for L in [q for q in cat if any(fnmatch.fnmatch(q["key"], p) for p in pats)][i::n]:
        if "--manquants" in F.ARGS and os.path.exists(f"/out/heros_{L['key']}.glb"):
            continue
        e = Etre()
        heros(e, L)
        e.finish("heros_" + L["key"], 1024, voxel=.0062, lissage=4, k=.016, ao_dist=.12, quality=72)
