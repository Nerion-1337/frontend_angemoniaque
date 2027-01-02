"""Créatures du catalogue (front/src/lib/creatureCatalog.js, copié dans catalogue.json) : un sculpteur par plan de corps.

    ./aictl blender workspace/ia_agent/front/modeles/creatures.py --out data/blender/creatures -- [motif…] [--part=i/n] [--manquants]"""
import fnmatch
import json
import math
import os
import random
import sys

sys.path.insert(0, "/in")
import creatures2 as lot2
import forge as F
import numpy as np
from mathutils import Euler, Matrix, Vector
from vivant import PI, TAU, V, Etre, chair_mat, lerp, lum, mixc, smooth, spline


class Repere:
    """Repère de tête : x = côté, y = dessus, z = devant ; pitch > 0 = regarde vers le bas ; échelle k."""

    def __init__(self, o, pitch, k):
        self.o, self.M, self.k, self.rot = V(o), Euler((pitch, 0, 0)).to_matrix(), k, (pitch, 0, 0)

    def p(self, x, y, z):
        return self.o + self.M @ (V((x, y, z)) * self.k)

    def d(self, x, y, z):
        return self.M @ (V((x, y, z)) * self.k)


# ── Têtes ───────────────────────────────────────────────────────────────────
# (longueur ajoutée, rayons (l, h) du museau à la base, au milieu, au bout, hauteur du bout, ouverture de la gueule)
MUSEAU = {"canin": (-.02, (.08, .072), (.054, .05), (.043, .04), -.045, .10), "felin": (-.02, (.088, .074), (.075, .06), (.06, .05), -.04, .13),
          "dragon": (-.02, (.094, .08), (.072, .056), (.064, .05), -.035, .2), "equin": (.02, (.075, .092), (.055, .068), (.053, .058), -.045, .0),
          "ursin": (.0, (.088, .08), (.066, .06), (.053, .05), -.045, .07), "porc": (.0, (.085, .085), (.066, .064), (.056, .054), -.05, .05),
          "lezard": (-.02, (.105, .066), (.088, .05), (.064, .038), -.03, .12), "rhino": (.02, (.1, .105), (.085, .09), (.075, .075), -.075, .0),
          "elephant": (-.16, (.085, .09), (.075, .08), (.065, .07), -.03, .0), "crapaud": (.0, (.15, .08), (.14, .07), (.1, .05), -.02, .06), "taureau": (.03, (.09, .09), (.07, .07), (.07, .06), -.06, .0)}


def yeux(e, os_, R, x, y, z, r, c, pupille=True, k=1.3):
    noir = e.mat("noir", 0x0E0A0A, 0x060404)
    for s in (-1, 1):
        e.dur(os_).boule(R.p(s * x, y, z), r * 1.35 * R.k, noir, 8)
        o = R.p(s * (x + r * 0.2), y + r * 0.06, z + r * 0.42)
        e.lueur(os_).boule(o, r * 1.02 * R.k, e.glow(c, k), 8)
        if pupille:
            e.dur(os_).boule(o + R.d(s * r * 0.55, 0, r * 0.62), (r * 0.42 * R.k, r * 0.62 * R.k, r * 0.4 * R.k), noir, 6, R.rot)


def cornes(e, os_, R, genre, m, k=1.0, col=None):
    T = {"curved": [[0, 0, 0], [.05, .1, -.05], [.09, .2, -.17], [.07, .25, -.31]], "straight": [[0, 0, 0], [.03, .13, -.1], [.05, .25, -.23]],
         "ram": [[0, 0, 0], [.09, .08, -.08], [.17, .02, -.1], [.18, -.09, -.01], [.13, -.11, .07]], "bull": [[0, 0, 0], [.13, .02, .01], [.24, .07, .06], [.27, .2, .1]],
         "antlers": [[0, 0, 0], [.06, .13, -.06], [.15, .25, -.06], [.19, .38, -.02]]}.get(genre)
    if genre == "unicorn":
        e.dur(os_).tube([R.p(0, .1, .085), R.p(0, .25, .15), R.p(0, .43, .22)], [.024 * R.k, .015 * R.k, .001], m, 8)
        for i in range(6):
            t = i / 7
            e.dur(os_).tore(R.p(0, .11 + .3 * t, .09 + .125 * t), (.024 - .02 * t) * R.k, .0035 * R.k, e.mat("or", 0xE6BC52, 0xC89A34), (R.rot[0] + .4, 0, .2), 10, 4)
        return
    if genre == "rhino":
        e.dur(os_).cone(R.p(0, .03, .3), R.d(0, .23, .07), .05 * R.k, m, 9, R.d(0, 0, .05))
        e.dur(os_).cone(R.p(0, .06, .17), R.d(0, .1, .0), .035 * R.k, m, 8)
        return
    if not T:
        return
    for s in (-1, 1):
        d, base = e.dur(os_), (s * .07, .085, -.02)
        pts = [R.p(base[0] + s * x * k, base[1] + y * k, base[2] + z * k) for x, y, z in T]
        r = .034 * k * R.k
        d.tube(pts, [r * (1 - i / (len(pts) - 1)) + .001 for i in range(len(pts))], m, 8, 12)
        if genre in ("ram", "curved", "bull"):                       # anneaux de croissance
            q = spline([tuple(p) for p in pts], 12)
            for i in range(1, 7):
                d.tube([q[i] * .85 + q[i - 1] * .15, q[i] * .85 + q[i + 1] * .15], r * (1 - i / 12) * 1.13, m, 8, 1)
        if genre == "antlers":
            for i, t in ((1, (.0, .12, .09)), (2, (.02, .1, .1)), (2, (.1, .06, -.03))):
                d.cone(pts[i], R.d(s * t[0], t[1] * k, t[2] * k), .013 * R.k, m, 6)


def crocs(e, os_, R, m, z0, z1, x0, x1, y, h, n, bas=True):
    for s in (-1, 1):
        for i in range(n):
            t = i / max(1, n - 1)
            hh = h * (1.7 if i == n - 1 else .8 + .3 * (i % 2))
            e.dur(os_).cone(R.p(s * lerp(x0, x1, t), y, lerp(z0, z1, t)), R.d(0, -hh if bas else hh, .0), .009 * R.k, m, 4)


def tete(e, D, ch, os_, O, pitch, k, genre, sn=.22, **o):
    """Tête de bête ; renvoie son repère."""
    p, c, R = D["p"], D["c"], Repere(O, pitch, k)
    corne, ivoire = e.mat("corne", *o.get("corne", (0x3A302A, 0x1E1816))), e.mat("ivoire", 0xEDE2C8, 0xC8B890)
    if p.get("beak") or genre == "bec":
        ch.boule(os_, R.p(0, .02, 0), (.1 * k, .11 * k, .13 * k), rot=R.rot)
        ch.boule(os_, R.p(0, .065, .05), (.085 * k, .04 * k, .08 * k), rot=R.rot)
        bec = e.mat("bec", 0xD8A030, 0x8A5A18)
        b = e.dur(os_)
        b.tube([R.p(0, .0, .08), R.p(0, .02, .16), R.p(0, .0, .24), R.p(0, -.065, .285)], [.062 * k, .05 * k, .032 * k, .003], bec, 9, 9, (.8, 1))
        b.tube([R.p(0, -.05, .07), R.p(0, -.055, .15), R.p(0, -.05, .215)], [.04 * k, .03 * k, .004], bec, 8, 5, (.9, .6))
        yeux(e, os_, R, .078, .04, .07, .02, c[2])
        return R
    ext, r0, r1, r2, y1, ouv = MUSEAU[genre]
    sn = sn + ext
    ch.boule(os_, R.p(0, .015, -.005), (.105 * k, .105 * k, .13 * k), rot=R.rot)
    K = lambda r: (r[0] * k, r[1] * k)
    ch.tube(os_, [R.p(0, -.005, .05), R.p(0, y1 * .55, .1 + sn * .5), R.p(0, y1, .09 + sn)], [K(r0), K(r1), K(r2)])
    for s in (-1, 1):
        ch.boule(os_, R.p(s * .058, .062, .075), (.036 * k, .02 * k, .045 * k), rot=(pitch + .3, 0, -s * .3))     # arcades
        ch.boule(os_, R.p(s * .07, -.035, .03), (.045 * k, .055 * k, .065 * k), rot=R.rot)                       # joues
    mch = e.os(os_ + "_m", R.p(0, -.05, .02), os_)
    dr = -ouv
    J = lambda y, z: R.p(0, -.075 + y + dr * z, z)
    ch.tube(mch, [J(0, .0), J(-.012, .06 + sn * .45), J(.004, .07 + sn * .92)], [(r0[0] * .8 * k, .034 * k), (r1[0] * .82 * k, .026 * k), (r2[0] * .72 * k, .019 * k)], ventre=c[1], dos=lum(c[1], .55) if ouv else None)
    e.bouge(mch, "x", 0, .05 if ouv else .012, 1.1)
    nez = e.mat("nez", 0x241A18, 0x120C0C)
    zb = .09 + sn + r2[1] * .8
    if genre in ("canin", "felin", "ursin"):
        e.dur(os_).boule(R.p(0, y1 + .018, zb), (.021 * k, .016 * k, .017 * k), nez, 8, R.rot)
    elif genre == "porc":
        e.dur(os_).tube([R.p(0, y1, zb - .02), R.p(0, y1 + .004, zb + .016)], .05 * k, e.mat("groin", 0x8A5A50, 0x5A342E), 12, 1)
        for s in (-1, 1):
            e.dur(os_).boule(R.p(s * .018, y1 + .004, zb + .018), .01 * k, nez, 6)
    else:
        for s in (-1, 1):
            e.dur(os_).boule(R.p(s * r2[0] * .5, y1 + r2[1] * .62, zb - .018), (.011 * k, .008 * k, .014 * k), nez, 6, R.rot)
    if genre in ("canin", "felin", "dragon", "ursin", "lezard") and ouv:
        crocs(e, os_, R, ivoire, .1 + sn * .3, .07 + sn, r1[0] * .85, r2[0] * .62, y1 - r2[1] * .55, .026 if genre != "dragon" else .032, 4)
        M2 = Repere(J(0, 0), pitch + ouv, k)
        crocs(e, mch, M2, ivoire, .08 + sn * .3, .05 + sn * .9, r1[0] * .62, r2[0] * .45, .014, .02, 3, False)
    if not o.get("sans_yeux"):
        haut = {"crapaud": (.085, .1, .05, .034), "equin": (.074, .035, .085, .017), "rhino": (.09, .02, .08, .016), "lezard": (.08, .05, .07, .02)}.get(genre, (.066, .036, .096, .017))
        yeux(e, os_, R, *haut, c[2])
    oreilles, peau = p.get("ears"), e.mat("oreille", lum(c[0], .9), lum(c[0], .6))
    if genre == "equin" or oreilles == "pointy":
        h, ox = (.13, .055) if genre == "equin" else (.13, .072)
        for s in (-1, 1):
            ch.tube(os_, [R.p(s * ox, .08, -.03), R.p(s * (ox + .012), .08 + h * .55, -.045), R.p(s * (ox + .02), .08 + h, -.035)], [(.034 * k, .02 * k), (.028 * k, .014 * k), (.006 * k, .005 * k)])
    if oreilles == "round":
        gros = p.get("trunk")
        for s in (-1, 1):
            if gros:
                g = [[R.p(s * (.09 + .19 * u), .07 - .26 * w + .05 * math.sin(u * 3), -.05 - .07 * u * (1 - w * .4)) for u in (0, .35, .7, 1)] for w in (0, .3, .65, 1)]
                g[3] = [lerp(q, g[2][1], .35) for q in g[3]]
                e.dur(os_).nappe(g, peau, .012)
            else:
                ch.boule(os_, R.p(s * .085, .1, -.02), (.036 * k, .038 * k, .016 * k), rot=R.rot)
    if p.get("horns"):
        cornes(e, os_, R, p["horns"], corne if p["horns"] != "unicorn" else ivoire, o.get("kc", 1.05))
    if p.get("tusks"):
        gros = p["tusks"] == "big"
        for s in (-1, 1):
            q = [(.05, -.08, .1), (.1, -.26, .22), (.11, -.32, .42), (.04, -.2, .56)] if gros else [(.045, -.07, .08 + sn * .75), (.075, -.05, .12 + sn * .85), (.078, .035, .11 + sn * .9)]
            e.dur(os_).tube([R.p(s * x, y, z) for x, y, z in q], [(.032 if gros else .014) * k * (1 - i / len(q)) + .001 for i in range(len(q))], ivoire, 8, 10)
    if p.get("sabers"):
        for s in (-1, 1):
            e.dur(os_).tube([R.p(s * .036, -.06, .05 + sn), R.p(s * .038, -.14, .055 + sn), R.p(s * .034, -.22, .02 + sn)], [.014 * k, .011 * k, .001], ivoire, 6, 6)
    if p.get("trunk"):
        T = [e.os(f"{os_}_t{i}", R.p(0, -.05 - .13 * i, .2 + .02 * i), os_ if i == 0 else f"{os_}_t{i - 1}") for i in range(3)]
        ch.tube(T, [R.p(0, -.03, .12), R.p(0, -.16, .25), R.p(0, -.33, .26), R.p(0, -.5, .33)], [.065 * k, .05 * k, .038 * k, .026 * k])
        for i, t in enumerate(T):
            e.bouge(t, "x", 0, .09, .9, -i * .6)
    if p.get("crest"):
        m = e.mat("crete", c[2], lum(c[2], .6))
        for i in range(6):
            e.dur(os_).cone(R.p(0, .1 - .004 * i * i, .05 - .035 * i), R.d(0, .13 - .012 * i, -.06), .02 * k, m, 5, plat=(.5, 1.2))
    if p.get("whiskers"):
        for s in (-1, 1):
            e.dur(os_).tube([R.p(s * .04, y1, .07 + sn), R.p(s * .16, -.09, .1 + sn), R.p(s * .27, -.03, .0 + sn), R.p(s * .34, -.1, -.08 + sn)], [.008 * k, .006 * k, .004 * k, .001], e.mat("moust", c[1], lum(c[1], .7)), 5, 10)
    if p.get("frill"):                                               # collerette à épines
        m, n = e.mat("voile", mixc(c[2], c[0], .35), lum(mixc(c[2], c[0], .5), .7)), 9
        for s in (-1, 1):
            g = [[R.p(s * r * math.sin(a), .02 + r * math.cos(a), -.05 - .3 * (r - .08)) for a in [.15 + 1.9 * j / n for j in range(n + 1)] for r in [(.08 + (.2 - .03 * (j % 2 == 0)) * u) for j in [round((a - .15) / 1.9 * n)]]] for u in (0, .5, 1)]
            e.dur(os_).nappe(g, m, .006)
            for j in range(0, n + 1, 2):
                a = .15 + 1.9 * j / n
                e.dur(os_).tube([R.p(s * .08 * math.sin(a), .02 + .08 * math.cos(a), -.045), R.p(s * .3 * math.sin(a), .02 + .3 * math.cos(a), -.12)], [.009 * k, .002], corne, 5, 2)
    if genre == "dragon":                                            # épines des joues et du menton
        for s in (-1, 1):
            for i in range(3):
                e.dur(os_).cone(R.p(s * .085, .03 - .04 * i, -.05), R.d(s * .05, -.01 * i, -.1 + .02 * i), .014 * k, corne, 5)
        for i in range(3):
            e.dur(os_).cone(R.p(0, y1 + .055 - .005 * i, .1 + sn * (.75 - .25 * i)), R.d(0, .03, -.015), .011 * k, corne, 5)
    return R


# ── Ailes ───────────────────────────────────────────────────────────────────
def ailes(e, D, genre, span, pos, parent, base=.45, amp=.25, v=1.6, sweep=.2, pitch=0.0, nom="aile", noeud="corps"):
    """Paire d'ailes à plat au repos (u vers le bout, v vers l'avant), deux os par aile ; `pos(s)` = attache."""
    c, fire = D["c"], D["p"].get("fire")
    for s in (-1, 1):
        o = V(pos(s))
        n = f"{nom}_{'g' if s < 0 else 'd'}"
        e.os(n, o, parent)
        cp, sp = math.cos(pitch), math.sin(pitch)
        A = lambda u, w, h=0.0: o + V((s * u * span, h * span * cp + w * span * sp, w * span * cp - h * span * sp))
        e.os(n + "2", A(.44, .3 if genre == "bat" else .06), n)
        W = lambda q, n=n, o=o, s=s: (lambda t: {n: 1 - t, n + "2": t} if 0 < t < 1 else {n + ("2" if t else ""): 1.0})(smooth(s * (q[0] - o[0]) / span, .34, .56))
        for b, k, ph in ((n, 1, 0), (n + "2", .8, -.9)):
            e.bouge(b, "z", s * (base if b == n else -base * .35), s * amp * k, v, ph)
        e.bouge(n, "y", s * sweep)
        d = e.dur(W, noeud)
        if genre == "bat":
            mb = e.mat("membrane", mixc(c[0], c[2], .22), lum(mixc(c[0], c[2], .12), .55), "noise", 9, bump=.35, contrast=.7)
            os2 = e.mat("bras_aile", lum(c[0], .85), lum(c[0], .5))
            corne = e.mat("corne", 0x3A302A, 0x1E1816)
            epaule, coude, poignet = (0, .03), (.2, .13), (.44, .36)
            doigts = [(1.0, .5), (1.04, .06), (.82, -.27), (.5, -.42)]
            d.tube([A(*epaule), A(*coude, .015), A(*poignet, .02)], [.05 * span ** .5 * .8, .035 * span ** .5 * .8, .026 * span ** .5 * .8], os2, 8, 8)
            F2 = [[A(lerp(poignet[0], x, t) + .05 * math.sin(PI * t) * (.4 + i * .1), lerp(poignet[1], y, t) + .05 * math.sin(PI * t), .02 + .045 * math.sin(PI * t * .8) - .03 * t) for t in [j / 6 for j in range(7)]] for i, (x, y) in enumerate(doigts)]
            corps = [A(lerp(.02, .06, t), lerp(.03, -.34, t), 0) for t in [j / 6 for j in range(7)]]
            for f in F2:
                d.tube(f, [.017 * span ** .5 * (1 - j / 8) for j in range(7)], os2, 5, 6)
                d.cone(f[-1], (f[-1] - f[-2]) * .4, .005, corne, 4)
            d.cone(A(.44, .37, .02), A(.47, .5, .04) - A(.44, .37, .02), .014, corne, 6)
            lignes = F2 + [corps]
            for i, (a, b) in enumerate(zip(lignes, lignes[1:])):
                g = []
                for j in range(7):
                    t = j / 6
                    r = []
                    for q in range(6):
                        w = q / 5
                        cr = 1 - .2 * math.sin(PI * w) * t                # bord festonné
                        jj = t * 6 * cr
                        k0 = min(5, int(jj))
                        pa, pb = lerp(a[k0], a[k0 + 1], jj - k0), lerp(b[k0], b[k0 + 1], jj - k0)
                        r.append(lerp(pa, pb, w) - V((0, .035 * span * math.sin(PI * w) * math.sin(PI * min(1, t * .9 + .1)), 0)))
                    g.append(r)
                d.nappe(g, mb, .006)
            g = [[lerp(A(0.02, .03), A(.44, .36, .018), t) * (1 - w) + lerp(A(.02, .0), A(.44, .33, .018), t) * w for t in (0, .5, 1)] for w in (0, 1)]
            d.nappe(g, mb, .006)
        else:
            f1 = e.mat("plume1", c[0], lum(c[0], .7), "wave", 26, stretch=(.4, 2.4, 1), bump=.35, dark=lum(c[0], .62))
            f2 = e.mat("plume2", c[1], lum(c[1], .78), "wave", 26, stretch=(.4, 2.4, 1), bump=.35, dark=lum(c[1], .7))
            f3 = e.mat("plume3", lum(c[0], .55) if not fire else c[2], lum(c[0], .38) if not fire else c[1])
            d.tube([A(0, .02), A(.24, .1, .01), A(.44, .1, .015), A(.72, .05, .01)], [.055 * span ** .5, .045 * span ** .5, .034 * span ** .5, .012], f2, 8, 10)

            def plume(u, w, L, a, larg, mat, h, bout=None):
                q = A(u, w, h)
                racine = W(q)
                dx, dz = math.sin(a), -math.cos(a)
                prof = [(0, .25), (.2, .8), (.55, 1.0), (.82, .8), (1.0, .12)]
                pts, axe = [], []
                for t, l in prof:
                    m = A(u + dx * L * t, w + dz * L * t, h - .05 * L * t * t)
                    lat = A(u - dz * larg * l, w + dx * larg * l, h) - q
                    pts.append((m + lat, m - lat))
                    axe.append(m + V((0, .010, 0)))
                v = [x for a_, b_ in pts for x in (a_, b_)] + axe
                n_ = len(pts)
                fs = []
                for i in range(n_ - 1):
                    a0, b0, a1, b1, m0, m1 = 2 * i, 2 * i + 1, 2 * i + 2, 2 * i + 3, 2 * n_ + i, 2 * n_ + i + 1
                    fs.append([(a0, m0, m1, a1), (m0, b0, b1, m1), (a0, a1, b1, b0)])
                coupe = n_ - 1 if bout is None else n_ - 3
                d.add(v, [f for q_ in fs[:coupe] for f in q_], mat, os_=lambda _: racine)
                if bout is not None:
                    d.add(v, [f for q_ in fs[coupe:] for f in q_], bout, os_=lambda _: racine)
            for i in range(10):                                      # rémiges primaires puis secondaires
                t = i / 9
                plume(lerp(.42, .76, t), lerp(.06, .04, t), lerp(.52, .6, math.sin(t * PI)) * (1 if t < .9 else .8), lerp(.12, 1.3, t ** 1.1), .042, f1, .0 - .004 * i, f3)
            for i in range(8):
                t = i / 7
                plume(lerp(.03, .4, t), .03, lerp(.34, .5, t), lerp(-.1, .1, t), .045, f1, -.002 * i)
            for i in range(12):
                t = i / 11
                plume(lerp(.03, .74, t), .05, lerp(.2, .27, t), lerp(-.1, 1.15, t ** 1.4), .036, f2, .014)
            for i in range(11):
                t = i / 10
                plume(lerp(.03, .7, t), .075, .12, lerp(-.1, 1.0, t ** 1.4), .032, f2, .026)


