"""Lot 2 des créatures (src/lib/creatureCatalog2.js) : neuf plans de corps nouveaux, têtes et armes en plus, parures du dos. Appelé par creatures.py.
Mêmes repères et mêmes points d'ancrage que la version légère (src/three/creatures2.js, creatureDeco.js)."""
import math
import random

from mathutils import Euler, Matrix
from vivant import PI, TAU, V, chair_mat, lerp, lum, mixc, smooth

C, S_ = math.cos, math.sin


def outils():
    import creatures                                                 # import tardif : creatures.py charge ce module
    return creatures


def mats(e):
    return {"ivoire": e.mat("ivoire", 0xEDE2C8, 0xC8B890), "corne": e.mat("corne", 0x3A302A, 0x1E1816), "metal": e.mat("metal", 0x9AA0A8, 0x5E646C, bump=.35), "or": e.mat("or", 0xE6BC52, 0xB88A2C),
            "noir": e.mat("noir", 0x0E0A0A, 0x060404), "bois": e.mat("bois", 0x6A4628, 0x3E2614, "wave", 12, bump=.6)}


# ── Points d'ancrage ────────────────────────────────────────────────────────
def ancres(D):
    p, plan, S = D["p"], D["plan"], D["p"].get("size", 1)
    A = lambda o, x, y, z, n=(0, 1, 0), k=1.0: (o, V((x, y, z)), V(n).normalized(), k)
    R = []
    if plan == "quad":
        L, G = p.get("len", 1.1), p.get("girth", 1)
        K = .75 + .25 * L
        r, y = .215 * G * K, p.get("leg", .45) + .2 * G * K
        for i, z in enumerate((.26, .1, -.06, -.22)):
            R += [A("buste" if z > 0 else "bassin", s * r * .5, y + r * (.82 if i != 2 else .68), z * L, (s * .5, 1, -.3), (1 if i % 2 else .75) * G) for s in (-1, 1)]
    elif plan == "biped":
        H, B = p.get("h", 1), p.get("bulk", 1) * p.get("h", 1) ** .35
        hu, th, hip = p.get("hunch", 0), H * .33, H * .46
        T = lambda x, y, z: (x * B, hip + y * th * C(hu) - z * B * S_(hu), y * th * S_(hu) + z * B * C(hu))
        for s in (-1, 1):
            R += [A("bras_" + ("g" if s < 0 else "d"), *T(s * .2, 1.12, -.02), (s * .7, 1, -.2), B), A("buste", *T(s * .1, .98, -.1), (s * .3, .9, -.8), B), A("buste", *T(s * .08, .62, -.12), (s * .3, .3, -1), B * .8)]
    elif plan == "bird":
        for s in (-1, 1):
            R += [A("corps", s * .05 * S, .5 * S + .13 * S, .06 * S, (s * .4, 1, -.4), S * .6), A("corps", s * .04 * S, .5 * S + .08 * S, -.1 * S, (s * .4, 1, -.6), S * .55)]
    elif plan == "bug":
        y = (.24 if p.get("crab") else .27) * S
        for i in range(6):
            a, s = i * TAU / 6, 1 if i % 2 else -1
            R.append(A("corps", S_(a) * .15 * S, y + .115 * S, -.04 * S + C(a) * .1 * S, (S_(a) * .5, 1, 0), S * .8) if p.get("crab") else A("abdomen", s * .07 * S, y + (.22 if p.get("spider") else .15 if p.get("shell") else .1) * S, (-.16 - i * .05) * S, (s * .5, 1, -.3), S * .7))
    elif plan == "turtle":
        y = (.33 + .15 if p.get("flippers") else .28 + .22) * S
        R = [A("corps", 0, y, 0, (0, 1, 0), S) if i == 6 else A("corps", S_(i * TAU / 6) * .17 * S, y - .05 * S, C(i * TAU / 6) * .2 * S, (S_(i * TAU / 6) * .5, 1, C(i * TAU / 6) * .5), S * .8) for i in range(7)]
    elif plan == "fish":
        L = p.get("len", 1.2)
        R = [A(f"corps_{i}", s * .07 * L, .38 + (.1 - i * .014) * L, z * L, (s * .6, 1, -.5), L * .55) for i, z in enumerate((.2, .02, -.16)) for s in (-1, 1)]
    elif plan == "cephalo":
        R = [A("manteau", S_(i * 2.4) * .11 * S, .5 * S + .42 * S, -.17 * S + C(i * 2.4) * .07 * S, (S_(i * 2.4) * .5, 1, -.4), S * .7) for i in range(5)]
    elif plan == "ray":
        R = [A("corps", s * .1 * S, .42 + .075 * S, .05 * S, (s * .4, 1, 0), S * .6) for s in (-1, 1)] + [A("aileron_" + ("g" if s < 0 else "d") + "0", s * .28 * S, .42 + .035 * S, -.05 * S, (s * .4, 1, 0), S * .5) for s in (-1, 1)]
    elif plan == "elemental":
        for s in (-1, 1):
            R += [A("bras_" + ("g" if s < 0 else "d"), s * .34 * S, 1.02 * S, 0, (s * .5, 1, 0), S), A("buste", s * .1 * S, 1.02 * S, -.06 * S, (s * .2, 1, -.3), S)]
    elif plan == "slime":
        R = [A("corps", S_(i * TAU / 5 + .6) * .17 * S, .62 * S, -.05 * S + C(i * TAU / 5 + .6) * .15 * S, (S_(i * TAU / 5 + .6) * .5, 1, C(i * TAU / 5 + .6) * .5), S * .8) for i in range(5)]
    elif plan == "eye":
        R = [A("corps", S_((i - 2) * .62) * .24 * S, .95 * S + C((i - 2) * .62) * .23 * S, -.1 * S, (S_((i - 2) * .62), C((i - 2) * .62), -.5), S * .8) for i in range(5)]
    elif plan == "mimic":
        for s in (-1, 1):
            R += [A("couvercle", s * .26 * S, .86 * S, -.3 * S, (s * .4, 1, -.5), S * .8), A("corps", s * .4 * S, .34 * S, .1 * S, (s, .5, 0), S * .7)]
    elif plan == "snail":
        R = [A("coquille", s * .07 * S, (.52 + S_(a) * .5) * S, (-.1 + C(a) * .5) * S, (s * .3, S_(a), C(a)), S * .8) for i in range(5) for a, s in [(.5 + i * .55, 1 if i % 2 else -1)]]
    return R


def ancres_os(e, D):
    """Serpents et hippocampes : le dos suit les os du modèle HD."""
    p, r = D["p"], D["p"].get("r", .1) * 1.05
    if D["plan"] == "serpent":
        return [(f"corps_{i}", e.os_[f"corps_{i}"][0] + V((0, r * .9, 0)), V((0, 1, -.4)).normalized(), r * 5) for i in range(1, 7)]
    noms = [n for n in e.os_ if n in ("buste", "corps", "tronc")] or ["racine"]
    o = noms[0]
    S = p.get("size", 1)
    return [(o, V((0, y * S, -.085 * S)), V((0, .4, -1)).normalized(), S * .7) for y in (.5, .66, .82)]


# ── Parures ─────────────────────────────────────────────────────────────────
def parures(e, D):
    p, c, m = D["p"], D["c"], mats(e)
    A = ancres(D) or ancres_os(e, D)
    for genre in p.get("deco", []):
        if genre in SEULES:
            SEULES[genre](e, D, m)
            continue
        for i, (o, q, n, k) in enumerate(A):
            M = Matrix.Translation(q) @ V((0, 1, 0)).rotation_difference(n).to_matrix().to_4x4() @ Matrix.Scale(k, 4)
            PARURES[genre](e, e.dur(o), e.lueur(o), lambda x, y, z: M @ V((x, y, z)), k, i, c, m, n, o)


def d_cristaux(e, d, l, P, k, i, c, m, n, o):
    cr = e.mat("cristal_d", mixc(c[1], c[2], .35), mixc(c[2], c[0], .3), "noise", 9, bump=.3)
    for j in range(4):
        a, t = j * 1.75 + i, (.17, .13, .1, .08)[j]
        b, h = P(C(a) * .035 * (j > 0), -.02, S_(a) * .035 * (j > 0)), P(C(a) * (.02 + .05 * (j > 0)), t, S_(a) * (.02 + .05 * (j > 0)))
        r = (.03, .024, .02, .018)[j] * k
        (l if j == 1 else d).tube([b, lerp(b, h, .7), h], [r * .8, r, .001], e.glow(c[2], 1.3) if j == 1 else cr, 6, 2)


def d_champignons(e, d, l, P, k, i, c, m, n, o):
    pied, ch = e.mat("pied_ch", 0xE8DCC0, 0xB8A888), e.mat(f"chapeau{i % 2}", (0xC83A20, 0xD89A30)[i % 2], (0x7A1C10, 0x8A5A18)[i % 2])
    for j in range(3):
        a, h, r = j * 2.2 + i, (.1, .065, .05)[j], (.056, .04, .03)[j]
        x, z = C(a) * .055 * (j > 0), S_(a) * .055 * (j > 0)
        d.tube([P(x, -.02, z), P(x * 1.1, h, z * 1.1)], [.016 * k, .012 * k], pied, 7, 2)
        d.boule(P(x * 1.1, h - .008, z * 1.1), (r * k, r * .75 * k, r * k), ch, 14, V((0, 1, 0)).rotation_difference(n).to_euler(), True)
        for q in range(4):
            b = q * 1.57 + j
            d.boule(P(x * 1.1 + C(b) * r * .6, h + r * .5, z * 1.1 + S_(b) * r * .6), .008 * k, pied, 6)


def d_flammes(e, d, l, P, k, i, c, m, n, o):
    b = e.os(f"feu_d{i}", P(0, 0, 0), o)
    e.bouge(b, "x", 0, .16, 4 + i % 3, i * 1.7)
    e.bouge(b, "z", 0, .14, 3.3, i * 2.3)
    for j in range(5):
        a, h = j * 1.256 + i, (.25, .17, .14, .16, .12)[j]
        g = e.glow(c[2] if j % 2 else mixc(c[2], 0xFFF0A0, .5), 1.7)
        x, z = C(a) * .034 * (j > 0), S_(a) * .034 * (j > 0)
        e.lueur(b).tube([P(x, -.02, z), P(x * 1.6, h * .45, z * 1.6), P(x * .5 + .02 * S_(i + j), h, z * .5)], [.03 * k, .026 * k, .001], g, 6, 7)


