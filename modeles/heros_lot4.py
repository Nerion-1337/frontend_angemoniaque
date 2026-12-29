"""Lot 4 des héros (2026-12-29) : coiffes, parures et armes de quinze apparences, trois par race. Appelé par heros.py ; mêmes repères
(R = tête : x côté, y dessus, z devant ; G[1] = main droite, G[-1] = main gauche)."""
import math

from mathutils import Euler, Matrix
from vivant import PI, TAU, V, chair_mat, lerp, lum, mixc, spline

HAMPES = {"seve", "sceptre", "crane"}                                # armes tenues droites : bras presque immobile
COIFFES = {"human_ronin", "human_corsair", "nephilim_inquisitor"}   # casque ou chapeau : cheveux du dessous seulement
REGARD = {"peste": 0xB8FF50, "feux": 0x8AF0FF, "ancre": 0x50FFD0}


def peau(key):
    return chair_mat("lave", 1.5, None, 0xFF7A18) if key == "demon_magma" else None


def plumes(key):
    return {"angel_phoenix": {"p": {"fire": True}, "c": [0xE0401A, 0xFF9A2A, 0xFFD45A]}, "angel_justice": {"p": {}, "c": [0xF6F0E0, 0xFFFFFF, 0xE0B850]},
            "angel_lyre": {"p": {}, "c": [0xE4F8F4, 0xFFFFFF, 0x7AD0C4]}}.get(key)


def corne(e, key):
    c = {"demon_magma": (0x2A1A16, 0x120A08), "demon_nocturne": (0x5A3A7A, 0x20102E), "demon_bone": (0xE0D4B4, 0xA8946E), "nephilim_entropy": (0x3A6A70, 0x142A30)}.get(key)
    return c and e.mat("corne", *c)


def trace_cornes(key, R, s):
    if key == "demon_nocturne":                                      # hautes, en lyre
        return [R.p(s * .05, .1, .02), R.p(s * .11, .17, .0), R.p(s * .1, .29, -.03), R.p(s * .05, .39, -.02)]
    if key == "demon_bone":                                          # bélier
        return [R.p(s * .075, .08, .0), R.p(s * .17, .12, -.05), R.p(s * .215, .02, -.03), R.p(s * .165, -.06, .06)]
    if key == "demon_magma":                                         # courtes et massives, vers l'avant
        return [R.p(s * .07, .07, .0), R.p(s * .16, .08, .0), R.p(s * .19, .14, .08), R.p(s * .15, .19, .15)]
    return None


# ── Pièces ──────────────────────────────────────────────────────────────────
def chapeau(e, R, m, ruban, bord=.215, haut=.13, y=.075, r=.112, penche=0.0, boucle=None):
    """Chapeau à large bord (rond) avec ruban."""
    d, M = e.dur("tete"), R.p(0, y, -.012)
    d.tour([(r * .9, -.004), (bord * .98, .0), (bord, .007), (r * 1.05, .018), (r, .05), (r * .93, haut), (r * .8, haut + .014), (.001, haut + .008)], m, 28, M, (1, 1.05), (R.rot[0] + penche, 0, 0), plis=(.0, .0))
    d.tour([(r * 1.07, .017), (r * 1.045, .05)], ruban, 26, M, (1, 1.05), (R.rot[0] + penche, 0, 0))
    if boucle:
        d.boite(R.p(0, y + .036, r * 1.06), (.036, .034, .01), boucle, R.rot)


def tricorne(e, R, m, galon, plume=None):
    """Tricorne : bord relevé en trois pans, pointe vers l'avant."""
    d, n = e.dur("tete"), 36
    d.boule(R.p(0, .062, -.014), (.112, .085, .118), m, 18, (R.rot[0] - .1, 0, 0), True)
    g, bord = [], []
    for t in (0, .35, .7, 1):
        l = []
        for j in range(n + 1):
            a = TAU * j / n
            pointe = .5 + .5 * math.cos(3 * a)                       # 1 aux trois pointes (devant et arrière-côtés)
            ray = .108 + t * lerp(.022, .125, pointe ** 1.4)
            l.append(R.p(math.sin(a) * ray, .062 + t * lerp(.105, .03, pointe) - .012 * (1 - t), -.012 + math.cos(a) * ray))
        g.append(l)
    d.nappe(g, m, .008)
    d.tube(g[-1], .0068, galon, 5, 60, bout=False)
    if plume is not None:
        P = [R.p(-.1, .1, .02), R.p(-.17, .2, -.03), R.p(-.17, .27, -.13), R.p(-.12, .24, -.21)]
        q = spline([tuple(p) for p in P], 14)
        for i in range(1, 15):
            for s in (-1, 1):
                d.cone(q[i], R.d(s * .035 - .01, .012, -.045), .009, plume, 4, plat=(1, .5))
        d.tube(P, [.004, .004, .003, .001], galon, 4, 12)


def epee(e, os_, G, incl, L, l, metal, garde, poignee, courbe=0.0, lueur=None, retrait=0.0):
    """Lame à deux arêtes le long d'une courbe ; `courbe` > 0 = sabre."""
    M = Matrix.Translation(G) @ Euler((incl, 0, 0)).to_matrix().to_4x4()
    d = e.lueur(os_) if lueur else e.dur(os_)
    n, g = 12, []
    for i in range(n + 1):
        t = i / n
        w = l * (1 if t < .82 else max(.03, (1 - t) / .18) ** .7) * (1 - retrait * t)
        z = courbe * t * t * L
        g.append([M @ V((k * .0 + ep, .045 + L * t, z + w * k)) for k, ep in ((-1, .0), (-.35, .006), (.35, .006), (1, .0))])
        g[-1] += [M @ V((-ep, .045 + L * t, z + w * k)) for k, ep in ((.35, .006), (-.35, .006), (-1, .0))]
    v = [p for r in g for p in r]
    m = len(g[0])
    d.add(v, [(i * m + j, i * m + j + 1, (i + 1) * m + j + 1, (i + 1) * m + j) for i in range(n) for j in range(m - 1)] + [tuple(range(m - 1)), tuple(n * m + j for j in range(m - 1))[::-1]], lueur or metal)
    q = lambda y, z=0.0, x=0.0: M @ V((x, y, z))
    p = e.dur(os_)
    p.tube([q(-.1), q(.035)], .0125, poignee, 7, 2)
    for i in range(4):
        p.tore(q(-.08 + .028 * i), .0125, .0028, garde, (incl, 0, 0), 8, 4)
    p.boule(q(-.108), .017, garde, 8)
    return M, p, q