def queue(e, ch, os0, pts, r, nom="queue", amp=.12, axe="y", v=1.2, dos=None, lag=.6):
    """Queue ou tentacule : un os par segment, ondulation décalée."""
    noms = []
    for i in range(len(pts) - 1):
        noms.append(e.os(f"{nom}_{i}", pts[i], noms[-1] if i else os0))
        e.bouge(noms[-1], axe, 0, amp, v, -i * lag)
    ch.tube(noms, pts, r, dos=dos, seg=12, n=(len(pts) - 1) * 4)
    return noms


def touffes(e, os_, zones, c, rnd, n, L, r):
    """Mèches de pelage couchées vers l'arrière ; zones = [(centre, rayons)…]."""
    m = [e.mat(f"meche{i}", lum(c, k), lum(c, k * .6), "wave", 30, bump=.5) for i, k in enumerate((1.0, .8))]
    for q in range(n):
        o, rr = zones[q % len(zones)]
        a, b = rnd.uniform(0, TAU), rnd.uniform(-.2, 1.2)
        N = V((math.cos(a) * math.cos(b), math.sin(b), math.sin(a) * math.cos(b)))
        p = V(o) + V((N.x * rr[0], N.y * rr[1], N.z * rr[2])) * .93
        d = (N * .55 + V((0, -.25, -.9))).normalized() * L * rnd.uniform(.7, 1.3)
        e.dur(os_).cone(p, d, r, m[q % 2], 4, N * L * .15, plat=(1, .5))


# ── Quadrupèdes ─────────────────────────────────────────────────────────────
GENRE = {"loup": "canin", "warg": "canin", "cerbere": "canin", "hyene": "canin", "ours": "ursin", "sanglier": "porc", "tigre_sabre": "felin", "lion_sables": "felin", "manticore": "felin", "chimere": "felin",
         "rhino_cuirasse": "rhino", "behemoth": "rhino", "mammouth": "elephant", "crapaud": "crapaud", "basilic": "lezard", "salamandre": "lezard", "varan": "lezard", "hydre": "lezard"}