def d_fleurs(e, d, l, P, k, i, c, m, n, o):
    t = (c[2], 0xFFF4F0, 0xFFD060)[i % 3]
    pet, feu = e.mat(f"petale{i % 3}", t, lum(t, .7)), e.mat("feuille_d", 0x5A9A40, 0x2E5A1C)
    rot = V((0, 1, 0)).rotation_difference(n).to_euler()
    for j in range(6):
        a = j * TAU / 6
        q = P(C(a) * .038, .03, S_(a) * .038)
        d.tube([P(C(a) * .01, .022, S_(a) * .01), q, P(C(a) * .068, .046, S_(a) * .068)], [.01 * k, .022 * k, .006 * k], pet, 6, 4, (1, .45))
    d.boule(P(0, .034, 0), (.018 * k, .014 * k, .018 * k), m["or"], 9, rot)
    for j in range(4):
        a = j * TAU / 4 + .5
        d.cone(P(C(a) * .02, 0, S_(a) * .02), P(C(a) * .11, .015, S_(a) * .11) - P(C(a) * .02, 0, S_(a) * .02), .025 * k, feu, 5, plat=(1, .4))


def d_os(e, d, l, P, k, i, c, m, n, o):
    d.tube([P(0, -.03, 0), P(0, .08, .005), P(0, .15, .03), P(0, .2, .075)], [.024 * k, .019 * k, .012 * k, .001], e.mat("os_d", 0xE4D8BA, 0xA8946E), 8, 9)
    d.tore(P(0, .01, 0), .026 * k, .008 * k, e.mat("os_d", 0xE4D8BA, 0xA8946E), V((0, 1, 0)).rotation_difference(n).to_euler(), 10, 5)


def d_eclairs(e, d, l, P, k, i, c, m, n, o):
    b = e.os(f"foudre{i}", P(0, 0, 0), o)
    e.mouv += [[b, "sy", 1, .35, 7, i * 1.7], [b, "y", 0, .8, 2.3, i]]
    pts = [(0, -.01, 0), (.045, .08, .01), (-.025, .12, 0), (.03, .2, -.01), (-.005, .23, 0), (.02, .32, 0)]
    for a, q, r in zip(pts, pts[1:], (.016, .014, .011, .008, .005)):
        e.lueur(b).tube([P(*a), P(*q)], [r * k, r * .75 * k], e.glow(c[2], 2.2), 5, 1)
    d.boule(P(0, 0, 0), .03 * k, e.mat("noyau", lum(c[0], .7), lum(c[0], .4)), 8)


def d_lames(e, d, l, P, k, i, c, m, n, o):
    d.tube([P(0, -.03, 0), P(0, .05, 0), P(0, .14, .0), P(0, .25, -.02)], [.042 * k, .05 * k, .034 * k, .001], m["metal"], 4, 8, (1, .35))
    d.boule(P(0, 0, 0), (.05 * k, .022 * k, .05 * k), e.mat("fer_d", 0x5A5E66, 0x2A2C32), 10, V((0, 1, 0)).rotation_difference(n).to_euler())


def d_corail(e, d, l, P, k, i, c, m, n, o):
    t = (0xF0606E, 0xF09A58, 0xE8DCCA)[i % 3]
    co = e.mat(f"corail{i % 3}", t, lum(t, .65), "noise", 40, bump=.6)
    d.tube([P(0, -.03, 0), P(.008, .07, 0), P(.03, .14, .01), P(.035, .2, 0)], [.024 * k, .02 * k, .016 * k, .011 * k], co, 7, 8)
    for a, b, q in (((.006, .05, 0), (-.05, .09, .01), (-.055, .16, .01)), ((.02, .11, 0), (.07, .13, -.02), (.08, .18, -.02)), ((.01, .08, 0), (.0, .11, .05), (.01, .16, .06)), ((-.045, .1, .01), (-.085, .12, 0), (-.095, .15, 0))):
        d.tube([P(*a), P(*b), P(*q)], [.015 * k, .013 * k, .009 * k], co, 6, 6)


def d_algues(e, d, l, P, k, i, c, m, n, o):
    al = e.mat(f"algue{i % 2}", (0x2A8A5A, 0x3AA08A)[i % 2], (0x14502E, 0x1C5A50)[i % 2])
    for j in range(2):
        b = e.os(f"algue_{i}{j}", P(0, 0, 0), o)
        e.bouge(b, "z", 0, .2, 1.6, i + j)
        e.bouge(b, "x", -.2 * j, .14, 1.2, i * 2)
        g = [[P(.03 * S_(t * 7 + i + j) + s * .018 * (1 - t * .7) + .03 * j, t * (.28 - .07 * j), -.05 * t) for s in (-1, 0, 1)] for t in [q / 7 for q in range(8)]]
        e.dur(b).nappe(g, al, .006 * k)


def d_runes(e, d, l, P, k, i, c, m, n, o):
    r = V((0, 1, 0)).rotation_difference(n).to_euler()
    l.tore(P(0, .008, 0), .04 * k, .0055 * k, e.glow(c[2], 1.8), r, 16, 5)
    for j in range(3):
        a = j * TAU / 3 + i
        l.tube([P(C(a) * .008, .012, S_(a) * .008), P(C(a) * .038, .01, S_(a) * .038)], .005 * k, e.glow(c[2], 1.8), 5, 1)


PARURES = {"cristaux": d_cristaux, "champignons": d_champignons, "flammes": d_flammes, "fleurs": d_fleurs, "os": d_os, "eclairs": d_eclairs, "lames": d_lames, "corail": d_corail, "algues": d_algues, "runes": d_runes}


def s_halo(e, D, m):
    p, c, t = D["p"], D["c"], next((n for n in ("tete", "tete0", "manteau", "corps") if n in e.os_), "racine")
    k = p.get("size", p.get("h", 1))
    O = e.os_[t][0] + {"quad": V((0, .36, .06)), "biped": V((0, .3 * k, .02)), "bird": V((0, .26 * k, .08 * k)), "cephalo": V((0, .5 * k, -.2 * k))}.get(D["plan"], V((0, .3 * k, 0)))
    n = e.os("halo_d", O, t)
    e.bouge(n, "py", 0, .015, 1.5)
    e.bouge(n, "tour", 0, 0, .6)
    r = .15 * k
    e.lueur(n).tore(O, r, r * .07, e.glow(c[2], 2), (0, 0, 0), 32, 6)
    for i in range(8):
        a = i * TAU / 8
        e.lueur(n).cone(O + V((C(a) * r, 0, S_(a) * r)), (C(a) * r * .45, 0, S_(a) * r * .45), r * .08, e.glow(c[2], 1.6), 5)


def s_arbre(e, D, m):
    from forge import blob
    S, rnd = D["p"].get("size", 1), random.Random(5)
    O = V((0, .5 * S, -.02 * S))
    P = lambda x, y, z: O + V((x, y, z)) * S
    d, ec, h = e.dur("corps"), e.mat("ecorce_d", 0x6A4A2C, 0x38240F, "wave", 14, bump=.7), e.mat("herbe_d", 0x6AA03A, 0x35601C, "noise", 30, bump=.7)
    d.boule(P(0, -.045, 0), (.21 * S, .05 * S, .25 * S), h, 20, (0, 0, 0), True)
    d.tube([P(0, -.05, 0), P(.035, .13, 0), P(-.01, .27, .01), P(.02, .36, 0)], [.055 * S, .036 * S, .03 * S, .02 * S], ec, 9, 12)
    for a in range(4):
        d.tube([P(0, .24, 0), P(C(a * 1.6) * .1, .33, S_(a * 1.6) * .1)], [.02 * S, .01 * S], ec, 6, 3)
        d.tube([P(C(a * 1.5) * .02, .0, S_(a * 1.5) * .02), P(C(a * 1.5) * .1, -.02, S_(a * 1.5) * .1)], [.028 * S, .01 * S], ec, 6, 3)
    o = e.os("feuillage", P(0, .25, 0), "corps")
    e.bouge(o, "z", 0, .04, 1)

    class Pont:
        def __init__(self, d):
            self.d = d

        def add(self, v, f, mat):
            self.d.add([(q[0], q[2], -q[1]) for q in v], f, mat)
    fe = [e.mat(f"feuilles{i}", x, lum(x, .55), "cells", 16, bump=.9, dist=.03) for i, x in enumerate((0x4F9A38, 0x6AB04A, 0x3A7A2C))]
    for i in range(8):
        a, r = i * 2.4, .05 + .05 * (i % 3)
        q = P(C(a) * r, .38 + .055 * (i % 3), S_(a) * r)
        blob(Pont(e.dur(o)), (q.x, -q.z, q.y), (.105 * S, .105 * S, .085 * S), fe[i % 3], 2, .5, 3.2, i)
    for i in range(14):
        a = rnd.uniform(0, TAU)
        d.cone(P(C(a) * .15, -.03, S_(a) * .18), (C(a) * .02, .05 * S, S_(a) * .02), .008 * S, h, 4)


def s_queues(e, D, m):
    p, c = D["p"], D["c"]
    L = p.get("len", 1)
    K = .75 + .25 * L
    y, rb = p.get("leg", .45) + .2 * K, .215 * K
    O = V((0, y + .25 * rb, -.4 * L))
    f1, f2 = [e.mat(f"queue{i}", lum(c[0], a), lum(c[0], a * .6), "wave", 26, bump=.6) for i, a in enumerate((1.0, .8))], e.mat("bout", c[1], lum(c[1], .8), "wave", 26, bump=.5)
    for i in range(8):
        a = (i - 3.5) * .33
        n = e.os(f"eventail_{i}", O, "bassin")
        e.bouge(n, "z", 0, .05, 1.4, i * .6)
        e.bouge(n, "x", 0, .05, 1.1, i * .9)
        Q = lambda h, z: O + V((S_(a) * h, C(a) * h * .95, z))
        pts = [Q(0, 0), Q(.13, -.14), Q(.32, -.24), Q(.5, -.24), Q(.68, -.16)]
        e.dur(n).tube(pts[:4], [.03, .05, .075, .07], f1[i % 2], 9, 10)
        e.dur(n).tube([Q(.46, -.245), Q(.56, -.22), Q(.72, -.14)], [.078, .068, .002], f2, 9, 7)
        for j in range(14):
            t, b = .25 + .7 * (j % 7) / 7, j * 2.4
            q = Q(.68 * t, -.24 * math.sin(min(1, t * 1.3) * PI / 2))
            e.dur(n).cone(q + V((C(b) * .05, 0, S_(b) * .05)), V((S_(a) * .11 + C(b) * .03, C(a) * .1, S_(b) * .03)), .022, f1[j % 2] if t < .68 else f2, 4, plat=(1, .5))


SEULES = {"halo": s_halo, "arbre": s_arbre, "queues": s_queues}