def crane(e, os_, C, k, m, noir, oeil=None, cornes=None):
    """Petit crâne posé en C, tourné vers l'avant."""
    d = e.dur(os_)
    C = V(C)
    d.boule(C + V((0, .01, -.006)) * k, (.05 * k, .05 * k, .056 * k), m, 14)
    d.boule(C + V((0, -.032, .022)) * k, (.031 * k, .024 * k, .026 * k), m, 10)
    for s in (-1, 1):
        d.boule(C + V((s * .0195, .004, .041)) * k, (.0135 * k, .0135 * k, .012 * k), noir, 8)
        if oeil:
            e.lueur(os_).boule(C + V((s * .0195, .004, .049)) * k, .0068 * k, oeil, 6)
        if cornes:
            d.tube([C + V((s * .035, .035, 0)) * k, C + V((s * .08, .055, 0)) * k, C + V((s * .085, .105, .01)) * k], [.013 * k, .01 * k, .001], cornes, 6, 8)
    d.cone(C + V((0, -.02, .05)) * k, V((0, .016, 0)) * k, .007 * k, noir, 3)
    for i in range(4):
        d.boite(C + V(((i - 1.5) * .011, -.05, .038)) * k, (.009 * k, .014 * k, .007 * k), m)


def flammeches(e, os_, C, k, m, n=6, h=.16, nom="feu", leve=0.0):
    """Feu follet : langues autour d'un cœur, qui danse sur son propre os ; `leve` = angle du bras levé, compensé (la flamme reste droite)."""
    o = e.os(nom, C, os_)
    if leve:
        e.bouge(o, "x", leve, .08, 2.7)
    e.bouge(o, "y", 0, .35, 2.3)
    e.bouge(o, "z", 0, .12, 3.1)
    l = e.lueur(o)
    l.boule(V(C) + V((0, .02, 0)) * k, (.034 * k, .036 * k, .034 * k), m, 10)
    for i in range(n):
        a = TAU * i / n
        c, s = math.cos(a), math.sin(a)
        H = h * k * (1 if i % 2 == 0 else .7)
        l.tube([V(C) + V((c * .022, .015, s * .022)) * k, V(C) + V((c * .036 * k, H * .45, s * .036 * k)), V(C) + V((c * .008 * k, H, s * .008 * k))], [.017 * k, .013 * k, .0008], m, 6, 7)


def cristal(d, C, axe, L, r, m):
    """Cristal hexagonal à deux pointes."""
    C, u = V(C), V(axe).normalized()
    d.tube([C - u * L * .5, C - u * L * .22, C + u * L * .2, C + u * L * .5], [.001, r, r * .92, .001], m, 6, 3)


# ── Parures ─────────────────────────────────────────────────────────────────
def parure(e, L, R, G):
    f = globals().get("p_" + L["key"])
    if f:
        f(e, L, R, G, {"or": e.mat("or", 0xE6BC52, 0xB88A2C), "acier": e.mat("acier", 0xC4CAD4, 0x868E9A, bump=.25), "cuir": e.mat("cuir", 0x6A4426, 0x3E2614),
                       "bois": e.mat("bois", 0x6A4628, 0x3E2614, "wave", 14, bump=.5), "os": e.mat("os", 0xDCCFB2, 0xA8946E), "noir": e.mat("noir", 0x0E0A0A, 0x060404),
                       "c2": e.mat("etoffe2", L["cloth2"], lum(L["cloth2"], .6), "noise", 12, bump=.35)})


def p_human_ronin(e, L, R, G, m):
    laque, lacet = e.mat("plate", 0x9A1C26, 0x4A0C12), e.mat("etoffe_nuit", 0x1C1418, 0x0C080A)
    d = e.dur("tete")
    d.boule(R.p(0, .05, -.014), (.122, .108, .126), laque, 20, (R.rot[0] - .16, 0, 0), True)
    for i in range(9):                                               # côtes du casque
        a = PI * (i / 8) - PI / 2
        d.tube([R.p(math.sin(a) * .124 * math.cos(t), .05 + .11 * math.sin(t), -.014 + math.cos(a) * .0 - .02 * math.sin(t)) for t in (.05, .5, 1.0, 1.5)], .0035, m["or"], 4, 8)
    for i in range(4):                                               # couvre-nuque en lames
        r = .125 + .026 * i
        d.tour([(r, .058 - .03 * i), (r + .03, .026 - .03 * i)], laque if i % 2 == 0 else lacet, 24, R.p(0, 0, -.014), (1, 1), (R.rot[0], 0, 0), arc=(.95, TAU - .95))
    d.nappe([[R.p(x, .055 + .012 * w, .1 + .055 * w - 6 * x * x * (.5 + w * .4)) for x in [k / 40 for k in range(-4, 5)]] for w in (0, .5, 1)], laque, .007)   # visière
    c = [R.p(math.sin(a) * .15, .245 - .115 * math.cos(a) , .118 + .0 * a) for a in [math.radians(-118 + 236 * j / 16) for j in range(17)]]
    d.tube(c, [.002] + [.006 + .012 * math.sin(PI * j / 16) for j in range(1, 16)] + [.002], m["or"], 6, 32, (1, .45))            # croissant
    d.boule(R.p(0, .105, .118), .02, m["or"], 10)
    M, p, q = epee(e, "bras_d3", G[1], .95, .62, .015, m["acier"], m["or"], lacet, .1)
    p.boule(q(.04), (.034, .006, .034), m["or"], 14, (.95, 0, 0))
    f = e.dur("bassin")                                              # fourreau à la hanche
    f.tube([(-.13, .5, .1), (-.16, .42, -.12), (-.175, .37, -.34)], [.017, .016, .012], lacet, 8, 8)
    f.tore((-.137, .485, .05), .02, .005, m["or"], (PI / 2 - .3, 0, 0), 10, 4)


