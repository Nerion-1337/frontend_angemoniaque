"""Lot 5 des héros (src/lib/heroLooks2.js) : pièces de tenue assemblées par apparence (`kit` : t coiffe, m main droite, g main gauche, d parure).
Appelé par heros.py ; mêmes repères que heros_lot4.py. Chaque pièce existe aussi en version légère (src/three/gear3.js)."""
import math

import heros_lot4 as l4
from mathutils import Euler, Matrix
from vivant import PI, TAU, V, lerp, lum, mixc, spline

C, S = math.cos, math.sin
SANS_CHEVEUX = {"heaume", "citrouille", "cagoule"}
CHAPEAUX = {"chapeau", "sorcier", "nemes", "turban", "beret", "loup", "cimier", "cornes", "bandeau", "ailes", "gibus", "arlequin", "corbeau"}
HAMPES = {"lance", "hallebarde", "baton", "trident", "faux", "perche", "balai", "torche"}
LEVE = {"livre", "orbe", "luth", "sablier", "crane", "fiole", "bouquet", "trompette", "eventail", "balance"}


class K:
    """Contexte d'une tenue : matières, couleurs, tête (mise à l'échelle de la capuche des Spectres), mains."""

    def __init__(s, e, L, R, G):
        s.e, s.L, s.G, s.k = e, L, G, L["kit"]
        s.sp = L["body"] == "spectre"
        s.R = R if not s.sp else type(R)(R.o + V((0, .012, .0)), R.rot[0], 1.3)
        s.x, s.c1, s.c2 = s.k.get("x", 0xFFE080), L["cloth"], L["cloth2"]
        m = e.mat
        s.or_, s.acier, s.cuir, s.bois = m("or", 0xE6BC52, 0xB88A2C), m("acier", 0xC4CAD4, 0x868E9A, bump=.25), m("cuir", 0x6A4426, 0x3E2614), m("bois", 0x6A4628, 0x3E2614, "wave", 14, bump=.5)
        s.os, s.noir, s.fer = m("os", 0xDCCFB2, 0xA8946E), m("noir", 0x0E0A0A, 0x060404), m("fer", 0x5A5E66, 0x2A2C32)
        s.t1, s.t2 = m("tissu_a", mixc(s.c1, 0xFFFFFF, .06), lum(s.c1, .6), "noise", 12, bump=.35), m("tissu_b", s.c2, lum(s.c2, .6), "noise", 12, bump=.35)
        s.lx = e.glow(s.x, 1.7)
        s.riche = s.or_ if s.k.get("au") or s.sp and s.k["t"] in ("couronne", "nemes") else s.acier

    def couleur(s, n, c, a=.6, *r, **k):
        return s.e.mat(n + "%06x" % c, c, lum(c, a), *r, **k)


def M_(p, rot):
    return Matrix.Translation(p) @ Euler(rot).to_matrix().to_4x4()


# ── Coiffes ─────────────────────────────────────────────────────────────────
def t_heaume(k, d, R):
    m = k.couleur("heaume", mixc(0xB8C0CC, k.c1, .35) if not k.sp else mixc(0x6A7686, k.c2, .4), .55, bump=.3)
    K1 = R.k
    d.boule(R.p(0, .03, -.006), (.122 * K1, .128 * K1, .128 * K1), m, 22, R.rot)
    d.tube([R.p(0, -.03, .012), R.p(0, -.09, .03)], [(.105) * K1, .08 * K1], m, 18, 2)
    for s in (-1, 1):
        k.e.lueur("tete").tube([R.p(s * .012, .02, .124), R.p(s * .05, .028, .115), R.p(s * .08, .036, .092)], [.004 * K1, .0075 * K1, .002], k.lx, 6, 6)
        for i in range(3):
            d.tube([R.p(s * (.018 + .018 * i), -.03, .121 - .009 * i), R.p(s * (.018 + .018 * i), -.085, .108 - .01 * i)], .0035 * K1, k.noir, 5, 1)
    d.tube([R.p(0, .15, .02), R.p(0, .07, .124), R.p(0, -.1, .11)], [.006 * K1, .011 * K1, .006 * K1], k.riche, 6, 10)
    d.tore(R.p(0, .052, -.006), .126 * K1, .007 * K1, k.riche, R.rot, 26, 5)
    pl = k.couleur("panache", k.c2, .5, "wave", 24, bump=.6)
    for i in range(9):
        t = i / 8
        d.cone(R.p(0, .15 + .012 * S(t * PI), .05 - .16 * t), R.d(0, .1 - .06 * t, -.11), .024 * K1, pl, 5, R.d(0, .03, 0), plat=(.5, 1.2))


def t_chapeau(k, d, R):
    m = k.couleur("feutre", lum(k.c1, .5), .55)
    l4.chapeau(k.e, R, m, k.t2, .22 * R.k, .115 * R.k, .078, .114 * R.k, 0, k.riche)
    pl = k.couleur("plume", mixc(k.x, 0xFFFFFF, .25), .6)
    P = [R.p(.1, .12, .03), R.p(.17, .22, -.03), R.p(.16, .28, -.14), R.p(.1, .25, -.24)]
    q = spline([tuple(p) for p in P], 16)
    for i in range(1, 17):
        for s in (-1, 1):
            d.cone(q[i], R.d(s * .034 + .01, .01, -.05), .0105, pl, 4, plat=(1, .5))


def t_sorcier(k, d, R):
    m, r = k.couleur("feutre", k.c1 if lum(k.c1, 1) > 0x181818 else 0x2A2030, .55), R.k
    O = R.p(0, .075, -.012)
    d.tour([(.1 * r, -.006), (.24 * r, -.012), (.245 * r, -.002), (.12 * r, .018), (.112 * r, .05)], m, 32, O, (1, 1.05), (R.rot[0], 0, 0), plis=(.05, 0), nplis=5)
    P = [R.p(0, .1, -.012), R.p(0, .2, -.02), R.p(.01, .3, -.05), R.p(.03, .38, -.11), R.p(.05, .385, -.18)]
    d.tube(P, [.113 * r, .083 * r, .05 * r, .027 * r, .002], m, 16, 16)
    d.tour([(.121 * r, .016), (.114 * r, .05)], k.t2, 26, O, (1, 1.05), (R.rot[0], 0, 0))
    d.boite(R.p(0, .108, .112), (.04 * r, .036 * r, .01), k.riche, R.rot)
    for i in range(7):
        a = i * 2.1 + .5
        t = .18 + .03 * i
        k.e.lueur("tete").boule(R.p(S(a) * (.1 - .28 * (t - .15)), .05 + t, C(a) * (.1 - .28 * (t - .15)) - .03), .006 * r, k.lx, 6)


def t_cornes(k, d, R):
    r, m = R.k, k.couleur("casque", 0x8A929C, .55, bump=.35)
    d.boule(R.p(0, .045, -.012), (.12 * r, .115 * r, .124 * r), m, 20, (R.rot[0] - .1, 0, 0), True)
    d.tore(R.p(0, .05, -.012), .122 * r, .01 * r, k.or_, (R.rot[0] - .1, 0, 0), 26, 6)
    d.tube([R.p(0, .16, -.01), R.p(0, .1, .108), R.p(0, .0, .122)], [.01 * r, .013 * r, .01 * r], k.or_, 6, 8)
    for s in (-1, 1):
        P = [R.p(s * .11, .08, -.01), R.p(s * .19, .11, .0), R.p(s * .24, .2, .01), R.p(s * .215, .3, .02)]
        d.tube(P, [.032 * r, .028 * r, .018 * r, .001], k.os, 9, 14)
        d.tube([R.p(s * .1, .078, -.01), R.p(s * .13, .087, -.008)], [.04 * r, .037 * r], k.or_, 10, 1)


def t_nemes(k, d, R):
    r, a, b = R.k, k.couleur("nemes", k.c2, .6), k.or_
    for i in range(7):
        t = .2 + i * .2
        d.boule(R.p(0, .04, -.018), (.118 * r, (.126 - .0 * i) * r, .124 * r), a, 20, (R.rot[0] - .2, 0, 0), True) if i == 0 else d.tore(R.p(0, .04 + .125 * C(t), -.02 - .02 * C(t)), .121 * r * S(t), .0065 * r, b, (R.rot[0] - .2, 0, 0), 24, 5)
    for s in (-1, 1):
        for i in range(8):
            y = .05 - .032 * i
            d.tube([R.p(s * .085, y, .045 - .03 * (i < 3)), R.p(s * (.125 + .006 * i), y + .004, -.03)], .018 * r, b if i % 2 else a, 6, 2, (1, .6))
    d.tore(R.p(0, .062, -.01), .12 * r, .01 * r, b, (R.rot[0] - .1, 0, 0), 26, 6)
    d.tube([R.p(0, .07, .108), R.p(0, .12, .135), R.p(0, .155, .115), R.p(0, .18, .14)], [.012 * r, .017 * r, .013 * r, .006 * r], b, 7, 10)
    k.e.lueur("tete").boule(R.p(0, .13, .15), .007 * r, k.lx, 6)
    d.tube([R.p(0, -.1, .07), R.p(0, -.2, .085)], [.011 * r, .016 * r], b, 7, 3)