# ── Têtes et armes des bipèdes ──────────────────────────────────────────────
def tete_speciale(e, D, ch, kind, O, k):
    """Heaume, momie, citrouille ; renvoie le repère de la tête, ou None."""
    cr, c, m = outils(), D["c"], mats(e)
    R = cr.Repere(O, .05, k)
    d = e.dur("tete")
    if kind == "helm":
        ac, pan = e.mat("heaume", lum(c[0], 1.25), lum(c[0], .6), bump=.3), e.mat("panache", c[1], lum(c[1], .5), "wave", 24, bump=.6)
        d.boule(R.p(0, .02, -.005), (.122 * k, .135 * k, .13 * k), ac, 20, R.rot)
        d.tube([R.p(0, -.02, .06), R.p(0, -.08, .09), R.p(0, -.12, .05)], [.09 * k, .07 * k, .03 * k], ac, 12, 4)
        for s in (-1, 1):
            e.lueur("tete").tube([R.p(s * .014, .016, .129), R.p(s * .05, .026, .12), R.p(s * .085, .038, .092)], [.006 * k, .009 * k, .002], e.glow(c[2], 2.4), 6, 6)
            for i in range(3):
                d.tube([R.p(s * (.022 + .018 * i), -.04, .123 - .01 * i), R.p(s * (.022 + .018 * i), -.085, .112 - .012 * i)], .004 * k, m["noir"], 5, 1)
        d.tube([R.p(0, .15, .03), R.p(0, .07, .128), R.p(0, -.1, .12)], [.008 * k, .013 * k, .008 * k], m["metal"], 6, 10)
        d.tore(R.p(0, .045, -.005), .126 * k, .008 * k, m["metal"], R.rot, 26, 5)
        for i in range(8):
            t = i / 7
            d.cone(R.p(0, .14 + .02 * math.sin(t * PI), .05 - .16 * t), R.d(0, .09 - .05 * t, -.1), .026 * k, pan, 5, R.d(0, .03, 0), plat=(.5, 1.2))
        return R
    if kind == "mummy":
        R = cr.visage(e, D, ch, "tete", O, .05, k * 1.05, c[0], "human", oeil=c[2])
        b = [e.mat(f"bande{i}", lum(c[0], a), lum(c[1], a * .8), "wave", 30, bump=.5) for i, a in enumerate((1.05, .88))]
        for i in range(8):
            y = .125 - .03 * i
            r = math.sqrt(max(.001, 1 - ((y - .01) / .135) ** 2))
            if i in (3,):
                continue
            d.tore(R.p(0, y, .002), .108 * r, .0135 * k, b[i % 2], (R.rot[0] + (.16 if i % 2 else -.14), 0, .1 * (-1) ** i), 22, 5, ech=(k, k, 1.1 * k))
        for s in (-1, 1):
            e.dur("tete").boule(R.p(s * .037, .02, .086), .022 * k, m["noir"], 8)
            e.lueur("tete").boule(R.p(s * .037, .02, .1), .0115 * k, e.glow(c[2], 2.4), 8)
        d.nappe([[R.p(.08 + .03 * t, -.03 - .2 * t, -.04 - .05 * t + .02 * x) for x in (-1, 1)] for t in (0, .4, .7, 1)], b[0], .006)
        for s in (-1, 1):                                            # bandelettes des bras et des jambes
            for o, q in (("bras_", 3), ("jambe_", 3)):
                n = o + ("g" if s < 0 else "d")
                a, z = e.os_[n][0], e.os_[n + "2"][0]
                for i in range(q):
                    t = (i + .6) / q
                    e.dur(n).tore(lerp(a, z, t), (.062 if o == "bras_" else .09) * D["p"].get("bulk", 1), .011, b[i % 2], (.25 * (-1) ** i, 0, .25 * (-1) ** i), 14, 5)
        return R
    if kind == "pumpkin":
        ci, tige = e.mat("citrouille", 0xE8761C, 0x9A3E0A, bump=.3), e.mat("tige", 0x6A8A3A, 0x34501C)
        for i in range(10):
            a = i * TAU / 10
            d.boule(R.p(C(a) * .062, .02, S_(a) * .062), (.072 * k, .115 * k, .072 * k), ci, 14)
        d.tube([R.p(0, .12, 0), R.p(.01, .17, -.01), R.p(.045, .2, -.02)], [.022 * k, .014 * k, .012 * k], tige, 7, 6)
        for s in (-1, 1):
            e.lueur("tete").lame([(-.03 * k, -.014 * k), (.03 * k, .0), (.008 * k, .036 * k)] if s < 0 else [(.03 * k, -.014 * k), (-.03 * k, .0), (-.008 * k, .036 * k)][::-1], .012 * k, e.glow(c[2], 2), Matrix.Translation(R.p(s * .052, .045, .118)) @ Euler((0, s * .35, 0)).to_matrix().to_4x4())
        zig = [(-.075, .0), (-.045, -.028), (-.03, -.012), (-.01, -.035), (.01, -.014), (.03, -.033), (.045, -.01), (.075, .0), (.05, -.055), (0, -.068), (-.05, -.055)]
        e.lueur("tete").lame([(x * k, y * k) for x, y in zig[::-1]], .01 * k, e.glow(c[2], 2), Matrix.Translation(R.p(0, .0, .126)))
        paille = e.mat("paille", 0xD8B860, 0x8A6A28, "wave", 30)
        for i in range(16):
            a = i * TAU / 16
            d.cone(R.p(C(a) * .05, -.085, S_(a) * .05), R.d(C(a) * .07, -.07 - .03 * (i % 2), S_(a) * .07), .012 * k, paille, 4)
        ch.boule("tete", R.p(0, -.02, 0), .06 * k)
        return R
    return None


def arme_speciale(e, A, G, k, os_="bras_d3"):
    m, d = mats(e), e.dur(os_)
    G = V(G)
    P = lambda x, y, z: G + V((x, y, z)) * k
    if A == "trident":
        d.tube([P(0, -.5, -.04), P(0, .62, .05)], .0155 * k, m["bois"], 8, 2)
        d.tube([P(0, .56, .045), P(0, .64, .052)], [.024 * k, .028 * k], m["or"], 8, 1)
        d.tube([P(0, .62, .05), P(0, .8, .065), P(0, .93, .075)], [.016 * k, .019 * k, .001], m["metal"], 6, 4)
        for s in (-1, 1):
            d.tube([P(0, .63, .05), P(s * .085, .66, .053), P(s * .1, .78, .063), P(s * .085, .88, .07)], [.015 * k, .015 * k, .016 * k, .001], m["metal"], 6, 10)
    elif A == "scythe":
        d.tube([P(.01, -.5, 0), P(0, 0, 0), P(.01, .5, .01), P(0, .82, .02)], [.014 * k, .017 * k, .016 * k, .018 * k], m["bois"], 8, 12)
        q = [P(.03, .78, .02), P(-.14, .87, .03), P(-.34, .84, .04), P(-.52, .68, .05), P(-.6, .5, .05)]
        w = [.03, .1, .1, .06, .004]
        g = []
        for i, a in enumerate(q):
            t = (q[min(4, i + 1)] - q[max(0, i - 1)]).normalized()
            n = V((t.y, -t.x, 0)) * -1
            g.append([a - n * w[i] * .2 * k, a + n * w[i] * .4 * k, a + n * w[i] * k])
        d.nappe(g, m["metal"], .013 * k)
    elif A == "bow":
        pts = [P(0, -.46, -.16), P(0, -.34, -.02), P(0, -.14, .05), P(0, 0, .02), P(0, .14, .05), P(0, .34, -.02), P(0, .46, -.16)]
        d.tube(pts, [.006 * k, .013 * k, .017 * k, .019 * k, .017 * k, .013 * k, .006 * k], m["bois"], 7, 24)
        d.tube([pts[0], pts[-1]], .003 * k, e.mat("corde", 0xEEE8DA, 0xC8C0AC), 4, 1)
        for y in (-.14, .14):
            d.tore(P(0, y, .05), .019 * k, .005 * k, m["or"], (.3, 0, 0), 10, 4)
    elif A == "sword":
        M = Matrix.Translation(G) @ Euler((.8, 0, 0)).to_matrix().to_4x4()
        d.lame([(-.026 * k, .03 * k), (.026 * k, .03 * k), (.04 * k, .4 * k), (.0, .6 * k), (-.024 * k, .4 * k)], .01 * k, m["metal"], M)
        d.tube([M @ V((0, -.09 * k, 0)), M @ V((0, .03 * k, 0))], .014 * k, m["bois"], 7, 2)
        d.tube([M @ V((-.07 * k, .05 * k, 0)), M @ V((0, .03 * k, 0)), M @ V((.07 * k, .05 * k, 0))], [.006 * k, .016 * k, .006 * k], m["or"], 6, 6)


# ── Plans de corps ──────────────────────────────────────────────────────────
def slime(e, D):
    p, c, S, m = D["p"], D["c"], D["p"].get("size", 1), mats(e)
    e.os("corps", (0, 0, 0))
    e.mouv += [["corps", "sx", 1, .06, 2.4, 0], ["corps", "sy", 1, .09, 2.4, PI], ["corps", "sz", 1, .06, 2.4, 0]]
    e.pas("corps", "py", .1 * S, 0)
    ch = e.chair("peau", chair_mat("lisse", 1, (mixc(c[0], c[1], .55), "taches", .55)), mixc(c[0], c[1], .25), lum(c[0], .7), 5000)
    ch.boule("corps", (0, .33 * S, 0), (.42 * S, .35 * S, .41 * S), seg=26)
    ch.boule("corps", (0, .5 * S, -.03 * S), (.26 * S, .2 * S, .26 * S))
    for i in range(11):
        a, r = i * TAU / 11, (.08 + .035 * (i % 3)) * S
        ch.boule("corps", (C(a) * .4 * S, .045 * S, S_(a) * .39 * S), (r * 1.15, .05 * S, r * 1.15))
    for i in range(4):                                               # coulures
        a = 1.1 + i * 1.5
        ch.tube("corps", [(C(a) * .3 * S, .5 * S, S_(a) * .29 * S), (C(a) * .4 * S, .33 * S, S_(a) * .39 * S), (C(a) * .43 * S, .15 * S, S_(a) * .42 * S)], [.05 * S, .045 * S, .03 * S], seg=8)
    blanc = e.mat("blanc", 0xFAF6F0, 0xE0D8D0, bump=.05)
    for s in (-1, 1):
        d = e.dur("corps")
        d.boule((s * .15 * S, .42 * S, .345 * S), (.078 * S, .09 * S, .05 * S), blanc, 16, (-.1, s * .35, 0))
        d.boule((s * .158 * S, .42 * S, .39 * S), (.042 * S, .055 * S, .02 * S), m["noir"], 12, (0, s * .35, 0))
        e.lueur("corps").boule((s * .17 * S, .45 * S, .407 * S), .012 * S, e.glow(0xFFFFFF, 1.5), 6)
    d = e.dur("corps")
    b = [V((x * S, (.275 - .05 * (1 - (x / .12) ** 2)) * S, (.417 - .35 * x * x * 2) * S)) for x in (-.12, -.06, 0, .06, .12)]
    d.tube(b, [.008 * S, .019 * S, .022 * S, .019 * S, .008 * S], e.mat("bouche", 0x3A0C1C, 0x1C060E), 7, 12)
    for s in (-1, 1):
        d.cone((s * .05 * S, .245 * S, .425 * S), (0, .045 * S, .002), .012 * S, m["ivoire"], 5)
    for i in range(12):                                              # bulles de lumière
        a, h = i * 2.4, .16 + .045 * (i % 9)
        r = .415 * math.sqrt(max(.05, 1 - ((h - .33) / .37) ** 2))
        if C(a - PI / 2) < .75:
            e.lueur("corps").boule((C(a) * r * S, h * S, S_(a) * r * S), (.014 + .009 * (i % 3)) * S, e.glow(c[2], 1.2), 8)
    if p.get("crown"):
        cour(e, "corps", (0, .68 * S, -.03 * S), .17 * S, m, c)
    e.selle = (0, .68 * S, 0)