def p_human_corsair(e, L, R, G, m):
    tricorne(e, R, e.mat("feutre", 0x26222A, 0x141016), m["or"], e.mat("plume_r", 0xD8283A, 0x7A0E1A))
    d = e.dur("tete")
    d.boule(R.p(.037, .02, .094), (.024, .019, .008), m["noir"], 10, R.rot)          # bandeau sur l'œil
    d.tube([R.p(-.095, .06, .05), R.p(-.02, .045, .103), R.p(.037, .03, .103), R.p(.1, -.01, .04)], .0045, m["noir"], 5, 12, (1, .5))
    b = e.dur("buste")
    for s in (-1, 1):                                                # revers et boutons dorés
        b.nappe([[(s * lerp(.03, .085, u), lerp(.84, .57, t), .108 + .02 * math.sin(PI * t) - .03 * u) for u in (0, .5, 1)] for t in (0, .33, .66, 1)], e.mat("etoffe1b", 0x7A1C22, 0x3E0C10), .008)
        for i in range(4):
            b.boule((s * .06, .8 - .07 * i, .125 + .01 * math.sin(PI * i / 3)), .0095, m["or"], 8)
    M, p, q = epee(e, "bras_d3", G[1], 1.0, .5, .021, m["acier"], m["or"], m["cuir"], .22)
    p.tube([q(-.09, .01), q(-.05, .06), q(.02, .062), q(.045, .01)], [.004, .01, .012, .006], m["or"], 6, 10)              # coquille
    c = e.dur("bassin")                                              # pistolet à la ceinture
    c.tube([(-.07, .5, .118), (-.1, .43, .112)], .013, m["bois"], 7, 2)
    c.tube([(-.075, .51, .13), (-.02, .535, .135)], .0095, m["acier"], 8, 2)
    c.nappe([[(x * (1 - .3 * w) + .09, .485 - .2 * w, .1 + .03 * w - .1 * abs(x)) for x in (-.04, 0, .04)] for w in (0, .5, 1)], m["c2"], .007)


def p_human_druid(e, L, R, G, m):
    bois, feuille = e.mat("ramure", 0x9A7A4E, 0x5A4026, "wave", 18, bump=.5), e.mat("feuille", 0x6AA03A, 0x2E5A1C)
    d = e.dur("tete")
    for s in (-1, 1):                                                # ramure de cerf
        P = [R.p(s * .06, .125, .0), R.p(s * .13, .22, -.03), R.p(s * .19, .31, .0), R.p(s * .17, .43, .02)]
        d.tube(P, [.017, .014, .011, .002], bois, 7, 14)
        for (i, q) in ((4, (s * .02, .09, .07)), (8, (s * .1, .06, .03)), (11, (-s * .05, .08, .0))):
            o = V(spline([tuple(p) for p in P], 14)[i])
            d.cone(o, R.d(*q), .0095, bois, 6, R.d(0, .015, 0))
    for i in range(11):                                              # couronne de feuilles
        a = -1.7 + 3.4 * i / 10
        o = R.p(math.sin(a) * .128, .098 + .02 * math.cos(a), math.cos(a) * .115 - .005)
        d.lame([(0, .05), (.017, .02), (.012, -.012), (0, -.02), (-.012, -.012), (-.017, .02)], .006, feuille, Matrix.Translation(o) @ Euler((-.5, a, (-1) ** i * .5)).to_matrix().to_4x4())
    D, h = G[1], e.dur("bras_d3")
    h.tube([(D.x + .005, .02, D.z), (D.x - .008, .35, D.z - .008), (D.x + .006, .65, D.z), (D.x - .006, .95, D.z + .01), (D.x + .01, 1.12, D.z + .02)], [.014, .017, .016, .019, .02], bois, 8, 18)
    T = V((D.x + .01, 1.12, D.z + .02))
    for i in range(5):                                               # racines enserrant la sève lumineuse
        a = TAU * i / 5
        c, s = math.cos(a), math.sin(a)
        h.tube([T - V((0, .02, 0)), T + V((c * .062, .04, s * .062)), T + V((c * .07, .12, s * .07)), T + V((c * .022, .2 + .02 * (i % 2), s * .022))], [.013, .012, .009, .002], bois, 6, 10)
    e.lueur("bras_d3").boule(T + V((0, .09, 0)), (.04, .052, .04), e.glow(0x8AFF5A, 2.0), 12)
    for i in range(5):
        a = i * 1.9
        o = V((D.x, .55 + .12 * i, D.z + .004)) + V((math.cos(a) * .018, 0, math.sin(a) * .018))
        h.lame([(0, .05), (.017, .02), (0, -.01), (-.017, .02)], .005, feuille, Matrix.Translation(o) @ Euler((.4, a, 1.0)).to_matrix().to_4x4())