def quad(e, D):
    p, c, key = D["p"], D["c"], D["key"]
    rnd = random.Random(key)
    L, G, legH = p.get("len", 1.1), p.get("girth", 1), p.get("leg", .45)
    K = .75 + .25 * L
    rb, y = .215 * G * K, legH + .2 * G * K
    drag, cheval, wy, rampe, fur = key.startswith("dragon") or key == "wyverne" or p.get("drag"), p.get("horse") or key == "hippogriffe", p.get("wyvern"), p.get("sprawl"), p.get("fur")
    genre = "dragon" if drag else p.get("genre") or ("equin" if p.get("horse") else GENRE.get(key, "canin"))
    motif = "ecailles" if drag or rampe or key == "hydre" or genre in ("dragon", "lezard") else "crapaud" if p.get("toad") else "fourrure" if fur else "roche" if key in ("behemoth", "rhino_cuirasse") else "poil"
    tache = (0x1A120C, "rayures", 1.2) if p.get("stripes") else (c[2] if p.get("fire") else lum(c[1], .55), "taches", 1.0) if p.get("spots") else None
    ch = e.chair("peau", chair_mat(motif, 1.0 if drag else .8 if motif == "roche" else 1.1, tache), c[0], c[1] if not p.get("humanHead") else mixc(c[0], 0xFFF0D0, .5), 7000 if p.get("heads", 1) > 1 else 5500)
    corne, ivoire = e.mat("corne", 0x3A302A, 0x1E1816), e.mat("ivoire", 0xEDE2C8, 0xC8B890)
    e.os("bassin", (0, y, -.05 * L))
    e.os("buste", (0, y, .08 * L), "bassin")
    e.bouge("bassin", "py", 0, .006, 1.5)
    e.bouge("buste", "x", 0, .012, 1.5, .5)
    e.pas("bassin", "py", .018 * L, 0, 0)
    fin = genre in ("canin", "felin") or cheval or drag
    mid = (.12, .72, .78) if fin else (-.05, .95, .95)
    pente = .22 if p.get("slope") else 0
    prof = [(-.43, .16 - pente, .42, .46), (-.3, .1 - pente, .8, .82), (-.06, mid[0], mid[1], mid[2]), (.2, .02 + pente, .92, 1.08), (.35, .12 + pente, .78, .9), (.44, .25 + pente, .5, .58)]
    if p.get("toad"):
        prof = [(-.42, -.25, .6, .4), (-.2, -.1, 1.1, .75), (.1, .05, 1.2, .85), (.35, .1, .95, .7)]
    ch.tube(["bassin", "bassin", "buste", "buste", "buste"][:len(prof) - 1], [(0, y + a * rb, z * L) for z, a, _, _ in prof], [(w * rb, h * rb) for _, _, w, h in prof], seg=22)
    if p.get("hump"):
        ch.boule("buste", (0, y + .85 * rb, .2 * L), (.62 * rb, .55 * rb, .9 * rb))
    # pattes
    ep = .8 if fin else 1.12
    hs = y
    for s in (-1, 1):
        for av in (1, 0):
            if wy and av:
                continue
            n = f"{'av' if av else 'ar'}_{'g' if s < 0 else 'd'}"
            z = (.27 if av else -.29) * L
            x, xo = s * .56 * rb, s * (.17 if rampe else 0)
            if p.get("toad") and not av:
                pts = [(x, hs * .9, z), (x + s * .13, hs * .8, z + .16), (x + s * .15, hs * .35, z - .1), (x + s * .15, .03, z + .04)]
            elif rampe:
                pts = [(x, hs * .92, z), (x + xo * .8, hs * .98, z - .02), (x + xo * 1.2, hs * .4, z + .02), (x + xo * 1.25, .035, z + .05)]
            elif av:
                pts = [(x, hs * .9, z), (x * 1.08, hs * .54, z - .055 * L), (x * .98, hs * .26, z + .005), (x * .98, .045, z + .012)]
            else:
                pts = [(x, hs * .9, z), (x * 1.1, hs * .56, z + .075 * L), (x, hs * .3, z - .06 * L), (x, .045, z - .025 * L)]
            e.os(n, pts[0], "buste" if av else "bassin")
            e.os(n + "2", pts[1], n)
            e.os(n + "3", pts[2], n + "2")
            rr = [.5 * rb * ep, .3 * rb * ep, .19 * rb * ep, .17 * rb * ep]
            if cheval:
                rr = [.46 * rb, .27 * rb, .15 * rb, .15 * rb]
            ch.tube([n, n + "2", n + "3"], pts, rr, seg=12, n=12)
            ch.boule(n, (x * .95, lerp(hs, pts[1][1], .3), z + (0 if av else .01)), (.36 * rb, .72 * rb * (1 if not rampe else .6), (.5 if av else .62) * rb))
            pied, gp = V(pts[3]), .24 * rb * (1 if not (G > 1.3 and not p.get("toad")) else 1.1)
            if p.get("hooves") and not (av and p.get("frontTalons")):
                e.dur(n + "3").tube([pied + V((0, .035, 0)), pied + V((0, -.044, .012))], [gp * .8, gp * 1.12], corne, 10, 2)
                if p.get("horse"):
                    touffes(e, n + "3", [(pied + V((0, .05, 0)), (gp * .8, .02, gp * .8))], c[1], rnd, 6, .05, .014)
            elif av and p.get("frontTalons"):
                m = e.mat("serre", 0xD8A030, 0x8A5A18)
                e.dur(n + "3").tube([V(pts[2]), pied + V((0, 0, 0))], [.13 * rb, .11 * rb], m, 8, 2)
                for a in (-.5, 0, .5, PI):
                    q = pied + V((math.sin(a) * .06, -.012, math.cos(a) * .06))
                    e.dur(n + "3").tube([pied, q], [.02, .015], m, 6, 1)
                    e.dur(n + "3").cone(q, (math.sin(a) * .045, -.022, math.cos(a) * .045), .012, corne, 5, (0, .012, 0))
            else:
                ch.boule(n + "3", pied + V((0, -.012, gp * .35)), (gp * .92, .034, gp * 1.25))
                for i in (-1, 0, 1):
                    q = pied + V((i * gp * .55, -.018, gp * (1.25 if i == 0 else 1.05)))
                    ch.boule(n + "3", q, (gp * .34, .024, gp * .45))
                    if G < 1.55:
                        e.dur(n + "3").cone(q + V((0, .004, gp * .3)), (0, -.022, gp * (.75 if drag else .5)), gp * .17, corne, 5, (0, .01, 0))
                    else:
                        e.dur(n + "3").boule(q + V((0, -.004, gp * .28)), (gp * .24, .022, gp * .16), ivoire, 6)
            ph = (0 if s < 0 else PI) + (0 if av else PI)
            e.pas(n, "x", .42 if not rampe else .2, ph)
            e.pas(n + "2", "x", (.3 if av else -.22) if not rampe else .1, ph - 1.2, 1)
            e.pas(n + "3", "x", (.2 if av else .3) if not rampe else .1, ph - 1.5, 1)
            if rampe:
                e.pas(n, "y", s * .35, ph)
            e.bouge(n, "x", 0, .015, 1.4, ph)
    # cous et têtes
    heads, nk = p.get("heads", 1), p.get("neck", .3)
    hk = p.get("headSize", 1) * (1.3 if p.get("toad") else .98 if heads > 3 else .92 if heads > 1 else 1.0) * (1.12 if key in ("behemoth", "mammouth", "ours", "rhino_cuirasse") or G >= 1.4 else 1) * (.92 if cheval else 1)
    B, Rt = V((0, y + (.3 + pente) * rb, .36 * L)), None
    for i in range(heads):
        off = 0 if heads == 1 else (i / (heads - 1) - .5) * (1.15 if heads > 3 else .95)
        dv = V((off, .92 - .35 * abs(off), .62)).normalized() if nk > .2 else V((0, .45, .9)).normalized()
        LN = max(.1, nk * (1.05 if heads < 4 else 1.25) * (1 + .08 * (i % 2)))
        T = B + V((off * .16, 0, 0)) + dv * LN + V((0, .03 * nk, .0))
        nb = 4 if nk > .45 else 2
        cb = V((0, .1, .12)) * nk if nk > .45 else V((0, 0, 0))
        pts = [B + V((off * .16, -.18 * rb, -.12 * L))] + [B + V((off * .16, 0, 0)) + (T - B - V((off * .16, 0, 0))) * (j / nb) + V((cb.x, cb.y, cb.z if not cheval else -cb.z * .2)) * math.sin(PI * 2 * j / nb) * .6 for j in range(1, nb + 1)]
        noms = []
        for j in range(nb):
            noms.append(e.os(f"cou{i}_{j}", pts[j], noms[-1] if j else "buste"))
            e.bouge(noms[-1], "x", 0, .035, 1.1, i * 1.3 - j * .4)
            e.bouge(noms[-1], "z", 0, .05 if nk > .45 else .015, .7, i * 2.1 - j * .3)
            e.pas(noms[-1], "x", .05, PI / 2)
        r0, r1 = (.62 if not cheval else .6) * rb * (.62 if heads > 3 else .75 if heads > 1 else 1), (.088 if nk > .45 else .1) * hk * (1.05 if fur else 1)
        ch.tube(noms, pts, [(lerp(r0, r1, (j / nb) ** .7) * (.8 if cheval else .95), lerp(r0, r1, (j / nb) ** .7) * (1.15 if cheval else 1)) for j in range(nb + 1)], seg=14)
        to = e.os(f"tete{i}", pts[-1], noms[-1])
        e.bouge(to, "y", 0, .1, .5, i * 1.7)
        e.bouge(to, "x", 0, .04, .9, i)
        O = pts[-1] + V((0, .03 * hk, .05 * hk))
        if p.get("humanHead"):
            R = visage(e, D, ch, to, O + V((0, .05, .02)), 0, 1.15, 0xD8A878, coiffe=c[1])
        else:
            R = tete(e, D, ch, to, O, {"equin": .95, "rhino": .55, "elephant": .08, "porc": .5, "crapaud": 0.0, "taureau": .5}.get(genre, .32 if nk > .2 else .2), hk, genre, p.get("snout", .22) * (1.15 if genre == "dragon" else 1), kc=1.25 if drag else 1.05)
        Rt = Rt or R
        cr = e.mat("criniere", lum(c[1], .85), lum(c[1], .5), "wave", 26, bump=.6)
        if p.get("mane") is True and cheval:                         # crinière tombante
            q = spline([tuple(x) for x in pts[1:]] + [tuple(R.p(0, .1, -.03))], 14)
            for j, a in enumerate(q):
                for s in (-1, 1):
                    b = V(a) + V((s * .012, r1 * .95, -r1 * .8))
                    e.dur(noms[min(nb - 1, j * nb // 15)] if j < 14 else to).cone(b, V((s * .075, -.13 - .03 * (j % 3), -.045)), .026, cr, 5, (s * .035, .05, 0), plat=(.6, 1.2))
            for s in (-1, 0, 1):
                e.dur(to).cone(R.p(s * .015, .11, -.01), R.d(s * .03, -.03, .14), .022, cr, 5, R.d(0, .04, 0))
        elif p.get("mane") is True:                                  # crinière de fauve
            for q in range(54):
                a, w = TAU * q / 18 + .17 * (q // 18), q // 18
                r = (.095 + .03 * w)
                e.dur(to if w < 2 else noms[-1]).cone(R.p(math.cos(a) * r, math.sin(a) * r * 1.05 - .01, -.03 - .055 * w), R.d(math.cos(a) * .11, math.sin(a) * .11 - .02, -.1), .034, cr if q % 3 else e.mat("criniere2", lum(c[1], .55), lum(c[1], .35), "wave", 26, bump=.6), 5, R.d(0, 0, .03), plat=(1, .6))
    if fur or genre == "canin":
        touffes(e, "buste", [((0, y + .15 * rb, .3 * L), (.8 * rb, .95 * rb, .16 * L)), ((0, y + .1 * rb, .15 * L), (.9 * rb, 1.0 * rb, .2 * L))], c[0], rnd, 40, .11 * K, .022)
        touffes(e, "bassin", [((0, y, -.27 * L), (.8 * rb, .8 * rb, .16 * L))], c[0], rnd, 16, .1 * K, .02)
        if p.get("trunk"):                                           # jupe laineuse
            m = e.mat("laine", lum(c[1], .9), lum(c[0], .7), "wave", 26, bump=.6)
            for q in range(40):
                z, s = (-.36 + .72 * (q // 2) / 19) * L, -1 if q % 2 else 1
                e.dur("buste" if z > .05 else "bassin").cone((s * .86 * rb, y - .2 * rb, z), (s * .02, -.2 - .06 * rnd.random(), -.03), .04, m, 5, (s * .03, 0, 0), plat=(.6, 1.2))
    if p.get("mane") == "ridge":
        for j in range(12):
            z = lerp(.4, -.1, j / 11) * L
            e.dur("buste").cone((0, y + (.95 + pente) * rb, z), (0, .1, -.07), .028, e.mat("criniere", c[1], lum(c[1], .6)), 5, plat=(.5, 1.2))
    # queue
    tk = p.get("tail", "long")
    Q0 = V((0, y + (.2 - pente) * rb, -.4 * L))
    if tk != "none":
        if tk == "long":
            n, l = 6, L * (.17 if not p.get("sabers") else .11)
            pts = [Q0 + V((0, -.1 * rb * j - (.02 * j * j if not rampe else .02 * j), -l * j)) for j in range(n + 1)]
            pts = [V((q.x, max(q.y, .04 + .03 * j / n), q.z)) for j, q in enumerate(pts)]
            r0 = .42 * rb if not genre == "felin" else .16 * rb
            qs = queue(e, ch, "bassin", pts, [lerp(r0, .012 if genre != "felin" else .1 * rb, (j / n) ** .8) for j in range(n + 1)])
            if drag:
                e.dur(qs[-1]).lame([(0, .1), (.055, .0), (.02, -.1), (0, -.14), (-.02, -.1), (-.055, .0)], .014, corne, Matrix.Translation(pts[-1] + V((0, 0, -.03))) @ Euler((PI / 2, 0, 0)).to_matrix().to_4x4())
                for j in range(1, 6):
                    e.dur(qs[j]).cone(pts[j] + V((0, lerp(r0, .02, j / n) * .8, 0)), (0, .07 * K, -.05), .022 * K, corne if not p.get("crystals") else e.mat("cristal", c[2], c[1]), 5)
        elif tk == "stinger":
            pts = [Q0 + V((0, h, z)) * L for h, z in ((0, 0), (.06, -.14), (.18, -.26), (.35, -.32), (.5, -.27), (.58, -.15))]
            qs = queue(e, ch, "bassin", pts, [.2 * rb, .17 * rb, .15 * rb, .13 * rb, .12 * rb, .1 * rb], amp=.07)
            ch.boule(qs[-1], pts[-1], .2 * rb)
            e.dur(qs[-1]).cone(pts[-1] + V((0, .01, .02)), (0, -.05, .15), .03, corne, 7, (0, .04, 0))
            for j in range(2, 5):
                for s in (-1, 1):
                    e.dur(qs[j]).cone(pts[j], (s * .06, .02, -.04), .014, corne, 5)
        elif tk == "snake":
            pts = [Q0 + V((0, h, z)) for h, z in ((0, 0), (.02, -.14), (.12, -.26), (.27, -.3), (.41, -.24), (.47, -.13))]
            vert = 0x4A6A2A
            qs = queue(e, ch, "bassin", pts, [.24 * rb, .2 * rb, .17 * rb, .16 * rb, .15 * rb, .14 * rb], amp=.12, dos=mixc(c[0], vert, .6))
            D2 = {"p": {}, "c": [mixc(c[0], vert, .6), c[1], c[2]]}
            tete(e, D2, ch, qs[-1], pts[-1] + V((0, .01, .03)), .25, .5, "lezard", .14)
        elif tk in ("horse", "bushy"):
            m = [e.mat(f"queue{i}", lum(c[1] if tk == "horse" else c[0], a), lum(c[1] if tk == "horse" else c[0], a * .55), "wave", 26, bump=.6) for i, a in enumerate((.95, .72))]
            Z = .42 if tk == "horse" else .4
            pts = [Q0, Q0 + V((0, .03 if tk == "horse" else -.03, -.1)), Q0 + V((0, -.08, -.2 if tk == "bushy" else -.17)), Q0 + V((0, -.2, -.3 if tk == "bushy" else -.2)), Q0 + V((0, -Z * .8, -.36 if tk == "bushy" else -.19))]
            qs = queue(e, ch, "bassin", pts, [.17 * rb, .24 * rb, .26 * rb, .2 * rb, .05 * rb] if tk == "bushy" else [.14 * rb, .13 * rb, .1 * rb, .06 * rb, .02], amp=.14)
            for q in range(44):
                t = (q % 22) / 21
                j = min(3, int(t * 4))
                a, o = q * 2.4, lerp(pts[j], pts[j + 1], t * 4 - j)
                dn = (pts[j + 1] - pts[j]).normalized()
                N = V((math.cos(a), math.sin(a), 0))
                e.dur(qs[j]).cone(o + N * .02, dn * (.13 if tk == "bushy" else .2) + N * .035 + V((0, -.03, 0)), .024, m[q % 2], 5, N * .03, plat=(1, .6))
        elif tk == "club":
            pts = [Q0 + V((0, -.03 * j * j * .6, -.13 * j)) for j in range(5)]
            qs = queue(e, ch, "bassin", pts, [.36 * rb, .28 * rb, .2 * rb, .16 * rb, .16 * rb], amp=.14)
            ch.boule(qs[-1], pts[-1], (.12, .1, .13))
            for j in range(9):
                a = TAU * j / 9
                e.dur(qs[-1]).cone(pts[-1] + V((math.cos(a) * .1, math.sin(a) * .08, -.02 * (j % 3))), (math.cos(a) * .08, math.sin(a) * .08, -.02), .026, corne, 6)
        else:
            pts = [Q0, Q0 + V((0, -.06, -.1)), Q0 + V((0, -.2, -.16)), Q0 + V((0, -.32, -.14)), Q0 + V((0, -.38, -.2))]
            qs = queue(e, ch, "bassin", pts, [.14 * rb, .11 * rb, .09 * rb, .08 * rb, .06 * rb], amp=.12)
            if tk in ("tuft", "thin"):
                for q in range(10):
                    a = q * 2.4
                    e.dur(qs[-1]).cone(pts[-1], (math.cos(a) * .03, -.08 + .02 * math.sin(a), -.06 + .03 * math.sin(a)), .02, e.mat("criniere", lum(c[1], .85), lum(c[1], .5)), 5, plat=(1, .7))
    # crêtes dorsales et plaques
    ns = p.get("spikes", 0)
    if ns:
        m = e.mat("cristal", c[2], c[1], "noise", 10) if p.get("crystals") else corne
        for i in range(ns):
            z = L * (.36 - i * .78 / ns)
            h = .15 * G * K * (1 - .5 * abs(i / ns - .35))
            Y = np.interp(z / L, [a[0] for a in prof], [a[1] + a[3] for a in prof]) * rb + y
            e.dur("buste" if z > .05 else "bassin").cone((0, Y - .02, z), (0, h, -h * .55), .034 * G * K, m, 6, (0, 0, h * .15), plat=(.55, 1.15))
        if drag and nk > .45:
            for j in range(1, 4):
                q = pts_cou(e, j)
                e.dur(f"cou0_{j}").cone(q + V((0, .055, -.05)), (0, .08 * K, -.07), .024 * K, m, 6, plat=(.55, 1.15))
    if p.get("plates"):
        m = e.mat("plaque", lum(c[1], .95), lum(c[0], .7), "cracks", 10, bump=.7)
        for i in range(6):
            z = L * (.34 - i * .125)
            for a in (-1.05, -.36, .36, 1.05):
                N = V((math.sin(a), math.cos(a), 0))
                e.dur("buste" if z > .05 else "bassin").boule(V((0, y, z)) + N * rb * .93, (.22 * rb, .13 * rb, .078 * L), m, 9, (.12, 0, -a), True)
    if p.get("wings"):
        bat = p["wings"] == "bat"
        ailes(e, D, p["wings"], (.98 if bat else .82) * L, lambda s: (s * .3 * rb, y + .72 * rb, L * (.24 if wy else .16)), "buste", base=.5, amp=.24)
    if p.get("fire") and drag:
        e.lueur("tete0_m").boule(Rt.p(0, -.075, .1), (.03, .012, .05), e.glow(c[2], 2.0), 8)
    if p.get("gem"):
        pass
    e.selle = (0, y + .8 * rb, .03 * L)


def pts_cou(e, j):
    return e.os_[f"cou0_{j}"][0]


# ── Visages et bipèdes ──────────────────────────────────────────────────────
def visage(e, D, ch, os_, O, pitch, k, peau, genre="human", coiffe=None, barbe=None, cheveux=None, oeil=None):
    """Tête humanoïde : front, pommettes, nez, mâchoire, oreilles."""
    R = Repere(O, pitch, k)
    t = {"dos": peau, "ventre": peau}
    B = lambda c, r, rot=(0, 0, 0): ch.boule(os_, R.p(*c), tuple(q * k for q in r), rot=(pitch + rot[0], rot[1], rot[2]), **t)
    brute = genre in ("orc", "troll", "goblin", "cyclops")
    B((0, .035, -.01), (.098, .1, .108))
    B((0, -.045, .022), (.072 if not brute else .088, .06, .075))
    B((0, -.085, .055), (.036 if not brute else .055, .026, .034))
    for s in (-1, 1):
        B((s * .045, -.015, .066), (.034, .026, .03))
        if genre != "cyclops":
            B((s * .038, .045, .082), (.036, .013 if not brute else .02, .022), (.0, 0, s * (-.12 if not brute else .25)))
    if genre == "cyclops":
        B((0, .085, .08), (.06, .02, .03))
    nez = {"troll": ((0, -.02, .15), .03), "goblin": ((0, -.03, .165), .017), "orc": ((0, -.005, .108), .026), "ape": ((0, -.02, .1), .028), "cyclops": ((0, -.035, .115), .024)}.get(genre, ((0, -.018, .118), .015))
    ch.tube(os_, [R.p(0, .035, .085), R.p(0, .012, lerp(.09, nez[0][2], .6)), R.p(*nez[0])], [.012 * k, .014 * k, nez[1] * k], **t)
    noir, levre = e.mat("noir", 0x0E0A0A, 0x060404), e.mat("levre", mixc(lum(peau, .8), 0xA04A40, .3), lum(peau, .6))
    e.dur(os_).tube([R.p(-.024, -.053, .087), R.p(0, -.051, .0945), R.p(.024, -.053, .087)], [.002 * k, .0065 * k, .002 * k], levre, 6, 6)
    oeil = oeil if oeil is not None else D["c"][2]
    if genre == "cyclops":
        e.dur(os_).boule(R.p(0, .045, .085), .038 * k, e.mat("blanc", 0xF0EADC, 0xD8CDB8), 12)
        e.lueur(os_).boule(R.p(0, .045, .108), .02 * k, e.glow(oeil, 1.0), 10)
        e.dur(os_).boule(R.p(0, .045, .122), .01 * k, noir, 8)
    elif genre in ("human", "ape"):
        for s in (-1, 1):
            e.dur(os_).boule(R.p(s * .037, .02, .083), (.018 * k, .013 * k, .012 * k), e.mat("blanc", 0xF0EADC, 0xD8CDB8), 8)
            e.dur(os_).boule(R.p(s * .036, .02, .0925), .0085 * k, e.mat("iris%06x" % oeil, lum(oeil, .7), lum(oeil, .4)), 8)
    else:
        yeux(e, os_, R, .038, .018, .082, .014, oeil, False)
    ol = {"goblin": .17, "orc": .1, "troll": .09, "elfe": .08}.get(genre)
    for s in (-1, 1):
        if ol:
            ch.tube(os_, [R.p(s * .085, .01, .0), R.p(s * (.09 + ol * .5), .035, -.02), R.p(s * (.09 + ol), .06, -.04)], [(.02 * k, .034 * k), (.014 * k, .026 * k), (.004 * k, .005 * k)], **t)
        else:
            B((s * .098, .008, -.005), (.012, .026, .018))
    if genre in ("orc", "troll"):
        for s in (-1, 1):
            e.dur(os_).cone(R.p(s * .036, -.06, .086), R.d(s * .008, .055, .015), .011 * k, e.mat("ivoire", 0xEDE2C8, 0xC8B890), 6)
    if cheveux is not None:
        m = e.mat("cheveux", cheveux, lum(cheveux, .55), "wave", 30, bump=.6)
        d = e.dur(os_)
        d.boule(R.p(0, .045, -.018), (.107 * k, .108 * k, .112 * k), m, 14, (pitch - .35, 0, 0), True)
        for q in range(26):
            a = PI * (.32 + 1.36 * (q % 13) / 12)                    # le visage (a = 0) reste dégagé
            x, z = math.sin(a), math.cos(a)
            d.cone(R.p(x * .1, .05 - .02 * (q // 13), -.02 + z * .1), R.d(x * .05, -.17 - .05 * (q % 3), z * .05 - .02), .026 * k, m, 5, R.d(x * .03, 0, z * .03), plat=(1, .7))
    if coiffe is not None:                                           # némès
        m, o = e.mat("coiffe", coiffe, lum(coiffe, .6), "wave", 5, stretch=(4, .3, .3), bump=.2, dark=0xD8B04A), e.mat("or", 0xE6BC52, 0xC89A34)
        d = e.dur(os_)
        d.boule(R.p(0, .04, -.02), (.12 * k, .125 * k, .125 * k), m, 16, (pitch - .25, 0, 0), True)
        for s in (-1, 1):
            d.nappe([[R.p(s * (.07 + .05 * u), .06 - .28 * w, .055 - .1 * u + .02 * w) for u in (0, .5, 1)] for w in (0, .35, .7, 1)], m, .014)
        d.tore(R.p(0, .06, -.015), .118 * k, .01 * k, o, (pitch - .25, 0, 0), 20, 5)
        d.tube([R.p(0, .09, .1), R.p(0, .13, .13), R.p(0, .155, .11), R.p(0, .165, .14)], [.012 * k, .012 * k, .01 * k, .005 * k], o, 6, 8)
    if barbe is not None:
        m = e.mat("barbe", barbe, lum(barbe, .7), "wave", 30, bump=.6)
        for q in range(16):
            a = (q % 8 - 3.5) / 3.5
            e.dur(os_).cone(R.p(a * .07, -.06 - .012 * (q // 8), .08 - abs(a) * .05), R.d(a * .02, -.17 + .07 * abs(a) - .04 * (q // 8), .02), .026 * k, m, 5, R.d(0, 0, .03), plat=(1, .7))
    return R


STYLE = {"rock": "roche", "lava": "lave", "ice": "glace", "bone": "lisse", "fur": "fourrure"}


def biped(e, D):
    p, c, key = D["p"], D["c"], D["key"]
    rnd = random.Random(key)
    H, B, st = p.get("h", 1), p.get("bulk", 1), p.get("style")
    B = B * H ** .35                                                 # carrure
    hip, th, digi = H * .46, H * .33, p.get("digi")
    motif = STYLE.get(st) or ("ecailles" if key in ("diablotin", "gargouille") else "crapaud" if p.get("head") == "troll" else "peau")
    os_vis = st == "bone"
    ch = e.chair("peau", chair_mat(motif, .9, None, c[2] if st == "lava" else None), c[0], c[1] if not os_vis else c[0], 6000)
    corne, ivoire, metal = e.mat("corne", 0x3A302A, 0x1E1816), e.mat("ivoire", 0xEDE2C8, 0xC8B890), e.mat("metal", 0x9AA0A8, 0x5E646C, bump=.35)
    cuir, bois, or_ = e.mat("cuir", 0x6A4426, 0x3E2614), e.mat("bois", 0x6A4628, 0x3E2614, "wave", 12, bump=.6), e.mat("or", 0xE6BC52, 0xB88A2C)
    hu = p.get("hunch", 0)
    e.os("bassin", (0, hip, 0))
    e.os("buste", (0, hip + th * .35, 0), "bassin")
    incl = lambda y, z=0.0: (y * math.cos(hu) - z * math.sin(hu), y * math.sin(hu) + z * math.cos(hu))
    T = lambda x, y, z=0.0: V((x * B, hip + incl(y * th, z * B)[0], incl(y * th, z * B)[1]))   # repère du torse penché
    e.bouge("buste", "x", 0, .02, 1.5)
    e.bouge("bassin", "py", 0, .006 * H, 1.5)
    e.pas("bassin", "py", .015 * H, 0)
    e.pas("buste", "y", .08, 0)
    rob = p.get("robe")
    if os_vis:
        ch.tube(["bassin", "buste", "buste"], [T(0, -.05, -.03), T(0, .35, -.05), T(0, .7, -.07), T(0, 1.18, -.03)], [.026 * B, .022 * B, .024 * B, .02 * B], seg=8)
        ch.boule("bassin", T(0, 0, -.01), (.11 * B, .05 * H, .07 * B))
        d = e.dur("buste")
        osm = e.mat("cote", c[0], lum(c[0], .7), bump=.4)
        for i in range(6):
            r = (.095 + .035 * math.sin((i + 1) / 7 * PI)) * B
            d.tore(T(0, .4 + .115 * i, .0), r, .0115 * B, osm, (hu + .15, PI * .55, 0), 18, 5, TAU * .9, (1, 1, .72))
        d.boite(T(0, .72, .088), (.03 * B, .5 * th, .014 * B), osm, (hu, 0, 0))
        for s in (-1, 1):
            d.tube([T(0, 1.0, .06), T(s * .1, 1.04, .05), T(s * .2, 1.0, 0)], .013 * B, osm, 6, 6)
            d.lame([(0, .08), (.07, .06), (.04, -.09), (-.02, -.04)], .01, osm, Matrix.Translation(T(s * .1, .82, -.09)) @ Matrix.Scale(B * s, 4, (1, 0, 0)))
    else:
        ventre = .19 if p.get("belly") else .125 if B > .9 else .105
        ch.tube(["bassin", "buste", "buste", "buste"], [T(0, -.12, 0), T(0, .22, .02 if not p.get("belly") else .05), T(0, .62, .015), T(0, .95, -.005), T(0, 1.15, .0)],
                [(.13 * B, .1 * B), (ventre * B, ventre * .85 * B), (.17 * B, .125 * B), (.15 * B, .1 * B), (.06 * B, .06 * B)], seg=20)
        for s in (-1, 1):
            ch.boule("buste", T(s * .075, .74, .095), (.078 * B, .2 * th, .045 * B), rot=(hu, 0, s * .15))     # pectoraux
            ch.boule("buste", T(s * .1, .98, -.02), (.09 * B, .1 * th + .02, .07 * B), rot=(0, 0, -s * .35))   # trapèzes
            ch.boule("buste", T(s * .13, .6, -.04), (.055 * B, .3 * th, .07 * B))
        if not p.get("belly") and st not in ("fur", "rock", "lava"):
            for i in range(3):
                for s in (-1, 1):
                    ch.boule("buste" if i else "bassin", T(s * .035, .2 + .15 * i, .1), (.034 * B, .07 * th, .022 * B), rot=(hu, 0, 0))
    if key == "harpie":                                              # plumage : corsage et jupe de plumes
        pl = [e.mat("plumage1", c[0], lum(c[0], .6), "wave", 26, stretch=(3, 3, .4), bump=.4), e.mat("plumage2", lum(c[0], .7), lum(c[0], .4), "wave", 26, stretch=(3, 3, .4), bump=.4)]
        for r in range(8):
            y, w = 1.02 - .17 * r, [.13, .17, .175, .165, .15, .15, .165, .17][r]
            for q in range(16):
                a = TAU * (q + .5 * (r % 2)) / 16
                e.dur("buste" if r < 5 else "bassin").cone(T(math.sin(a) * w, y, math.cos(a) * w * .78), (math.sin(a) * .03, -.085 if r < 7 else -.13, math.cos(a) * .03), .036 * B ** .5, pl[(q + r) % 2], 5, (math.sin(a) * .012, 0, math.cos(a) * .012), plat=(1, .55))
    # jambes
    for s in (-1, 1):
        n = "jambe_" + ("g" if s < 0 else "d")
        x = s * .085 * B
        if digi:
            pts = [(x, hip, 0), (x * 1.25, hip * .6, .07 * H), (x * 1.2, hip * .3, -.075 * H), (x * 1.25, .045, .015 * H)]
        else:
            pts = [(x, hip, 0), (x * 1.18, hip * .54, .025 * H), (x * 1.2, .06 * H ** .5, -.008)]
        L = [e.os(n + (str(i + 1) if i else ""), q, "bassin" if i == 0 else n + (str(i) if i > 1 else "")) for i, q in enumerate(pts[:-1])]
        if os_vis:
            for o, a, b in zip(L, pts, pts[1:]):
                ch.tube(o, [a, lerp(V(a), V(b), .5), b], [.03 * B, .02 * B, .03 * B], seg=8)
        elif digi:
            ch.tube(L, pts, [.088 * B, .064 * B, .037 * B, .036 * B], seg=12)
            ch.boule(L[0], lerp(V(pts[0]), V(pts[1]), .4), (.072 * B, hip * .22, .082 * B))
        else:
            ch.tube([L[0], L[0], L[1], L[1]], [pts[0], lerp(V(pts[0]), V(pts[1]), .5), pts[1], lerp(V(pts[1]), V(pts[2]), .4) + V((0, 0, -.012 * H)), pts[2]], [.09 * B, .083 * B, .058 * B, .062 * B, .042 * B], seg=12)
        F0, f = V(pts[-1]), .05 * B
        if p.get("hooves"):
            e.dur(L[-1]).tube([F0 + V((0, .03, 0)), F0 + V((0, -.045, .015))], [f * .85, f * 1.2], corne, 10, 2)
        elif not rob:
            ch.boule(L[-1], F0 + V((0, -.02, .035 * B)), (f, .03 * H ** .4, f * 1.65))
            for i in (-1, 0, 1):
                q = F0 + V((i * f * .58, -.028, .1 * B - abs(i) * .012))
                ch.boule(L[-1], q, (f * .32, .018, f * .5))
                if digi or p.get("claws") or p.get("talons"):
                    e.dur(L[-1]).cone(q + V((0, .004, f * .3)), (0, -.018, .055 * B), .011 * B, corne, 5, (0, .012, 0))
        ph = 0 if s < 0 else PI
        e.pas(L[0], "x", .5, ph)
        e.pas(L[1], "x", .35, ph - 1.3, 1)
        e.assis.append([L[0], "x", -1.2])
        e.assis.append([L[0], "z", s * .45])
        e.assis.append([L[1], "x", 1.2])
    # bras
    aL = H * (.52 if p.get("longArms") else .4)
    mains = {}
    for s in (-1, 1):
        n = "bras_" + ("g" if s < 0 else "d")
        S = T(s * .195, .93, 0)
        cd, po = S + V((s * .06 * B, -aL * .5, -.02 * H)), S + V((s * .075 * B, -aL * .95, .06 * H))
        e.os(n, S, "buste")
        e.os(n + "2", cd, n)
        e.os(n + "3", po, n + "2")
        if os_vis:
            ch.tube(n, [S, lerp(S, cd, .5), cd], [.026 * B, .017 * B, .024 * B], seg=8)
            ch.tube(n + "2", [cd, lerp(cd, po, .5), po], [.024 * B, .016 * B, .02 * B], seg=8)
        else:
            g = 1.25 if motif in ("roche", "lave", "glace") else 1
            ch.boule(n, S + V((s * .012 * B, 0, 0)), (.08 * B * g, .085 * B * g, .078 * B * g))
            ch.tube([n, n, n + "2", n + "2"], [S, lerp(S, cd, .5) + V((0, 0, .012 * B)), cd, lerp(cd, po, .35), po], [.062 * B * g, .064 * B * g, .046 * B * g, .056 * B * g, .036 * B * g], seg=12)
        M0, h = po + V((s * .004, -.03 * B, .012)), .036 * B
        mains[s] = M0
        ch.boule(n + "3", M0, (h * (.8 if not os_vis else .5), h * 1.05, h))
        arme = (s == 1 and p.get("weapon")) or (s == -1 and p.get("shield"))
        for i in range(4):
            q = M0 + V((s * .008 * B, -h * .7, (i - 1.3) * h * .55))
            q2 = q + (V((-s * h * .85, -h * .45, h * .1)) if arme else V((-s * h * .1, -h * 1.05, h * .15)))
            ch.tube(n + "3", [q, lerp(q, q2, .5) + V((s * .006, 0, 0)), q2], [h * .26, h * .25, h * .2], seg=6, n=3)
            if p.get("claws") or st in ("fur",) or digi and not arme:
                e.dur(n + "3").cone(q2, (q2 - q) * .8, h * .17, corne, 5)
        ch.tube(n + "3", [M0 + V((0, 0, h * .7)), M0 + V((-s * h * .5, -h * .5, h * 1.35))], [h * .3, h * .24], seg=6, n=3)
        e.bouge(n, "x", -.06, .06, 1.3, 0 if s < 0 else PI)
        e.bouge(n + "2", "x", -.12, .04, 1.3, s)
        e.pas(n, "x", .35, PI if s < 0 else 0)
    # tête
    e.os("tete", T(0, 1.13, 0), "buste")
    e.bouge("tete", "y", 0, .12, .5)
    e.bouge("tete", "x", 0, .03, 1.1)
    hk = (.82 + B * .22)
    O, kind = T(0, 1.15, .02) + V((0, .085 * hk, .02 + hu * .06)), p.get("head")
    R = lot2.tete_speciale(e, D, ch, kind, O, hk)
    if R:
        if p.get("horns"):
            cornes(e, "tete", R, p["horns"], corne, .85)
    elif kind == "skull":
        R = crane(e, D, ch, O, hk)
    elif kind == "rock":
        R = Repere(O, .1, hk)
        ch.boule("tete", R.p(0, 0, 0), (.1 * hk, .095 * hk, .1 * hk))
        ch.boule("tete", R.p(0, -.05, .04), (.085 * hk, .05 * hk, .07 * hk))
        ch.boule("tete", R.p(0, .045, .07), (.09 * hk, .025 * hk, .035 * hk))
        yeux(e, "tete", R, .042, .012, .083, .017, c[2], False, 2)
    elif kind in ("beast", "wolf", "bull"):
        g = {"beast": "dragon", "wolf": "canin", "bull": "taureau"}[kind]
        D2 = {**D, "p": {"ears": {"wolf": "pointy", "bull": "round"}.get(kind), "horns": p.get("horns")}}
        R = tete(e, D2, ch, "tete", O, .25 if kind != "bull" else .45, hk, g, {"wolf": .2, "bull": .15, "beast": .1}[kind], kc=1.25 if key in ("balrog", "minotaure") else .85)
        if kind == "bull":
            e.dur("tete").tore(R.p(0, -.1, .345), .024 * hk, .005 * hk, or_, (1.4, 0, 0), 14, 5)
    else:
        peau = {"ape": c[1], "human": mixc(c[0], 0xD8B090, .55) if key != "geant_givre" else c[0]}.get(kind, c[0])
        R = visage(e, D, ch, "tete", O, .05, hk * 1.05, peau, kind, cheveux=c[1] if p.get("hair") else None, barbe=c[1] if p.get("beard") else None, oeil=c[2])
        if p.get("beard"):
            m = e.mat("barbe", c[1], lum(c[1], .7), "wave", 30, bump=.6)
            for q in range(14):
                a = TAU * q / 14
                e.dur("tete").cone(R.p(math.cos(a) * .06, .12, -.02 + math.sin(a) * .06), R.d(math.cos(a) * .06, -.02, math.sin(a) * .07 - .03), .03, m, 5, R.d(0, .04, 0))
        if p.get("horns"):
            cornes(e, "tete", R, p["horns"], corne, .8)
        if kind == "ape":
            for q in range(26):
                a = PI * (q % 13) / 12
                e.dur("tete").cone(R.p(math.cos(a) * .095, .02 + math.sin(a) * .09, -.0 - .04 * (q // 13)), R.d(math.cos(a) * .07, math.sin(a) * .06 + .01, -.07), .03, e.mat("meche0", c[0], lum(c[0], .7), "wave", 30), 5)
    # tenue
    toile = e.mat("toile", c[1] if key not in ("cyclope", "ogre", "minotaure") else 0x6A4628, lum(c[1], .5) if key not in ("cyclope", "ogre", "minotaure") else 0x3E2614, "wave", 14, bump=.4)
    if rob:
        def jupe(q):
            t = smooth(q[1], hip * .25, hip * .95)
            g = smooth(q[0], -.05, .05)
            return {"bassin": max(t, .15), "jambe_g": (1 - t) * (1 - g) * .8 + .001, "jambe_d": (1 - t) * g * .8 + .001}
        d = e.dur(jupe)
        prof = [(.125 * B, hip + .1 * th), (.15 * B, hip * .85), (.19 * B, hip * .5), (.235 * B, .03)]
        d.tour(prof, toile, 28, plis=.09)
        d.tour([(r * .96, y) for r, y in prof], e.mat("doublure", lum(c[1], .3), lum(c[1], .2)), 28, plis=.09)
        d = e.dur("buste")
        d.tour([(.13 * B, 0), (.16 * B, .55 * th), (.165 * B, .85 * th), (.08 * B, 1.12 * th)], toile, 20, (0, hip, 0), (1, .78), (hu, 0, 0))
        for i in (-1, 1):
            d.nappe([[T(i * (.03 + .05 * u), 1.05 - .95 * w, .128 + .012 * math.sin(w * PI) - .03 * u) for u in (0, 1)] for w in (0, .33, .66, 1)], or_, .008)
        for s in (-1, 1):
            n = "bras_" + ("g" if s < 0 else "d")
            a, b, q = e.os_[n][0], e.os_[n + "2"][0], e.os_[n + "3"][0]
            e.dur(n).tube([a, b], [.075 * B, .06 * B], toile, 10, 3)
            e.dur(n + "2").tube([b, lerp(b, q, .85) + V((0, -.02, 0))], [.055 * B, .1 * B], toile, 12, 3, bout=False)
            e.dur("buste").boule(a + V((0, .02, 0)), (.1 * B, .05 * B, .09 * B), or_, 10, (0, 0, -s * .3), True)
        g = [[T(x * (1 + .5 * w), 1.02 - 2.2 * w, -.13 - .1 * w - .02 * math.cos(x * 40)) for x in (-.16, -.08, 0, .08, .16)] for w in (0, .25, .5, .75, 1)]
        e.dur(lambda q: {"buste": smooth(q[1], hip * .6, hip + th * .5) + .001, "bassin": 1 - smooth(q[1], hip * .6, hip + th * .5) + .001}).nappe(g, e.mat("cape", lum(c[1], .7), lum(c[1], .4), "wave", 14, bump=.4), .01)
    if p.get("loincloth") or p.get("armor") or kind in ("troll", "goblin", "cyclops"):
        e.dur("bassin").tour([(.158 * B, -.16 * th), (.16 * B, .08 * th)], cuir, 20, (0, hip, 0), (1, .84))
        e.dur("bassin").tore((0, hip + .06 * th, 0), .16 * B, .014 * B, cuir, (0, 0, 0), 20, 6, ech=(1, 1, .85))
        e.dur("bassin").boule((0, hip + .05 * th, .146 * B), (.032 * B, .03 * B, .014 * B), metal, 8)
        for z in (.14, -.14):
            e.dur("bassin").nappe([[(x * B * (1 - .2 * w), hip + .04 * th - w * hip * .42, z * B + (.02 if z > 0 else -.02) * w + .006 * math.cos(x * 60)) for x in (-.085, -.03, .03, .085)] for w in (0, .5, 1)], toile, .01)
    if p.get("armor"):
        d = e.dur("buste")
        d.tour([(.165 * B, .2 * th), (.205 * B, .6 * th), (.205 * B, .85 * th), (.12 * B, 1.06 * th)], metal, 20, (0, hip, 0), (1, .92), (hu, 0, 0))
        d.boite(T(0, .65, .19), (.02 * B, .5 * th, .02), metal, (hu, 0, 0))
        for s in (-1, 1):
            n = "bras_" + ("g" if s < 0 else "d")
            a = e.os_[n][0]
            for i in range(2):
                e.dur(n).boule(a + V((s * (.02 + .012 * i), .025 - .035 * i, 0)), (.115 * B, .085 * B, .11 * B), metal, 12, (0, 0, -s * .45), True)
            for i in (-1, 0, 1):
                e.dur(n).cone(a + V((s * .06 * B, .085 * B, i * .045 * B)), (s * .06, .06, 0), .017 * B, ivoire, 6)
            b, q = e.os_[n + "2"][0], e.os_[n + "3"][0]
            e.dur(n + "2").tube([lerp(b, q, .3), lerp(b, q, .85)], [.062 * B, .048 * B], cuir, 10, 2)
    if kind in ("bull", "beast") or key == "geant_givre":
        for s in (-1, 1):
            n = "bras_" + ("g" if s < 0 else "d")
            b, q = e.os_[n + "2"][0], e.os_[n + "3"][0]
            e.dur(n + "2").tube([lerp(b, q, .55), lerp(b, q, .9)], [.054 * B, .046 * B], metal if key != "balrog" else corne, 10, 1)
    if st in ("rock", "lava", "ice"):                                # blocs et veines lumineuses
        blocs = e.mat("bloc", c[1], lum(c[0], .7), "cracks", 8, bump=.8, **({"dark": c[2]} if st == "lava" else {}))
        for i in range(12):
            a, h = i * 2.4, .35 + .62 * (i % 5) / 4
            q = T(math.sin(a) * .15, h, math.cos(a) * .1)
            if st == "ice" or st == "lava" and i % 2:
                e.dur("buste").cone(q, V((math.sin(a) * .1, .09, math.cos(a) * .06 - .05)) * B, .035 * B, e.mat("glacon", c[1], c[2], "noise", 8) if st == "ice" else blocs, 5)
            else:
                e.dur("buste").boule(q, (.062 * B, .05 * B, .055 * B), blocs, 6, (a, i, 0))
        for s in (-1, 1):
            n = "bras_" + ("g" if s < 0 else "d")
            for i in range(4):
                e.dur(n).boule(e.os_[n][0] + V((s * .05 * B, .035 * B - .035 * i, (i % 2 - .5) * .07 * B)), .05 * B, blocs, 6, (i, s, i * 2))
            b = lerp(e.os_[n + "2"][0], e.os_[n + "3"][0], .6)
            for i in range(4):
                e.dur(n + "2").boule(b + V((math.cos(i * 1.6) * .045 * B, .03 * (i % 2), math.sin(i * 1.6) * .045 * B)), .04 * B, blocs, 6, (i, s, 1))
        if key.startswith("golem"):
            e.lueur("buste").boule(T(0, .72, .128), (.035 * B, .035 * B, .02 * B), e.glow(c[2], 1.8), 8)
            e.dur("buste").tore(T(0, .72, .135), .045 * B, .012 * B, blocs, (PI / 2, 0, 0), 10, 5)
    if st == "fur":
        touffes(e, "buste", [(T(0, .75, 0), (.18 * B, .3 * th, .13 * B)), (T(0, 1.0, -.03), (.17 * B, .12 * th, .1 * B))], c[0], rnd, 60, .13 * H ** .5, .028)
        touffes(e, "bassin", [(T(0, .1, 0), (.14 * B, .2 * th, .11 * B))], c[0], rnd, 24, .12 * H ** .5, .026)
        for s in (-1, 1):
            n = "bras_" + ("g" if s < 0 else "d")
            for i in range(12):
                t, o = (i % 6) / 6, n if i < 6 else n + "2"
                a, b = (e.os_[n][0], e.os_[n + "2"][0]) if i < 6 else (e.os_[n + "2"][0], e.os_[n + "3"][0])
                e.dur(o).cone(lerp(a, b, t) + V((s * .04 * B, 0, (i % 3 - 1) * .04 * B)), (s * .04, -.12 * H ** .5, -.03), .026, e.mat("meche0", c[0], lum(c[0], .6), "wave", 30, bump=.5), 4)
    # armes
    A = p.get("weapon")
    if A:
        d, G = e.dur("bras_d3"), mains[1]
        k = B * .95
        lot2.arme_speciale(e, A if A in ("trident", "scythe", "bow") else None, G, k * 1.1 * H ** .4)
        if A == "club":
            d.tube([G + V((0, .1, -.08)) * k, G, G + V((0, -.12, .22)) * k, G + V((0, -.2, .46)) * k, G + V((0, -.22, .56)) * k], [.02 * k, .022 * k, .04 * k, .075 * k, .05 * k], bois, 9, 12)
            for i in range(8):
                a = i * 2.4
                q = G + V((math.cos(a) * .06, -.17 - .006 * i + math.sin(a) * .05, .36 + .02 * i)) * k
                d.cone(q, V((math.cos(a) * .06, math.sin(a) * .06, .01)) * k, .016 * k, metal, 5)
            d.tore(G + V((0, -.16, .33)) * k, .064 * k, .01 * k, metal, (1.75, 0, 0), 14, 5)
        elif A == "axe":
            dr = V((0, .5, .86)).normalized()
            d.tube([G - dr * .2 * k, G + dr * .45 * k], .016 * k, bois, 8, 2)
            C = G + dr * .36 * k
            M = Matrix.Translation(C) @ Euler((-.52, 0, 0)).to_matrix().to_4x4() @ Euler((0, -PI / 2, 0)).to_matrix().to_4x4()
            fer = [(.0, -.05), (.06, -.06), (.13, -.13), (.17, -.05), (.175, .05), (.15, .14), (.06, .06), (.0, .05)]
            d.lame([(-x * k, y * k) for x, y in fer], .018 * k, metal, M)
            d.lame([(x * k, y * k) for x, y in fer] if H > 1.2 else [(0, .03 * k), (.1 * k, 0), (0, -.03 * k)], .018 * k, metal, M)
            d.cone(G + dr * .45 * k, dr * .07 * k, .016 * k, metal, 6)
        elif A in ("sword", "dagger"):
            l, dr = (.5 if A == "sword" else .2) * max(1, H), V((0, .75, .66)).normalized()
            M = Matrix.Translation(G) @ Euler((.72, 0, 0)).to_matrix().to_4x4()
            d.lame([(-.022, .03), (.022, .03), (.02, l * .8), (0, l), (-.02, l * .8)], .008, metal, M)
            d.tube([G - dr * .06, G + dr * .03], .012, cuir, 6, 1)
            d.boite(G + dr * .035, (.11, .018, .024), or_, (.72, 0, 0))
            d.boule(G - dr * .07, .016, or_, 8)
        elif A == "staff":
            d.tube([G + V((0, -.42, -.02)), G, G + V((.0, .3, .02)), G + V((.0, .42, .03))], [.012, .014, .015, .02], bois, 8, 10)
            for i in range(4):
                a = TAU * i / 4
                d.tube([G + V((0, .4, .03)), G + V((math.cos(a) * .06, .46, .03 + math.sin(a) * .06)), G + V((math.cos(a) * .035, .55, .03 + math.sin(a) * .035))], [.012, .01, .003], bois, 5, 6)
            e.lueur("bras_d3").boule(G + V((0, .48, .03)), (.035, .045, .035), e.glow(c[2], 2.2), 8)
        elif A == "whip":
            l = e.lueur("bras_d3")
            M = Matrix.Translation(G) @ Euler((.9, 0, 0)).to_matrix().to_4x4()
            l.lame([(-.04, .06), (.04, .06), (.05, .5), (.0, .72), (-.05, .5)], .016, e.glow(c[2], 1.8), M)
            d.tube([G + V((0, -.06, -.07)), G + V((0, .06, .07))], .02, corne, 7, 1)
            G2 = mains[-1]
            e.lueur("bras_g3").tube([G2, G2 + V((-.12, -.12, .22)), G2 + V((.02, -.3, .45)), G2 + V((-.16, -.42, .68)), G2 + V((-.02, -.5, .85))], [.02, .017, .013, .009, .002], e.glow(c[2], 1.8), 6, 20)
    if p.get("shield"):
        G, m = lerp(e.os_["bras_g2"][0], e.os_["bras_g3"][0], .7) + V((-.045, 0, .03)), e.mat("ecu", c[1], lum(c[1], .55), "wave", 10, bump=.5)
        rz = (0, 0, PI / 2 + .15)
        d = e.dur("bras_g2")
        d.boule(G, (.15, .03, .15), m, 16, rz, True)
        d.tore(G, .15, .013, metal, rz, 20, 6)
        d.boule(G + V((-.025, 0, 0)), (.04, .03, .04), metal, 10, rz, True)
    if p.get("crown"):
        cour = or_
        e.dur("tete").tore(R.p(0, .07, -.005), .1 * hk, .009 * hk, cour, (.05, 0, 0), 18, 5)
        for i in range(7):
            a = TAU * i / 7
            e.dur("tete").cone(R.p(math.sin(a) * .1, .07, -.005 + math.cos(a) * .1), R.d(math.sin(a) * .02, .085 + .03 * (i == 0), math.cos(a) * .02), .013 * hk, cour, 5)
        e.lueur("tete").boule(R.p(0, .08, .1), .013 * hk, e.glow(c[2], 1.8), 6)
    if p.get("tail"):
        pts = [T(0, .0, -.08), T(0, -.12, -.2) + V((0, 0, -.03 * H)), T(0, -.4, -.3) + V((0, 0, -.07 * H)), T(0, -.7, -.32) + V((0, 0, -.14 * H)), T(0, -.8, -.34) + V((0, 0, -.25 * H)), T(0, -.7, -.34) + V((0, 0, -.35 * H))]
        q = queue(e, ch, "bassin", pts, [.05 * B, .042 * B, .034 * B, .026 * B, .02 * B, .012 * B] if st != "fur" else [.045 * B, .06 * B, .065 * B, .06 * B, .045 * B, .02 * B], amp=.16, v=1.4)
        if st != "fur":
            e.dur(q[-1]).lame([(0, .05), (.04, -.02), (0, .0 - .1), (-.04, -.02)], .012, corne, Matrix.Translation(pts[-1] + V((0, 0, -.02))) @ Euler((PI / 2 - .3, 0, 0)).to_matrix().to_4x4())
    if p.get("wings"):
        bat = p["wings"] == "bat"
        ailes(e, D, p["wings"], H * (.8 if bat else .66) * (1.15 if H < .9 else 1), lambda s: T(s * .06, .85, -.11), "buste", base=.35, amp=.18, v=1.2 if H > .9 else 3, sweep=.45, pitch=.9)
    if p.get("fire") and st == "lava" and not key.startswith("golem"):
        cr = e.mat("criniere", c[2], lum(c[2], .5))
        for i in range(12):
            a = PI * i / 11
            e.dur("tete").cone(R.p(math.cos(a) * .08, .05 + math.sin(a) * .05, -.07), R.d(math.cos(a) * .06, .1 * math.sin(a) + .03, -.16), .024 * hk, cr, 5, R.d(0, .05, 0))
    e.selle = (0, H * .9, -.05)


def crane(e, D, ch, O, k):
    R = Repere(O, .05, k)
    c = D["c"]
    ch.boule("tete", R.p(0, .03, -.01), (.085 * k, .085 * k, .1 * k))
    ch.boule("tete", R.p(0, -.02, .05), (.055 * k, .04 * k, .04 * k))
    m = e.os("machoire", R.p(0, -.03, .0), "tete")
    ch.tube(m, [R.p(-.055, -.045, .0), R.p(-.04, -.088, .055), R.p(0, -.095, .075), R.p(.04, -.088, .055), R.p(.055, -.045, .0)], [.013 * k, .015 * k, .016 * k, .015 * k, .013 * k], seg=8)
    e.bouge(m, "x", .04, .05, 1.3)
    noir, iv = e.mat("noir", 0x0E0A0A, 0x060404), e.mat("ivoire", 0xEDE2C8, 0xC8B890)
    for s in (-1, 1):
        e.dur("tete").boule(R.p(s * .034, .015, .073), (.023 * k, .021 * k, .02 * k), noir, 10)
        e.lueur("tete").boule(R.p(s * .034, .015, .087), .0105 * k, e.glow(c[2], 2.4), 8)
        ch.boule("tete", R.p(s * .058, -.012, .045), (.018 * k, .013 * k, .03 * k))
        for i in range(3):
            e.dur("tete").boite(R.p(s * (.007 + .013 * i), -.062, .084 - .005 * i), (.0105 * k, .02 * k, .008 * k), iv)
            e.dur(m).boite(R.p(s * (.007 + .013 * i), -.08, .084 - .005 * i), (.0105 * k, .016 * k, .008 * k), iv)
    e.dur("tete").cone(R.p(0, -.022, .092), R.d(0, .035, -.006), .012 * k, noir, 3)
    return R


# ── Oiseaux ─────────────────────────────────────────────────────────────────
def bird(e, D):
    p, c = D["p"], D["c"]
    rnd, S = random.Random(D["key"]), p.get("size", 1)
    y, bat, owl = .5 * S, p.get("bat"), p.get("owl")
    ch = e.chair("peau", chair_mat("fourrure" if bat else "ecailles", (.8 if bat else .9) / S), c[0], c[1], 4000)
    corne = e.mat("corne", 0x3A302A, 0x1E1816)
    bec = e.mat("bec", 0xE0A838, 0x8A5A18) if not p.get("glow") or D["key"] != "corbeau_ombre" else corne
    e.os("corps", (0, y, 0))
    e.bouge("corps", "py", 0, .022 * S, 3.2, 1.5)
    e.bouge("corps", "x", 0, .03, 1.6)
    P = lambda x, h, z: V((x * S, y + h * S, z * S))
    ch.tube("corps", [P(0, -.0, -.27), P(0, -.02, -.12), P(0, -.01, .05), P(0, .06, .17), P(0, .13, .22)], [.045 * S, (.115 * S, .1 * S), (.145 * S, .14 * S), (.105 * S, .105 * S), .075 * S], seg=18)
    e.os("tete", P(0, .1, .19), "corps")
    e.bouge("tete", "y", 0, .2, .6)
    e.bouge("tete", "x", 0, .05, 1.4)
    O = P(0, .175, .25)
    R = Repere(O, 0.05, S)
    if bat:
        ch.boule("tete", O, (.088 * S, .08 * S, .088 * S))
        ch.boule("tete", R.p(0, -.02, .07), (.045 * S, .038 * S, .04 * S))
        for s in (-1, 1):
            e.dur("tete").nappe([[R.p(s * (.03 + .07 * u + .03 * w), .05 + .17 * w - .05 * abs(u - .4) * w * 2, .0 - .03 * math.sin(u * PI) * (1 - w)) for u in (0, .33, .66, 1)] for w in (0, .5, 1)], e.mat("oreille", c[1], lum(c[0], .7)), .012 * S)
            e.dur("tete").cone(R.p(s * .02, -.045, .1), R.d(0, -.05, .008), .009 * S, e.mat("ivoire", 0xEDE2C8, 0xC8B890), 5)
        if p.get("longBeak"):
            e.dur("tete").tube([R.p(0, -.015, .09), R.p(0, -.03, .2), R.p(0, -.07, .31)], [.024 * S, .012 * S, .001], corne, 7, 8)
        else:
            e.dur("tete").nappe([[R.p(x, -.0 + .05 * w * (1 - abs(x) * 14), .108 - .01 * w) for x in (-.028, 0, .028)] for w in (0, 1)], e.mat("nez", 0x5A3030, 0x3A1C1C), .01 * S)
        yeux(e, "tete", R, .043, .022, .068, .015, c[2])
        touffes(e, "corps", [(P(0, .03, .13), (.12 * S, .12 * S, .1 * S))], c[1], rnd, 34, .08 * S, .02 * S)
    else:
        ch.boule("tete", O, (.078 * S, .08 * S, .09 * S) if not owl else (.12 * S, .11 * S, .1 * S))
        h = p.get("hooked")
        if owl:
            m = e.mat("disque", c[1], lum(c[1], .7), "wave", 20)
            for s in (-1, 1):
                e.dur("tete").boule(R.p(s * .05, .005, .075), (.056 * S, .06 * S, .026 * S), m, 14, (0, s * .3, 0))
                ch.tube("tete", [R.p(s * .06, .08, .03), R.p(s * .1, .17, .0)], [.03 * S, .006 * S], seg=8)
                e.dur("tete").boule(R.p(s * .049, .008, .097), .028 * S, e.mat("noir", 0x0E0A0A, 0x060404), 10)
                e.lueur("tete").boule(R.p(s * .049, .008, .105), .024 * S, e.glow(c[2], 1.0), 10)
                e.dur("tete").boule(R.p(s * .048, .008, .124), .012 * S, e.mat("noir", 0x0E0A0A, 0x060404), 8)
            e.dur("tete").tube([R.p(0, -.015, .1), R.p(0, -.035, .125), R.p(0, -.07, .115)], [.018 * S, .014 * S, .002], bec, 7, 6)
        else:
            q = [(0, .005, .07), (0, .01, .13), (0, -.012, .175), (0, -.05 if h else -.015, .185 if h else .215)]
            e.dur("tete").tube([R.p(*a) for a in q], [.04 * S, .033 * S, .021 * S, .002], bec, 9, 9, (.8, 1))
            e.dur("tete").tube([R.p(0, -.03, .06), R.p(0, -.035, .12), R.p(0, -.03, .16)], [.025 * S, .018 * S, .003], bec, 7, 4, (.9, .6))
            yeux(e, "tete", R, .058, .022, .048, .0145, c[2])
            for s in (-1, 1):
                ch.boule("tete", R.p(s * .05, .043, .055), (.024 * S, .01 * S, .034 * S), rot=(.2, 0, -s * .4))
        # plumage du poitrail et de la nuque
        for i, (z0, nn) in enumerate(((.2, 11), (.15, 13), (.09, 14), (.02, 14))):
            for j in range(nn):
                a = -PI / 2 + (j / (nn - 1) - .5) * 4.4
                r = (.085, .115, .14, .145)[i]
                q = P(math.cos(a) * r, .1 - .05 * i + math.sin(a) * r * .97, z0)
                N = V((math.cos(a), math.sin(a), .2))
                e.dur("corps").cone(q, V((N.x * .025, N.y * .02 - .02, -.085)) * S, .026 * S, e.mat("plumage", c[1], lum(c[1], .72), "wave", 26, bump=.4), 4, plat=(1, .4))
    if p.get("crest"):
        for i in range(6):
            e.dur("tete").tube([R.p(0, .06, .0 - .012 * i), R.p(0, .14 + .01 * i, -.07 - .02 * i), R.p(0, .15 - .02 * i, -.18 - .02 * i)], [.009 * S, .014 * S, .002], e.mat("crete", c[2] if i % 2 else c[1], lum(c[1], .8)), 5, 6, (.5, 1.3))
    if p.get("comb"):
        m = e.mat("crete_r", c[2], lum(c[2], .6))
        for i in range(4):
            e.dur("tete").boule(R.p(0, .085 + .012 * (i == 1), .04 - .035 * i), (.012 * S, .036 * S, .024 * S), m, 8)
        for s in (-1, 1):
            e.dur("tete").boule(R.p(s * .018, -.075, .08), (.013 * S, .032 * S, .013 * S), m, 8)
    ailes(e, D, "bat" if bat else "feather", (.82 if bat else .8) * S, lambda s: P(s * .085, .06, .09), "corps", base=.12, amp=.5, v=3.2, sweep=.08)
    if p.get("snakeTail"):
        pts = [P(0, .0, -.2), P(0, -.05, -.32), P(0, -.14, -.42), P(0, -.18, -.55), P(0, -.1, -.66), P(0, .02, -.68)]
        q = queue(e, ch, "corps", pts, [.06 * S, .05 * S, .042 * S, .036 * S, .03 * S, .03 * S], amp=.2, v=1.6, dos=0x4A6A2A)
        tete(e, {"p": {}, "c": [0x4A6A2A, c[1], c[2]]}, ch, q[-1], pts[-1] + V((0, .02, .01)), .2, .42 * S, "lezard", .12)
    elif not bat:
        L = .85 if p.get("tailLong") else .3
        e.os("eventail", P(0, 0, -.22), "corps")
        e.bouge("eventail", "x", 0, .12, 3.2, .6)
        m = [e.mat("plume1", c[0], lum(c[0], .7), "wave", 26, stretch=(.4, 2.4, 1), bump=.35, dark=lum(c[0], .62)), e.mat("plume2", c[1], lum(c[1], .78), "wave", 26, stretch=(.4, 2.4, 1), bump=.35, dark=lum(c[1], .7))]
        for i in range(9):
            a = (i - 4) * (.13 if L < .5 else .09)
            l = L * (1 - .035 * abs(i - 4))
            g = [P(math.sin(a) * l * t, .0 - .03 * abs(i - 4) * .2 - (.18 * t * t if L > .5 else .05 * t), -.2 - math.cos(a) * l * t) for t in (0, .3, .6, .85, 1)]
            w = [(.012, .028, .034, .032, .006), (.01, .018, .022, .045, .008)][L > .5]
            e.dur("eventail").nappe([[q + V((-x * S, 0, 0)), q + V((0, .008, 0)), q + V((x * S, 0, 0))] for q, x in zip(g, w)], m[i % 2], .006)
            if L > .5:
                e.lueur("eventail").boule(g[3] + V((0, .008, 0)), (.018 * S, .006 * S, .024 * S), e.glow(c[2], 1.5), 8)
    for s in (-1, 1):
        n = e.os("patte_" + ("g" if s < 0 else "d"), P(s * .055, -.08, -.03), "corps")
        ch.tube(n, [P(s * .055, -.06, -.02), P(s * .06, -.16, -.01), P(s * .06, -.2, -.04)], [.05 * S, .034 * S, .016 * S], seg=10)
        F0 = P(s * .06, -.3, -.03)
        e.dur(n).tube([P(s * .06, -.19, -.04), F0], [.013 * S, .011 * S], bec, 7, 2)
        for a in (-.5, 0, .5, PI):
            q = F0 + V((math.sin(a) * .055, -.012, math.cos(a) * .055)) * S
            e.dur(n).tube([F0, q], [.011 * S, .009 * S], bec, 5, 1)
            e.dur(n).cone(q, V((math.sin(a) * .03, -.02, math.cos(a) * .03)) * S, .008 * S, corne, 5, (0, .008, 0))
        e.bouge(n, "x", .25, .06, 3.2, s)
    e.selle = P(0, .13, 0)


# ── Serpents ────────────────────────────────────────────────────────────────
def serpent(e, D):
    p, c, key = D["p"], D["c"], D["key"]
    L, r = p.get("len", 2.4), p.get("r", .1) * 1.05
    fl = p.get("float")
    y0 = .9 if fl else r * 1.15
    ch = e.chair("peau", chair_mat("ecailles" if key != "anguille" else "lisse", 1.0, (c[2], "taches", .9) if key == "anguille" else None), c[0], c[1], 6000)
    corne = e.mat("corne", 0x3A302A, 0x1E1816)
    n = 12
    # corps ondulant déjà au repos : chaque os suit la courbe
    pts, a, q = [], 0, V((0, y0, .1))
    for i in range(n + 1):
        pts.append(q.copy())
        ang = math.sin(i * .75) * .75
        q = q + V((math.sin(ang), (math.sin(i * .6) * .12 if fl else 0), -math.cos(ang))) * (L / n)
    noms = []
    for i in range(n):
        noms.append(e.os(f"corps_{i}", pts[i], noms[-1] if i else "racine"))
        e.bouge(noms[-1], "y", 0, .16, 1.6, -i * .75)
        if fl:
            e.bouge(noms[-1], "x", 0, .05, 1.2, -i * .7)
    R = lambda i: r * (1.0 if i < 5 else lerp(1.0, .12, ((i - 5) / (n - 5)) ** 1.1)) * (1.08 if i in (2, 3) else 1)
    ch.tube(noms, pts, [(R(i), R(i) * 1.05) for i in range(n + 1)], seg=14, n=n * 4)
    N = V((0, y0 + r * 2.6, .1 + r * 1.4))
    e.os("cou", pts[0], "racine")
    ch.tube("cou", [pts[0] + V((0, 0, -.02)), V((0, y0 + r * .4, .1 + r * 1.1)), V((0, y0 + r * 1.6, .1 + r * 1.5)), N], [r, r * 1.05, r * .92, r * .8], seg=14)
    e.os("tete", N, "cou")
    e.bouge("cou", "x", 0, .05, 1.1)
    e.bouge("cou", "z", 0, .08, .8)
    e.bouge("tete", "y", 0, .12, .7)
    k = r * 8.2
    D2 = {**D, "p": {**p, "ears": None, "mane": False}}
    H = tete(e, D2, ch, "tete", N + V((0, r * .35, r * .3)), .22, k, "dragon" if p.get("horns") or p.get("frill") or key == "quetzal" else "lezard", .22, kc=1.15)
    voile = e.mat("voile2", mixc(c[2], c[0], .45), lum(c[0], .7), "wave", 14, bump=.4)
    if p.get("fins") or p.get("horns"):
        fin = bool(p.get("fins"))
        for i in range(n * 2 - 3):
            u = i / 2
            j = int(u)
            q = lerp(pts[j], pts[j + 1], u - j)
            h = (2.0 if fin else .8) * R(j) * (1.1 if i % 2 == 0 else .75)
            dn = (pts[j + 1] - pts[j]).normalized()
            if fin and i < n * 2 - 4:                                 # voile dorsale tendue d'épine en épine
                b = lerp(pts[min(n, int(u + .5))], pts[min(n, int(u + .5) + 1)], (u + .5) % 1)
                h2 = 2.0 * R(int(u + .5)) * (1.1 if (i + 1) % 2 == 0 else .75)
                e.dur(noms[j]).nappe([[q + V((0, R(j) * .8, 0)), b + V((0, R(j) * .8, 0))], [q + V((0, R(j) * .8 + h * .8, 0)) + dn * h * .4, b + V((0, R(j) * .8 + h2 * .8, 0)) + dn * h2 * .4]], voile, .007)
            e.dur(noms[j]).cone(q + V((0, R(j) * .8, 0)), V((0, h, 0)) + dn * h * .55, R(j) * .2, corne, 5)
    if p.get("fins"):
        for s in (-1, 1):                                            # nageoires pectorales et caudale
            b = e.os("nag_" + ("g" if s < 0 else "d"), pts[1] + V((s * r * .8, -r * .2, 0)), noms[1])
            e.bouge(b, "z", -s * .3, .22 * s, 1.6)
            o = pts[1] + V((s * r * .8, -r * .2, 0))
            e.dur(b).nappe([[o + V((s * r * 3.2 * u * (1 - .25 * w), 0, r * (.9 - 1.1 * w * 2 - 1.6 * u * (.3 + w)))) for u in (0, .33, .66, 1)] for w in (0, .5, 1)], voile, .01)
        t = pts[-1]
        d = (pts[-1] - pts[-2]).normalized()
        for s in (-1, 1):
            e.dur(noms[-1]).nappe([[t - d * r, t + d * r], [t + V((0, s * r * 1.6, 0)) + d * r * 1.6, t + d * r * 1.5], [t + V((0, s * r * 2.2, 0)) + d * r * 3.4, t + V((0, s * r * .8, 0)) + d * r * 2.2]], voile, .008)
    if p.get("wings"):
        ailes(e, D, p["wings"], L * .34, lambda s: pts[2] + V((s * r * .6, r * .6, 0)), noms[2], base=.3, amp=.4, v=2)
    if key == "quetzal":
        for i in range(26):
            a = TAU * (i % 13) / 13
            e.dur("cou").tube([N + V((math.cos(a) * r * .8, math.sin(a) * r * .8, -r * .2 * (i // 13))), N + V((math.cos(a) * r * 2.3, math.sin(a) * r * 2.3, -r * 1.1 - r * (i // 13)))], [.026, .006], e.mat(f"collier{i % 3}", (c[0], c[1], c[2])[i % 3], lum((c[0], c[1], c[2])[i % 3], .6)), 5, 3, (1, .5))
        for i in range(7):
            a = (i - 3) * .16
            e.dur(noms[-1]).cone(pts[-1], V((math.sin(a) * .4, .03 * abs(i - 3), -.5)), .035, e.mat(f"collier{i % 3}", (c[0], c[1], c[2])[i % 3], lum((c[0], c[1], c[2])[i % 3], .6)), 5, plat=(1, .4))
    if p.get("gem"):
        e.lueur("tete").boule(H.p(0, .115, .06), .034 * k, e.glow(c[2], 2.2), 6)
    if key == "anguille":
        for i in range(0, 10):
            for s in (-1, 1):
                e.lueur(noms[i]).boule(lerp(pts[i], pts[i + 1], .5) + V((s * R(i) * .92, 0, 0)), (.008, .014, .03), e.glow(c[2], 1.8), 6)
    e.selle, e.long = (0, y0 + r * 1.2, -.12), L * .5


# ── Insectes, araignées, crabes ─────────────────────────────────────────────
def bug(e, D):
    p, c, key = D["p"], D["c"], D["key"]
    S, rnd = p.get("size", 1), random.Random(key)
    fly, sp, crab = p.get("fly"), p.get("spider"), p.get("crab")
    y = (.55 if fly else .24 if crab else .27) * S
    P = lambda x, h, z: V((x * S, y + h * S, z * S))
    ch = e.chair("peau", chair_mat("fourrure" if p.get("hairy") else "peau", 1.0), c[0], c[1], 5000)
    carap = e.mat("carapace", c[0], lum(c[0], .62), "noise", 12, bump=.3)
    clair = e.mat("carapace2", c[1], lum(c[1], .62), "noise", 12, bump=.3)
    corne = e.mat("corne", 0x2A2220, 0x141010)
    e.os("corps", (0, y, 0))
    e.bouge("corps", "py", 0, (.04 if fly else .008) * S, 2.2)
    e.os("abdomen", P(0, 0, -.1), "corps")
    e.bouge("abdomen", "x", 0, .05, 2.0)
    e.os("tete", P(0, 0, .11), "corps")
    e.bouge("tete", "y", 0, .1, .9)
    if crab:
        ch.boule("corps", P(0, 0, -.02), (.3 * S, .1 * S, .23 * S))
        ch.boule("corps", P(0, .035, -.04), (.25 * S, .1 * S, .19 * S))
        for i in range(9):
            a = PI * (.12 + .76 * i / 8)
            e.dur("corps").cone(P(math.cos(a) * .27, .03, .0 + math.sin(a) * .19), V((math.cos(a) * .05, .02, math.sin(a) * .06)) * S, .02 * S, clair, 5)
        for i in range(8):
            e.dur("corps").boule(P(.17 * math.sin(i * 2.4) * (.4 + .6 * (i % 3) / 2), .115 - .02 * (i % 3), -.05 + .12 * math.cos(i * 2.4)), (.022 * S, .012 * S, .022 * S), clair, 8)
    else:
        ch.boule("corps", P(0, 0, 0), (.105 * S, .09 * S, .13 * S))
        if sp:
            ch.boule("abdomen", P(0, .08, -.29), (.19 * S, .165 * S, .23 * S))
            ch.boule("abdomen", P(0, .02, -.13), (.06 * S, .05 * S, .06 * S))
            touffes(e, "abdomen", [(P(0, .08, -.29), (.19 * S, .165 * S, .23 * S))], c[0], rnd, 60, .07 * S, .011 * S)
            for i in range(4):
                e.dur("abdomen").boule(P(0, .235 - .02 * i * i * .4, -.2 - .07 * i), (.035 * S * (1 - .15 * i), .012 * S, .028 * S), clair, 8)
        elif p.get("longAbdomen"):
            for i in range(9):
                r = .055 - .0035 * i + (.012 if i > 6 else 0)
                e.dur("abdomen").boule(P(0, .01, -.14 - .085 * i), (r * S, r * S, .055 * S), carap if i % 2 else clair, 10)
        else:
            nseg = 5
            rA, LA = (.13, .42) if not p.get("ant") else (.13, .32)
            z0 = -.14 if not p.get("ant") else -.2
            for i in range(nseg):
                t = (i + .5) / nseg
                r = rA * math.sin(PI * (.16 + .78 * t)) ** .8
                e.dur("abdomen").boule(P(0, .0, z0 - LA * t), (r * S, r * .92 * S, LA / nseg * .85 * S), clair if p.get("stripes") and i % 2 else carap, 14)
            if p.get("ant"):
                ch.boule("abdomen", P(0, .0, -.16), (.04 * S, .05 * S, .035 * S))
    if p.get("shell"):                                               # élytres
        for s in (-1, 1):
            e.dur("abdomen").boule(P(s * .012, .0, -.16), (.2 * S, .175 * S, .29 * S), carap, 16, (0, 0, -s * .06), True)
            for i in range(3):
                e.dur("abdomen").tube([P(s * (.05 + .05 * i), .165 - .02 * i * i * .6, .02), P(s * (.055 + .055 * i), .172 - .025 * i * i * .6, -.16), P(s * (.04 + .04 * i), .11 - .02 * i * i * .5, -.36)], .007 * S, clair, 5, 8)
        e.dur("corps").boule(P(0, .01, .02), (.165 * S, .14 * S, .13 * S), clair, 14, (0, 0, 0), True)
    # tête
    T = Repere(P(0, .0, .17 if not crab else .2), .15, S)
    if not crab:
        ch.boule("tete", T.o, (.078 * S, .068 * S, .078 * S))
    if sp:
        noir = e.mat("noir", 0x0E0A0A, 0x060404)
        for i in range(8):
            x = ((i % 4) - 1.5) * .027
            q = T.p(x, .035 + .022 * (i // 4), .058 - .012 * (i // 4) - abs(x) * .3)
            e.lueur("tete").boule(q, (.0135 if i in (1, 2) else .0095) * S, e.glow(c[2], 1.6), 8)
        for s in (-1, 1):
            ch.tube("tete", [T.p(s * .03, -.02, .06), T.p(s * .035, -.055, .1)], [.026 * S, .022 * S], seg=8)
            e.dur("tete").cone(T.p(s * .035, -.06, .105), T.d(-s * .012, -.075, .0), .012 * S, corne, 6, T.d(0, 0, .02))
            e.dur("tete").tube([T.p(s * .05, -.02, .05), T.p(s * .09, .03, .13), T.p(s * .085, -.05, .19)], [.014 * S, .012 * S, .006 * S], carap, 6, 6)
    elif crab:
        for s in (-1, 1):
            e.dur("tete").tube([P(s * .07, .05, .18), P(s * .085, .13, .21)], [.013 * S, .011 * S], clair, 6, 2)
            e.dur("tete").boule(P(s * .085, .145, .215), .024 * S, e.mat("noir", 0x0E0A0A, 0x060404), 10)
            e.lueur("tete").boule(P(s * .087, .15, .225), .017 * S, e.glow(c[2], 1.2), 8)
        for i in range(6):
            e.dur("tete").cone(P((i - 2.5) * .022, -.03, .2), V((0, -.045, .02)) * S, .009 * S, clair, 5)
    else:
        for s in (-1, 1):
            e.dur("tete").boule(T.p(s * .052, .022, .03), (.03 * S, .038 * S, .036 * S), corne, 10)
            e.lueur("tete").boule(T.p(s * .058, .026, .036), (.026 * S, .033 * S, .032 * S), e.glow(c[2], .7), 10)
            e.dur("tete").tube([T.p(s * .022, .05, .05), T.p(s * .06, .14, .12), T.p(s * .12, .13, .24)], [.007 * S, .006 * S, .002], corne, 5, 8)
            q = 1.8 if p.get("mandibles") else 1
            e.dur("tete").tube([T.p(s * .028, -.035, .055), T.p(s * .05 * q ** .5, -.045, .055 + .05 * q), T.p(s * .008, -.05, .06 + .085 * q)], [.014 * S * q ** .5, .012 * S, .002], corne, 6, 6)
    if p.get("horn"):
        e.dur("tete").tube([T.p(0, .03, .05), T.p(0, .1, .16), T.p(0, .22, .22), T.p(0, .32, .17)], [.034 * S, .027 * S, .018 * S, .003], carap, 8, 10)
        e.dur("corps").tube([P(0, .13, .08), P(0, .22, .16), P(0, .24, .25)], [.03 * S, .02 * S, .003], carap, 8, 8)
    # pattes articulées
    n = p.get("legs", 6)
    for i in range(n // 2):
        for s in (-1, 1):
            nom = f"patte_{i}{'g' if s < 0 else 'd'}"
            a = lerp(.75, -.85, i / (n // 2 - 1)) if n > 2 else 0
            reach = (.47 if sp else .4 if crab else .3) * (1 + .12 * abs(a))
            dx, dz = math.cos(a), math.sin(a)
            o = P(s * (.2 if crab else .08), -.01, .08 - i * (.075 if crab else .055))
            hk = .27 if sp else .15 if crab else .17 if not fly else .0
            pts = [o, o + V((s * dx * reach * .42, hk, dz * reach * .42)) * S, o + V((s * dx * reach * .82, hk * .35 if not fly else -.13, dz * reach * .82)) * S]
            pts.append(V((o.x + s * dx * reach * 1.02 * S, .008 if not fly else y - .26 * S, o.z + dz * reach * 1.02 * S)))
            e.os(nom, pts[0], "corps")
            e.os(nom + "2", pts[1], nom)
            m = carap if not p.get("hairy") else None
            R = [.026 * S, .024 * S, .017 * S, .005 * S]
            for j, b in enumerate((nom, nom + "2", nom + "2")):
                if m:
                    e.dur(b).tube([pts[j], lerp(pts[j], pts[j + 1], .6) + V((0, .008 * S, 0)), pts[j + 1]], [R[j] * .75, R[j] * 1.1, R[j + 1] * .8], m if j != 1 else clair, 7, 5)
                    e.dur(b).boule(pts[j + 1], R[j + 1] * .95, corne, 6)
                else:
                    ch.tube(b, [pts[j], lerp(pts[j], pts[j + 1], .5), pts[j + 1]], [R[j], R[j] * 1.1, max(R[j + 1], .011)], seg=8)
                    for q in range(7):
                        t = (q + .5) / 7
                        e.dur(b).cone(lerp(pts[j], pts[j + 1], t), V((s * .01, .035 * (1 if q % 2 else -.6), .02 * (q % 3 - 1))) * S, .006 * S, corne, 3)
            ph = (i + (s > 0)) * PI
            e.bouge(nom, "y", 0, .04, 2.6, i * 1.3 + s)
            e.pas(nom, "y", .3 * s, ph)
            e.pas(nom, "z", .2 * s, ph + 1.5, .3)
    if p.get("pincers"):
        for s in (-1, 1):
            n1 = "pince_" + ("g" if s < 0 else "d")
            a, b, q = P(s * (.2 if crab else .08), .0, .14), P(s * (.36 if crab else .27), .06, .28), P(s * (.25 if crab else .2), .07, .44)
            e.os(n1, a, "corps")
            e.os(n1 + "2", b, n1)
            e.bouge(n1, "x", 0, .08, 1.3, s)
            e.bouge(n1 + "2", "y", 0, .12, .9, s)
            e.dur(n1).tube([a, lerp(a, b, .6), b], [.03 * S, .042 * S, .03 * S], carap, 9, 5)
            e.dur(n1 + "2").tube([b, lerp(b, q, .6), q], [.03 * S, .045 * S, .04 * S], carap, 9, 5)
            k = 1.35 if crab else 1
            C = q + V((0, 0, .05 * S))
            e.dur(n1 + "2").boule(C, (.062 * S * k, .05 * S * k, .085 * S * k), carap, 14, (0, -s * .25, 0))
            e.os(n1 + "3", C + V((s * .03, 0, .05)) * S, n1 + "2")
            e.bouge(n1 + "3", "y", s * .12, .14, 1.7, s)
            for g, o in ((-1, n1 + "2"), (1, n1 + "3")):
                x = g * s
                e.dur(o).tube([C + V((x * .035 * k, 0, .05 * k)) * S, C + V((x * .062 * k, 0, .13 * k)) * S, C + V((x * .012 * k, 0, .23 * k)) * S], [.034 * S * k, .025 * S * k, .003], clair if g > 0 else carap, 8, 8)
                for j in range(4):
                    e.dur(o).cone(C + V((x * (.042 - .004 * j) * k, 0, (.09 + .028 * j) * k)) * S, V((-x * .02, 0, .004)) * S, .009 * S, corne, 4)
    if p.get("stinger") and not fly:
        pts = [P(0, h, z) for h, z in ((.0, -.5), (.08, -.62), (.22, -.68), (.37, -.64), (.48, -.52), (.52, -.37))]
        noms = []
        for i in range(5):
            noms.append(e.os(f"dard_{i}", pts[i], noms[-1] if i else "abdomen"))
            e.bouge(noms[-1], "x", 0, .06, 1.2, -i * .5)
            e.dur(noms[-1]).boule(lerp(pts[i], pts[i + 1], .5), (.056 * S * (1 - .07 * i), .05 * S * (1 - .07 * i), .075 * S), carap if i % 2 else clair, 10, (math.atan2(-(pts[i + 1] - pts[i]).y, (pts[i + 1] - pts[i]).z), 0, 0))
        e.dur(noms[-1]).boule(pts[-1], .055 * S, carap, 10)
        e.dur(noms[-1]).tube([pts[-1] + V((0, .01, .03)) * S, pts[-1] + V((0, .015, .1)) * S, pts[-1] + V((0, -.07, .15)) * S], [.028 * S, .018 * S, .001], e.mat("dard", c[2], lum(c[2], .4)), 7, 8)
    if p.get("stinger") and fly:
        e.dur("abdomen").cone(P(0, 0, -.55), V((0, -.03, -.13)) * S, .018 * S, corne, 6)
    if fly and key == "guepe_geante":
        touffes(e, "corps", [(P(0, 0, 0), (.105 * S, .09 * S, .12 * S))], c[1], rnd, 40, .045 * S, .009 * S)
    for i in range(p.get("wings", 0) // 2):                          # ailes veinées
        for s in (-1, 1):
            nom = f"elytre_{i}{'g' if s < 0 else 'd'}"
            o = P(s * .045, .085, .04 - i * .09)
            e.os(nom, o, "corps")
            e.bouge(nom, "z", s * (.12 if not p.get("papillon") else .45), s * (.38 if not p.get("papillon") else .55), 24 if not p.get("papillon") else 5, i * (1.5 if not p.get("papillon") else .3))
            pap = p.get("papillon")
            LL, w = (.62 if p["wings"] == 4 else .5) * S * (1.05 if pap and i == 0 else .8 if pap else 1), .085 * S * (2.5 if pap else 1)
            m = e.mat("aile_insecte", mixc(0xDFF0FA, c[2], .25), mixc(0xB8D0E0, c[0], .2), "cracks", 16, bump=.2, dark=lum(c[0], .5), dist=.004) if not pap else e.mat("aile_papillon", c[1], mixc(c[1], c[2], .6), "cells", 7, bump=.2, dark=lum(c[0], .8))
            sw = -.25 - .3 * i if p["wings"] == 4 else -.45
            g = []
            for t in [j / 8 for j in range(9)]:
                l = w * (.25 + .85 * math.sin(PI * (.1 + .86 * t)) ** .7)
                q = o + V((s * LL * t, 0, sw * LL * t))
                g.append([q + V((0, 0, l * .8)), q + V((0, .004, 0)), q + V((0, 0, -l * 1.1))])
            e.dur(nom).nappe(g, m, .004)
            if pap:
                e.dur(nom).tube([a[0] for a in g] + [a[2] for a in g[::-1]], .009 * S, e.mat("bord_aile", lum(c[0], .6), lum(c[0], .35)), 5, 40)
                for j, k in ((4, .5), (6, .35)):
                    for q in (-1, 1):
                        e.lueur(nom).boule(lerp(g[j][1], g[j][0 if q > 0 else 2], .55) + V((0, .004, 0)), (k * .07 * S, .006 * S, k * .07 * S), e.glow(c[2], 1.2), 10)
            e.dur(nom).tube([a[0] for a in g], [.007 * S] * 8 + [.002], corne, 4, 8)
    e.selle = P(0, .1 if not sp else .12, 0 if not sp else -.1)


# ── Milieu marin ────────────────────────────────────────────────────────────
def fish(e, D):
    p, c, key = D["p"], D["c"], D["key"]
    L, y, rnd = p.get("len", 1.2), .38, random.Random(key)
    cet, ang = p.get("orca") or p.get("narwhal"), p.get("angler")
    dos, ventre = (0x14161C, 0xF2F2F0) if p.get("orca") else (c[0], c[1])
    ch = e.chair("peau", chair_mat("lisse" if not ang else "crapaud", 1.0, (lum(c[0], .6), "taches", 1.4) if p.get("narwhal") else None), dos, ventre, 5500)
    voile = e.mat("nageoire", lum(dos, .95), lum(dos, .6), "noise", 9, bump=.2)
    P = lambda x, h, z: V((x * L, y + h * L, z * L))
    N = [e.os(f"corps_{i}", P(0, 0, z), f"corps_{i - 1}" if i else "racine") for i, z in enumerate((.1, -.12, -.28, -.42))]
    axe = "x" if cet else "y"
    for i, (n, a) in enumerate(zip(N, (.05, .12, .2, .3))):
        e.bouge(n, axe, 0, a * (.8 if cet else 1), 2.6, -i * .8)
    e.bouge(N[0], "py", 0, .025, 1.1)
    if ang:
        pr = [(.36, -.0, .15, .13), (.22, .0, .2, .2), (.0, .0, .19, .19), (-.2, .01, .1, .11), (-.36, .01, .045, .055), (-.46, .01, .03, .05)]
    elif p.get("shark"):
        pr = [(.5, .0, .035, .025), (.38, .01, .085, .065), (.16, .0, .125, .135), (-.08, .0, .115, .12), (-.3, .01, .06, .065), (-.46, .02, .025, .035)]
    else:
        pr = [(.47, -.01, .05, .045), (.36, .0, .105, .1), (.14, .0, .145, .145), (-.1, .0, .125, .13), (-.32, .0, .06, .075), (-.46, .0, .03, .035)]
    ch.tube([N[0], N[0], N[0], N[1], N[2]], [P(0, h, z) for z, h, _, _ in pr], [(a * L, b * L) for _, _, a, b in pr], seg=20)
    if p.get("orca"):
        def tache(Q, no):
            q = lambda o, r: np.clip(1.6 - np.linalg.norm((Q - np.array(o)) / np.array(r), axis=1) * 1.6, 0, 1)
            return np.maximum.reduce([q(P(s * .1, .05, .3), (.07 * L, .028 * L, .06 * L)) for s in (-1, 1)] + [q(P(s * .12, -.03, -.16), (.06 * L, .05 * L, .1 * L)) for s in (-1, 1)]), 0xF6F6F4
        e.peintures["peau"] = [tache]
    t = P(0, .0 if not p.get("shark") else .02, -.46)
    d = e.dur(N[3])
    if cet:
        for s in (-1, 1):
            d.nappe([[t + V((s * L * .25 * u, 0, L * (.05 - .1 * u ** 1.5 - w * (.13 - .1 * u + .03 * math.sin(u * PI))))) for u in (0, .3, .6, .85, 1)] for w in (0, .5, 1)], voile, 0.044 * L, fin=True)
    else:
        for s, h in ((1, .3), (-1, .2 if p.get("shark") else .28)):
            d.nappe([[t + V((0, s * L * h * u, L * (.05 - .24 * u - w * (.1 - .07 * u)))) for u in (0, .3, .6, .85, 1)] for w in (0, .5, 1)], voile, 0.035 * L, fin=True)
    dh = {True: .26}.get(bool(p.get("orca")), .19 if p.get("shark") else .02 if p.get("narwhal") else .13)
    e.dur(N[0]).nappe([[P(0, .11 + dh * u, .1 - .16 * u - w * (.2 - .15 * u)) for u in (0, .35, .7, 1)] for w in (0, .4, 1)], voile, 0.053 * L, fin=True)
    if p.get("shark"):
        e.dur(N[2]).nappe([[P(0, .05 + .06 * u, -.28 - .05 * u - w * (.07 - .04 * u)) for u in (0, 1)] for w in (0, 1)], voile, 0.026 * L, fin=True)
        for s in (-1, 1):
            for i in range(4):
                e.dur(N[0]).tube([P(s * .112, .045, .27 - .025 * i), P(s * .124, -.0, .265 - .025 * i), P(s * .115, -.045, .27 - .025 * i)], .0035 * L, e.mat("noir", 0x0E0A0A, 0x060404), 4, 4)
    for s in (-1, 1):
        n = e.os("nag_" + ("g" if s < 0 else "d"), P(s * .1, -.055, .17), N[0])
        e.bouge(n, "z", -s * .25, s * .12, 1.3)
        l = .26 if not ang else .16
        e.dur(n).nappe([[P(s * (.1 + l * u), -.06 - .05 * u, .2 - .16 * u - w * (.12 - .08 * u)) for u in (0, .35, .7, 1)] for w in (0, .5, 1)], voile, 0.040 * L, fin=True)
    R = Repere(P(0, 0, .3), 0, L)
    if ang:                                                          # gueule béante, leurre
        noir = e.mat("gueule", 0x3A1418, 0x1A0608)
        e.dur(N[0]).boule(P(0, -.07, .33), (.145 * L, .09 * L, .1 * L), noir, 16)
        m = e.os("machoire", P(0, -.07, .2), N[0])
        e.bouge(m, "x", .05, .08, 1.0)
        ch.tube(m, [P(-.17, -.07, .2), P(-.14, -.165, .38), P(0, -.185, .47), P(.14, -.165, .38), P(.17, -.07, .2)], [.03 * L, .036 * L, .038 * L, .036 * L, .03 * L], seg=10)
        iv = e.mat("ivoire", 0xEDE2C8, 0xC8B890)
        for i in range(9):
            a = (i - 4) / 4
            e.dur(m).cone(P(a * .14, -.155, .465 - .13 * a * a), V((0, .11 + .03 * (i % 2), .01)) * L, .011 * L, iv, 5)
            if i < 8:
                b = (i - 3.5) / 4
                e.dur(N[0]).cone(P(b * .13, .04, .41 - .1 * b * b), V((0, -.075 - .02 * (i % 2), .01)) * L, .01 * L, iv, 5)
        yeux(e, N[0], R, .13, .08, .02, .024, c[2])
        n = e.os("leurre", P(0, .16, .16), N[0])
        e.bouge(n, "x", 0, .12, 1.6)
        q = [P(0, .15, .16), P(0, .34, .26), P(0, .4, .42), P(0, .3, .54)]
        e.dur(n).tube(q, [.014 * L, .01 * L, .007 * L, .005 * L], voile, 6, 12)
        e.lueur(n).boule(q[-1], .042 * L, e.glow(c[2], 2.4), 10)
        for i in range(7):
            e.dur(N[1]).cone(P(0, .15 - .008 * i, .04 - .045 * i), V((0, .1, -.05)) * L, .009 * L, voile, 4)
    else:
        z = .32 if not p.get("orca") else .36
        yeux(e, N[0], Repere(P(0, .0, z), 0, L), .092 if not p.get("shark") else .09, .022, .0, .0125 if not p.get("orca") else .009, c[2] if not p.get("orca") else 0x6A7A8A, k=.9)
        noir = e.mat("gueule", 0x3A1418, 0x1A0608)
        zb, xb = (.42, .062) if p.get("shark") else (.44, .055)
        e.dur(N[0]).tube([P(-xb * 1.25, -.045, zb - .14), P(-xb * .8, -.056, zb - .03), P(0, -.05, zb + .02), P(xb * .8, -.056, zb - .03), P(xb * 1.25, -.045, zb - .14)], .007 * L if cet else .013 * L, noir, 5, 12)
        if p.get("shark") or p.get("orca"):
            for i in range(13):
                a = (i - 6) / 6
                e.dur(N[0]).cone(P(a * xb * 1.05, -.047, zb + .02 - .12 * a * a), V((0, -.03, .002)) * L, .008 * L, e.mat("ivoire", 0xEDE2C8, 0xC8B890), 4)
    if p.get("narwhal"):
        e.dur(N[0]).tube([P(.01, .0, .46), P(.01, .03, .78), P(.01, .06, 1.08)], [.02 * L, .013 * L, .001], e.mat("ivoire", 0xEDE2C8, 0xC8B890), 8, 8)
        for i in range(14):
            t = i / 14
            e.dur(N[0]).tore(P(.01, .06 * t, .48 + .57 * t), (.0205 - .018 * t) * L, .003 * L, e.mat("ivoire2", 0xC8B890, 0x9A8A62), (PI / 2 - .3, .3, 0), 9, 4)
    e.selle = P(0, .14, .02)


def cephalo(e, D):
    p, c = D["p"], D["c"]
    S, sq = p.get("size", 1.2), p.get("squid")
    y = .5 * S
    P = lambda x, h, z: V((x * S, y + h * S, z * S))
    ch = e.chair("peau", chair_mat("crapaud", .7, (lum(c[0], .55), "taches", .8)), c[0], c[1], 9000)
    e.os("corps", (0, y, 0))
    e.bouge("corps", "py", 0, .03 * S, 1.2)
    e.os("manteau", P(0, .08, -.02), "corps")
    e.bouge("manteau", "x", 0, .07, 1.0)
    ch.boule("corps", P(0, 0, .04), (.17 * S, .15 * S, .17 * S))
    if sq:
        ch.tube("manteau", [P(0, .05, .0), P(0, .25, -.08), P(0, .55, -.2), P(0, .82, -.32)], [(.15 * S, .15 * S), (.18 * S, .17 * S), (.13 * S, .12 * S), (.02 * S, .02 * S)])
        m = e.mat("nageoire", c[0], lum(c[0], .65), "wave", 12, bump=.3)
        for s in (-1, 1):
            e.dur("manteau").nappe([[P(s * (.05 + .26 * u * math.sin(PI * (.12 + .8 * w))), .5 + .3 * w, -.19 - .12 * w) for u in (0, .35, .7, 1)] for w in (0, .25, .5, .75, 1)], m, .022 * S)
    else:
        ch.tube("manteau", [P(0, .06, .0), P(0, .2, -.07), P(0, .38, -.16), P(0, .5, -.26)], [(.14 * S, .14 * S), (.2 * S, .2 * S), (.21 * S, .19 * S), (.09 * S, .08 * S)])
        for i in range(10):
            a = i * 2.4
            ch.boule("manteau", P(math.cos(a) * .17, .26 + .02 * i, -.12 + math.sin(a) * .13), .03 * S)
    for s in (-1, 1):
        ch.boule("corps", P(s * .13, .06, .12), (.06 * S, .055 * S, .06 * S))
        e.dur("corps").boule(P(s * .15, .065, .148), .047 * S, e.mat("noir", 0x0E0A0A, 0x060404), 12)
        e.lueur("corps").boule(P(s * .157, .067, .157), .041 * S, e.glow(c[2], .9), 12)
        e.dur("corps").boule(P(s * .175, .07, .187), (.03 * S, .008 * S, .014 * S), e.mat("noir", 0x0E0A0A, 0x060404), 8, (0, s * .6, 0))
    n = p.get("arms", 8)
    vent = e.mat("ventouse", c[1], lum(c[1], .7))
    for i in range(n):
        a = TAU * (i + .5) / n
        lg = (1.05 if p.get("longArms") else .75) * S * (1.55 if sq and i in (n // 4, n // 4 - 1) else 1)
        dx, dz = math.cos(a), math.sin(a)
        pts = []
        for j in range(8):
            t = j / 7
            r = .1 * S + lg * (t * .85)
            h = y - .08 * S + S * (.12 * math.sin(t * PI * .7) * (1 if i % 2 else .3)) - (y - .08 * S - .05) * smooth(t, .05, .62) + S * .34 * smooth(t, .68, 1) * (.4 + .6 * (i % 3) / 2)
            tw = .55 * math.sin(t * 4 + i * 1.7) * t
            pts.append(V((math.cos(a + tw) * r, h, .04 * S + math.sin(a + tw) * r)))
        r0 = .058 * S
        rr = [lerp(r0, .008 * S, (j / 7) ** .8) for j in range(8)]
        if sq and i in (n // 4, n // 4 - 1):
            rr[-1], rr[-2] = .03 * S, .028 * S
        noms = queue(e, ch, "corps", pts, rr, f"bras{i}", .1, "x", 1.4)
        for j, o in enumerate(noms):
            e.bouge(o, "z", 0, .1, 1.1, i - j * .5)
        q = spline([tuple(b) + (r_,) for b, r_ in zip(pts, rr)], 21)
        for j in range(2, 20):                                       # ventouses sur la face interne
            b, tg = V(q[j][:3]), (V(q[j + 1][:3]) - V(q[j - 1][:3])).normalized()
            dn = (V((0, -1, 0)) + tg * tg.y).normalized()
            sd = tg.cross(dn)
            for g in (-1, 1):
                e.dur(noms[min(6, j // 3)]).tore(b + (dn * .82 + sd * g * .42).normalized() * q[j][3] * .98, q[j][3] * .23, q[j][3] * .11, vent, V((0, 1, 0)).rotation_difference(dn).to_euler(), 6, 4)
    e.selle = P(0, .3 if not sq else .28, -.1)


def jelly(e, D):
    p, c, S = D["p"], D["c"], D["p"].get("size", 1)
    y = .95 * S
    ch = e.chair("peau", chair_mat("lisse", 1.0, (c[1], "taches", .7)), mixc(c[0], 0xFFFFFF, .15), c[1], 4500)
    e.os("corps", (0, y, 0))
    e.bouge("corps", "py", 0, .08 * S, .9)
    e.os("cloche", (0, y, 0), "corps")
    e.mouv += [["cloche", "sx", 1, .07, 1.8, 0], ["cloche", "sy", 1, .09, 1.8, PI], ["cloche", "sz", 1, .07, 1.8, 0]]
    d = e.dur("cloche")
    dome = e.mat("cloche", mixc(c[0], 0xFFFFFF, .2), c[0], "noise", 8, bump=.25)
    prof = [(.34 * math.sin(t) * S, .33 * math.cos(t) * S) for t in [PI / 2 * j / 10 for j in range(11)]] + [(.345 * S, -.035 * S), (.31 * S, -.06 * S)]
    d.tour(prof, dome, 32, (0, y, 0), plis=.025, nplis=16)
    d.tour([(.31 * S, -.06 * S), (.27 * S, .02 * S), (.12 * S, .12 * S), (0.001, .14 * S)], e.mat("dedans", c[1], lum(c[1], .7)), 32, (0, y, 0))
    l = e.lueur("cloche")
    for i in range(16):
        a = TAU * i / 16
        l.boule((math.cos(a) * .335 * S, y - .035 * S, math.sin(a) * .335 * S), .015 * S, e.glow(c[2], 1.6), 6)
        l.tube([(math.cos(a) * r * S, y + h * S, math.sin(a) * r * S) for r, h in ((.12, .315), (.24, .24), (.325, .1))], [.004 * S, .006 * S, .004 * S], e.glow(c[2], 1.1), 4, 8)
    for i in range(4):
        a = TAU * i / 4 + .4
        l.tore((math.cos(a) * .1 * S, y + .315 * S, math.sin(a) * .1 * S), .045 * S, .009 * S, e.glow(c[1], 1.2), (.3 * math.sin(a), 0, -.3 * math.cos(a)), 14, 5)
    for i in range(5):                                               # bras buccaux dentelés
        a = TAU * i / 5
        pts = [V((math.cos(a + t * .8) * (.07 + .07 * t) * S, y + (.08 - .85 * t) * S, math.sin(a + t * .8) * (.07 + .07 * t) * S)) for t in [j / 6 for j in range(7)]]
        noms = queue(e, ch, "corps", pts, [(lerp(.05, .012, j / 6) * S, lerp(.028, .01, j / 6) * S) for j in range(7)], f"bras{i}", .1, "x", 1.5)
        for j, o in enumerate(noms):
            e.bouge(o, "z", 0, .1, 1.2, i - j * .6)
            b, q = pts[j], pts[j + 1]
            sd = V((math.cos(a + 1.6), 0, math.sin(a + 1.6)))
            for g in (-1, 1):
                e.dur(o).nappe([[lerp(b, q, t) for t in (0, .33, .66, 1)], [lerp(b, q, t) + sd * g * S * (.06 + .028 * math.sin(t * 9 + j * 2)) * (1 - j / 9) for t in (0, .33, .66, 1)]], e.mat("frange", c[1], mixc(c[1], c[0], .5), "wave", 12), .006)
    fil = e.mat("fil", mixc(c[0], c[2], .5), c[0])
    for i in range(16):
        a, L = TAU * (i + .5) / 16, .62 + .22 * (i % 3)
        o = V((math.cos(a) * .31 * S, y - .05 * S, math.sin(a) * .31 * S))
        prev = "corps"
        for j in range(3):
            n = e.os(f"fil{i}_{j}", o + V((0, -L * S * j / 3, 0)), prev)
            e.bouge(n, "x", 0, .13, 1.5, i - j * .7)
            e.bouge(n, "z", 0, .13, 1.2, i * .5 - j * .7)
            e.dur(n).tube([o + V((.012 * math.sin(4 * t + i), -L * t, .012 * math.cos(4 * t + i))) * S if False else o + V((.02 * math.sin(6 * t + i) * S, -L * S * t, .02 * math.cos(6 * t + i) * S)) for t in (j / 3, (j + .5) / 3, (j + 1) / 3)], [.009 * S * (1 - .25 * j), .008 * S * (1 - .25 * j), .007 * S * (1 - .3 * j)], fil, 5, 4)
            prev = n
    e.selle = (0, y + .3 * S, 0)


def ray(e, D):
    p, c, S, y = D["p"], D["c"], D["p"].get("size", 1.2), .42
    ch = e.chair("peau", chair_mat("lisse", 1.0, (mixc(c[0], 0xFFFFFF, .35), "taches", 1.1)), c[0], c[1], 6000)
    e.os("corps", (0, y, 0))
    e.bouge("corps", "py", 0, .05, .8)
    ch.tube("corps", [(0, y, .3 * S), (0, y, .1 * S), (0, y, -.12 * S), (0, y, -.3 * S)], [(.13 * S, .05 * S), (.17 * S, .085 * S), (.13 * S, .07 * S), (.03 * S, .025 * S)], seg=20)
    for s in (-1, 1):
        g = "g" if s < 0 else "d"
        N = [e.os(f"aileron_{g}{i}", (s * x * S, y, 0), f"aileron_{g}{i - 1}" if i else "corps") for i, x in enumerate((.12, .32, .52))]
        for i, n in enumerate(N):
            e.bouge(n, "z", s * .05, s * (.16 + .06 * i), 1.8, -i * .7)
        for t in [j / 9 for j in range(10)]:                         # nervures fondues : l'aile est une seule peau
            x = s * (.08 + .68 * t) * S
            z0, z1 = lerp(.27, -.16, t ** 1.25) * S, lerp(-.24, -.2, t) * S
            ch.tube(N[min(2, int(t * 3))], [(x, y, z0), (x, y, lerp(z0, z1, .45)), (x, y, z1)], [(.055 * S, lerp(.03, .012, t) * S), (.055 * S, lerp(.05, .014, t) * S), (.055 * S, .01 * S)], seg=8, n=6)
        ch.tube("corps", [(s * .1 * S, y, .26 * S), (s * .12 * S, y - .01, .36 * S), (s * .09 * S, y - .02, .45 * S)], [(.03 * S, .03 * S), (.02 * S, .035 * S), (.01 * S, .02 * S)], seg=10)
        for i in range(5):
            e.dur("corps").tube([(s * .05 * S, y - .062 * S, (.16 - .04 * i) * S), (s * .12 * S, y - .058 * S, (.15 - .045 * i) * S)], .004 * S, e.mat("noir", 0x2A2A30, 0x1A1A20), 4, 2)
    R = Repere((0, y, .24 * S), 0, S)
    yeux(e, "corps", R, .13, .02, .03, .0145, c[2])
    e.dur("corps").tube([(-.07 * S, y - .01, .335 * S), (0, y - .012, .35 * S), (.07 * S, y - .01, .335 * S)], .008 * S, e.mat("gueule", 0x3A1418, 0x1A0608), 5, 6)
    pts = [V((0, y + .004 * j, (-.28 - .15 * j) * S)) for j in range(7)]
    queue(e, ch, "corps", pts, [.026 * S, .02 * S, .016 * S, .013 * S, .011 * S, .01 * S, .008 * S], amp=.12, v=1.6)
    l = e.lueur("corps")
    for s in (-1, 1):
        for i in range(4):
            l.boule((s * (.05 + .035 * i) * S, y + (.08 - .008 * i) * S, (.05 - .07 * i) * S), (.012 * S, .005 * S, .018 * S), e.glow(c[2], 1.4), 6)
    e.selle = (0, y + .08, 0)


def turtle(e, D):
    p, c, S, fl = D["p"], D["c"], D["p"].get("size", 1.1), D["p"].get("flippers")
    y = (.33 if fl else .28) * S
    ch = e.chair("peau", chair_mat("ecailles", 1.1), c[0], mixc(c[0], 0xE8DCB0, .5), 5000)
    corne = e.mat("corne", 0x3A302A, 0x1E1816)
    e.os("corps", (0, y, 0))
    e.bouge("corps", "py", 0, .015 if fl else .005, 1.4)
    ch.boule("corps", (0, y - .02 * S, 0), (.3 * S, .11 * S, .37 * S))
    ecaille = [e.mat(f"ecaille{i}", lum(c[1], k), lum(c[1], k * .6), "wave", 9, bump=.7) for i, k in enumerate((1.0, .82, 1.12))]
    d = e.dur("corps")
    H = (.17 if fl else .24) * S
    d.boule((0, y, 0), (.34 * S, H, .42 * S), e.mat("joint", lum(c[1], .5), lum(c[1], .35)), 24, (0, 0, 0), True)
    d.tore((0, y, 0), .34 * S, .03 * S, ecaille[1], (0, 0, 0), 28, 6, ech=(1, 1, 1.23))

    def dome(x, z):
        return H * math.sqrt(max(0, 1 - (x / .34) ** 2 - (z / .42) ** 2)) + .004

    def dalle(cx, cz, r, n, a0, m, h, sz=1.0):
        pts = [(cx + r * .9 * math.cos(a0 + TAU * i / n), cz + r * .9 * math.sin(a0 + TAU * i / n) * sz) for i in range(n)]
        lim = lambda x, z: (lambda q: (x / q, z / q) if q > 1 else (x, z))(math.hypot(x / .325, z / .4))
        pts = [lim(*q) for q in pts]
        v = [(x * S, y + dome(x, z), z * S) for x, z in pts] + [((cx + (x - cx) * .72) * S, y + dome(cx + (x - cx) * .72, cz + (z - cz) * .72) + .022 * S, (cz + (z - cz) * .72) * S) for x, z in pts] + [(cx * S, y + dome(cx, cz) + (.03 + h) * S, cz * S)]
        d.add(v, [(i, (i + 1) % n, n + (i + 1) % n, n + i)[::-1] for i in range(n)] + [(n + i, n + (i + 1) % n, 2 * n)[::-1] for i in range(n)], m)
        return V((cx * S, y + dome(cx, cz) + .02 * S, cz * S))
    P = [dalle(0, z, .105, 6, 0, ecaille[i % 3], .015) for i, z in enumerate((.27, .135, 0, -.135, -.27))]
    for s in (-1, 1):
        P += [dalle(s * .165, z, .1, 6, .5, ecaille[(i + 1) % 3], .012) for i, z in enumerate((.2, .067, -.067, -.2))]
        P += [dalle(s * .27, z, .07, 5, .3, ecaille[(i + 2) % 3], .0) for i, z in enumerate((.12, 0, -.12))]
    if p.get("spikes"):
        for q in P[:13]:
            N = V((q.x * 1.2, .3, q.z * .8)).normalized()
            d.cone(q, N * .13 * S, .038 * S, corne, 7, V((0, 0, .015)))
    e.os("cou", (0, y, .3 * S), "corps")
    e.os("tete", (0, y + .06 * S, .47 * S), "cou")
    e.bouge("cou", "y", 0, .15, .5)
    e.bouge("tete", "x", 0, .06, .9)
    ch.tube(["cou", "cou"], [(0, y - .02 * S, .24 * S), (0, y, .38 * S), (0, y + .07 * S, .48 * S)], [.09 * S, .075 * S, .068 * S], seg=12)
    D2 = {**D, "p": {"horns": "straight" if p.get("spikes") else None, "beak": False}}
    R = tete(e, D2, ch, "tete", (0, y + .09 * S, .52 * S), .15, .78 * S, "lezard" if not p.get("spikes") else "dragon", .1, kc=.9)
    for s in (-1, 1):
        for av in (1, 0):
            n = f"{'av' if av else 'ar'}_{'g' if s < 0 else 'd'}"
            o = V((s * .25 * S, y - .03 * S, (.25 if av else -.27) * S))
            e.os(n, o, "corps")
            ph = (0 if s < 0 else PI) + (0 if av else PI)
            if fl:
                l = .4 if av else .2
                q = [o, o + V((s * l * .45, -.01, (.04 if av else -.06))) * S, o + V((s * l * .85, -.04, (-.1 if av else -.12))) * S, o + V((s * l, -.05, (-.24 if av else -.16))) * S]
                e.os(n + "2", q[1], n)
                ch.tube([n, n + "2", n + "2"], q, [(.075 * S, .04 * S), (.085 * S, .026 * S), (.07 * S, .018 * S), (.02 * S, .01 * S)], seg=12)
                e.bouge(n, "z", 0, s * (.35 if av else .12), 1.6, 0 if av else 1.5)
                e.bouge(n, "y", 0, s * .2, 1.6, 1.2)
                e.bouge(n + "2", "z", 0, s * .2, 1.6, -.8)
            else:
                e.os(n + "2", (o.x + s * .07 * S, y * .6, o.z), n)
                ch.tube([n, n + "2"], [o, (o.x + s * .07 * S, y * .55, o.z + .01), (o.x + s * .075 * S, .05, o.z + .02 * S)], [.1 * S, .08 * S, .07 * S], seg=12)
                ch.boule(n + "2", (o.x + s * .075 * S, .035, o.z + .04 * S), (.08 * S, .035, .095 * S))
                for i in (-1, 0, 1):
                    e.dur(n + "2").cone((o.x + s * .075 * S + i * .045 * S, .03, o.z + .12 * S), (0, -.02, .05 * S), .018 * S, corne, 6, (0, .01, 0))
                e.pas(n, "x", .35, ph)
                e.pas(n + "2", "x", .15, ph - 1.2, 1)
    q = [V((0, y - .03 * S, -.34 * S)), V((0, y - .07 * S, -.46 * S)), V((0, y - .13 * S, -.57 * S)), V((0, y - .15 * S, -.68 * S))]
    queue(e, ch, "corps", q, [.06 * S, .045 * S, .028 * S, .008 * S], amp=.15)
    e.selle = (0, y + H, -.02)


def seahorse(e, D):
    c, S = D["c"], D["p"].get("size", 1)
    ch = e.chair("peau", chair_mat("ecailles", 1.2), c[0], c[1], 5500)
    m = e.mat("anneau", lum(c[0], .85), lum(c[0], .6))
    e.os("corps", (0, .55 * S, 0))
    e.bouge("corps", "py", 0, .06, 1.1)
    e.bouge("corps", "x", 0, .05, .7)
    e.os("buste", (0, .75 * S, .05 * S), "corps")
    e.bouge("buste", "x", 0, .05, 1.0)
    P = lambda h, z, x=0: V((x * S, h * S, z * S))
    dos = [P(.34, -.07), P(.45, .0), P(.6, .07), P(.76, .07), P(.9, .0), P(1.02, -.02)]
    ch.tube(["corps", "corps", "corps", "buste", "buste"], dos, [(.055 * S, .06 * S), (.075 * S, .085 * S), (.1 * S, .12 * S), (.095 * S, .105 * S), (.065 * S, .07 * S), (.06 * S, .06 * S)])
    sp = spline([tuple(q) for q in dos], 14)
    for i in range(14):                                              # anneaux osseux et épines du dos
        q, t = V(sp[i]), i / 14
        tg = (V(sp[i + 1]) - q).normalized()
        r = np.interp(t, [0, .2, .4, .6, .8, 1], [.06, .085, .12, .105, .07, .06]) * S
        o = "corps" if t < .6 else "buste"
        e.dur(o).tore(q, r * .97, .0085 * S, m, V((0, 1, 0)).rotation_difference(tg).to_euler(), 16, 5, ech=(.86, 1, 1))
        e.dur(o).cone(q + V((0, 0, -r * .9)), V((0, .015, -.065)) * S, .014 * S, m, 5)
        for s in (-1, 1):
            e.dur(o).cone(q + V((s * r * .8, 0, r * .1)), V((s * .03, .005, 0)) * S, .01 * S, m, 4)
    tq = [P(.36, -.07), P(.24, -.05), P(.13, .02), P(.07, .13), P(.12, .22), P(.2, .19), P(.19, .12), P(.145, .125)]
    noms = queue(e, ch, "corps", tq, [.058 * S, .05 * S, .043 * S, .036 * S, .03 * S, .024 * S, .018 * S, .01 * S], amp=.05, axe="x")
    e.os("tete", P(1.02, -.02), "buste")
    e.bouge("tete", "x", 0, .08, .9)
    ch.boule("tete", P(1.07, .02), (.068 * S, .075 * S, .085 * S))
    ch.tube("tete", [P(1.06, .07), P(1.02, .16), P(.99, .25), P(.985, .29)], [(.042 * S, .045 * S), (.026 * S, .027 * S), (.024 * S, .025 * S), (.032 * S, .032 * S)], seg=10)
    e.dur("tete").boule(P(.984, .307), (.02 * S, .02 * S, .01 * S), e.mat("noir", 0x0E0A0A, 0x060404), 8)
    yeux(e, "tete", Repere(P(1.075, .045), .2, S), .056, .01, .0, .0185, c[2])
    for i in range(6):
        e.dur("tete").cone(P(1.13 - .006 * i * i, .03 - .03 * i), V((0, .1 - .01 * i, -.03 - .01 * i)) * S, .015 * S, e.mat("crete", c[2], lum(c[0], .8)), 5)
    v = e.mat("voile", mixc(c[2], c[1], .4), lum(c[0], .8), "wave", 16, bump=.4)
    e.os("dorsale", P(.62, -.05), "corps")
    e.bouge("dorsale", "y", 0, .3, 9)
    e.dur("dorsale").nappe([[P(.52 + .2 * u, -.045 + .01 * math.sin(u * PI)) for u in (0, .25, .5, .75, 1)], [P(.5 + .25 * u, -.12 - .05 * math.sin(u * PI)) for u in (0, .25, .5, .75, 1)], [P(.49 + .28 * u, -.16 - .09 * math.sin(u * PI)) for u in (0, .25, .5, .75, 1)]], v, .007)
    for s in (-1, 1):
        n = e.os("nag_" + ("g" if s < 0 else "d"), P(.95, .03, s * .06), "buste")
        e.bouge(n, "y", 0, .4, 11, s)
        e.dur(n).nappe([[P(.95 + .07 * (u - .5) * (1 + w), .03 - .07 * w, s * (.06 + .09 * w)) for u in (0, .5, 1)] for w in (0, .5, 1)], v, .006)
    e.selle = P(.8, -.08)


# ── Tréant, élémentaire ─────────────────────────────────────────────────────
def tree(e, D):
    c, H, rnd = D["c"], D["p"].get("h", 1.8), random.Random(4)
    ch = e.chair("peau", chair_mat("ecorce", .8), c[0], lum(c[0], .8), 7500)
    e.os("tronc", (0, .3, 0))
    e.bouge("tronc", "z", 0, .02, .6)
    e.os("buste", (0, H * .45, 0), "tronc")
    e.bouge("buste", "y", 0, .06, .5)
    e.bouge("buste", "x", .02, .02, .8)
    ch.tube(["tronc", "tronc", "buste", "buste"], [(0, .28, 0), (.01, H * .3, .01), (-.01, H * .48, .02), (.01, H * .66, 0), (0, H * .78, -.01)], [.19, .145, .165, .15, .1], seg=16)
    for s in (-1, 1):                                                # jambes de racines
        n = e.os("jambe_" + ("g" if s < 0 else "d"), (s * .08, .36, 0), "tronc")
        ch.tube(n, [(s * .07, .38, 0), (s * .15, .2, .02), (s * .17, .05, .03)], [.11, .085, .075], seg=12)
        for i in range(5):
            a = -.6 + i * .95 + (0 if s > 0 else .3)
            ch.tube(n, [(s * .17, .07, .03), (s * .17 + math.sin(a) * .13, .035, .03 + math.cos(a) * .13), (s * .17 + math.sin(a) * .24, .008, .03 + math.cos(a) * .24)], [.042, .026, .008], seg=8)
        e.pas(n, "x", .35, 0 if s < 0 else PI)
    for s in (-1, 1):
        n = "bras_" + ("g" if s < 0 else "d")
        a, b, q = V((s * .12, H * .63, 0)), V((s * .38, H * .56, .06)), V((s * .46, H * .33, .18))
        e.os(n, a, "buste")
        e.os(n + "2", b, n)
        e.bouge(n, "z", 0, s * .06, .8)
        e.bouge(n + "2", "x", 0, .1, .7, s)
        e.pas(n, "x", .25, PI if s < 0 else 0)
        ch.tube([n, n + "2"], [a, b, q], [.075, .058, .05], seg=10, n=10)
        for i in range(4):
            d = V((s * (.05 * (i - 1.3)), -.12, .07 + .02 * (i % 2)))
            ch.tube(n + "2", [q, q + d * .55 + V((0, 0, .02)), q + d * 1.25], [.024, .017, .006], seg=6)
        ch.tube(n, [lerp(a, b, .5), lerp(a, b, .5) + V((s * .06, .16, -.05)), lerp(a, b, .5) + V((s * .13, .26, -.03))], [.03, .02, .007], seg=7)
    # visage dans l'écorce
    R = Repere((0, H * .56, .12), .05, 1.0)
    for s in (-1, 1):
        ch.boule("buste", R.p(s * .06, .055, .03), (.062, .02, .035), rot=(0, 0, s * .35))
        e.dur("buste").boule(R.p(s * .058, .015, .03), (.035, .024, .02), e.mat("noir", 0x120A06, 0x080402), 10)
        e.lueur("buste").boule(R.p(s * .056, .015, .045), (.019, .015, .01), e.glow(c[2], 2.2), 8)
    ch.tube("buste", [R.p(0, .04, .04), R.p(0, -.02, .08), R.p(0, -.055, .075)], [.018, .026, .03], seg=8)
    e.dur("buste").tube([R.p(-.075, -.1, .03), R.p(-.03, -.09, .055), R.p(.03, -.1, .055), R.p(.075, -.085, .03)], [.006, .017, .017, .006], e.mat("noir", 0x120A06, 0x080402), 7, 10)
    mousse = e.mat("mousse", lum(c[1], .9), lum(c[1], .55), "noise", 30, bump=.7)
    for i in range(12):
        a = PI * (.1 + .8 * i / 11)
        e.dur("buste").cone(R.p(math.cos(a) * .085, -.125 + .02 * math.sin(a), .035 * math.sin(a) + .01), (0, -.12 - .1 * math.sin(a), .02), .026, mousse, 5, (0, 0, .03))
    feu = [e.mat(f"feuille{i}", lum(c[1], k), lum(c[1], k * .62), "cells", 16, bump=.9, dist=.03) for i, k in enumerate((1.0, .8, 1.2))]
    for i in range(7):
        a = TAU * i / 7
        ch.tube("buste", [(0, H * .74, 0), (math.cos(a) * .17, H * .86, math.sin(a) * .17), (math.cos(a) * .3, H * .94, math.sin(a) * .3)], [.05, .032, .01], seg=7)
    from forge import blob

    class Pont:
        """Donne à forge.blob (repère Blender) une pièce en coordonnées du jeu."""
        def __init__(self, d):
            self.d = d

        def add(self, v, f, mat):
            self.d.add([(q[0], q[2], -q[1]) for q in v], f, mat)
    for i in range(15):
        a, r = i * 2.4, .06 + .28 * math.sqrt(i / 15)
        blob(Pont(e.dur("buste")), (math.cos(a) * r, -math.sin(a) * r, H * (.99 - .28 * r) + .05 * (i % 3)), (.17 + .03 * (i % 3), .17, .125), feu[i % 3], 2, .55, 3.2, i)
    for s in (-1, 1):
        for i in range(2):
            blob(Pont(e.dur("bras_" + ("g" if s < 0 else "d"))), (s * (.37 + .05 * i), .03, H * .64 + .1 + .05 * i), (.09, .09, .07), feu[i], 2, .55, 3.2, s + i)
    e.selle = (0, H * .9, 0)


def elemental(e, D):
    c, S, rnd = D["c"], D["p"].get("size", 1.2), random.Random(2)
    roche = [e.mat(f"roc{i}", lum(c[0], k), lum(c[0], k * .6), "cracks", 9, bump=.9) for i, k in enumerate((1.0, .82, 1.15))]
    herbe = e.mat("herbe", c[1], lum(c[1], .6), "noise", 34, bump=.8)
    from forge import blob

    class Pont:
        def __init__(self, d):
            self.d = d

        def add(self, v, f, mat):
            self.d.add([(q[0], q[2], -q[1]) for q in v], f, mat)

    def roc(os_, p, r, m=0, sd=0.0, sub=2):
        r = r if hasattr(r, "__len__") else (r, r, r)
        blob(Pont(e.dur(os_)), (p[0] * S, -p[2] * S, p[1] * S), (r[0] * S, r[2] * S, r[1] * S), roche[m % 3], sub, .5, 1.5, sd)
    e.chair("peau", chair_mat("roche", 1.0, None, None), c[0], lum(c[0], .7), 1200).boule("racine", (0, .72 * S, 0), (.14 * S, .16 * S, .11 * S))
    e.os("buste", (0, .75 * S, 0))
    e.bouge("buste", "py", 0, .03, 1.2)
    roc("buste", (0, .88, 0), (.25, .18, .18), 0, 1)
    roc("buste", (0, .7, .0), (.17, .13, .14), 1, 2)
    roc("buste", (-.09, .98, -.02), (.13, .1, .12), 2, 3)
    roc("buste", (.1, .97, .0), (.14, .11, .12), 1, 4)
    blob(Pont(e.dur("buste")), (0, .02 * S, 1.02 * S), (.24 * S, .16 * S, .05 * S), herbe, 2, .5, 3, 5)
    for i in range(12):
        a = i * 2.4
        e.dur("buste").cone((math.cos(a) * .17 * S, 1.04 * S, math.sin(a) * .09 * S), (math.cos(a) * .03, .07 + .03 * (i % 3), math.sin(a) * .03), .012, herbe, 4)
    e.os("tete", (0, 1.06 * S, .06 * S), "buste")
    e.bouge("tete", "y", 0, .2, .6)
    roc("tete", (0, 1.12, .07), (.1, .09, .095), 2, 6)
    roc("tete", (0, 1.16, .13), (.095, .03, .045), 0, 7)
    roc("tete", (0, 1.05, .12), (.08, .035, .05), 1, 8)
    for s in (-1, 1):
        e.lueur("tete").boule((s * .04 * S, 1.115 * S, .162 * S), (.02 * S, .014 * S, .012 * S), e.glow(c[2], 2.2), 8)
        n = "bras_" + ("g" if s < 0 else "d")
        e.os(n, (s * .3 * S, .95 * S, 0), "buste")
        e.os(n + "2", (s * .38 * S, .72 * S, .03 * S), n)
        e.bouge(n, "x", 0, .1, 1.1, s)
        e.bouge(n + "2", "x", -.15, .12, 1.1, s - .8)
        e.pas(n, "x", .3, PI if s < 0 else 0)
        roc(n, (s * .34, .95, 0), (.12, .115, .12), 1, 9 + s)
        roc(n, (s * .38, .79, .01), (.075, .09, .075), 0, 12 + s)
        roc(n + "2", (s * .41, .6, .05), (.1, .12, .1), 2, 15 + s)
        roc(n + "2", (s * .41, .43, .09), (.125, .1, .125), 1, 18 + s)
        for i in range(3):
            roc(n + "2", (s * .41 + (i - 1) * .07, .35, .16), (.036, .045, .04), i, 20 + i, 1)
        blob(Pont(e.dur(n)), (s * .34 * S, 0, 1.045 * S), (.1 * S, .1 * S, .03 * S), herbe, 1, .5, 3, 5)
        j = "jambe_" + ("g" if s < 0 else "d")
        e.os(j, (s * .12 * S, .56 * S, 0), "racine")
        e.pas(j, "x", .4, 0 if s < 0 else PI)
        roc(j, (s * .13, .45, 0), (.095, .12, .1), 2, 25 + s)
        roc(j, (s * .15, .26, .01), (.09, .1, .095), 0, 28 + s)
        roc(j, (s * .16, .09, .04), (.125, .09, .15), 1, 31 + s)
    e.lueur("buste").boule((0, .84 * S, .165 * S), (.055 * S, .06 * S, .03 * S), e.glow(c[2], 2.0), 8)
    e.dur("buste").tore((0, .84 * S, .17 * S), .068 * S, .018 * S, roche[1], (PI / 2, 0, 0), 9, 5)
    for i in range(7):                                               # éclats en orbite
        a = TAU * i / 7
        n = e.os(f"eclat{i}", (0, 0, 0))
        e.bouge(n, "tour", a, 0, .4 + .1 * (i % 3))
        e.bouge(n, "py", 0, .05, 1.3, i)
        roc(n, (.52, .45 + .11 * i, 0), .04 + .012 * (i % 3), i, 40 + i, 1)
    e.selle = (0, 1.1 * S, 0)


PLAN = {"quad": quad, "biped": biped, "bird": bird, "serpent": serpent, "bug": bug, "fish": fish, "cephalo": cephalo, "jelly": jelly, "ray": ray, "turtle": turtle, "seahorse": seahorse, "tree": tree, "elemental": elemental, **lot2.PLANS2}
if __name__ == "__main__":
    cat = json.load(open("/in/catalogue.json"))["creatures"]
    pats = [a for a in F.ARGS if not a.startswith("--")] or ["*"]
    i, n = next((map(int, a[7:].split("/")) for a in F.ARGS if a.startswith("--part=")), (0, 1))
    for D in [d for d in cat if any(fnmatch.fnmatch(d["key"], p) or p == d["plan"] for p in pats)][i::n]:
        if "--manquants" in F.ARGS and os.path.exists(f"/out/{D['key']}.glb"):
            continue
        e = Etre()
        PLAN[D["plan"]](e, D)
        if D["p"].get("deco"):
            lot2.parures(e, D)
        g = D["p"].get("scale", 1) * max(D["p"].get("h", 1), D["p"].get("len", 1) if D["plan"] in ("quad", "fish") else 1, D["p"].get("size", 1))
        rl = {"fur": (.022, .05), "rock": (.05, .12), "lava": (.05, .12), "ice": (.03, .1)}.get(D["p"].get("style")) or ((.01, .04) if D["p"].get("fur") else None)
        e.finish(D["key"], 768 if D["plan"] in ("quad", "cephalo") or g > 1.4 else 512, voxel=.0085 if g < 1.2 else .011, relief=rl, extra={"fantome": 1} if D["p"].get("ghost") else None)