def cour(e, os_, O, r, m, c):
    d, O = e.dur(os_), V(O)
    d.tour([(r * .96, -.02), (r, .02), (r * 1.04, r * .35)], m["or"], 26, O)
    d.tour([(r * .9, -.02), (r * .94, .02), (r * .98, r * .35)], m["or"], 26, O)
    for i in range(8):
        a = i * TAU / 8
        q = O + V((C(a) * r * 1.02, r * .3, S_(a) * r * 1.02))
        d.cone(q, (C(a) * r * .15, r * (.75 if i % 2 == 0 else .45), S_(a) * r * .15), r * .19, m["or"], 5, plat=(1, .6))
        if i % 2 == 0:
            d.boule(q + V((C(a) * r * .15, r * .78, S_(a) * r * .15)), r * .085, m["or"], 8)
        e.lueur(os_).boule(O + V((C(a) * r * 1.02, r * .16, S_(a) * r * 1.02)), r * .085, e.glow((c[2], 0xFF4050)[i % 2], 1.4), 7)


def eye(e, D):
    p, c, S, m = D["p"], D["c"], D["p"].get("size", 1), mats(e)
    y = .95 * S
    P = lambda x, h, z: V((x * S, y + h * S, z * S))
    e.os("corps", (0, y, 0))
    e.bouge("corps", "py", 0, .06, 1.3)
    e.bouge("corps", "y", 0, .25, .6)
    ch = e.chair("peau", chair_mat("crapaud", .8, (lum(c[0], .55), "taches", .9)), c[0], c[1], 6500)
    ch.boule("corps", P(0, 0, -.03), (.33 * S, .32 * S, .31 * S), seg=24)
    for i in range(14):                                              # bourrelet des paupières
        a = i * TAU / 14
        ch.boule("corps", P(C(a) * .22, .05 + S_(a) * .2, .2), (.06 * S, .055 * S, .06 * S))
    e.dur("corps").boule(P(0, .05, .17), .205 * S, e.mat("blanc", 0xF4EADF, 0xD8B8A8, bump=.05), 26)
    vn = e.mat("veine", 0xC04048, 0x8A2430)
    for i in range(10):
        a = i * TAU / 10 + .2
        q = [P(C(a + .25 * t) * r, .05 + S_(a + .25 * t) * r, .17 + math.sqrt(max(0, .2055 ** 2 - r * r))) for t, r in ((0, .19), (.5, .155), (1, .125))]
        e.dur("corps").tube(q, [.005 * S, .0035 * S, .001], vn, 4, 6)
    e.lueur("corps").boule(P(0, .05, .335), (.115 * S, .115 * S, .047 * S), e.glow(c[2], 1.1), 22)
    e.dur("corps").tore(P(0, .05, .334), .115 * S, .012 * S, e.mat("iris_b", lum(c[2], .45), lum(c[2], .25)), (PI / 2, 0, 0), 26, 6)
    for i in range(16):
        a = i * TAU / 16
        e.dur("corps").tube([P(C(a) * .05, .05 + S_(a) * .05, .378), P(C(a) * .1, .05 + S_(a) * .1, .358)], [.002, .004 * S], e.mat("iris_b", lum(c[2], .45), lum(c[2], .25)), 4, 1)
    e.dur("corps").boule(P(0, .05, .367), (.026 * S, .085 * S, .018 * S), m["noir"], 14)
    e.os("paupiere", P(0, .06, .15), "corps")
    e.mouv += [["paupiere", "x", -.32, .1, .9, 0]]
    pa = e.chair("paup", chair_mat("crapaud", .8), lum(c[0], .85), lum(c[0], .7), 1200)
    for k in range(5):
        a = (k - 2) * .5
        pa.boule("paupiere", P(S_(a) * .15, .06 + .2 * C(a * .8), .22 + .04 * C(a)), (.085 * S, .045 * S, .09 * S), rot=(.3, 0, -a * .7))
    for i in range(11):                                              # gueule sous l'œil
        a = (i - 5) * .2
        e.dur("corps").cone(P(S_(a) * .215, -.17 - .0 * i, .03 + C(a) * .215), V((0, -.085 - .03 * (i % 2), .012)) * S, .018 * S, m["ivoire"], 6)
    e.dur("corps").tube([P(S_(a) * .225, -.165, .025 + C(a) * .22) for a in [(i - 5) * .21 for i in range(11)]], .016 * S, e.mat("gueule", 0x4A1420, 0x240810), 6, 22)
    n = p.get("stalks", 6)
    for i in range(n):
        a, h = i * TAU / n + .3, .34 + .07 * (i % 3)
        b = P(C(a) * .17, .24, S_(a) * .17 - .05)
        u = V((C(a) * .5, 1, S_(a) * .5 - .2)).normalized()
        q = [b + (u * t * h + V((C(a), 0, S_(a))) * .06 * math.sin(t * PI)) * S for t in (0, .33, .66, 1)]
        N = outils().queue(e, ch, "corps", q, [.045 * S, .034 * S, .028 * S, .034 * S], f"tige{i}", .13, "x", 1.6)
        e.bouge(N[0], "z", 0, .12, 1.2, i * 2)
        f = V((C(a) * .35, .25, 1)).normalized()
        e.dur(N[-1]).boule(q[-1] + V((0, .012, 0)) * S, .046 * S, e.mat("blanc", 0xF4EADF, 0xD8B8A8, bump=.05), 12)
        e.lueur(N[-1]).boule(q[-1] + (V((0, .012, 0)) + f * .03) * S, .026 * S, e.glow(c[2], 1.3), 10)
        e.dur(N[-1]).boule(q[-1] + (V((0, .012, 0)) + f * .051) * S, (.007 * S, .015 * S, .007 * S), m["noir"], 7)
    for i in range(7):
        a = i * TAU / 7
        q = [P(C(a) * .15 * (1 + .9 * t), -.25 - .5 * t, S_(a) * .15 * (1 + .6 * t) + .07 * math.sin(t * 5 + i)) for t in (0, .25, .5, .75, 1)]
        outils().queue(e, ch, "corps", q, [.05 * S, .038 * S, .026 * S, .016 * S, .005 * S], f"tenta{i}", .17, "x", 1.4)
    if p.get("horns"):
        R = outils().Repere(P(0, .1, .0), 0, 1.5 * S)
        outils().cornes(e, "corps", outils().Repere(P(0, .12, .02), 0, 2.4 * S), p["horns"], m["corne"], .75)
    e.selle = (0, y + .33 * S, 0)


def worm(e, D):
    p, c, S, m = D["p"], D["c"], D["p"].get("size", 1), mats(e)
    pts = [V(q) * S for q in ((0, -.12, -.35), (0, .22, -.43), (0, .58, -.4), (0, .92, -.25), (0, 1.14, .02), (0, 1.13, .32))]
    N = []
    for i in range(5):
        N.append(e.os(f"anneau_{i}", pts[i], N[-1] if i else "racine"))
        e.bouge(N[-1], "z", 0, .035, 1.1, -i * .6)
        e.bouge(N[-1], "x", 0, .03, .8, -i * .5)
    e.bouge(N[-1], "y", 0, .15, .9)
    ch = e.chair("peau", chair_mat("roche" if p.get("glow") else "peau", .8, None, c[2] if p.get("glow") else None), c[0], c[1], 6000)
    ch.tube(N, pts, [.27 * S, .26 * S, .235 * S, .22 * S, .205 * S, .2 * S], seg=20, n=25)
    from vivant import spline
    q = spline([tuple(a) for a in pts], 30)
    pl = e.mat("plaque", lum(c[0], .75), lum(c[0], .45), "cracks", 9, bump=.7)
    for i in range(1, 29):                                           # anneaux de cuirasse
        t = (V(q[i + 1]) - V(q[i - 1])).normalized()
        r = lerp(.268, .202, i / 30) * S
        o = N[min(4, int(i / 6))]
        if i % 2:
            e.dur(o).tore(q[i], r, .026 * S, pl, V((0, 1, 0)).rotation_difference(t).to_euler(), 24, 6)
        else:
            b = t.cross(V((1, 0, 0))).normalized()
            dos = -b if b.z > 0 or b.y < 0 else b
            if p.get("spikes") and i > 3:
                e.lueur(o).cone(V(q[i]) + dos * r, dos * .17 * S - t * .05 * S, .035 * S, e.glow(c[2], 1.6), 6)
            elif i > 3:
                e.dur(o).cone(V(q[i]) + dos * r, dos * .09 * S - t * .05 * S, .03 * S, m["corne"], 6)
    o, T = N[-1], pts[-1] + V((0, 0, .19)) * S                      # au-delà du bout arrondi du corps
    d = e.dur(o)
    for r, z, t in ((.185, .0, .055), (.185, -.06, .05)):
        ch.tube(o, [T + V((C(a) * r, S_(a) * r, z)) * S for a in [k * TAU / 16 for k in range(17)]], [t * S] * 17, seg=8, n=32)
    d.boule(T + V((0, 0, -.03)) * S, (.16 * S, .16 * S, .05 * S), e.mat("gueule", 0x5A1018, 0x2A060A), 18)
    e.lueur(o).boule(T + V((0, 0, .012)) * S, (.05 * S, .05 * S, .02 * S), e.glow(c[2], 1.6), 12)
    for k, (r, n, l) in enumerate(((.18, 14, .12), (.13, 11, .09), (.085, 8, .06))):
        for i in range(n):
            a = (i + k / 2) * TAU / n
            d.cone(T + V((C(a) * r, S_(a) * r, .03 - .02 * k)) * S, V((-C(a) * l * .75, -S_(a) * l * .75, l * .75)) * S, .017 * S, m["ivoire"], 6, V((C(a), S_(a), .6)) * .014 * S)
    for i in range(5):                                               # barbillons
        a = PI * (.1 + .2 * i) + PI
        b = e.os(f"barbe{i}", T + V((C(a) * .22, S_(a) * .22, 0)) * S, o)
        e.bouge(b, "x", 0, .25, 2, i)
        O = T + V((C(a) * .22, S_(a) * .22, 0)) * S
        e.dur(b).tube([O, O + V((C(a) * .07, S_(a) * .07, .07)) * S, O + V((C(a) * .09, S_(a) * .16, .13)) * S], [.018 * S, .012 * S, .002], pl, 6, 8)
    terre = e.mat("terre", 0x7A6044, 0x42301E, "cracks", 9, bump=.9)
    from forge import blob

    class Pont:
        def add(self, v, f, mat):
            e.dur("racine").add([(a[0], a[2], -a[1]) for a in v], f, mat)
    for i in range(13):
        a = i * TAU / 13
        r = (.07 + .035 * (i % 3)) * S
        blob(Pont(), (C(a) * .34 * S, (.35 - S_(a) * .33) * S, .02 * S), (r, r, r * .8), terre, 1, .5, 2, i)
    e.selle, e.long = (0, 1.36 * S, 0), .8 * S