def p_angel_justice(e, L, R, G, m):
    d = e.dur("tete")
    d.nappe([[R.p(math.sin(a) * .108, y, -.006 + math.cos(a) * .113) for a in [PI * 2 * j / 24 for j in range(25)]] for y in (.044, .022, 0)], m["c2"], .007)   # bandeau
    for s in (-1, 1):
        d.nappe([[R.p(s * .02 + x + s * .05 * w, .02 - .2 * w, -.125 - .03 * math.sin(3 * w)) for x in (-.014, .014)] for w in (0, .33, .66, 1)], m["c2"], .006)
    D, h = G[1], e.dur("bras_d3")                                    # grand marteau levé
    u = V((0, .82, .57)).normalized()
    h.tube([D - u * .24, D + u * .5], .016, m["bois"], 8, 2)
    C, M = D + u * .5, None
    M = Matrix.Translation(C) @ Euler((.61, 0, 0)).to_matrix().to_4x4()
    pierre = e.mat("marbre", 0xF4F0E6, 0xC8BFA8, bump=.2)
    P = lambda x, y, z: M @ V((x, y, z))
    for s in (-1, 1):
        h.tube([P(0, 0, s * .0), P(0, 0, s * .085), P(0, 0, s * .13)], [.055, .058, .075], pierre, 8, 2)
        h.tube([P(0, 0, s * .125), P(0, 0, s * .15)], .078, m["or"], 8, 1)
        h.tore(P(0, 0, s * .045), .06, .007, m["or"], (.61 + PI / 2, 0, 0), 16, 5)
        e.lueur("bras_d3").lame([(0, .034), (.011, .011), (.034, 0), (.011, -.011), (0, -.034), (-.011, -.011), (-.034, 0), (-.011, .011)], .006, e.glow(0xFFE08A, 1.6), M @ Matrix.Translation((s * .058, 0, 0)) @ Euler((0, PI / 2, 0)).to_matrix().to_4x4())
    h.cone(P(0, .05, 0), u * .1, .022, m["or"], 6)
    b = e.dur("bassin")                                              # balance à la ceinture
    b.tube([(-.06, .43, .15), (.06, .43, .15)], .005, m["or"], 5, 1)
    b.tube([(0, .47, .13), (0, .4, .155)], .006, m["or"], 5, 1)
    for s in (-1, 1):
        for q in (-1, 1):
            b.tube([(s * .06, .43, .15), (s * .06 + q * .022, .365, .155)], .0022, m["or"], 4, 1)
        b.boule((s * .06, .368, .155), (.027, -.014, .027), m["or"], 12, (0, 0, 0), True)


def p_angel_phoenix(e, L, R, G, m):
    feu, d = e.glow(0xFFA030, 1.7), e.dur("tete")
    for i in range(7):                                               # diadème de flammes
        a = (i - 3) * .36
        o = R.p(math.sin(a) * .112, .085, math.cos(a) * .108 - .008)
        e.lueur("tete").cone(o, R.d(math.sin(a) * .03, .105 - .022 * abs(i - 3), .005), .015, feu, 6, R.d(.012 * (-1) ** i, 0, 0), plat=(1, .6))
    d.tore(R.p(0, .075, -.008), .114, .008, m["or"], (R.rot[0] - .1, 0, 0), 26, 6)
    M, p, q = epee(e, "bras_d3", G[1], .85, .55, .024, None, m["or"], m["cuir"], 0, e.glow(0xFF8A20, 1.8), .25)
    for s in (-1, 1):                                                # garde en ailes
        p.tube([q(.035), q(.05, s * .05), q(.1, s * .085)], [.012, .011, .002], m["or"], 6, 8)
    l = e.lueur("bras_d3")
    for i in range(8):                                               # langues de feu le long de la lame
        t = i / 8
        s = (-1) ** i
        l.cone(q(.1 + .45 * t, s * .017), (q(.17 + .45 * t, s * .06) - q(.1 + .45 * t, s * .017)), .012, e.glow(0xFFD060, 1.9), 5, (0, .012, 0))
    b = e.dur("buste")                                               # oiseau de feu sur la poitrine
    for s in (-1, 1):
        for i in range(4):
            b.cone((s * .012, .735 - .012 * i, .118), (s * (.085 - .012 * i), .06 - .035 * i, -.028), .011, m["or"], 5, (0, .012, .012), plat=(1, .5))
    b.cone((0, .7, .118), (0, -.09, .0), .015, m["or"], 5, plat=(1, .5))
    e.lueur("buste").boule((0, .745, .125), (.013, .019, .01), feu, 8)


def p_angel_lyre(e, L, R, G, m):
    d = e.dur("tete")
    for s in (-1, 1):                                                # laurier d'or
        for i in range(7):
            a = s * (.25 + .3 * i)
            o = R.p(math.sin(a) * .118, .078 + .005 * i, math.cos(a) * .112 - .01)
            for k in (-1, 1):
                d.lame([(0, .042), (.012, .018), (0, -.004), (-.012, .018)], .005, m["or"], Matrix.Translation(o) @ Euler((0, a, -s * (1.1 + .45 * k))).to_matrix().to_4x4())
    n = "bras_g3"
    b, H = e.dur(n), G[-1] + V((.0, .02, .05))
    for s in (-1, 1):                                                # montants de la lyre
        b.tube([H + V((s * .035, .0, 0)), H + V((s * .1, .07, 0)), H + V((s * .075, .2, 0)), H + V((s * .115, .3, 0)), H + V((s * .085, .33, 0))], [.017, .016, .012, .012, .009], m["or"], 8, 18)
    b.boule(H + V((0, .02, 0)), (.062, .038, .032), e.mat("nacre", 0xF4F0E6, 0xBFE4DC), 16)
    b.tube([H + V((-.105, .255, 0)), H + V((.105, .255, 0))], .0095, m["or"], 7, 1)
    for i in range(5):
        x = (i - 2) * .021
        e.lueur(n).tube([H + V((x, .045, .012)), H + V((x, .255, .004))], .0028, e.glow(0x8AFFF0, 1.8), 4, 1)
    for i in range(3):                                               # sphères chantantes en orbite
        C = V((0, 1.02, 0))
        o = e.os(f"sphere_{i}", C, "buste")
        e.bouge(o, "tour", i * TAU / 3, 0, .7)
        e.bouge(o, "py", 0, .03, 1.7, i * 2)
        e.lueur(o).boule(C + V((.31, .02, 0)), .025 + .006 * i, e.glow((0x7AF0E0, 0xFFE08A, 0xBFA8FF)[i], 1.8), 12)
        e.dur(o).tore(C + V((.31, .02, 0)), .046 + .006 * i, .0035, m["or"], (.5, 0, .4), 20, 4)
    e.mouv += [["bras_g", "x", -.45, 0, 1, 0], ["bras_g2", "x", -.75, 0, 1, 0]]