def t_turban(k, d, R):
    r = R.k
    m = [k.couleur("turban", lum(k.c2, a), .6, "wave", 10, bump=.5) for a in (1, .85)]
    for i in range(6):
        d.tore(R.p(0, .06 + .024 * i, -.012), (.115 - .007 * i - .0022 * i * i) * r, .028 * r, m[i % 2], (.14 * (-1) ** i, 0, .14 * (-1) ** (i // 2)), 24, 8)
    d.boule(R.p(0, .18, -.012), (.06 * r, .035 * r, .06 * r), m[0], 12)
    k.e.lueur("tete").boule(R.p(0, .1, .135), (.018 * r, .025 * r, .012 * r), k.lx, 9)
    d.tore(R.p(0, .1, .13), .024 * r, .006 * r, k.or_, (PI / 2, 0, 0), 14, 5)
    pl = k.couleur("plume", 0xF4F0E6, .8)
    for i in range(5):
        d.cone(R.p(0, .13, .125), R.d((i - 2) * .025, .15 - .012 * abs(i - 2), -.03), .013 * r, pl, 5, R.d(0, 0, .03), plat=(1, .4))
    d.nappe([[R.p(-.08 + .04 * u - .03 * t, .05 - .32 * t, -.11 - .03 * S(t * 4)) for u in (0, 1)] for t in (0, .3, .65, 1)], m[0], .008)


def t_beret(k, d, R):
    r, m = R.k, k.couleur("beret", k.c1, .6)
    d.boule(R.p(.02, .105, -.02), (.15 * r, .05 * r, .145 * r), m, 22, (R.rot[0] - .1, 0, -.22))
    d.tore(R.p(0, .072, -.012), .112 * r, .014 * r, k.t2, (R.rot[0] - .08, 0, 0), 26, 6)
    pl = k.couleur("plume", k.c2, .55)
    P = [R.p(-.09, .1, .03), R.p(-.15, .2, -.02), R.p(-.17, .28, -.12), R.p(-.15, .27, -.22)]
    q = spline([tuple(p) for p in P], 14)
    for i in range(1, 15):
        for s in (-1, 1):
            d.cone(q[i], R.d(s * .03 - .006, .012, -.048), .0095, pl, 4, plat=(1, .5))
    d.boule(R.p(-.09, .1, .035), .016 * r, k.or_, 9)


def t_lunettes(k, d, R):
    r = R.k
    d.nappe([[R.p(S(a) * .116, y, -.008 + C(a) * .12) for a in [TAU * j / 24 for j in range(25)]] for y in (.092, .07)], k.cuir, .008)
    for s in (-1, 1):
        o = R.p(s * .041, .085, .112)
        u = R.d(s * .1, .1, 1).normalized()
        d.tube([o - u * .01, o + u * .025], .034 * r, k.or_, 14, 1)
        k.e.lueur("tete").boule(o + u * .022, (.027 * r, .027 * r, .01), k.lx, 12, (-.1, s * .1, 0))
        d.boule(R.p(s * .075, .1, .085), .009 * r, k.fer, 7)
    d.boite(R.p(0, .085, .125), (.022 * r, .012 * r, .012), k.or_)


def t_loup(k, d, R):
    r = R.k
    m, m2 = k.couleur("loup", 0x6A625A, .55, "wave", 30, bump=.6), k.couleur("loup", 0xB8AEA0, .6, "wave", 30, bump=.6)
    d.boule(R.p(0, .055, -.015), (.126 * r, .12 * r, .135 * r), m, 20, (R.rot[0] - .15, 0, 0), True)
    d.tube([R.p(0, .12, .08), R.p(0, .115, .15), R.p(0, .095, .205)], [(.055) * r, .04 * r, .026 * r], m, 12, 6)
    d.boule(R.p(0, .11, .225), (.018 * r, .014 * r, .014 * r), k.noir, 8)
    for s in (-1, 1):
        d.cone(R.p(s * .07, .14, -.01), R.d(s * .035, .12, -.02), .035 * r, m, 6, plat=(1, .5))
        d.cone(R.p(s * .07, .145, .005), R.d(s * .028, .085, -.01), .02 * r, m2, 5, plat=(1, .4))
        k.e.lueur("tete").boule(R.p(s * .042, .135, .128), (.011 * r, .008 * r, .009 * r), k.lx, 7)
        for i in range(2):
            d.cone(R.p(s * (.02 + .012 * i), .085, .2 - .035 * i), R.d(0, -.032, .0), .006 * r, k.os, 4)
        d.nappe([[R.p(s * (.1 + .02 * u), .06 - .24 * t, .05 - .1 * u - .02 * t) for u in (0, .5, 1)] for t in (0, .35, .7, 1)], m, .016)
    for i in range(26):
        a, h = PI * (.35 + 1.3 * (i % 13) / 12), .03 - .07 * (i // 13)
        d.cone(R.p(S(a) * .12, h, -.015 + C(a) * .125), R.d(S(a) * .035, -.13, C(a) * .05 - .01), .024 * r, m if i % 2 else m2, 5, plat=(1, .6))


def t_cimier(k, d, R):
    r, m = R.k, k.or_
    d.boule(R.p(0, .035, -.01), (.122 * r, .125 * r, .126 * r), m, 20, (R.rot[0] - .12, 0, 0), True)
    d.tour([(.123 * r, .03), (.13 * r, -.02), (.118 * r, -.1)], m, 24, R.p(0, .02, -.01), (1, 1.04), (R.rot[0], 0, 0), arc=(.75, TAU - .75))
    d.tube([R.p(0, .15, .0), R.p(0, .1, .112), R.p(0, .0, .125)], [.008 * r, .013 * r, .009 * r], m, 6, 8)
    cr = k.couleur("cimier", 0xC02A1E, .5, "wave", 34, bump=.7)
    for i in range(17):
        a = -.75 + 3 * i / 16
        o = R.p(0, .035 + .125 * C(a), -.01 - .128 * S(a))
        d.cone(o, R.d(0, C(a) * .1, -S(a) * .1), .024 * r, cr, 5, plat=(.7, 1))


def t_couronne(k, d, R):
    r, m = R.k, k.or_
    O = R.p(0, .075, -.01)
    for q in (.114, .108):
        d.tour([(q * r, 0), (q * 1.03 * r, .02 * r), (q * 1.06 * r, .04 * r)], m, 28, O, (1, 1.03), (R.rot[0], 0, 0))
    for i in range(10):
        a = TAU * i / 10
        g = i % 2 == 0
        o = R.p(S(a) * .119, .11, -.01 + C(a) * .123)
        d.cone(o, R.d(S(a) * .025, .1 if g else .055, C(a) * .025), .019 * r, m, 5, plat=(1, .6))
        if g:
            d.boule(o + R.d(S(a) * .025, .104, C(a) * .025), .0095 * r, m, 7)
        k.e.lueur("tete").boule(R.p(S(a) * .119, .096, -.01 + C(a) * .123), (.0095 if g else .006) * r, k.lx if g else k.e.glow(0xFF4050, 1.3), 7)


def t_plumes(k, d, R):
    r = R.k
    m = [k.couleur("plume", c, .7, "wave", 26) for c in (0xF4EFE4, k.c2, 0xC83A2A)]
    d.nappe([[R.p(S(a) * .116, y, -.008 + C(a) * .12) for a in [TAU * j / 24 for j in range(25)]] for y in (.085, .052)], k.t2, .009)
    for j in range(2):
        n = 15 - 2 * j
        for i in range(n):
            a = (i / (n - 1) - .5) * 3.1
            o = R.p(S(a) * .112, .075 + .02 * C(a), .02 - .1 * abs(S(a)) + .03 * C(a) * 0 - .02 * j)
            u = R.d(S(a) * .2, .1 + .15 * C(a), -.06 - .05 * j).normalized() * (.27 - .07 * j) * r
            d.tube([o, o + u * .5, o + u * .85, o + u], [.007, .021 * r, .019 * r, .002], m[0] if j == 0 else m[1], 6, 7, (1, .35))
            if j == 0:
                d.tube([o + u * .8, o + u * .92, o + u * 1.06], [.018 * r, .016 * r, .001], m[2] if i % 2 else k.noir, 6, 4, (1, .4))
    k.e.lueur("tete").boule(R.p(0, .07, .118), .014 * r, k.lx, 8)


def t_cristaux(k, d, R):
    r = R.k
    cr = k.e.mat("cristal", mixc(k.x, 0xFFFFFF, .35), mixc(k.x, k.c1, .35), "noise", 9, bump=.3)
    d.tore(R.p(0, .072, -.008), .114 * r, .008 * r, k.riche, (R.rot[0] - .1, 0, 0), 26, 6)
    for i in range(11):
        a = (i - 5) * .4
        h = .155 * (1 - .1 * abs(i - 5)) * (1 if i % 2 else .7)
        o, u = R.p(S(a) * .113, .07, C(a) * .115 - .01), R.d(S(a) * .045, h, C(a) * .03)
        (k.e.lueur("tete") if i % 4 == 1 else d).tube([o, o + u * .65, o + u], [.011 * r, .016 * r, .001], k.lx if i % 4 == 1 else cr, 6, 2)


def t_soleil(k, d, R):
    r, O = R.k, R.p(0, .07, -.15)
    b = k.e.dur("tete")
    b.tore(O, .17 * r, .0115 * r, k.or_, (PI / 2, 0, 0), 36, 6)
    b.tore(O, .135 * r, .006 * r, k.or_, (PI / 2, 0, 0), 32, 5)
    for i in range(24):
        a = TAU * i / 24
        u = V((C(a), S(a), 0))
        g = i % 2 == 0
        (k.e.lueur("tete") if g else b).cone(O + u * .175 * r, u * (.11 if g else .07) * r, .02 * r, k.lx if g else k.or_, 5, plat=(1, .5))
    d.tore(R.p(0, .07, -.008), .114 * r, .0085 * r, k.or_, (R.rot[0] - .1, 0, 0), 26, 6)
    k.e.lueur("tete").boule(R.p(0, .078, .112), (.014 * r, .018 * r, .009), k.lx, 9)


def t_lauriers(k, d, R):
    m = k.or_ if k.riche is k.or_ else k.couleur("feuille", 0x6AA03A, .5)
    for s in (-1, 1):
        for i in range(8):
            a = s * (.2 + .29 * i)
            o = R.p(S(a) * .117, .074 + .005 * i, C(a) * .117 - .01)
            for q in (-1, 1):
                d.lame([(0, .046 * R.k), (.013 * R.k, .02), (0, -.004), (-.013 * R.k, .02)], .005, m, M_(o, (0, a, -s * (1.1 + .45 * q))))
    k.e.lueur("tete").boule(R.p(0, .078, .117), .009 * R.k, k.lx, 7)


def t_flammes(k, d, R):
    r = R.k
    d.tore(R.p(0, .07, -.008), .114 * r, .009 * r, k.riche, (R.rot[0] - .1, 0, 0), 26, 6)
    for i in range(13):
        a = TAU * i / 13
        n = k.e.os(f"flamme_t{i}", R.p(S(a) * .112, .075, -.008 + C(a) * .114), "tete")
        k.e.bouge(n, "x", 0, .12, 5, i * 1.3)
        k.e.bouge(n, "z", 0, .12, 4, i * 2.1)
        o = k.e.os_[n][0]
        h = (.16, .1, .13)[i % 3] * (1.15 - .35 * (C(a) > .6))
        k.e.lueur(n).tube([o, o + R.d(S(a) * .03, h * .45, C(a) * .03), o + R.d(S(a) * .005, h, C(a) * .005 - .02)], [.016 * r, .019 * r, .001], k.lx if i % 2 else k.e.glow(mixc(k.x, 0xFFF0A0, .5), 1.7), 6, 7)


def fleur(k, d, o, n, r, c, nom="petale"):
    rot = V((0, 1, 0)).rotation_difference(V(n).normalized()).to_matrix().to_4x4()
    M = Matrix.Translation(o) @ rot
    m = k.couleur(nom, c, .65)
    for j in range(3):
        for i in range(5 if j < 2 else 3):
            a = TAU * (i + j * .5) / (5 if j < 2 else 3)
            q = r * (1, .68, .34)[j]
            d.boule(M @ V((C(a) * q * .62, r * .22 * j, S(a) * q * .62)), (q * .5, r * .3, q * .5), m, 8, (S(a) * .5, 0, -C(a) * .5))


def t_fleurs(k, d, R):
    fe = k.couleur("feuille", 0x5A9A40, .5)
    cs = (mixc(k.x, 0xFFFFFF, .1), 0xFFF4F0, k.c2)
    for i in range(12):
        a = TAU * i / 12
        o, n = R.p(S(a) * .12, .078 + .018 * C(a), C(a) * .122 - .012), R.d(S(a), .55, C(a))
        fleur(k, d, o, n, (.036 if i % 2 == 0 else .025) * R.k, cs[i % 3])
        d.cone(o, R.d(S(a + .5) * .055, .01, C(a + .5) * .055), .014 * R.k, fe, 5, plat=(1, .4))


def t_bois(k, d, R):
    b = k.couleur("ramure", 0x9A7A4E, .55, "wave", 18, bump=.5)
    fe = k.couleur("feuille", 0x6AA03A if not k.sp else 0xA86A2A, .5)
    for s in (-1, 1):
        P = [R.p(s * .06, .11, .0), R.p(s * .14, .21, -.03), R.p(s * .19, .32, .01), R.p(s * .16, .46, .03)]
        d.tube(P, [.018 * R.k, .015 * R.k, .011 * R.k, .002], b, 7, 14)
        q = spline([tuple(p) for p in P], 14)
        for i, u in ((4, (.03, .08, .08)), (7, (.11, .05, .02)), (10, (-.05, .09, .0)), (12, (.07, .07, -.02))):
            d.cone(q[i], R.d(s * u[0], u[1], u[2]), .0095 * R.k, b, 6, R.d(0, .015, 0))
            for j in range(2):
                d.cone(V(q[i]) + R.d(s * u[0], u[1], u[2]) * (.5 + .4 * j), R.d(s * .03 * (1 - 2 * j), .03, .025), .012 * R.k, fe, 4, plat=(1, .3))
    d.tore(R.p(0, .07, -.008), .114 * R.k, .011 * R.k, b, (R.rot[0] - .1, 0, 0), 24, 5)
    for i in range(12):
        a = TAU * i / 12
        d.cone(R.p(S(a) * .117, .075, C(a) * .119 - .008), R.d(S(a + .7) * .05, .035, C(a + .7) * .05), .016 * R.k, fe, 5, plat=(1, .35))


def t_lune(k, d, R):
    r, O = R.k, R.p(0, .26, .03)
    d.tore(R.p(0, .07, -.008), .114 * r, .008 * r, k.riche, (R.rot[0] - .1, 0, 0), 26, 6)
    P = [O + V((S(a) * .1, -C(a) * .1, 0)) * r for a in [math.radians(-135 + 270 * i / 18) for i in range(19)]]
    d.tube(P, [.001] + [.006 + .017 * r * S(PI * i / 18) for i in range(1, 18)] + [.001], k.e.mat("lune", 0xF4F0FF, mixc(k.x, 0xFFFFFF, .4)), 8, 36, (1, .5))
    d.tube([R.p(0, .08, .105), R.p(0, .13, .085), O - V((0, .085, 0)) * r], [.008 * r, .011 * r, .008 * r], k.riche, 6, 6)
    n = k.e.os("astre", O, "tete")
    k.e.bouge(n, "tour", 0, 0, .8)
    k.e.lueur(n).lame([(.03 * r * (1 if i % 2 == 0 else .42) * S(i * PI / 5), .03 * r * (1 if i % 2 == 0 else .42) * C(i * PI / 5)) for i in range(10)], .009, k.lx, Matrix.Translation(O))
    for s in (-1, 1):
        d.tube([R.p(s * .1, .06, .05), R.p(s * .115, -.01, .04)], .0022, k.riche, 4, 2)
        k.e.lueur("tete").boule(R.p(s * .115, -.02, .04), (.007, .012, .007), k.lx, 6)


def t_masque(k, d, R):
    r, c = R.k, k.c2 if k.L["key"] == "demon_venin" else 0xF0EAE0 if k.L["body"] == "nephilim" else 0x8A1014
    m = k.couleur("masque", c, .55, bump=.2)
    P = lambda a, y, q=0: R.p(S(a) * (.108 + q), y, -.004 + C(a) * (.113 + q))
    d.nappe([[P(a, y, .008 + .012 * C(a * 1.6) * (y < -.03)) for a in [-1.15 + 2.3 * j / 14 for j in range(15)]] for y in (-.005, -.035, -.065, -.095)], m, .01)
    d.tube([R.p(0, .02, .118), R.p(0, -.015, .145), R.p(0, -.03, .13)], [.01 * r, .017 * r, .013 * r], m, 8, 5)
    d.nappe([[P(a, .075 - .02 * abs(a) * (1 if j else 1), .008) for j, a in enumerate([-1.1 + 2.2 * q / 12 for q in range(13)])], [P(a, .052 + .008 * S(abs(a) * 3), .012) for a in [-1.1 + 2.2 * q / 12 for q in range(13)]]], m, .009)
    for s in (-1, 1):
        for i in range(2):
            d.cone(R.p(s * (.022 + .022 * i), -.062, .122 - .008 * i), R.d(s * .006, .035 if i else -.028, .012), .007 * r, k.os, 5)
        d.tube([R.p(s * .015, .05, .122), R.p(s * .05, .07, .115), R.p(s * .085, .1, .085)], [.008 * r, .011 * r, .002], k.or_, 6, 6)
        d.cone(R.p(s * .06, .08, .1), R.d(s * .035, .09, .02), .014 * r, k.or_, 6, R.d(s * .015, 0, 0))
    d.tube([P(a, -.058, .02) for a in [-.5 + q / 6 for q in range(7)]], .0045 * r, k.noir, 5, 10)
    k.e.lueur("tete").boule(R.p(0, .09, .115), .008 * r, k.lx, 6)


def t_citrouille(k, d, R):
    r, ci, tg = R.k * 1.12, k.couleur("citrouille", 0xE8761C, .6, bump=.3), k.couleur("tige", 0x6A8A3A, .5)
    for i in range(12):
        a = i * TAU / 12
        d.boule(R.p(C(a) * .068, .02, S(a) * .068), (.07 * r, .118 * r, .07 * r), ci, 12)
    d.tube([R.p(0, .12, 0), R.p(.01, .17, -.01), R.p(.05, .2, -.02)], [.022 * r, .014 * r, .012 * r], tg, 7, 6)
    for i in range(3):
        a = i * 2 + .5
        d.cone(R.p(0, .135, 0), R.d(C(a) * .1, .01, S(a) * .1), .03 * r, tg, 5, R.d(0, .03, 0), plat=(1, .3))
    l = k.e.lueur("tete")
    for s in (-1, 1):
        q = [(-.032, -.016), (.03, -.002), (.008, .034)]
        l.lame([(x * r, y * r) for x, y in q] if s < 0 else [(-x * r, y * r) for x, y in q][::-1], .01, k.lx, M_(R.p(s * .052, .045, .134), (0, s * .35, 0)))
    z = [(-.08, .004), (-.048, -.026), (-.03, -.008), (-.01, -.035), (.01, -.012), (.03, -.033), (.048, -.008), (.08, .004), (.052, -.055), (0, -.07), (-.052, -.055)]
    l.lame([(x * r, y * r) for x, y in z[::-1]], .01, k.lx, Matrix.Translation(R.p(0, -.004, .145)))


def t_cagoule(k, d, R):
    r, m = R.k, k.couleur("cagoule", 0x2A2420, .5, "wave", 10, bump=.4)
    d.boule(R.p(0, .025, -.006), (.116 * r, .125 * r, .122 * r), m, 20, R.rot)
    d.tube([R.p(0, .1, -.01), R.p(0, .2, -.02), R.p(0, .29, -.05)], [.09 * r, .05 * r, .004], m, 14, 8)
    d.tour([(.1 * r, 0), (.13 * r, -.06), (.2, -.12)], m, 24, R.p(0, -.06, -.01), (1, .85), plis=.05)
    for s in (-1, 1):
        d.boule(R.p(s * .04, .02, .104), (.022 * r, .014 * r, .012), k.noir, 9, (0, s * .35, 0))
        k.e.lueur("tete").boule(R.p(s * .04, .02, .114), (.011 * r, .007 * r, .006), k.lx, 7)
    for i in range(5):
        d.boule(R.p((i - 2) * .022, -.045, .114 - .004 * abs(i - 2)), .0055 * r, k.fer, 6)


def t_corbeau(k, d, R):
    r, pl = R.k, [k.couleur("corbeau", c, .5, "wave", 26, bump=.5) for c in (0x1C1A26, 0x34304A)]
    d.boule(R.p(0, .065, -.012), (.118 * r, .1 * r, .125 * r), k.os, 18, (R.rot[0] - .12, 0, 0), True)
    d.tube([R.p(0, .1, .09), R.p(0, .1, .17), R.p(0, .075, .25), R.p(0, .02, .3)], [.05 * r, .04 * r, .025 * r, .002], k.os, 10, 10)
    d.tube([R.p(0, .075, .1), R.p(0, .06, .17), R.p(0, .035, .23)], [.03 * r, .02 * r, .003], k.os, 8, 6)
    for s in (-1, 1):
        d.boule(R.p(s * .062, .11, .085), (.022 * r, .024 * r, .02 * r), k.noir, 10)
        k.e.lueur("tete").boule(R.p(s * .07, .112, .096), .009 * r, k.lx, 7)
    for i in range(28):
        a, j = PI * (.3 + 1.4 * (i % 14) / 13), i // 14
        d.cone(R.p(S(a) * .11, .11 - .07 * j, -.02 + C(a) * .115), R.d(S(a) * .07, .05 - .13 * j, C(a) * .07 - .08), .025 * r, pl[i % 2], 5, plat=(1, .4))


def t_gibus(k, d, R):
    r, m = R.k, k.couleur("gibus", 0x1C1A20 if lum(k.c1, 1) < 0x404040 else k.c1, .55)
    d.tour([(.1 * r, -.004), (.185 * r, .006), (.19 * r, .014), (.114 * r, .012), (.108 * r, .1 * r), (.122 * r, .21 * r), (.118 * r, .218 * r), (.001, .212 * r)], m, 30, R.p(0, .078, -.012), (1, 1.04), (R.rot[0] - .05, 0, -.1))
    d.tour([(.117 * r, .014), (.113 * r, .052)], k.t2, 28, R.p(0, .078, -.012), (1, 1.04), (R.rot[0] - .05, 0, -.1))
    fleur(k, d, R.p(.095, .115, .075), R.d(.7, .2, .7), .03 * r, k.x)
    d.boite(R.p(-.05, .16, .112), (.045 * r, .065 * r, .004), k.e.mat("carte", 0xF6F2E8, 0xD8D0BC), (R.rot[0] - .1, -.4, .25))


def t_arlequin(k, d, R):
    r, ms = R.k, [k.couleur("arl", c, .6) for c in (k.x, 0x1C1A24, k.c1)]
    d.boule(R.p(0, .05, -.012), (.118 * r, .112 * r, .122 * r), ms[1], 20, (R.rot[0] - .1, 0, 0), True)
    d.tore(R.p(0, .055, -.01), .12 * r, .013 * r, ms[2], (R.rot[0] - .08, 0, 0), 26, 6)
    for i, a in enumerate((-1.35, 0, 1.35)):
        z = -.5 if i == 1 else .15
        P = [R.p(S(a) * .05, .12, -.01 + z * .05), R.p(S(a) * .15, .22 if i != 1 else .25, z * .2), R.p(S(a) * .25, .19 if i != 1 else .27, z * .42), R.p(S(a) * .29, .1 if i != 1 else .2, z * .55)]
        d.tube(P, [.075 * r, .055 * r, .032 * r, .01 * r], ms[0] if i % 2 == 0 else ms[2], 12, 12)
        d.boule(P[-1], .024 * r, k.or_, 10)
    for s in (-1, 1):
        d.lame([(0, .03 * r), (.011 * r, 0), (0, -.045 * r), (-.011 * r, 0)], .004, ms[0] if s > 0 else ms[1], M_(R.p(s * .038, .015, .104), (0, s * .3, 0)))


def t_diademe(k, d, R):
    r = R.k
    d.tore(R.p(0, .072, -.007), .113 * r, .0075 * r, k.riche, (R.rot[0] - .14, 0, 0), 26, 6)
    for i in range(7):
        a = (i - 3) * .26
        d.cone(R.p(S(a) * .111, .085, C(a) * .11 - .007), R.d(S(a) * .02, .085 - .016 * abs(i - 3), .004), .012 * r, k.riche, 5, plat=(1, .5))
        k.e.lueur("tete").boule(R.p(S(a) * .114, .09, C(a) * .114 - .005), (.0065, .009, .005), k.lx, 6)
    k.e.lueur("tete").boule(R.p(0, .052, .116), (.008, .014, .006), k.lx, 7)


def t_bandeau(k, d, R):
    r, m = R.k, k.couleur("bandeau", k.c2 if k.L["body"] != "angel" else 0x2A5AA0, .6)
    d.nappe([[R.p(S(a) * .117, y, -.008 + C(a) * .121) for a in [TAU * j / 24 for j in range(25)]] for y in (.095, .07, .045)], m, .009)
    for s in (-1, 1):
        d.nappe([[R.p(s * .02 + x + s * .09 * w, .06 - .26 * w, -.125 - .07 * S(2.5 * w)) for x in (-.016, .016)] for w in (0, .33, .66, 1)], m, .007)
    d.boite(R.p(0, .07, .12), (.075 * r, .035 * r, .008), k.riche, R.rot)
    k.e.lueur("tete").tore(R.p(0, .07, .126), .009 * r, .0025 * r, k.lx, (PI / 2, 0, 0), 12, 4)


def t_ailes(k, d, R):
    r, m = R.k, k.riche
    d.boule(R.p(0, .045, -.012), (.12 * r, .11 * r, .124 * r), m, 20, (R.rot[0] - .12, 0, 0), True)
    d.nappe([[R.p(x, .06 + .05 * w - 9 * x * x * (1 - w), .112 + .004 * w - .3 * abs(x)) for x in [q / 40 for q in range(-3, 4)]] for w in (0, .5, 1)], k.t2, .008)
    pl = k.couleur("plume", 0xF6F4EE, .75, "wave", 26)
    for s in (-1, 1):
        d.boule(R.p(s * .118, .06, .0), (.016, .035, .035), m, 10)
        for i in range(6):
            u = R.d(s * .035, .2 - .022 * i, -.05 - .04 * i)
            o = R.p(s * .122, .065 - .006 * i, -.005 - .008 * i)
            d.tube([o, o + u * .5, o + u], [.012 * r, .019 * r, .002], pl, 6, 6, (.4, 1))
    k.e.lueur("tete").boule(R.p(0, .085, .124), (.011, .015, .008), k.lx, 8)


# ── Mains ───────────────────────────────────────────────────────────────────
def hampe(k, n, h0, h1, m, r=.0135):
    D = k.G[1]
    k.e.dur(n).tube([(D.x, h0, D.z - .015), (D.x + .004, (h0 + h1) / 2, D.z), (D.x, h1, D.z + .035)], [r, r * 1.1, r], m, 8, 8)
    return V((D.x, h1, D.z + .035))


def m_epee(k, n, D, large=.021, L=.55):
    f = k.lx if k.sp or k.L["key"] in ("nephilim_givrefeu",) else None
    M, p, q = l4.epee(k.e, n, D, .9, L, large, k.acier, k.riche, k.cuir, 0, f, .15)
    p.tube([q(.035, -.07), q(.045, 0), q(.035, .07)], [.007, .014, .007], k.riche, 6, 8)
    k.e.lueur(n).boule(q(-.108), .012, k.lx, 7)


def m_rapiere(k, n, D):
    M, p, q = l4.epee(k.e, n, D, 1.0, .66, .008, k.acier, k.riche, k.cuir)
    p.tore(q(.045), .042, .005, k.riche, (1.0, 0, 0), 18, 5)
    p.tube([q(-.09, .01), q(-.04, .055), q(.03, .045), q(.045, .01)], [.004, .006, .006, .004], k.riche, 6, 10)


def m_grande_epee(k, n, D):
    M, p, q = l4.epee(k.e, n, D, .72, .82, .046, k.acier if k.L["body"] != "demon" else k.couleur("lame_noire", 0x3A3840, .5, bump=.3), k.riche, k.cuir, 0, None, .1)
    for s in (-1, 1):
        k.e.lueur(n).tube([q(.12, 0, s * .0075), q(.45, 0, s * .0085), q(.7, 0, s * .006)], [.005, .007, .001], k.lx, 5, 6)
        p.tube([q(.03), q(.05, s * .07), q(.09, s * .11)], [.014, .013, .002], k.riche, 7, 6)


def m_dague(k, n, D):
    l4.epee(k.e, n, D, 1.0, .25, .017, k.acier, k.riche, k.cuir, .12, None)
    k.e.lueur(n).boule(D, .006, k.lx, 5)


def m_sabre(k, n, D):
    M, p, q = l4.epee(k.e, n, D, .9, .55, .024, k.acier, k.riche, k.cuir, .24, None, -.25)
    p.tube([q(-.09, .01), q(-.05, .055), q(.03, .05)], [.004, .009, .006], k.riche, 6, 8)


def m_lance(k, n, D):
    T = hampe(k, n, .02, 1.16, k.bois)
    d = k.e.dur(n)
    d.tube([T - V((0, .05, 0)), T + V((0, .02, 0))], [.018, .024], k.riche, 8, 1)
    d.lame([(0, 0), (.05, .07), (.028, .17), (0, .31), (-.028, .17), (-.05, .07)], .015, k.acier, Matrix.Translation(T))
    k.e.lueur(n).tube([T + V((0, .05, .012)), T + V((0, .14, .013)), T + V((0, .24, .005))], [.006, .008, .001], k.lx, 5, 5)
    d.nappe([[T + V((.012 + .15 * w, -.03 - .12 * u * (1 - .6 * w), .02 * S(w * 5))) for w in (0, .33, .66, 1)] for u in (0, 1)], k.t2, .005)


def m_hallebarde(k, n, D):
    T = hampe(k, n, .02, 1.12, k.bois)
    d = k.e.dur(n)
    d.tube([T - V((0, .08, 0)), T + V((0, .04, 0))], .021, k.riche, 8, 1)
    d.lame([(0, .04), (.02, .12), (0, .3), (-.02, .12)], .012, k.acier, Matrix.Translation(T))
    fer = [(.0, -.06), (.06, -.05), (.14, -.13), (.18, -.03), (.175, .06), (.14, .13), (.06, .05), (0, .06)]
    d.lame(fer, .016, k.acier, Matrix.Translation(T))
    d.lame([(0, .035), (-.12, .0), (0, -.035)], .013, k.acier, Matrix.Translation(T))
    k.e.lueur(n).tube([T + V((.05, -.02, .016)), T + V((.1, .0, .017)), T + V((.15, .02, .009))], [.004, .007, .002], k.lx, 5, 6)


def m_marteau(k, n, D):
    u = V((0, .8, .6)).normalized()
    d = k.e.dur(n)
    d.tube([D - u * .22, D + u * .44], .0155, k.bois, 8, 2)
    T = D + u * .46
    M = M_(T, (.64, 0, 0))
    P = lambda x, y, z: M @ V((x, y, z))
    f = k.couleur("masse", mixc(0x9AA2AE, k.c2, .25), .55, bump=.35)
    d.tube([P(0, 0, -.12), P(0, 0, .12)], .062, f, 8, 2)
    for s in (-1, 1):
        d.tube([P(0, 0, s * .1), P(0, 0, s * .15)], [.07, .078], k.riche, 8, 1)
        k.e.lueur(n).tore(P(0, 0, s * .06), .064, .0055, k.lx, (.64 + PI / 2, 0, 0), 16, 4)
    d.cone(P(0, .05, 0), u * .09, .022, k.riche, 6)


def m_hache(k, n, D):
    u = V((0, .74, .67)).normalized()
    d = k.e.dur(n)
    d.tube([D - u * .22, D + u * .46], .0155, k.bois, 8, 2)
    T = D + u * .37
    M = M_(T, (.735, 0, 0)) @ Euler((0, -PI / 2, 0)).to_matrix().to_4x4()
    fer = [(0, -.05), (.06, -.05), (.14, -.16), (.19, -.05), (.195, .06), (.15, .15), (.06, .05), (0, .05)]
    for s in (-1, 1):
        d.lame([(s * x, y) for x, y in fer] if s > 0 else [(-x * .75, y * .75) for x, y in fer], .018, k.acier, M)
    d.cone(D + u * .46, u * .08, .017, k.riche, 6)
    k.e.lueur(n).boule(T, (.028, .02, .02), k.lx, 8)


def m_faux(k, n, D):
    T = hampe(k, n, .0, 1.3, k.bois, .014)
    q = [T + V(a) for a in ((.02, .0, 0), (-.14, .07, 0), (-.33, .05, 0), (-.48, -.08, 0), (-.55, -.22, 0))]
    w, g = [.035, .1, .1, .06, .004], []
    for i, a in enumerate(q):
        t = (q[min(4, i + 1)] - q[max(0, i - 1)]).normalized()
        nn = V((t.y, -t.x, 0)) * -1
        g.append([a - nn * w[i] * .2, a + nn * w[i] * .4, a + nn * w[i]])
    k.e.dur(n).nappe(g, k.acier, .013)
    k.e.lueur(n).tube([a[2] for a in g], [.003, .005, .005, .004, .001], k.lx, 5, 16)
    k.e.dur(n).tube([T - V((0, .07, 0)), T + V((0, .05, 0))], [.02, .025], k.riche, 8, 2)


def m_baton(k, n, D):
    T = hampe(k, n, .02, 1.1, k.bois)
    d = k.e.dur(n)
    for i in range(5):
        a = TAU * i / 5
        c, s = C(a), S(a)
        d.tube([T - V((0, .02, 0)), T + V((c * .06, .04, s * .06)), T + V((c * .066, .12, s * .066)), T + V((c * .02, .19, s * .02))], [.012, .011, .008, .002], k.riche, 6, 10)
    o = k.e.os("coeur_baton", T + V((0, .09, 0)), n)
    k.e.bouge(o, "tour", 0, 0, 1.2)
    l4.cristal(k.e.lueur(o), T + V((0, .09, 0)), (0, 1, 0), .13, .034, k.lx)
    for i in range(3):
        d.tore((D.x, .5 + .18 * i, D.z + .003), .0165, .004, k.riche, (0, 0, 0), 10, 4)


def m_trident(k, n, D):
    T = hampe(k, n, .02, 1.08, k.riche if k.riche is k.or_ else k.bois)
    d = k.e.dur(n)
    d.tube([T - V((0, .04, 0)), T + V((0, .02, 0))], [.02, .027], k.riche, 8, 1)
    d.tube([T, T + V((0, .16, 0)), T + V((0, .29, 0))], [.014, .017, .001], k.acier, 6, 4)
    for s in (-1, 1):
        d.tube([T, T + V((s * .08, .03, 0)), T + V((s * .098, .13, 0)), T + V((s * .085, .24, 0))], [.013, .014, .015, .001], k.acier, 6, 10)
        d.cone(T + V((s * .095, .17, 0)), (s * .03, -.04, 0), .01, k.acier, 5)
    k.e.lueur(n).boule(T + V((0, .035, .014)), (.016, .02, .012), k.lx, 8)


def m_masse(k, n, D):
    u = V((0, .78, .63)).normalized()
    d = k.e.dur(n)
    d.tube([D - u * .14, D + u * .1, D + u * .34, D + u * .58], [.015, .019, .036, .046], k.couleur("kanabo", 0x3A3438, .5), 8, 4)
    b = u.cross(V((1, 0, 0)))
    for j in range(5):
        for i in range(8):
            a = TAU * (i + j * .5) / 8
            w = V((1, 0, 0)) * C(a) + b * S(a)
            r = .032 + .0035 * j
            d.cone(D + u * (.28 + .065 * j) + w * r, w * .03, .012, k.or_, 5)
    for t in (-.13, .58):
        d.tore(D + u * t, .03 if t > 0 else .016, .009, k.or_, (.68, 0, 0), 14, 5)


def m_fleau(k, n, D):
    u = V((0, .85, .52)).normalized()
    d = k.e.dur(n)
    d.tube([D - u * .14, D + u * .3], .0155, k.bois, 8, 2)
    o = k.e.os("fleau", D + u * .3, n)
    k.e.bouge(o, "x", 0, .25, 2)
    k.e.bouge(o, "z", 0, .2, 1.6)
    T, f = D + u * .3, k.e.dur(o)
    for i in range(6):
        f.tore(T + V((0, -.03 * i, .012 * i + .012)), .012, .0035, k.fer, (PI / 2 * (i % 2), 0, 0), 9, 4)
    B = T + V((0, -.24, .09))
    f.boule(B, .05, k.fer, 14)
    for i in range(14):
        a, h = i * 2.4, 1 - 2 * (i + .5) / 14
        w = V((C(a) * math.sqrt(1 - h * h), h, S(a) * math.sqrt(1 - h * h)))
        f.cone(B + w * .045, w * .045, .014, k.acier, 5)
    k.e.lueur(o).tore(B, .051, .004, k.lx, (.5, 0, .4), 18, 4)


def m_canne(k, n, D):
    d = k.e.dur(n)
    d.tube([(D.x, .05, D.z + .02), (D.x, .62, D.z + .01), (D.x, .8, D.z + .03)], [.009, .012, .013], k.riche if k.riche is k.or_ else k.bois, 8, 6)
    T = V((D.x, .8, D.z + .03))
    if k.k["t"] == "nemes":
        d.tube([T, T + V((0, .1, .0)), T + V((0, .17, .05)), T + V((0, .13, .1)), T + V((0, .09, .08))], [.013, .013, .012, .011, .007], k.or_, 7, 12)
    else:
        d.tour([(.012, -.02), (.026, .0), (.018, .02)], k.riche, 12, T)
        for i in range(4):
            a = TAU * i / 4
            d.tube([T, T + V((C(a) * .035, .035, S(a) * .035)), T + V((C(a) * .02, .085, S(a) * .02))], [.007, .006, .002], k.riche, 5, 5)
    k.e.lueur(n).boule(T + V((0, .05, 0)), .027, k.lx, 12)


def m_torche(k, n, D):
    d = k.e.dur(n)
    d.tube([(D.x, .3, D.z), (D.x, .8, D.z + .03)], [.013, .019], k.bois, 8, 3)
    T = V((D.x, .8, D.z + .03))
    d.tour([(.02, -.03), (.045, .02), (.055, .06), (.04, .05)], k.fer, 12, T)
    for i in range(6):
        d.cone(T + V((C(i * 1.047) * .05, .05, S(i * 1.047) * .05)), V((C(i * 1.047) * .012, .05, S(i * 1.047) * .012)), .009, k.fer, 4)
    l4.flammeches(k.e, n, T + V((0, .05, 0)), 1.35, k.lx, 7, .2, "torche")


def m_perche(k, n, D):
    d = k.e.dur(n)
    d.tube([(D.x, .0, D.z), (D.x, 1.35, D.z + .01)], .0145, k.bois, 9, 2)
    for y in (.06, 1.28):
        d.tube([(D.x, y - .05, D.z + .004), (D.x, y + .05, D.z + .006)], .0185, k.riche, 9, 1)
        k.e.lueur(n).tore((D.x, y, D.z + .005), .0195, .0035, k.lx, (0, 0, 0), 12, 4)
    for i in range(3):
        d.tore((D.x + .0, 1.18 - .0 * i, D.z + .03), .035 + .0 * i, .005, k.riche, (.5 * (i - 1), 0, .9), 14, 4)


def m_balai(k, n, D):
    T = hampe(k, n, .28, 1.25, k.bois)
    d, p = k.e.dur(n), k.couleur("paille", 0xC8A050, .5, "wave", 30)
    B = V((D.x, .28, D.z - .015))
    d.tube([B + V((0, .03, 0)), B - V((0, .03, 0))], .026, k.cuir, 9, 1)
    for i in range(22):
        a, r = i * 2.4, .028 * math.sqrt(i / 22)
        d.cone(B + V((C(a) * r, 0, S(a) * r)), (C(a) * r * 2.3, -.25 + .02 * (i % 3), S(a) * r * 2.3), .013, p, 5)
    k.e.lueur(n).boule(T, .017, k.lx, 8)


def g_bouclier(k, n, D):
    b = k.e.dur("bras_g2")
    Cc = V((-.262, .57, .06))
    M = M_(Cc, (0, -PI / 2 + .35, 0))
    fond = k.couleur("ecu", k.c1, .6)
    if k.k["t"] in ("cornes", "cimier"):                             # rond
        b.tube([M @ V((0, 0, -.008)), M @ V((0, 0, .014))], .175, fond, 24, 1)
        b.tore(M @ V((0, 0, .012)), .175, .014, k.riche, (PI / 2, 0, PI / 2 - .35), 28, 6)
        b.boule(M @ V((0, 0, .018)), .045, k.riche, 12)
        for i in range(8):
            a = TAU * i / 8
            b.boule(M @ V((C(a) * .13, S(a) * .13, .018)), .011, k.riche, 7)
        k.e.lueur("bras_g2").tore(M @ V((0, 0, .022)), .075, .005, k.lx, (PI / 2, 0, PI / 2 - .35), 20, 4)
        return
    ecu = [(-.13, .15), (0, .175), (.13, .15), (.135, -.02), (.08, -.15), (0, -.215), (-.08, -.15), (-.135, -.02)]
    b.lame([(x * 1.1, y * 1.08) for x, y in ecu], .03, k.riche, M)
    b.lame(ecu, .042, fond, M)
    l = k.e.lueur("bras_g2")
    for a in range(4):
        u = V((C(a * PI / 2 + PI / 4 * 0), S(a * PI / 2), 0))
        l.tube([M @ (u * .02 + V((0, .02, .048))), M @ (u * .075 + V((0, .02, .04)))], [.011, .002], k.lx, 5, 3)
    b.boule(M @ V((0, .02, .046)), .022, k.riche, 10)


def g_livre(k, n, D):
    o = k.e.os("livre", D + V((.0, .15, .12)), n)
    k.e.bouge(o, "py", 0, .015, 1.6)
    k.e.bouge(o, "y", 0, .12, .8)
    O, d = k.e.os_[o][0], k.e.dur(o)
    cu, pg = k.couleur("reliure", k.c2, .5), k.e.mat("page", 0xF4ECD4, 0xC8B890)
    for s in (-1, 1):
        M = Matrix.Translation(O) @ Euler((-.9, 0, s * .22)).to_matrix().to_4x4()
        d.boite(M @ V((s * .062, 0, -.006)), (.125, .17, .008), cu, (-.9, 0, s * .22))
        d.boite(M @ V((s * .058, 0, .006)), (.11, .155, .016), pg, (-.9, 0, s * .22))
        for i in range(4):
            k.e.lueur(o).boite(M @ V((s * .058, .05 - .03 * i, .0155)), (.075 - .012 * (i % 2), .005, .002), k.lx, (-.9, 0, s * .22))
    k.e.lueur(o).boule(O + V((0, .085, .0)), .016, k.lx, 8)


def g_lanterne(k, n, D):
    o = k.e.os("lanterne", D, n)
    k.e.bouge(o, "z", 0, .12, 1.7)
    d, O = k.e.dur(o), V((D.x, D.y - .13, D.z + .01))
    d.tore(D + V((0, -.02, 0)), .026, .005, k.fer, (PI / 2, 0, 0), 14, 5)
    d.tour([(.0, .075), (.03, .065), (.066, .04), (.06, .034)], k.fer, 6, O)
    d.tour([(.055, -.06), (.062, -.066), (.062, -.08), (0, -.084)], k.fer, 6, O)
    for i in range(6):
        a = TAU * (i + .5) / 6
        d.tube([O + V((S(a) * .054, .04, C(a) * .054)), O + V((S(a) * .054, -.065, C(a) * .054))], .0055, k.fer, 4, 1)
    k.e.lueur(o).tour([(.0, .034), (.04, .03), (.044, -.055), (0, -.06)], k.e.glow(k.x, 2.2), 6, O)


def g_arc(k, n, D):
    d, x = k.e.dur(n), D.x
    P = [(x, .03, .06), (x, .15, .18), (x, .33, .19), (x, D.y, .13), (x, .6, .19), (x, .78, .18), (x, .9, .06)]
    d.tube(P, [.006, .013, .016, .018, .016, .013, .006], k.riche if k.k.get("au") else k.bois, 7, 26)
    k.e.lueur(n).tube([P[0], P[-1]], .003, k.lx, 4, 1)
    d.tube([(x, D.y - .04, .135), (x, D.y + .04, .135)], .021, k.cuir, 8, 1)
    for i in (1, 5):
        k.e.lueur(n).boule(P[i], .013, k.lx, 7)


def g_luth(k, n, D):
    d, H = k.e.dur(n), D + V((.07, .06, .1))
    u = V((-.55, .8, .05)).normalized()
    b = k.couleur("luth", 0xB8703A, .55, "wave", 12, bump=.4)
    rot = (0, 0, .6)
    d.boule(H, (.082, .11, .05), b, 18, rot)
    d.boule(H + V((0, 0, .03)), (.072, .1, .022), k.couleur("table", 0xE8C080, .75, "wave", 12), 18, rot)
    d.tube([H + u * .08, H + u * .34], [.016, .013], k.bois, 7, 1)
    d.tube([H + u * .34, H + u * .4 + V((0, 0, -.05))], [.018, .012], k.bois, 7, 1)
    d.boule(H + V((0, 0, .05)) + u * .03, (.022, .022, .006), k.noir, 12)
    w = u.cross(V((0, 0, 1)))
    for i in range(4):
        q = w * (i - 1.5) * .007 + V((0, 0, .056))
        k.e.lueur(n).tube([H - u * .06 + q, H + u * .34 + q * .6], .0016, k.lx, 4, 1)
        d.cone(H + u * (.35 + .012 * i) + V((0, 0, -.02)), w * (.03 if i % 2 else -.03), .005, k.or_, 5)


def g_sablier(k, n, D):
    o = k.e.os("sablier", D + V((0, .13, .1)), n)
    k.e.bouge(o, "py", 0, .018, 1.8)
    k.e.bouge(o, "z", 0, .25, .7)
    O, d = k.e.os_[o][0], k.e.dur(o)
    for s in (-1, 1):
        d.tour([(.001, 0), (.06, 0), (.064, s * .012), (.05, s * .022), (.001, s * .022)], k.or_, 18, O + V((0, s * .085, 0)))
    for i in range(3):
        a = TAU * i / 3
        d.tube([O + V((C(a) * .052, -.085, S(a) * .052)), O + V((C(a) * .046, 0, S(a) * .046)), O + V((C(a) * .052, .085, S(a) * .052))], .006, k.or_, 6, 6)
    k.e.lueur(o).tour([(.001, -.08), (.042, -.078), (.03, -.04), (.006, .0), (.02, .03), (.034, .05), (.001, .052)], k.lx, 16, O)


def g_dague(k, n, D):
    m_dague(k, n, D)


def g_eventail(k, n, D):
    d, H = k.e.dur(n), D + V((0, .0, .03))
    m = [k.couleur("eventail", c, .7) for c in (k.c2, k.c1)]
    for i in range(11):
        a = (i - 5) * .24
        u = V((S(a) * .8, C(a), .35 * 1)).normalized()
        w = V((C(a), -S(a), 0))
        d.nappe([[H + u * r + w * x * r * .125 + V((0, 0, .008 * (i % 2))) for x in (-1, 1)] for r in (.05, .14, .24)], m[i % 2], .004)
        d.tube([H, H + u * .25], .0035, k.or_, 4, 1)
        k.e.lueur(n).boule(H + u * .252, .007, k.lx, 6)


def g_fiole(k, n, D):
    d, H = k.e.dur(n), D + V((0, .06, .03))
    d.tour([(.018, .1), (.014, .06), (.02, .045)], k.e.mat("verre", 0xD0E4E0, 0x8AA8A4), 14, H)
    d.tube([H + V((0, .095, 0)), H + V((0, .12, 0))], .014, k.couleur("liege", 0xA87848, .6), 8, 1)
    k.e.lueur(n).boule(H, (.05, .048, .05), k.lx, 16)
    d.tore(H + V((0, .0, 0)), .051, .0045, k.or_, (0, 0, 0), 20, 4)
    for i in range(4):
        k.e.lueur(n).boule(H + V((.02 * S(i * 2), .14 + .035 * i, .02 * C(i * 2))), .009 - .0015 * i, k.lx, 7)


def g_bouquet(k, n, D):
    d, H = k.e.dur(n), D + V((0, .09, .05))
    d.tube([D + V((0, -.06, .02)), D + V((0, .04, .035))], [.016, .03], k.couleur("feuille", 0x4A8A3A, .5), 8, 2)
    d.tour([(.02, -.05), (.05, .01), (.085, .045)], k.e.mat("papier", 0xF6F0F4, 0xC8B8C8), 18, D + V((0, .05, .045)), plis=.12)
    for i in range(9):
        a, r = i * 2.4, .055 * math.sqrt(i / 9)
        w = V((C(a) * r * 9, 1, S(a) * r * 9 + .3))
        fleur(k, d, H + V((C(a) * r, .035 - r * .3, S(a) * r)), w, .03, (k.x, 0xFFF4F4, k.c2)[i % 3])


def g_balance(k, n, D):
    d, T = k.e.dur(n), D + V((0, .17, .05))
    d.tube([D + V((0, -.02, .02)), T], .009, k.or_, 7, 1)
    o = k.e.os("fleau_b", T, n)
    k.e.bouge(o, "z", 0, .15, 1.1)
    f = k.e.dur(o)
    f.tube([T + V((-.12, .0, 0)), T + V((0, .018, 0)), T + V((.12, .0, 0))], [.006, .01, .006], k.or_, 6, 6)
    for s in (-1, 1):
        p = T + V((s * .12, -.13, 0))
        for i in range(3):
            a = TAU * i / 3
            f.tube([T + V((s * .12, 0, 0)), p + V((C(a) * .045, .01, S(a) * .045))], .0022, k.or_, 4, 1)
        f.boule(p + V((0, .012, 0)), (.05, -.022, .05), k.or_, 14, (0, 0, 0), True)
        k.e.lueur(o).boule(p + V((0, .018, 0)), .022 if s < 0 else .014, k.lx, 9)
    k.e.lueur(n).boule(T + V((0, .03, 0)), .013, k.lx, 7)


def g_crane(k, n, D):
    o = k.e.os("crane_f", D + V((0, .12, .07)), n)
    k.e.bouge(o, "py", 0, .015, 1.7)
    k.e.bouge(o, "y", 0, .3, .9)
    l4.crane(k.e, o, k.e.os_[o][0], 1.25, k.os, k.noir, k.lx)
    for i in range(5):
        a = TAU * i / 5
        k.e.lueur(o).tube([k.e.os_[o][0] + V((C(a) * .045, .04, S(a) * .045)), k.e.os_[o][0] + V((C(a) * .03, .1 + .02 * (i % 2), S(a) * .03))], [.013, .001], k.lx, 5, 3)


def g_trompette(k, n, D):
    d, H = k.e.dur(n), D + V((.0, .02, .03))
    u = V((.12, .62, .75)).normalized()
    d.tube([H - u * .1, H + u * .3], .0095, k.or_, 8, 1)
    d.tube([H + u * .28, H + u * .38, H + u * .45, H + u * .49], [.011, .02, .045, .078], k.or_, 18, 8, bout=False)
    d.tube([H - u * .12, H - u * .09], [.017, .01], k.or_, 9, 1)
    for i in range(3):
        d.tore(H + u * (.04 + .1 * i), .014, .005, k.or_, V((0, 1, 0)).rotation_difference(u).to_euler(), 10, 4)
    d.nappe([[H + u * (.05 + .2 * w) + V((0, -.16 * t, .0)) + V((.01 * S(w * 6), 0, 0)) for w in (0, .33, .66, 1)] for t in (0, .5, 1)], k.t2, .006)
    k.e.lueur(n).boule(H + u * .45, .03, k.lx, 10)


def g_orbe(k, n, D):
    o = k.e.os("orbe", D + V((0, .13, .1)), n)
    k.e.bouge(o, "py", 0, .02, 2)
    O = k.e.os_[o][0]
    c = k.x if k.L["key"] != "nephilim_givrefeu" else 0x70D8FF
    k.e.lueur(o).boule(O, .058, k.e.glow(c, 2), 14)
    a = k.e.os("anneau", O, o)
    k.e.bouge(a, "tour", 0, 0, 1.2)
    k.e.dur(a).tore(O, .095, .006, k.riche, (.5, 0, .3), 28, 6)
    k.e.dur(a).tore(O, .08, .005, k.riche, (1.4, 0, .9), 28, 6)


# ── Parures ─────────────────────────────────────────────────────────────────
def orbite(k, nb, y, r, v, faire, amp=.03, nom="tour"):
    """Pièces tournant autour du corps : faire(os, position, i)."""
    for i in range(nb):
        o = k.e.os(f"{nom}{i}", V((0, y, 0)), "racine")
        k.e.bouge(o, "tour", i * TAU / nb, 0, v)
        k.e.bouge(o, "py", 0, amp, 1.5, i * 1.9)
        faire(o, V((r, y + .09 * S(i * 2.3), 0)), i)


def d_fourrure(k):
    m = [k.couleur("fourrure", c, .55, "wave", 30, bump=.6) for c in (0x8A7A68, 0x6A5A4A)]
    d = k.e.dur("buste")
    for i in range(54):
        j, q = i // 18, i % 18
        a = TAU * (q + j * .33) / 18
        r, y = .105 + .035 * j, .875 - .03 * j
        d.cone((S(a) * r * 1.15, y, C(a) * r * .85), (S(a) * .07, -.05 + .015 * (q % 2), C(a) * .06), .03, m[i % 2], 5, (0, .015, 0), plat=(1, .6))


def d_carquois(k):
    q, a, z = k.e.dur("buste"), V((.07, .93, -.165)), V((-.07, .62, -.15))
    q.tube([z, a], [.036, .046], k.cuir, 10, 2)
    q.tore(a, .046, .007, k.riche, (-.1, 0, -.45), 12, 5)
    u = (a - z).normalized()
    for i in range(6):
        o = a + V((C(i) * .022, 0, S(i) * .022))
        q.tube([o, o + u * .1], .004, k.bois, 4, 1)
        for s in (0, PI / 2):
            q.lame([(-.014, .0), (.014, .0), (.014, .05), (-.014, .05)], .001, k.couleur("empenne", (0xF0ECE0, k.c2)[i % 2], .8), Matrix.Translation(o + u * .05) @ Euler((-.05, s, -.42)).to_matrix().to_4x4())
    q.tube([(.13, .86, .06), (0, .73, .13), (-.12, .58, .1)], .011, k.cuir, 5, 10, (1, .6))


def d_plumes(k):
    m = [k.couleur("plumage", c, .5, "wave", 26, bump=.5) for c in ((0x1C1A26, 0x34304A) if k.L["key"] != "human_chamane" else (0xF0E8D8, k.c2))]
    for i in range(44):
        s, j, q = -1 if i % 2 else 1, (i // 2) % 11, i // 22
        t = j / 10
        o = V((s * (.07 + .13 * S(t * PI * .55)), .875 - .035 * q - .02 * t, .09 - .2 * t))
        k.e.dur("buste").cone(o, (s * (.1 - .03 * q), -.11 - .05 * q + .02 * t, .02 - .08 * t), .028, m[(j + q) % 2], 5, (s * .02, .03, 0), plat=(1, .4))


def d_pics(k):
    for s in (-1, 1):
        d = k.e.dur("bras_" + ("g" if s < 0 else "d"))
        d.boule((s * .175, .84, 0), (.08, .06, .085), k.fer, 12, (0, 0, -s * .4), True)
        for i in range(5):
            a = (i - 2) * .55
            d.cone((s * .185, .875, S(a) * .055), (s * (.09 - .015 * abs(i - 2)), .12 - .02 * abs(i - 2), S(a) * .07), .02, k.acier if not k.sp else k.os, 6, (s * .02, 0, 0))
        k.e.lueur("bras_" + ("g" if s < 0 else "d")).tore((s * .18, .85, 0), .075, .005, k.lx, (0, 0, -s * .4), 20, 4)


def d_chaines(k):
    d = k.e.dur("buste")
    for b in (-1, 1):
        P = spline([(b * .12, .86, .05), (b * .05, .76, .12), (-b * .05, .66, .115), (-b * .12, .55, .07)], 15)
        for i, p in enumerate(P):
            d.tore(V(p) + V((0, 0, .012)), .016, .0045, k.fer, (PI / 2 * (i % 2) + .5, i * .4, .7 * b), 9, 4)
    for s in (-1, 1):
        n = "bras_" + ("g" if s < 0 else "d") + "3"
        o = k.e.os_[n][0]
        k.e.dur("bras_" + ("g" if s < 0 else "d") + "2").tore(o + V((0, .02, -.005)), .045, .01, k.fer, (.35, 0, s * .15), 16, 6)
        for i in range(5):
            k.e.dur(n).tore(o + V((s * .03, -.03 - .027 * i, -.02)), .013, .004, k.fer, (PI / 2 * (i % 2), 0, 0), 9, 4)
    k.e.dur("buste").boite((0, .71, .14), (.05, .05, .02), k.or_)
    k.e.lueur("buste").boule((0, .705, .151), (.008, .012, .004), k.lx, 7)


def d_pattes(k):
    m = k.couleur("chitine", 0x2A2034, .45)
    for s in (-1, 1):
        for i in range(4):
            o = V((s * .05, .8 - .045 * i, -.08))
            n = k.e.os(f"patte_{i}{'g' if s < 0 else 'd'}", o, "buste")
            k.e.bouge(n, "z", 0, .07, 1.4, i + s)
            k.e.bouge(n, "y", 0, .07, 1.1, i * 2 + s)
            a = .5 - .5 * i
            q = [o, o + V((s * .2, .16 + .1 * a, -.1)), o + V((s * .38, .1 + .25 * a, -.02)), o + V((s * .48, -.12 + .3 * a, .1))]
            for u, v, r in zip(q, q[1:], (.018, .015, .011)):
                k.e.dur(n).tube([u, lerp(u, v, .5), v], [r * .8, r * 1.15, r * .6], m, 7, 4)
            k.e.lueur(n).boule(q[1], .012, k.lx, 7)
            k.e.lueur(n).boule(q[2], .009, k.lx, 7)


def o_petales(k):
    cs = (k.x, 0xFFE0E8, k.c2)
    orbite(k, 12, .75, .36, .45, lambda o, p, i: k.e.dur(o).lame([(0, .032), (.02, .008), (.012, -.02), (0, -.026), (-.012, -.02), (-.02, .008)], .006, k.couleur("petale", cs[i % 3], .7), M_(p + V((.05 * C(i * 3), .3 * S(i * 1.7), 0)), (i * 1.3, i, i * .7))), .06)


def o_feuilles(k):
    cs = (0xD8701A, 0xE8A82A, 0x9A3A1A) if k.sp or k.L["key"] in ("demon_citrouille", "angel_moissons", "human_lotus") else (0x6AA03A, 0xA8D05A, 0x3A7A3A)
    orbite(k, 11, .7, .38, .4, lambda o, p, i: k.e.dur(o).lame([(0, .05), (.02, .018), (.012, -.018), (0, -.032), (-.012, -.018), (-.02, .018)], .006, k.couleur("feuille_o", cs[i % 3], .6), M_(p + V((0, .32 * S(i * 1.7), 0)), (i * 1.3, i, i * .7))), .06)


def o_papillons(k):
    for i in range(6):
        y = .55 + .13 * (i % 4)
        o = k.e.os(f"papillon{i}", V((0, y, 0)), "racine")
        k.e.bouge(o, "tour", i * TAU / 6, 0, .5)
        k.e.bouge(o, "py", 0, .06, 1.6, i * 2)
        p = V((.33 + .05 * (i % 2), y, 0))
        k.e.dur(o).tube([p - V((0, 0, .022)), p + V((0, 0, .022))], [.003, .005], k.noir, 5, 2)
        for s in (-1, 1):
            a = k.e.os(f"aile_p{i}{'g' if s < 0 else 'd'}", p, o)
            k.e.bouge(a, "z", s * .5, s * .6, 9, i)
            k.e.lueur(a).nappe([[p + V((s * u * w, .001, z)) for u in (0, .5, 1)] for z, w in ((.04, .03), (.02, .055), (.0, .035), (-.02, .045), (-.035, .02))], k.e.glow(k.x if i % 2 else mixc(k.x, 0xFFFFFF, .45), 1.1), .003)


def o_cristaux(k):
    cr = k.e.mat("cristal", mixc(k.x, 0xFFFFFF, .35), mixc(k.x, k.c1, .35), "noise", 9, bump=.3)
    orbite(k, 7, .75, .38, .5, lambda o, p, i: l4.cristal(k.e.lueur(o) if i % 2 else k.e.dur(o), p, (.2 * S(i), 1, .2 * C(i)), .13 - .02 * (i % 3), .022, k.lx if i % 2 else cr))


def o_flocons(k):
    def f(o, p, i):
        r = .034 + .01 * (i % 3)
        for j in range(3):
            a = j * PI / 3
            u = V((0, S(a), C(a))) * r
            k.e.lueur(o).tube([p - u, p + u], .0035, k.e.glow(mixc(k.x if k.L["key"] != "nephilim_givrefeu" else 0x70D8FF, 0xFFFFFF, .5), 1.4), 4, 1)
            for s in (-1, 1):
                for q in (-1, 1):
                    b = p + u * s * .6
                    k.e.lueur(o).tube([b, b + V((0, S(a + q * .8), C(a + q * .8))) * s * r * .35], .0025, k.e.glow(mixc(k.x if k.L["key"] != "nephilim_givrefeu" else 0x70D8FF, 0xFFFFFF, .5), 1.4), 4, 1)
    orbite(k, 9, .75, .37, .4, lambda o, p, i: f(o, p + V((0, .28 * S(i * 1.7), 0)), i), .05)


def o_notes(k):
    def f(o, p, i):
        l = k.e.lueur(o)
        l.boule(p, (.014, .014, .019), k.lx, 9, (.4, 0, 0))
        l.tube([p + V((0, .004, .016)), p + V((0, .085, .016))], .0035, k.lx, 5, 1)
        if i % 2:
            l.tube([p + V((0, .085, .016)), p + V((0, .06, .04)), p + V((0, .035, .04))], [.005, .006, .001], k.lx, 5, 4)
        else:
            l.boule(p + V((0, .012, .06)), (.013, .013, .018), k.lx, 9, (.4, 0, 0))
            l.tube([p + V((0, .016, .076)), p + V((0, .095, .076))], .0035, k.lx, 5, 1)
            l.tube([p + V((0, .085, .016)), p + V((0, .095, .076))], .006, k.lx, 5, 1)
    orbite(k, 6, .82, .36, .5, f, .05)


def o_engrenages(k):
    def f(o, p, i):
        r, m = .045 + .012 * (i % 3), (k.or_, k.fer, k.couleur("cuivre", 0xB8703A, .55))[i % 3]
        d = k.e.dur(o)
        d.tore(p, r, .009, m, (0, 0, PI / 2), 20, 6)
        d.tore(p, r * .3, .007, m, (0, 0, PI / 2), 10, 5)
        for j in range(10):
            a = TAU * j / 10
            u = V((0, S(a), C(a)))
            d.boite(p + u * (r + .012), (.014, .016, .016), m, (-a, 0, 0))
            if j % 2 == 0:
                d.tube([p + u * r * .3, p + u * r], .0045, m, 5, 1)
    orbite(k, 6, .78, .37, .45, f)


def o_ames(k):
    def f(o, p, i):
        l = k.e.lueur(o)
        l.boule(p, .028, k.lx, 10)
        l.tube([p, p + V((.0, .015, -.06)), p + V((-.02, .0, -.13))], [.026, .016, .001], k.lx, 7, 7)
        for s in (-1, 1):
            k.e.dur(o).boule(p + V((.022, .005, .008 + s * .01)), .006, k.noir, 6)
    orbite(k, 6, .8, .36, .7, f, .05)


def o_cartes(k):
    def f(o, p, i):
        r = (.3 * S(i), i * .7, .3)
        pg = k.L["body"] == "angel" or "biblio" in k.L["key"]
        k.e.dur(o).boite(p, (.006, .1, .068), k.e.mat("carte", 0xF6F2E8, 0xD8C8A8), r)
        M = Matrix.Translation(p) @ Euler(r).to_matrix().to_4x4()
        if pg:
            for j in range(4):
                k.e.dur(o).boite(M @ V((.004, .03 - .02 * j, 0)), (.002, .004, .045), k.noir, r)
        else:
            m = k.couleur("atout", 0xC01A30 if i % 2 else 0x1A1A20, .8)
            k.e.dur(o).lame([(0, .024), (.015, 0), (0, -.024), (-.015, 0)], .005, m, M @ Euler((0, PI / 2, 0)).to_matrix().to_4x4())
    orbite(k, 8, .78, .37, .55, f, .04)


def o_bulles(k):
    def f(o, p, i):
        r = .018 + .009 * (i % 3)
        k.e.lueur(o).boule(p + V((0, .26 * S(i * 1.7), 0)), r, k.e.glow(mixc(k.x, 0xFFFFFF, .25), 1.1), 12)
        k.e.dur(o).tore(p + V((0, .26 * S(i * 1.7), 0)), r * 1.25, .002, k.e.mat("reflet", 0xF0FFFF, 0xC8E8F0), (.5, i, 0), 16, 4)
    orbite(k, 10, .72, .36, .45, f, .08)


def o_pieces(k):
    def f(o, p, i):
        d = k.e.dur(o)
        d.tube([p - V((.005, 0, 0)), p + V((.005, 0, 0))], .034, k.or_, 18, 1)
        d.tore(p, .032, .005, k.or_, (0, 0, PI / 2), 18, 5)
        k.e.lueur(o).boule(p, (.008, .014, .014), k.lx, 7)
    orbite(k, 9, .75, .37, .6, f, .05)


def o_eclairs(k):
    def f(o, p, i):
        q = [V((0, .12, .0)), V((.012, .05, .03)), V((-.008, .035, -.012)), V((.01, -.04, .022)), V((-.005, -.055, -.01)), V((0, -.13, .012))]
        for a, b, r in zip(q, q[1:], (.007, .01, .01, .008, .006)):
            k.e.lueur(o).tube([p + a, p + b], [r, r * .8], k.lx, 5, 1)
    orbite(k, 5, .8, .37, .9, f, .05)


def o_flammes(k):
    def f(o, p, i):
        l = k.e.lueur(o)
        l.boule(p, .024, k.lx, 9)
        for j in range(4):
            a = TAU * j / 4
            l.tube([p + V((C(a) * .012, .006, S(a) * .012)), p + V((C(a) * .02, .05, S(a) * .02)), p + V((0, .11 + .02 * (j % 2), 0))], [.016, .011, .001], k.lx if j % 2 else k.e.glow(mixc(k.x, 0xFFF0A0, .5), 1.7), 5, 6)
    orbite(k, 6, .72, .37, .7, f, .05)


PARURE = {n[2:]: f for n, f in list(globals().items()) if n[:2] in ("d_", "o_")}


def parure(e, L, R, G):
    kit = L.get("kit")
    if not kit:
        return
    k = K(e, L, R, G)
    globals()["t_" + kit["t"]](k, e.dur("tete"), k.R)
    if kit.get("m"):
        globals()["m_" + kit["m"]](k, "bras_d3", G[1])
        if kit["m"] in HAMPES:                                       # arme tenue droite : bras presque immobile
            e.marche = [[o, a, v * (.2 if o.startswith("bras_d") else 1), p, b] for o, a, v, p, b in e.marche]
            e.mouv = [[o, a, b, v * (.2 if o.startswith("bras_d") else 1), w, p] for o, a, b, v, w, p in e.mouv]
    if kit.get("g"):
        globals()["g_" + kit["g"]](k, "bras_g3", G[-1])
        if kit["g"] in LEVE:
            e.mouv += [["bras_g", "x", -.35, 0, 1, 0], ["bras_g2", "x", -.7, 0, 1, 0]]
    if kit.get("d"):
        PARURE[kit["d"]](k)


def barbe_longue(e, R, c):
    m = e.mat("barbe", c, lum(c, .65), "wave", 30, bump=.6)
    for q in range(24):
        a, j = (q % 8 - 3.5) / 3.5, q // 8
        e.dur("tete").cone(R.p(a * .072, -.05 - .014 * j, .088 - abs(a) * .05 + .004 * j), R.d(-a * .035, -.2 + .1 * abs(a) - .02 * j, .03), .024, m, 5, R.d(0, 0, .03), plat=(1, .65))
    for s in (-1, 1):
        e.dur("tete").tube([R.p(s * .008, -.035, .11), R.p(s * .05, -.05, .108), R.p(s * .075, -.1, .095)], [.009, .011, .001], m, 6, 8)