def plant(e, D):
    p, c, S, m = D["p"], D["c"], D["p"].get("size", 1), mats(e)
    P = lambda x, y, z: V((x, y, z)) * S
    N = [e.os("tige_0", P(0, .05, 0)), e.os("tige_1", P(0, .4, -.14), "tige_0"), e.os("tige_2", P(0, .74, -.09), "tige_1"), e.os("tete", P(0, .98, .06), "tige_2")]
    for i, n in enumerate(N):
        e.bouge(n, "z", 0, .05, 1.1, -i * .7)
        e.bouge(n, "x", 0, .04, .9, -i * .6)
    e.bouge("tete", "y", 0, .25, .7)
    ch = e.chair("peau", chair_mat("peau", 1), c[0], lum(c[0], 1.25), 4500)
    ch.tube(N[:3], [P(0, -.02, 0), P(0, .36, -.15), P(0, .72, -.1), P(0, .98, .05)], [.085 * S, .068 * S, .06 * S, .07 * S], seg=14)
    for i in range(9):
        t = (i + 1) / 10
        q = lerp(P(0, 0, 0), P(0, .36, -.15), t * 2) if t < .5 else lerp(P(0, .36, -.15), P(0, .72, -.1), t * 2 - 1)
        a = i * 2.4
        e.dur(N[0] if t < .5 else N[1]).cone(q + P(C(a) * .06, 0, S_(a) * .06), P(C(a) * .07, .02, S_(a) * .07), .014 * S, m["corne"], 5)
    fe = [e.mat(f"feuille{i}", lum(c[0], k), lum(c[0], k * .55), "wave", 16, bump=.5) for i, k in enumerate((1.1, .85))]
    for i in range(9):                                               # rosette de feuilles dentelées
        a, L = i * TAU / 9, (.52 + .14 * (i % 2)) * S
        n = e.os(f"feuille_{i}", P(0, .04, 0))
        e.bouge(n, "x", 0, .03, 1, i)
        u, w = V((C(a), 0, S_(a))), V((-S_(a), 0, C(a)))
        g = []
        for j in range(8):
            t = j / 7
            l = .13 * S * math.sin(PI * (.08 + .9 * t)) ** .8 * (1 + .16 * (j % 2))
            q = P(0, .04, 0) + u * L * t + V((0, .17 * S * math.sin(PI * t * .8), 0))
            g.append([q - w * l + V((0, .035 * S, 0)), q, q + w * l + V((0, .035 * S, 0))])
        e.dur(n).nappe(g, fe[i % 2], .011 * S)
        e.dur(n).tube([r[1] + V((0, .006, 0)) for r in g], [.012 * S * (1 - j / 9) for j in range(8)], e.mat("nervure", lum(c[0], 1.5), c[0]), 5, 9)
    for i in range(4):                                               # vrilles
        a = .8 + i * TAU / 4
        q = [P(C(a) * .05, .1, S_(a) * .05)] + [P(C(a + t) * (.15 + .32 * t), .1 + .5 * t - .2 * t * t, S_(a + t) * (.15 + .32 * t)) for t in (.3, .6, .85, 1.1)]
        outils().queue(e, ch, "tige_0", q, [.032 * S, .026 * S, .02 * S, .014 * S, .005 * S], f"vrille{i}", .14, "x", 1.3)
    T, rouge = P(0, 1.0, .1), c[1] if not p.get("rose") else c[0]
    if p.get("rose"):
        for k in range(3):
            for i in range(7):
                a, r = (i + k / 2) * TAU / 7, (.3 - .075 * k) * S
                u, w = V((C(a), S_(a), 0)), V((-S_(a), C(a), 0))
                g = [[T + u * r * t + w * x * .15 * S * math.sin(PI * (.12 + .8 * t)) + V((0, 0, (-.06 + .06 * k + .1 * t * t - .05 * abs(x)) * S)) for x in (-1, -.5, 0, .5, 1)] for t in (0, .35, .7, 1)]
                e.dur("tete").nappe(g, e.mat(f"petale{k}", lum(c[1], 1 - .15 * k), lum(c[1], .55)), .014 * S)
    for s, nom in ((1, "machoire_h"), (-1, "machoire_b")):
        n = e.os(nom, T + P(0, 0, -.02), "tete")
        e.mouv.append([n, "x", -s * .32, .13, 2, 0])
        mc = e.chair(nom, chair_mat("crapaud" if s > 0 else "peau", .9, (c[2], "taches", 1.1) if s > 0 else None), rouge, lum(rouge, .6) if s > 0 else rouge, 1600)
        for k in range(5):
            a = (k - 2) * .42
            mc.boule(n, T + P(S_(a) * .13, s * .075, .13 + C(a) * .09), (.11 * S, .085 * S, .13 * S), rot=(0, a * .8, 0))
        d = e.dur(n)
        d.boule(T + P(0, s * .012, .17), (.19 * S, .03 * S, .2 * S), e.mat("gueule", 0xE88A90, 0xA03A4A), 18)
        d.tube([T + P(S_(a) * .215, s * .018, .15 + C(a) * .235) for a in [(k - 6) * .3 for k in range(13)]], .02 * S, e.mat("levre_p", lum(rouge, 1.3), rouge), 7, 26)
        for k in range(11):
            a = (k - 5) * .31 + (.15 if s < 0 else 0)
            d.cone(T + P(S_(a) * .205, s * .012, .15 + C(a) * .225), P(S_(a) * .012, -s * (.11 if k % 2 else .075), .015), .017 * S, m["ivoire"], 6)
        if s > 0:
            for k in range(7):
                e.lueur(n).boule(T + P(S_(k * 2.4) * .12, .155 - .012 * (k % 3), .15 + C(k * 2.4) * .1), .021 * S, e.glow(c[2], 1.1), 8)
    l = e.os("langue", T + P(0, -.01, .1), "tete")
    e.bouge(l, "y", 0, .25, 1.7)
    e.dur(l).tube([T + P(0, -.02, .1), T + P(.01, .0, .28), T + P(.03, -.05, .42), T + P(.05, .02, .52)], [.045 * S, .045 * S, .032 * S, .004], e.mat("langue", 0xD85078, 0x8A2444), 8, 14, (1, .45))
    e.selle = (0, 1.2 * S, .1 * S)


def mushroom(e, D):
    p, c, S, m = D["p"], D["c"], D["p"].get("size", 1), mats(e)
    P = lambda x, y, z: V((x, y, z)) * S
    e.os("corps", P(0, .2, 0))
    e.bouge("corps", "z", 0, .05, 2)
    e.bouge("corps", "py", 0, .01, 4)
    e.os("chapeau", P(0, .66, 0), "corps")
    e.mouv += [["chapeau", "sy", 1, .03, 2, 0], ["chapeau", "x", 0, .04, 1.3, 1]]
    ch = e.chair("peau", chair_mat("peau", 1.2), c[0], lum(c[0], .8), 4200)
    ch.tube("corps", [P(0, .18, 0), P(0, .36, .005), P(0, .55, 0), P(0, .7, 0)], [(.17 * S, .16 * S), (.205 * S, .19 * S), (.17 * S, .16 * S), (.13 * S, .13 * S)], seg=20)
    for s in (-1, 1):
        n = e.os("jambe_" + ("g" if s < 0 else "d"), P(s * .09, .2, 0), "racine")
        ch.tube(n, [P(s * .09, .2, 0), P(s * .1, .07, .0)], [.07 * S, .065 * S], seg=10)
        ch.boule(n, P(s * .105, .045, .045), (.075 * S, .045 * S, .11 * S))
        e.pas(n, "x", .6, 0 if s < 0 else PI)
        b = e.os("bras_" + ("g" if s < 0 else "d"), P(s * .16, .46, 0), "corps")
        e.bouge(b, "x", 0, .15, 2, s)
        ch.tube(b, [P(s * .15, .46, .0), P(s * .28, .38, .03), P(s * .3, .25, .1)], [.045 * S, .038 * S, .035 * S], seg=10)
        ch.boule(b, P(s * .3, .225, .115), .048 * S)
        for i in range(3):
            ch.tube(b, [P(s * .3, .21, .12), P(s * (.28 + .02 * i), .16, .135 + .015 * i)], [.018 * S, .013 * S], seg=6)
        e.dur("corps").boule(P(s * .075, .47, .175), (.034 * S, .045 * S, .022 * S), m["noir"], 12, (0, s * .3, 0))
        e.lueur("corps").boule(P(s * .083, .487, .193), .01 * S, e.glow(c[2] if p.get("glow") else 0xFFFFFF, 1.6), 6)
        ch.boule("corps", P(s * .11, .41, .155), (.03 * S, .018 * S, .015 * S), dos=mixc(c[0], 0xE07060, .5), ventre=mixc(c[0], 0xE07060, .5))
    e.dur("corps").tube([P(x, .385 - .022 * (1 - (x / .045) ** 2), .192 - abs(x) * .3) for x in (-.045, -.02, 0, .02, .045)], [.004 * S, .008 * S, .009 * S, .008 * S, .004 * S], e.mat("bouche", 0x4A1A1A, 0x240C0C), 6, 10)
    d, cap, lam = e.dur("chapeau"), e.mat("chapeau", c[1], lum(c[1], .55), "noise", 7, bump=.35), e.mat("lamelle", lum(c[0], .95), lum(c[0], .6))
    d.tour([(.001, .345 * S)] + [(.5 * S * math.sin(t), (.345 * C(t)) * S) for t in [PI / 2 * k / 12 for k in range(1, 13)]] + [(.515 * S, -.03 * S), (.49 * S, -.05 * S)], cap, 40, P(0, .68, 0), plis=.018, nplis=7)
    d.tour([(.49 * S, -.05 * S), (.3 * S, -.0 * S), (.12 * S, .0)], lam, 40, P(0, .68, 0))
    for i in range(36):
        a = i * TAU / 36
        u = V((C(a), 0, S_(a)))
        d.nappe([[P(0, .68, 0) + u * r * S + V((0, h * S, 0)) for r, h in ((.13, -.0), (.3, -.005), (.47, -.045))], [P(0, .68, 0) + u * r * S + V((0, h * S, 0)) for r, h in ((.13, -.035), (.3, -.045), (.47, -.055))]], lam, .005 * S)
    d.tour([(.135 * S, 0), (.2 * S, -.05 * S), (.21 * S, -.065 * S)], lam, 24, P(0, .64, 0), plis=.06)
    for i in range(15):                                              # pois
        a, t = i * 2.4, .25 + 1.15 * ((i * 7) % 15) / 15
        q = V((.505 * math.sin(t) * C(a), .35 * C(t), .505 * math.sin(t) * S_(a)))
        nn = V((q.x / .25, q.y / .12, q.z / .25)).normalized()
        r = (.032 + .018 * (i % 3)) * S
        (e.lueur("chapeau") if p.get("glow") else d).boule(P(0, .68, 0) + q * S, (r, r * .38, r), e.glow(c[2], 1.3) if p.get("glow") else e.mat("pois", c[2], lum(c[2], .8)), 12, V((0, 1, 0)).rotation_difference(nn).to_euler())
    e.selle = (0, 1.02 * S, 0)