def p_demon_magma(e, L, R, G, m):
    lave, roche = e.glow(0xFF7A18, 1.7), e.mat("basalte", 0x2A201C, 0x120C0A, "cracks", 26, bump=.8, dark=0xE0480A)
    for s in (-1, 1):                                                # épaules de roche en fusion
        n = "bras_" + ("g" if s < 0 else "d")
        d = e.dur(n)
        d.boule((s * .19, .85, 0), (.088, .07, .088), roche, 10, (0, 0, -s * .3))
        for i in range(5):
            a = -1.2 + .6 * i
            d.cone((s * .2, .885, math.sin(a) * .055), (s * (.05 + .02 * (i % 2)), .1 - .02 * abs(i - 2), math.sin(a) * .045), .025, roche, 5)
        e.lueur(n).tube([(s * .15, .885, .06), (s * .2, .87, .085), (s * .25, .82, .07)], [.003, .009, .003], lave, 5, 8)
        e.dur(n + "2").tube([(s * .216, .63, -.006), (s * .233, .52, .032)], [.056, .05], roche, 9, 2)
        e.lueur(n + "2").tore((s * .225, .575, .012), .055, .0055, lave, (.35, 0, s * .15), 14, 4)
    b = e.lueur("buste")                                             # cœur ardent et fissures
    b.boule((0, .745, .098), (.026, .034, .02), lave, 10)
    for i in range(6):
        a = TAU * i / 6 + .4
        b.tube([(math.cos(a) * .022, .745 + math.sin(a) * .03, .108), (math.cos(a + .25) * .06, .745 + math.sin(a + .25) * .065, .1), (math.cos(a) * .1, .745 + math.sin(a) * .1, .074)], [.006, .005, .001], lave, 4, 8)
    for i in range(7):                                               # crinière de feu
        e.lueur("tete").cone(R.p((i % 3 - 1) * .03, .12 - .012 * i, .03 - .024 * i), R.d((i % 3 - 1) * .03, .12 - .008 * i, -.07), .025, lave, 6, R.d(0, .02, -.02), plat=(.8, 1))
    M, p, q = epee(e, "bras_d3", G[1], .8, .68, .052, roche, m["acier"], m["cuir"], 0, None, -.15)
    for s in (-1, 1):
        e.lueur("bras_d3").tube([q(.09, 0, s * .009), q(.25, .014, s * .0105), q(.42, -.014, s * .0105), q(.62, .004, s * .008)], [.005, .009, .008, .002], lave, 5, 14)
        p.cone(q(.05, s * .02), q(.1, s * .13) - q(.05, s * .02), .02, m["os"], 6)


def p_demon_nocturne(e, L, R, G, m):
    vio, arg = e.glow(0xD070FF, 1.8), e.mat("argent", 0xC8C0DC, 0x7A6E98, bump=.25)
    d = e.dur("tete")
    d.tore(R.p(0, .072, -.006), .112, .007, arg, (R.rot[0] - .16, 0, 0), 26, 5)
    for i in range(5):                                               # diadème en éventail
        a = (i - 2) * .3
        d.cone(R.p(math.sin(a) * .11, .088, math.cos(a) * .108 - .006), R.d(math.sin(a) * .03, .09 - .02 * abs(i - 2), .004), .012, arg, 5, plat=(1, .5))
    e.lueur("tete").boule(R.p(0, .088, .112), (.011, .016, .009), vio, 8)
    b = e.dur("buste")                                               # haut col en ailes de chauve-souris
    col = e.mat("col", 0x3A1C5C, 0x180A28)
    for s in (-1, 1):
        g = []
        for t in [k / 6 for k in range(7)]:
            a = s * lerp(.75, PI - .1, t)
            h = .15 + .04 * abs(math.cos(t * PI * 3))
            g.append([(math.sin(a) * lerp(.085, .19, u), .85 + h * u, math.cos(a) * lerp(.07, .15, u) - .015) for u in (0, .4, .75, 1)])
        b.nappe(g, col, .007)
        b.tube([r[-1] for r in g], .005, arg, 5, 18)
    e.lueur("buste").boule((0, .8, .115), (.013, .017, .009), vio, 8)
    D, h = G[1], e.dur("bras_d3")
    h.tube([(D.x, .06, D.z - .01), (D.x, 1.13, D.z + .03)], .0115, arg, 8, 2)
    for y in (.3, .62, .95):
        h.boule((D.x, y, lerp(D.z - .01, D.z + .03, y)), .019, arg, 8)
    T = V((D.x, 1.1, D.z + .03))
    c = [T + V((math.sin(a) * .095, .105 - math.cos(a) * .095, 0)) for a in [math.radians(-140 + 280 * j / 16) for j in range(17)]]
    h.tube(c, [.002] + [.005 + .014 * math.sin(PI * j / 16) for j in range(1, 16)] + [.002], arg, 6, 32, (1, .6))   # croissant de lune
    e.lueur("bras_d3").boule(T + V((0, .115, 0)), .04, vio, 14)


def p_demon_bone(e, L, R, G, m):
    ivoire, vert = e.mat("ivoire2", 0xE8DCC0, 0xB09C74, bump=.4), e.glow(0xA0FF50, 1.8)
    d = e.dur("tete")                                                # crâne de bête porté en casque
    d.boule(R.p(0, .06, -.005), (.118, .1, .125), ivoire, 18, (R.rot[0] - .1, 0, 0), True)
    d.tube([R.p(0, .1, .06), R.p(0, .085, .13), R.p(0, .045, .185)], [.075, .05, .032], ivoire, 10, 8, (1, .6))
    for s in (-1, 1):
        d.boule(R.p(s * .046, .098, .108), (.022, .016, .017), m["noir"], 8)
        e.lueur("tete").boule(R.p(s * .046, .1, .12), .0085, vert, 6)
        d.boule(R.p(s * .013, .07, .188), (.006, .009, .008), m["noir"], 6)
        for i in range(4):
            d.cone(R.p(s * (.034 + .007 * i), .05 - .002 * i, .165 - .028 * i), R.d(0, -.035 - .008 * (i == 0), .004), .0075, ivoire, 5)
    b = e.dur("buste")                                               # cage thoracique et collier de vertèbres
    for i in range(4):
        b.tore((0, .775 - .05 * i, .008), .146 - .009 * i, .0095, ivoire, (.12, PI * .56, 0), 24, 6, TAU * .88, (1, 1, .84))
    b.boite((0, .7, .13), (.026, .2, .014), ivoire)
    for s in (-1, 1):
        q = e.dur("bras_" + ("g" if s < 0 else "d"))
        crane(e, "bras_" + ("g" if s < 0 else "d"), (s * .205, .875, .02), 1.25, ivoire, m["noir"], vert)
    D, h = G[1], e.dur("bras_d3")
    for i in range(9):                                               # hampe de vertèbres
        y = .05 + .115 * i
        h.tube([(D.x, y, D.z), (D.x, y + .06, D.z + .002), (D.x, y + .115, D.z)], [.017, .0105, .017], ivoire, 7, 6)
    crane(e, "bras_d3", (D.x, 1.17, D.z + .01), 1.75, ivoire, m["noir"], vert, m["cuir"])
    flammeches(e, "bras_d3", (D.x, 1.25, D.z), 1.0, vert, 6, .17)


def p_nephilim_chaos(e, L, R, G, m):
    for s, c, c3 in ((-1, 0xFFE9A0, 0xFFFFFF), (1, 0xFF3A20, 0x8A1AFF)):    # une flamme de lumière, une flamme d'enfer
        n = "bras_" + ("g" if s < 0 else "d") + "3"
        flammeches(e, n, G[s] + V((0, .02, .085)), 1.1, e.glow(c, 2.0), 7, .19, "feu_" + ("g" if s < 0 else "d"), 1.3)
        e.mouv += [["bras_" + ("g" if s < 0 else "d"), "x", -.45, 0, 1, 0], ["bras_" + ("g" if s < 0 else "d"), "z", s * .28, 0, 1, 0], ["bras_" + ("g" if s < 0 else "d") + "2", "x", -.85, 0, 1, 0]]
        o = e.os("rune_" + ("g" if s < 0 else "d"), (0, .72, 0), "buste")
        e.bouge(o, "tour", 0, 0, .6 * s)
        for i in range(5):                                           # éclats de runes tournant autour du corps
            a = TAU * i / 5
            y = .72 + s * .12
            e.lueur(o).lame([(0, .03), (.014, 0), (0, -.03), (-.014, 0)], .005, e.glow(c, 1.5), Matrix.Translation((math.sin(a) * .3, y, math.cos(a) * .3)) @ Euler((0, a, 0)).to_matrix().to_4x4())
    d = e.dur("tete")                                                # demi-masque
    blanc = e.mat("masque", 0xF6F0E4, 0xCFC4B0)
    d.nappe([[R.p(-math.sin(a) * .104, lerp(.085 - .02 * a * a, -.045 + .045 * a * a, t), math.cos(a) * .117 - .004) for a in [.06 + 1.2 * j / 8 for j in range(9)]] for t in (0, .25, .5, .75, 1)], blanc, .006)
    d.boule(R.p(-.037, .021, .1), (.019, .012, .01), m["noir"], 8, R.rot)
    e.lueur("tete").boule(R.p(-.037, .021, .109), .0072, e.glow(0xFFD36A, 1.8), 6)
    d.tube([R.p(-.007, .088, .112), R.p(-.006, .03, .118), R.p(-.004, -.032, .108)], .004, m["or"], 5, 8)


def p_nephilim_inquisitor(e, L, R, G, m):
    feutre, rouge = e.mat("feutre", 0x26222A, 0x100E12), e.mat("etoffe2", L["cloth2"], lum(L["cloth2"], .6), "noise", 12, bump=.35)
    chapeau(e, R, feutre, rouge, .235, .105, .07, .116, .06, m["acier"])
    b = e.dur("buste")
    b.tour([(.105, .85), (.125, .9), (.135, .945)], rouge, 22, (0, 0, -.012), (1, .85), arc=(.7, TAU - .7))              # haut col
    b.boite((0, .735, .128), (.016, .085, .01), m["acier"])
    b.boite((0, .75, .129), (.055, .016, .01), m["acier"])
    M, p, q = epee(e, "bras_d3", G[1], .75, .72, .032, m["acier"], m["acier"], m["cuir"], 0, None, .12)                 # épée-croix
    p.tube([q(.045, -.13), q(.045, .13)], .013, m["acier"], 6, 1)
    for s in (-1, 1):
        p.boule(q(.045, s * .13), .02, m["acier"], 8)
        e.lueur("bras_d3").tube([q(.12, 0, s * .0075), q(.6, 0, s * .0075)], .0045, e.glow(0xFF4038, 1.7), 4, 1)
        for y in (.2, .32, .44):
            e.lueur("bras_d3").tube([q(y, -.013, s * .0075), q(y + .02, .013, s * .0075)], .0035, e.glow(0xFF4038, 1.7), 4, 1)
    g = e.dur("bassin")                                              # livre des sentences, enchaîné à la hanche
    g.boite((-.145, .4, .05), (.035, .13, .1), e.mat("reliure", 0x7A1018, 0x3A060A), (0, .3, .1))
    g.boite((-.147, .4, .052), (.028, .118, .104), e.mat("pages", 0xEADFC4, 0xC0B08A), (0, .3, .1))
    g.boule((-.166, .4, .056), (.006, .022, .022), m["or"], 8)
    for i in range(5):
        g.tore((-.125 - .003 * i, .492 - .007 * i, .06), .009, .0025, m["acier"], (PI / 2 * (i % 2), 0, .4), 8, 4)