def ghost(e, D):
    p, c, S, m = D["p"], D["c"], D["p"].get("size", 1), mats(e)
    P = lambda x, y, z: V((x, y, z)) * S
    dj, hd = p.get("djinn"), p.get("hood")
    e.os("bassin", P(0, .75, 0))
    e.bouge("bassin", "py", .06, .05, 1.4)
    e.os("buste", P(0, .85, 0), "bassin")
    e.bouge("buste", "x", .04, .03, 1.2)
    e.bouge("buste", "y", 0, .06, .8)
    e.os("tete", P(0, 1.18, 0), "buste")
    e.bouge("tete", "y", 0, .18, .7)
    e.bouge("tete", "z", 0, .06, .9)
    col = c[0] if not hd else mixc(c[0], c[1], .35)
    ch = e.chair("peau", chair_mat("peau" if dj else "lisse", 1.2), col, lum(col, .72) if not dj else lum(c[0], .8), 5500)
    ch.tube(["bassin", "buste", "buste", "buste"], [P(0, .7, 0), P(0, .84, .01), P(0, 1.0, .01), P(0, 1.12, 0), P(0, 1.2, 0)], [(.16 * S, .12 * S), (.15 * S, .115 * S), (.2 * S, .135 * S), (.17 * S, .1 * S), (.065 * S, .06 * S)], seg=20)
    q = [P(0, .78, 0), P(.02, .52, -.03), P(.09, .3, -.1), P(.02, .14, -.18), P(-.1, .05, -.16), P(-.13, .07, -.06)]
    outils().queue(e, ch, "bassin", q, [.165 * S, .14 * S, .1 * S, .066 * S, .035 * S, .008 * S], "fumee", .12, "x", 1.5, dos=c[1] if dj else None)
    drap, om = e.mat("drap", col, lum(col, .55), "noise", 10, bump=.5), e.mat("drap2", lum(col, .6), lum(col, .35))
    if not dj:                                                       # lambeaux
        for i in range(12):
            a = i * TAU / 12
            n = e.os(f"lambeau{i}", P(C(a) * .14, .72, S_(a) * .11), "bassin")
            e.bouge(n, "x", 0, .14, 1.7, i)
            e.bouge(n, "z", 0, .12, 1.4, i * 1.7)
            l, L, w = .07 * S, (.45 + .13 * (i % 3)), V((-S_(a), 0, C(a)))
            g = [[P(C(a) * (.15 + .05 * t), .76 - L * t, S_(a) * (.12 + .05 * t) - .1 * t * t) + w * x * l * (1 - .85 * t ** 1.5) for x in (-1, 0, 1)] for t in (0, .25, .5, .75, 1)]
            e.dur(n).nappe(g, drap if i % 2 else om, .008 * S)
    else:
        e.dur("bassin").tour([(.168 * S, -.05 * S), (.18 * S, 0), (.168 * S, .05 * S)], e.mat("ceinture", c[1], lum(c[1], .55)), 26, P(0, .76, 0), (1, .8))
        e.dur("bassin").tore(P(0, .8, 0), .165 * S, .015 * S, m["or"], (0, 0, 0), 26, 6, ech=(1, 1, .8))
        e.lueur("bassin").boule(P(0, .76, .145), .032 * S, e.glow(c[2], 1.4), 10)
        for s in (-1, 1):
            ch.boule("buste", P(s * .07, 1.03, .09), (.075 * S, .06 * S, .045 * S))
            ch.boule("buste", P(s * .11, 1.13, -.01), (.07 * S, .045 * S, .06 * S), rot=(0, 0, -s * .4))
            e.dur("buste").nappe([[P(s * (.04 + .08 * u), 1.15 - .3 * w, .105 + .035 * math.sin(w * 3) - .06 * u) for u in (0, .5, 1)] for w in (0, .5, 1)], e.mat("gilet", c[1], lum(c[1], .5)), .01 * S)
    mains = {}
    for s in (-1, 1):
        n = "bras_" + ("g" if s < 0 else "d")
        a, b, w = P(s * .18, 1.1, 0), P(s * .31, .92, .03), P(s * .29, .84, .24)
        e.os(n, a, "buste"), e.os(n + "2", b, n), e.os(n + "3", w, n + "2")
        e.bouge(n, "x", 0, .09, 1.3, s)
        e.bouge(n + "2", "y", 0, .1, 1.1, s * 2)
        ch.tube([n, n + "2"], [a, b, w], [.07 * S, .058 * S, .042 * S] if dj else [.06 * S, .045 * S, .03 * S], seg=12)
        M = w + P(0, -.015, .04)
        mains[s] = M
        mt = ch if dj else e.chair("os", chair_mat("lisse", 1), 0xDCD2BC if hd else c[1], 0xA89A80 if hd else c[0], 1400)
        mt.boule(n + "3", M, (.032 * S, .03 * S, .036 * S))
        for i in range(4):
            r = M + P((i - 1.5) * .018, .0, .025)
            mt.tube(n + "3", [r, r + P((i - 1.5) * .008, .012, .045), r + P((i - 1.5) * .012, -.03, .085)], [.0105 * S, .009 * S, .004 * S], seg=6)
        if not dj:                                                   # manches évasées
            for k, mm in ((0, drap), (.008, om)):
                e.dur(n + "2").tube([b, lerp(b, w, .6), w + P(0, -.03, .0)], [(.06 - k) * S, (.085 - k) * S, (.125 - k) * S], mm, 16, 6, bout=False)
            for i in range(6):
                t = i * TAU / 6
                e.dur(n + "2").cone(w + P(C(t) * .1, -.05 + S_(t) * .08, 0), P(C(t) * .02, -.11, .0), .035 * S, drap, 4, plat=(1, .4))
        else:
            e.dur(n + "2").tube([lerp(b, w, .55), lerp(b, w, .9)], [.062 * S, .053 * S], m["or"], 14, 2)
    O, lu = P(0, 1.31, .015), e.lueur("tete")
    R = outils().Repere(O, .08, 1.15 * S)
    if dj:
        R = outils().visage(e, D, ch, "tete", O, .05, 1.15 * S, c[0], "human", oeil=c[2])
        d, t = e.dur("tete"), e.mat("turban", c[1], lum(c[1], .6), "wave", 9, bump=.5)
        for i in range(5):
            d.tore(R.p(0, .075 + .022 * i, -.012), (.108 - .016 * i) * S, .027 * S, t, (.12 * (-1) ** i, 0, .1 * (-1) ** i), 24, 8)
        d.boule(R.p(0, .17, -.01), .055 * S, t, 12)
        lu.boule(R.p(0, .1, .125), (.02 * S, .028 * S, .014 * S), e.glow(c[2], 2), 9)
        d.tube([R.p(0, .12, .12), R.p(0, .22, .11), R.p(0, .3, .05)], [.006 * S, .02 * S, .002], e.mat("aigrette", 0xF4F0E6, c[1]), 5, 8, (1, .4))
        for s in (-1, 1):
            lu.boule(R.p(s * .037, .02, .094), .012 * S, e.glow(c[2], 2), 8)
            d.tore(R.p(s * .1, -.04, .0), .018 * S, .004 * S, m["or"], (0, 0, PI / 2), 12, 4)
        bb = e.mat("barbe", 0x1A1420, 0x0A080C, "wave", 30)
        for i in range(7):
            a = (i - 3) / 3
            d.cone(R.p(a * .05, -.085, .075 - abs(a) * .03), R.d(-a * .03, -.15 + .05 * abs(a), .03), .02 * S, bb, 5)
    else:
        h = e.chair("crane", chair_mat("lisse", 1), 0x0C0A10 if hd else mixc(c[1], c[0], .2), 0x060508 if hd else c[0], 1500)
        h.boule("tete", R.p(0, .02, -.005), (.1 * S, .11 * S, .11 * S))
        h.boule("tete", R.p(0, -.07, .025), (.062 * S, .07 * S, .065 * S))
        for s in (-1, 1):
            if not hd:
                e.dur("tete").boule(R.p(s * .04, .015, .088), (.03 * S, .036 * S, .018 * S), m["noir"], 12, (0, s * .3, s * .25))
            lu.boule(R.p(s * .04, .012, .103), (.014 * S, .016 * S, .01 * S), e.glow(c[2], 2.4), 8)
        if not hd:
            e.dur("tete").boule(R.p(0, -.085, .078), (.026 * S, .05 * S, .018 * S), m["noir"], 12, (.2, 0, 0))
        else:
            g = []
            for z, r, y in ((.12, .135, 1.0), (.06, .155, 1.005), (-.02, .16, 1.0), (-.1, .14, .99), (-.17, .08, .96), (-.24, .01, .9)):
                g.append([R.p(math.sin(a) * r, .01 + math.cos(a) * r * 1.12 + (y - 1), z) for a in [math.radians(-145 + 290 * j / 18) for j in range(19)]])
            e.dur("tete").nappe(g, drap, .012 * S)
            e.dur("buste").tour([(.1 * S, .06 * S), (.17 * S, 0), (.225 * S, -.09 * S)], drap, 26, P(0, 1.16, 0), (1, .8), plis=.06)
        if p.get("hair"):
            hm = [e.mat(f"cheveux{i}", lum(c[1], a), lum(c[1], a * .6), "wave", 30, bump=.6) for i, a in enumerate((1, .85))]
            for i in range(16):
                a = PI + PI * (i - .5) / 14
                n = e.os(f"meche{i}", R.p(C(a) * .07, .1, S_(a) * .05), "tete")
                e.bouge(n, "x", 0, .1, 1.5, i * .7)
                e.bouge(n, "z", 0, .1, 1.2, i * 1.1)
                e.dur(n).tube([R.p(C(a) * .05, .11, S_(a) * .05), R.p(C(a) * .15, .06, S_(a) * .09 - .03), R.p(C(a) * .2, -.16, S_(a) * .12 - .1), R.p(C(a) * .28, -.36 - .05 * (i % 3), S_(a) * .14 - .2)], [.03 * S, .04 * S, .03 * S, .002], hm[i % 2], 6, 12, (1, .55))
    if p.get("weapon"):
        arme_speciale(e, p["weapon"], mains[1], S * 1.05)
    e.selle = (0, 1.15 * S, -.1 * S)