def p_nephilim_entropy(e, L, R, G, m):
    cy, sombre = e.glow(0x40F0D8, 1.7), e.mat("obsidienne", 0x24303C, 0x0A0E14, bump=.3)
    d = e.dur("tete")
    d.nappe([[R.p(math.sin(a) * .108, y + .03 * a * a * (y < -.05), math.cos(a) * .124 - .004) for a in [-1.15 + 2.3 * j / 12 for j in range(13)]] for y in (-.005, -.04, -.085)], sombre, .007)    # masque bas
    e.lueur("tete").tube([R.p(0, -.004, .126), R.p(.012, -.035, .126), R.p(-.006, -.055, .125), R.p(.004, -.08, .124)], [.002, .004, .004, .001], cy, 4, 10)
    for i in range(7):                                               # couronne d'éclats, brisée
        a = (i - 3) * .5
        C = R.p(math.sin(a) * .14, .16 + .03 * math.cos(a) + .012 * (i % 2), math.cos(a) * .125 - .02)
        cristal(e.lueur("tete") if i % 2 else d, C, R.d(math.sin(a) * .4, 1, math.cos(a) * .2), .13 - .013 * abs(i - 3), .013, cy if i % 2 else sombre)
    for k, (y, r, v, n) in enumerate(((.95, .33, .55, 5), (.5, .37, -.4, 6))):                                       # deux anneaux d'éclats
        o = e.os(f"eclats_{k}", (0, y, 0), "bassin")
        e.bouge(o, "tour", 0, 0, v)
        e.bouge(o, "py", 0, .025, 1.2, k * 2)
        for i in range(n):
            a = TAU * i / n + k
            C = V((math.sin(a) * r, y + .05 * math.sin(i * 2.1), math.cos(a) * r))
            cristal(e.lueur(o) if i % 2 == 0 else e.dur(o), C, (.4 * math.sin(i * 1.7), 1, .4 * math.cos(i * 2.3)), .13 + .03 * (i % 3), .02, cy if i % 2 == 0 else sombre)
    b = e.lueur("buste")                                             # faille dans la poitrine
    b.lame([(0, .1), (.016, .03), (.008, -.02), (.02, -.08), (-.006, -.04), (-.018, .02)], .012, cy, Matrix.Translation((0, .73, .118)))
    for s in (-1, 1):
        b.tube([(s * .012, .75, .116), (s * .06, .79, .1), (s * .1, .8, .072)], [.005, .004, .001], cy, 4, 8)
        for i in range(3):
            cristal(e.dur("bras_" + ("g" if s < 0 else "d")), (s * (.18 + .022 * i), .89 - .018 * i, -.02 + .03 * i), (s * (.35 + .25 * i), 1, -.2), .15 - .02 * i, .021, sombre)


def p_spectre_plague(e, L, R, G, m):
    cuir, feutre, vert = e.mat("cuir_bec", 0x8A6A44, 0x4E3820, bump=.4), e.mat("feutre", 0x2A241C, 0x120E0A), e.glow(0xB8FF50, 1.8)
    d = e.dur("tete")
    d.boule(R.p(0, .005, .008), (.094, .096, .098), cuir, 18, R.rot)                                                  # masque
    d.tube([R.p(0, -.005, .075), R.p(0, -.015, .15), R.p(0, -.045, .225), R.p(0, -.095, .285)], [.056, .044, .027, .003], cuir, 12, 14, (1, 1.05))
    for i in range(3):
        d.tore(R.p(0, -.006 - .008 * i, .1 + .035 * i), .054 - .008 * i, .004, m["or"], (R.rot[0] + PI / 2 + .15 + .1 * i, 0, 0), 16, 4)
    for s in (-1, 1):
        d.tore(R.p(s * .045, .032, .082), .025, .0065, m["or"], (R.rot[0] + PI / 2 - .1, s * .45, 0), 16, 5)
        e.lueur("tete").boule(R.p(s * .045, .032, .082), (.021, .021, .012), vert, 12, (0, s * .45, 0))
    chapeau(e, R, feutre, m["c2"], .25, .12, .105, .15, -.02, m["or"])
    D = G[1]
    O, n = V((D.x, D.y - .2, D.z + .01)), e.os("encensoir", D, "bras_d3")                                             # encensoir fumant
    e.bouge(n, "z", 0, .2, 1.5)
    e.bouge(n, "x", 0, .12, 1.1)
    l = e.dur(n)
    for i in range(6):
        l.tore(D + V((0, -.02 - .02 * i, .002)), .009, .0026, m["or"], (PI / 2 * (i % 2), 0, PI / 2), 8, 4)
    l.boule(O + V((0, .012, 0)), (.052, .045, .052), m["or"], 14, (0, 0, 0), True)
    l.tour([(.001, -.062), (.035, -.052), (.054, -.018), (.05, -.006)], m["or"], 14, O)
    e.lueur(n).boule(O, (.043, .03, .043), vert, 12)
    for i in range(3):                                               # fumerolles
        C = O + V((.02 * (i - 1), .1 + .07 * i, -.03 - .02 * i))
        e.lueur(n).boule(C, .016 - .003 * i, vert, 8)
    e.mouv += [["bras_d", "x", -.55, 0, 1, 0], ["bras_d2", "x", -.5, 0, 1, 0]]
    b = e.dur("bassin")                                              # fioles à la ceinture
    for i, c in enumerate((0xB8FF50, 0xFF7A3A, 0x60C8FF)):
        x = -.1 + .1 * i
        e.lueur("bassin").tube([(x, .43, .125 - abs(x) * .3), (x, .47, .125 - abs(x) * .3)], .014, e.glow(c, 1.1), 8, 1)
        b.tube([(x, .47, .125 - abs(x) * .3), (x, .492, .125 - abs(x) * .3)], .009, m["bois"], 7, 1)


def p_spectre_banshee(e, L, R, G, m):
    cheveu, glace = e.mat("cheveux", L["hair"], 0xA8C4D4, "wave", 34, bump=.6), e.glow(0x8AF0FF, 1.8)
    for s in (-1, 1):                                                # longues mèches hors du voile
        for i in range(5):
            x = s * (.072 + .0085 * i)
            P = [R.p(x, .1 - .012 * i, .092 - .008 * i), R.p(x * 1.45, -.03, .115 - .01 * i), (x * 1.5, .78, .13 - .008 * i), (x * (1.7 + .08 * i), .62 - .03 * (i % 3), .15 - .012 * i), (x * 1.5, .5 - .05 * (i % 3), .145)]
            e.dur(lambda p: {"tete": max(.001, min(1, (p[1] - .72) / .18)), "buste": max(.001, 1 - min(1, max(0, (p[1] - .72) / .18)))}).tube(P, [.015, .02, .019, .014, .001], cheveu, 5, 14, (1, .6))
    d = e.dur("tete")
    d.tore(R.p(0, .1, .02), .118, .006, e.mat("argent", 0xDCE8F0, 0x8AA4B4), (R.rot[0] - .35, 0, 0), 28, 5)            # diadème de givre
    for i in range(5):
        a = (i - 2) * .34
        cristal(d, R.p(math.sin(a) * .125, .165 + .01 * math.cos(a) * 2, math.cos(a) * .11 + .012), R.d(math.sin(a) * .5, 1, .1), .1 - .018 * abs(i - 2), .0125, e.mat("givre", 0xD8F4FF, 0x8AD0E8, bump=.3))
    e.lueur("tete").boule(R.p(0, .115, .142), (.01, .014, .008), glace, 8)
    for s in (-1, 1):                                                # larmes et feux follets dans les paumes
        e.lueur("tete").tube([R.p(s * .033, -.006, .096), R.p(s * .036, -.045, .092), R.p(s * .034, -.075, .082)], [.0035, .0045, .001], glace, 5, 6)
        n = "bras_" + ("g" if s < 0 else "d")
        flammeches(e, n + "3", G[s] + V((0, .02, .08)), .95, glace, 6, .2, "feu_" + ("g" if s < 0 else "d"), 1.3)
        e.mouv += [[n, "x", -.6, 0, 1, 0], [n, "z", s * .22, 0, 1, 0], [n + "2", "x", -.7, 0, 1, 0]]


def p_spectre_drowned(e, L, R, G, m):
    H = type(R)(R.p(0, .005, .0), R.rot[0], 1.27)                    # par-dessus la capuche
    tricorne(e, H, e.mat("feutre", 0x1E3A3A, 0x0C1E20), m["or"])
    corail, chair, fer = e.mat("corail", 0xE07A5A, 0x9A3E30, bump=.5), e.mat("tentacule", 0x4AB09A, 0x1C5A54, bump=.4), e.mat("rouille", 0x8A6248, 0x3E342E, bump=.7)
    d = e.dur("tete")
    for i in range(7):                                               # barbe de tentacules
        x = (i - 3) / 3
        o = f"tentacule_{i}"
        e.os(o, R.p(x * .05, -.075, .07 - .03 * abs(x)), "tete")
        e.bouge(o, "x", 0, .12, 1.6, i * 1.1)
        e.bouge(o, "z", 0, .1, 1.3, i * .8)
        L_ = .27 - .06 * abs(x)
        e.dur(o).tube([R.p(x * .05, -.07, .075 - .03 * abs(x)), R.p(x * .1, -.07 - L_ * .45, .165 - .03 * abs(x)), R.p(x * .11, -.07 - L_ * .8, .16 - .02 * abs(x)), R.p(x * .17, -.07 - L_, .2)], [.0185, .0155, .01, .001], chair, 7, 12)
    b = e.dur("buste")                                               # corail et balanes
    for s in (-1, 1):
        for i in range(4):
            o = V((s * (.15 + .02 * i), .855 - .012 * i, .02 - .03 * i))
            b.tube([o, o + V((s * .02, .05, .01)), o + V((s * (.05 - .02 * i), .1 - .01 * i, 0))], [.013, .01, .004], corail, 6, 6)
            b.tube([o + V((s * .02, .05, .01)), o + V((s * .06, .075, .03))], [.008, .003], corail, 5, 2)
    D, h = G[1], e.dur("bras_d3")                                    # ancre
    u = V((0, .8, .6)).normalized()
    M = Matrix.Translation(D) @ Euler((.64, 0, 0)).to_matrix().to_4x4()
    q = lambda x, y, z=0.0: M @ V((z, y, x))
    h.tube([q(0, -.2), q(0, .52)], .018, fer, 8, 2)
    h.tore(q(0, -.235), .035, .009, fer, (.64, 0, PI / 2), 16, 6)
    h.tube([q(-.12, -.12), q(.12, -.12)], .014, fer, 7, 1)
    h.tube([q(-.2, .33), q(-.15, .46), q(0, .54), q(.15, .46), q(.2, .33)], [.012, .02, .026, .02, .012], fer, 8, 20)
    for s in (-1, 1):
        h.lame([(-.05, -.02), (0, .085), (.05, -.02)], .014, fer, Matrix.Translation(q(s * .2, .325)) @ Euler((.64 + PI, 0, 0)).to_matrix().to_4x4() @ Euler((0, PI / 2, 0)).to_matrix().to_4x4())
    for i in range(9):                                               # chaîne enroulée
        a = i * .9
        h.tore(q(math.cos(a) * .024, -.02 + .035 * i, math.sin(a) * .024), .013, .0035, m["or"], (a, a * .7, .5), 8, 4)
    e.lueur("buste").boule((0, .74, .115), (.018, .024, .012), e.glow(0x50FFD0, 1.6), 10)
    e.dur("buste").tore((0, .74, .113), .026, .006, m["or"], (PI / 2, 0, 0), 16, 5)