def mimic(e, D):
    p, c, S, m = D["p"], D["c"], D["p"].get("size", 1), mats(e)
    P = lambda x, y, z: V((x, y, z)) * S
    e.os("corps", P(0, .1, 0))
    e.mouv += [["corps", "z", 0, .02, 2.2, 0], ["corps", "py", 0, .01, 4.4, 0]]
    e.pas("corps", "py", .08, 0)
    e.os("couvercle", P(0, .46, -.25), "corps")
    e.mouv.append(["couvercle", "x", -.12, .16, 2.2, 0])
    bois, fer = [e.mat(f"planche{i}", lum(c[0], a), lum(c[0], a * .55), "wave", 12, stretch=(.4, 3, 3), bump=.6) for i, a in enumerate((1.15, .95))], e.mat("ferrure", c[1], lum(c[1], .5), bump=.4)
    d = e.dur("corps")
    for i in range(3):                                               # cuve en planches
        for z in (-.235, .235):
            d.boite(P(0, .155 + .112 * i, z), (.8 * S, .105 * S, .035 * S), bois[i % 2])
        for x in (-.385, .385):
            d.boite(P(x, .155 + .112 * i, 0), (.035 * S, .105 * S, .45 * S), bois[(i + 1) % 2])
    d.boite(P(0, .11, 0), (.78 * S, .03 * S, .46 * S), bois[1])
    for x in (-.37, 0, .37):
        for z in (-.256, .256):
            d.boite(P(x, .27, z), (.07 * S, .36 * S, .012 * S), fer)
            for h in (.13, .27, .41):
                d.boule(P(x, h, z * 1.03), .013 * S, fer, 7)
    d.boite(P(0, .43, .255), (.82 * S, .035 * S, .02 * S), fer)
    ser = e.mat("serrure", 0xE6BC52, 0x8A6420)
    d.boite(P(0, .36, .268), (.1 * S, .1 * S, .025 * S), ser)
    d.boule(P(0, .37, .282), (.014 * S, .018 * S, .006 * S), m["noir"], 8)
    v, d2 = [], e.dur("couvercle")                                   # couvercle bombé, entrouvert
    M = Matrix.Translation(P(0, .46, -.25)) @ Euler((-.62, 0, 0)).to_matrix().to_4x4()
    Q = lambda x, y, z: M @ (V((x, y, z + .25)) * S)
    for i in range(7):
        a0, a1 = PI * i / 7 + .02, PI * (i + 1) / 7 - .02
        for r0, r1, mm in ((.22, .25, bois[i % 2]),):
            pts = [Q(x, math.sin(a) * r, math.cos(a) * r) for x in (-.4, .4) for a in (a0, a1) for r in (r0, r1)]
            d2.add(pts, [(0, 2, 3, 1), (4, 5, 7, 6), (1, 3, 7, 5), (0, 4, 6, 2), (0, 1, 5, 4), (2, 6, 7, 3)], mm)
    for x in (-.37, 0, .37):
        d2.nappe([[Q(x + u, math.sin(a) * .262, math.cos(a) * .262) for u in (-.035, .035)] for a in [PI * k / 12 for k in range(13)]], fer, .014 * S)
    for x in (-.385, .385):
        d2.add([Q(x, 0, 0)] + [Q(x, math.sin(a) * .225, math.cos(a) * .225) for a in [PI * k / 10 for k in range(11)]], [(0, k, k + 1) for k in range(1, 11)] + [(0, k + 1, k) for k in range(1, 11)], bois[0])
    g = e.mat("gueule", 0x6A1424, 0x2E0810, "noise", 9, bump=.5)
    d.boule(P(0, .33, 0), (.36 * S, .1 * S, .21 * S), g, 20)
    d2.boule(Q(0, .05, 0), (.36 * S, .14 * S, .2 * S), g, 20)
    for i in range(11):
        x = (i - 5) * .072
        d.cone(P(x, .43, .225), P(0, .13 + .04 * (i % 2), .012), .027 * S, m["ivoire"], 6)
        d2.cone(Q(x + .036 * (i < 10), .01, .225), Q(x + .036 * (i < 10), -.13 - .03 * (i % 2), .235) - Q(x + .036 * (i < 10), .01, .225), .025 * S, m["ivoire"], 6)
    for s in (-1, 1):
        for i in range(3):
            d.cone(P(s * .365, .43, .13 - .11 * i), P(0, .1, 0), .024 * S, m["ivoire"], 6)
        e.dur("couvercle").boule(Q(s * .15, .1, .1), .062 * S, e.mat("blanc", 0xF4EADF, 0xD8C0A8, bump=.05), 14)
        e.lueur("couvercle").boule(Q(s * .15, .085, .145), .038 * S, e.glow(c[2], 1.5), 12)
        e.dur("couvercle").boule(Q(s * .15, .08, .177), (.01 * S, .026 * S, .012 * S), m["noir"], 8)
    ch = e.chair("peau", chair_mat("crapaud", 1), 0xC83A66, 0x8A1E40, 2600)
    q = [P(0, .38, -.05), P(.02, .5, .14), P(.07, .46, .3), P(.12, .24, .42), P(.12, .07, .55), P(.03, .05, .7)]
    outils().queue(e, ch, "corps", q, [(.08 * S, .05 * S), (.085 * S, .045 * S), (.085 * S, .04 * S), (.075 * S, .035 * S), (.06 * S, .028 * S), (.02 * S, .012 * S)], "langue", .07, "y", 1.3)
    piece = e.mat("piece", 0xF0C850, 0xA87818)
    for i in range(18):
        a, r = i * 2.4, .3 * math.sqrt((i + .5) / 18)
        d.boule(P(C(a) * r, .435 + .008 * (i % 3), S_(a) * r * .6), (.04 * S, .008 * S, .04 * S), piece, 12, (.5 * S_(i * 3), 0, .5 * C(i * 5)))
    pat = e.chair("pattes", chair_mat("peau", 1), lum(c[0], .8), lum(c[0], .5), 1800)
    for x in (-1, 1):
        for z in (-1, 1):
            n = e.os(f"patte_{'g' if x < 0 else 'd'}{'v' if z > 0 else 'r'}", P(x * .32, .14, z * .17), "corps")
            e.pas(n, "x", .45, 0 if x * z > 0 else PI)
            pat.tube(n, [P(x * .3, .15, z * .16), P(x * .42, .15, z * .22), P(x * .44, .04, z * .26)], [.055 * S, .05 * S, .04 * S], seg=10)
            pat.boule(n, P(x * .445, .03, z * .26 + .025), (.055 * S, .03 * S, .07 * S))
            for i in (-1, 0, 1):
                e.dur(n).cone(P(x * .445 + i * .03, .025, z * .26 + .08), P(0, -.015, .05), .012 * S, m["corne"], 5)
    e.selle = (0, .8 * S, -.1 * S)


def snail(e, D):
    p, c, S, m = D["p"], D["c"], D["p"].get("size", 1), mats(e)
    P = lambda x, y, z: V((x, y, z)) * S
    e.os("corps", P(0, .1, 0))
    e.mouv += [["corps", "sz", 1, .025, 1.3, 0]]
    e.os("coquille", P(0, .3, -.1), "corps")
    e.bouge("coquille", "z", 0, .025, 1.3)
    e.os("cou", P(0, .2, .4), "corps")
    e.bouge("cou", "x", 0, .05, .9)
    e.os("tete", P(0, .5, .6), "cou")
    e.bouge("tete", "y", 0, .2, .6)
    ch = e.chair("peau", chair_mat("crapaud", 1.1), c[0], lum(c[0], 1.15), 5500)
    ch.tube("corps", [P(0, .05, -.72), P(0, .09, -.45), P(0, .12, -.05), P(0, .12, .3), P(0, .12, .5)], [(.05 * S, .03 * S), (.15 * S, .075 * S), (.2 * S, .12 * S), (.18 * S, .11 * S), (.13 * S, .09 * S)], seg=18)
    ch.tube(["cou", "cou", "tete"], [P(0, .13, .36), P(0, .3, .53), P(0, .46, .58), P(0, .55, .64)], [(.15 * S, .13 * S), (.125 * S, .115 * S), (.11 * S, .1 * S), (.11 * S, .09 * S)], seg=16)
    for i in range(22):                                              # frange du pied
        t, s = (i // 2) / 10, -1 if i % 2 else 1
        ch.boule("corps", P(s * lerp(.1, .19, math.sin(PI * (.15 + .7 * t))), .03, lerp(-.6, .45, t)), (.05 * S, .028 * S, .06 * S))
    for s in (-1, 1):
        q = [P(s * .05, .6, .64), P(s * .085, .72, .68), P(s * .11, .86, .7)]
        N = outils().queue(e, ch, "tete", q, [.032 * S, .024 * S, .026 * S], "corne_" + ("g" if s < 0 else "d"), .12, "x", 1.1)
        e.bouge(N[0], "z", 0, .1, .8, s)
        e.dur(N[-1]).boule(q[-1] + P(0, .02, 0), .045 * S, e.mat("blanc", 0xF4EADF, 0xD8C8B0, bump=.05), 14)
        e.lueur(N[-1]).boule(q[-1] + P(0, .024, .027), .027 * S, e.glow(c[2], 1.2), 10)
        e.dur(N[-1]).boule(q[-1] + P(0, .024, .05), (.009 * S, .016 * S, .007 * S), m["noir"], 8)
        outils().queue(e, ch, "tete", [P(s * .05, .47, .71), P(s * .08, .42, .78), P(s * .09, .4, .84)], [.022 * S, .016 * S, .01 * S], "palpe_" + ("g" if s < 0 else "d"), .15, "x", 1.5)
    e.dur("tete").tube([P(x, .49 - .012 * (1 - (x / .05) ** 2), .727 - abs(x) * .25) for x in (-.05, 0, .05)], [.004 * S, .008 * S, .004 * S], e.mat("bouche", 0x4A2020, 0x241010), 6, 8)
    # coquille : tube enroulé qui s'amincit, strié
    O, n = P(0, .53, -.1), 80
    d, b1, b2 = e.dur("coquille"), e.mat("coque", c[1], lum(c[1], .55), "wave", 9, bump=.5), e.mat("coque2", lum(c[1], 1.45), c[1], "wave", 9, bump=.5)
    pts, r = [], []
    for i in range(n + 1):
        t = i / n
        a, q = -PI * .5 + t * TAU * 2.4, .36 * (1 - t) ** .95 * S
        pts.append(O + V((0, math.sin(a) * q, math.cos(a) * q)))
        r.append((.17 * (1 - t) ** .8 + .03) * S)
    for k in range(0, n, 8):
        d.tube([pts[i] for i in range(k, k + 9)], [r[i] for i in range(k, k + 9)], b1, 20, 8, (1.25, 1), bout=k in (0, n - 8))
    for i in range(3, n - 14, 5):
        t = (pts[i + 1] - pts[i - 1]).normalized()
        d.tore(pts[i], r[i] * 1.0, r[i] * .07, b2, V((0, 1, 0)).rotation_difference(t).to_euler(), 22, 5, ech=(1.24, 1, 1))
    for s in (-1, 1):
        d.cone(O + P(s * .03, 0, 0), P(s * .11, 0, 0), .06 * S, b2, 9)
    e.selle, e.long = (0, 1.05 * S, -.1 * S), 1.2 * S


def naga(e, D):
    p, c, S, m = D["p"], D["c"], D["p"].get("size", 1), mats(e)
    P = lambda x, y, z: V((x, y, z)) * S
    cr, peau_ = outils(), c[1]
    cob = p.get("cobra")
    e.os("bassin", P(0, .5, 0))
    e.bouge("bassin", "x", 0, .025, 1.2)
    e.bouge("bassin", "z", 0, .03, .9)
    e.os("buste", P(0, .78, 0), "bassin")
    e.bouge("buste", "y", 0, .14, .9)
    e.os("tete", P(0, 1.14, 0), "buste")
    e.bouge("tete", "y", 0, .15, .6)
    ch = e.chair("queue", chair_mat("ecailles", 1), c[0], mixc(c[0], 0xF0E0B0, .6), 6500)
    pts = []
    for i in range(22):
        t = i / 21
        a, r = 2.6 + (1 - t) * TAU * 1.35, .08 + .44 * t
        pts.append(P(C(a) * r, .1 + .28 * (1 - t) ** 1.8, S_(a) * r - .06))
    Q = [P(0, .74, .015), P(0, .52, .0)] + pts
    rr = [(.13 - .0 * i) * S if i < 12 else .13 * S * (1 - (i - 12) / 12.5) ** .8 + .004 for i in range(24)]
    N = ["bassin", "bassin"]
    for i in range(1, 22):
        if i % 3 == 1:
            n = e.os(f"queue_{i // 3}", pts[i - 1], f"queue_{i // 3 - 1}" if i > 3 else "racine")
            e.bouge(n, "y", 0, .03 + .012 * (i // 3), 1.1, -i * .2)
        N.append(n)
    ch.tube(N, Q, rr, seg=16, n=92)
    from vivant import spline
    corne2 = e.mat("crete_n", mixc(c[2], c[0], .5), lum(c[0], .5))
    for i in range(3, 22, 1):
        o = N[i]
        e.dur(o).cone(Q[i] + V((0, rr[i] * .85, 0)), V((0, .065, 0)) * S, .022 * S, corne2, 5, plat=(1, .6))
    if p.get("fins"):
        t, d = Q[-1], (Q[-1] - Q[-3]).normalized()
        w = V((-d.z, 0, d.x))
        for s in (-1, 1):
            e.dur(N[-1]).nappe([[t - d * .04 * S + w * s * u * .03 * S + d * (.0 + k * .25) * S + w * s * u * k * .17 * S + V((0, .03 * k, 0)) for u in (0, .5, 1)] for k in (0, .33, .66, 1)], e.mat("voile_n", c[2], mixc(c[2], c[0], .6), "wave", 14, bump=.4), .01 * S)
    T = e.chair("peau", chair_mat("ecailles" if cob else "lisse", 1.2), peau_ if not cob else mixc(c[0], c[1], .35), lum(peau_, .85), 4200)
    T.tube(["bassin", "buste", "buste", "buste"], [P(0, .68, 0), P(0, .8, .005), P(0, .95, .01), P(0, 1.06, -.005), P(0, 1.15, 0)], [(.125 * S, .1 * S), (.105 * S, .085 * S), (.14 * S, .1 * S), (.13 * S, .08 * S), (.05 * S, .05 * S)], seg=18)
    d = e.dur("buste")
    pl = m["or"] if not cob else m["metal"]                          # plastron
    d.tour([(.122 * S, .84 * S), (.152 * S, .93 * S), (.15 * S, 1.02 * S), (.1 * S, 1.07 * S)], pl, 24, (0, 0, 0), (1, .82))
    d.tube([P(-.13, .87, .06), P(0, .83, .115), P(.13, .87, .06)], .009 * S, m["or"], 6, 12)
    e.lueur("buste").boule(P(0, .98, .128), (.018 * S, .024 * S, .012 * S), e.glow(c[2], 1.7), 8)
    e.dur("bassin").tour([(.138 * S, -.04 * S), (.146 * S, 0), (.13 * S, .05 * S)], m["or"], 26, P(0, .71, 0), (1, .86))
    et = e.mat("pagne", c[2] if cob else mixc(c[0], c[2], .4), lum(c[0], .6))
    for z in (1, -1):
        e.dur("bassin").nappe([[P(x * (1 - .3 * w), .7 - .28 * w, z * (.118 + .03 * w)) for x in (-.06, 0, .06)] for w in (0, .5, 1)], et, .01 * S)
    mains = {}
    for s in (-1, 1):
        n = "bras_" + ("g" if s < 0 else "d")
        a, b, w = P(s * .155, 1.04, 0), P(s * .235, .87, -.01), P(s * .23, .78, .14)
        e.os(n, a, "buste"), e.os(n + "2", b, n), e.os(n + "3", w, n + "2")
        e.bouge(n, "x", 0, .07, 1.3, s)
        e.bouge(n + "2", "x", 0, .07, 1.1, s * 2)
        T.boule(n, a, .055 * S)
        T.tube([n, n, n + "2", n + "2"], [a, lerp(a, b, .5), b, lerp(b, w, .4), w], [.048 * S, .046 * S, .036 * S, .04 * S, .026 * S], seg=12)
        M = w + P(s * .002, -.01, .032)
        mains[s] = M
        T.boule(n + "3", M, (.026 * S, .032 * S, .032 * S))
        for i in range(4):
            q = M + P(0, -.018 + .012 * i, .02)
            T.tube(n + "3", [q, q + P(-s * .008, 0, .022), q + P(-s * .026, 0, .016)], [.0095 * S, .009 * S, .007 * S], seg=6, n=4)
        e.dur(n).tore(lerp(a, b, .45), .05 * S, .009 * S, m["or"], (0, 0, s * .4), 14, 5)
        e.dur(n + "2").tube([lerp(b, w, .5), lerp(b, w, .88)], [.043 * S, .034 * S], m["or"], 12, 2)
        if cob:
            for i in range(2):
                e.dur(n).boule(a + P(s * (.01 + .012 * i), .02 - .03 * i, 0), (.085 * S, .055 * S, .085 * S), m["metal"], 12, (0, 0, -s * .45), True)
    O = P(0, 1.27, .01)
    if cob:
        for i in range(7):
            a = (i - 3) * .3
            T.boule("tete", O + P(S_(a) * .2, -.05 + C(a) * .08, -.07), (.085 * S, .2 * S, .036 * S), rot=(0, 0, -a * .5))
        T.tube("tete", [P(0, 1.13, 0), P(0, 1.24, -.01)], [.06 * S, .07 * S], seg=12)
        cr.tete(e, {"p": {}, "c": [mixc(c[0], c[1], .35), c[1], c[2]]}, T, "tete", O + P(0, .01, .01), .2, .95 * S, "lezard", .15)
        for s in (-1, 1):
            e.lueur("tete").tore(O + P(s * .15, .03, -.03), .036 * S, .007 * S, e.glow(c[2], 1.3), (PI / 2, 0, 0), 16, 5)
    else:
        R = cr.visage(e, D, T, "tete", O, .03, 1.02 * S, peau_, "human", cheveux=None, oeil=c[2])
        if p.get("hair"):
            hm = [e.mat(f"cheveux{i}", x, lum(x, .55), "wave", 30, bump=.6) for i, x in enumerate((0xC03A62, 0x9A2A50))]
            h = e.dur("tete")
            h.boule(R.p(0, .042, -.018), (.11 * S, .112 * S, .115 * S), hm[0], 16, (-.3, 0, 0), True)
            for i in range(18):
                a = PI * (.38 + 1.24 * i / 17)
                x, z = S_(a), C(a)
                n = e.os(f"meche{i}", R.p(x * .09, .05, -.02 + z * .09), "tete")
                e.bouge(n, "x", 0, .07, 1.2, i * .6)
                e.dur(n).tube([R.p(x * .08, .07, -.02 + z * .09), R.p(x * .125, -.04, -.025 + z * .11), R.p(x * .13, -.2, -.04 + z * .1), R.p(x * .16, -.38, -.05 + z * .11)], [.02 * S, .028 * S, .022 * S, .002], hm[i % 2], 6, 10, (1, .6))
            for i in range(5):
                a = (i - 2) * .36
                h.cone(R.p(S_(a) * .11, .07, C(a) * .1), R.d(S_(a) * .03, .08 - .015 * abs(i - 2), 0), .014 * S, e.mat(f"corail{i % 2}", (0xF0606E, 0xE8DCCA)[i % 2], 0xA03A48), 5)
        if p.get("gorgone"):
            for i in range(17):
                a, k = i * 2.4, .035 + .07 * math.sqrt(i / 17)
                b, u = R.p(C(a) * k, .135 - k * .6, -.015 + S_(a) * k), V((C(a) * .9 * k / .09, .9, S_(a) * .9 * k / .09 - .25)).normalized()
                L = (.2 + .05 * (i % 3)) * S
                w = V((-u.z, 0, u.x))
                q = [b, b + u * L * .35 + w * .03 * S, b + u * L * .7 - w * .025 * S, b + u * L + V((0, -.02 * S, .035 * S))]
                N2 = cr.queue(e, ch, "tete", q, [.022 * S, .019 * S, .017 * S, .019 * S], f"vipere{i}", .2, "x", 2)
                e.bouge(N2[0], "z", 0, .15, 1.6, i * 2)
                ch.boule(N2[-1], q[-1] + P(0, 0, .018), (.02 * S, .016 * S, .03 * S))
                for s in (-1, 1):
                    e.lueur(N2[-1]).boule(q[-1] + P(s * .013, .011, .03), .0055 * S, e.glow(c[2], 2), 6)
    if p.get("weapon"):
        o = "bras_g3" if p["weapon"] == "bow" else "bras_d3"
        arme_speciale(e, p["weapon"], mains[-1 if p["weapon"] == "bow" else 1], S, o)
    e.selle, e.long = (0, .95 * S, -.12 * S), 1.1 * S


PLANS2 = {"slime": slime, "eye": eye, "worm": worm, "plant": plant, "mushroom": mushroom, "ghost": ghost, "mimic": mimic, "snail": snail, "naga": naga}
