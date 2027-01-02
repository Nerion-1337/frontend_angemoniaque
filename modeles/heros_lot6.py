"""« L'Ange de la Mort » (spectre_archange), d'après une image fournie : faucheur encapuchonné, grandes ailes de plumes bleu nuit, robe croisée à large ceinture
nouée, avant-bras et mains d'os, yeux blancs, grande faux. Silhouette entière à part ; appelé par heros.spectre (champ gear = « archange »)."""
import math

from creatures import Repere
from mathutils import Matrix
from vivant import PI, TAU, V, chair_mat, lerp, lum, mixc, smooth, spline

C, S = math.cos, math.sin


def archange(e, L, H):
    """H = module heros (os_corps, capuche)."""
    c1, c2, cs = L["cloth"], L["cloth2"], L["skin"]
    H.os_corps(e)
    e.assis, e.marche = [["bras_g", "x", -.45], ["bras_d", "x", -.45]], [m for m in e.marche if m[0].startswith("bras") or m[0] == "buste"]
    e.bouge("bassin", "py", .05, .03, 1.4)
    e.pas("bassin", "x", .2, PI / 2, 0)
    drap, clair = e.mat("drap", c1, lum(c1, .5), "noise", 10, bump=.55), e.mat("drap_clair", c2, lum(c2, .55), "noise", 12, bump=.5)
    bord, ombre = e.mat("lisere", mixc(c2, 0xFFFFFF, .3), c2, "wave", 40, bump=.6), e.mat("ombre", 0x060A10, 0x030508)
    mi = e.mat("drap_mi", mixc(c1, c2, .5), lum(mixc(c1, c2, .5), .5), "noise", 12, bump=.5)
    sombre = mixc(cs, 0x0E2432, .62)                                 # le crâne reste dans l'ombre de la capuche
    osm = e.mat("os", cs, lum(cs, .6), bump=.4)
    tissu, main = e.chair("tissu", chair_mat("peau", 1.6), c1, lum(c1, .7), 3600), e.chair("peau", chair_mat("lisse", 1.2), cs, lum(cs, .65), 5200)
    tissu.tube(["bassin", "buste", "buste", "buste"], [(0, .44, 0), (0, .58, .0), (0, .72, .004), (0, .82, 0), (0, .88, -.005)], [(.12, .095), (.112, .086), (.15, .1), (.158, .092), (.07, .06)], seg=20)
    # robe longue à plis, portée par quatre os qui ondulent
    for i in range(4):
        a = TAU * i / 4
        n = e.os(f"robe_{i}", (S(a) * .1, .42, C(a) * .1), "bassin")
        e.bouge(n, "x", 0, .06, 1.3, i * 1.5)
        e.bouge(n, "z", 0, .05, 1.1, i * 1.5 + 1)

    def w(p):
        t, a = smooth(p[1], .42, .12), (math.atan2(p[0], p[2]) / TAU * 4) % 4
        i, u = int(a) % 4, a % 1
        return {"bassin": 1 - t + .001, f"robe_{i}": t * (1 - u) + .001, f"robe_{(i + 1) % 4}": t * u + .001}
    d, N = e.dur(w), 60
    for k, m in ((0, drap), (.01, ombre)):
        g = []
        for i, (y, r) in enumerate(((.52, .128), (.43, .15), (.32, .182), (.2, .22), (.09, .255), (.01, .285))):
            pl = .1 * i / 5
            g.append([((r - k) * (1 + pl * S(11 * TAU * j / N)) * S(TAU * j / N), y - (.035 * (j % 5 == 0) + .02 * S(j * 1.9) if i == 5 else 0), (r - k) * .9 * (1 + pl * S(11 * TAU * j / N)) * C(TAU * j / N)) for j in range(N + 1)])
        d.nappe(g, m, .005)
    for i in range(5):                                               # pans arrière, comme une traîne
        a = PI + (i - 2) * .36
        d.nappe([[((.17 + .13 * t) * S(a + x), .5 - .47 * t, (.16 + .15 * t) * C(a + x)) for x in (-.16, 0, .16)] for t in (0, .33, .66, 1)], clair if i % 2 else drap, .007)
    # large ceinture drapée, nœud et pans
    b = e.dur("bassin")
    for i in range(6):
        b.tore((0, .475 + .019 * i, 0), .128 - .002 * abs(i - 2.5), .0145, clair if i % 2 else drap, (.1 * (-1) ** i, 0, .07 * (-1) ** (i // 2)), 30, 7, ech=(1, 1, .82))
    K = V((.03, .5, .128))
    b.boule(K, (.03, .027, .022), clair, 12)
    for i in range(3):
        b.tore(K, .02 + .003 * i, .006, drap, (.6 + .5 * i, .5 * i, .4), 14, 5)
    for s, l, x in ((-1, .3, -.03), (1, .4, .03), (1, .22, .0)):
        d.nappe([[(K.x + x * t + q * .017 * (1 - .3 * t), K.y - .01 - l * t, K.z + .012 + .1 * t + .01 * S(t * 7)) for q in (-1, 0, 1)] for t in (0, .3, .6, 1)], clair, .007)
        for q in (-1, 0, 1):
            d.cone((K.x + x + q * .01, K.y - .01 - l, K.z + .115), (q * .008, -.035, .004), .005, bord, 4)
    # revers croisés : deux étoles de l'épaule à la hanche opposée
    t = e.dur(lambda p: {"buste": smooth(p[1], .48, .62) + .001, "bassin": 1 - smooth(p[1], .48, .62) + .001})
    for s, z in ((-1, 0), (1, .012)):
        A = [V((s * .135, .865, .02)), V((s * .1, .8, .098)), V((s * .01, .69, .138)), V((-s * .085, .59, .116)), V((-s * .115, .535, .07))]
        q = spline([tuple(p) for p in A], 12)
        g = [[V(p) + V((x * .07 * (1 - .3 * i / 12) * .75, x * .07 * (1 - .3 * i / 12), z + .006 + .014 * (1 - x * x) - .02 * abs(x))) for x in (-1, -.4, .3, 1)] for i, p in enumerate(q)]
        t.nappe(g, clair if s > 0 else mi, .011)
        t.tube([r[-1] for r in g], .0055, bord, 5, 26)
        t.tube([r[0] for r in g], .0045, bord, 5, 26)
    # pèlerine pointue rabattue sur les épaules
    p = e.dur("buste")
    for s in (-1, 1):
        g = []
        for i in range(7):
            a = s * lerp(.35, 2.75, i / 6)
            ext = .225 + .05 * S(PI * i / 6)
            g.append([(S(a) * lerp(.085, ext, u), .895 - .03 * u - .085 * u * u - .012 * S(i * 2), C(a) * lerp(.07, .155, u)) for u in (0, .35, .7, 1)])
        p.nappe(g, drap, .012)
        p.tube([r[-1] for r in g], .0065, bord, 6, 24)
    # tête : crâne dans l'ombre, yeux blancs
    R = Repere((0, .99, .012), .12, 1.0)
    for c, r in (((0, .02, -.005), (.08, .084, .09)), ((0, -.04, .045), (.048, .042, .038)), ((0, -.09, .045), (.037, .024, .034))):
        main.boule("tete", R.p(*c), r, sombre, lum(sombre, .6))
    dents = e.mat("dents", mixc(cs, 0x0E2432, .4), sombre)
    for s in (-1, 1):
        main.boule("tete", R.p(s * .055, -.017, .045), (.018, .013, .03), sombre, lum(sombre, .6))
        main.tube("tete", [R.p(s * .05, -.03, .035), R.p(s * .042, -.075, .045)], [.01, .009], dos=sombre, ventre=lum(sombre, .6), seg=7)
        main.boule("tete", R.p(s * .034, .04, .072), (.03, .011, .018), sombre, lum(sombre, .6), rot=(0, 0, s * .28))
        e.dur("tete").boule(R.p(s * .034, .01, .074), (.0235, .0205, .02), ombre, 10)
        e.lueur("tete").boule(R.p(s * .034, .01, .09), (.0165, .0078, .006), e.glow(0xE8F8FF, 3), 10, (0, s * .3, s * .22))
        for i in range(4):
            for y, h in ((-.062, .02), (-.083, .016)):
                e.dur("tete").boite(R.p(s * (.006 + .0115 * i), y, .084 - .006 * i), (.0095, h, .008), dents)
    e.dur("tete").cone(R.p(0, -.027, .083), R.d(0, .036, -.004), .0125, ombre, 3)
    H.capuche(e, drap, ombre, bord)
    h = e.dur("tete")                                                # capuche profonde : pan avancé au-dessus du front, pointe
    arc = [math.radians(-118 + 236 * j / 14) for j in range(15)]
    h.nappe([[(S(a) * r, 1.0 + C(a) * r * (1.14 if abs(a) < PI / 2 else 1.1) + .012 * C(a), z + .022 * max(0, C(a))) for a in arc] for z, r in ((.06, .137), (.105, .13), (.142, .118))], drap, .011)
    h.tube([(S(a) * .118, 1.0 + C(a) * .118 * (1.14 if abs(a) < PI / 2 else 1.1) + .012 * C(a), .142 + .022 * max(0, C(a))) for a in arc], .0075, bord, 6, 30)
    h.tube([(0, 1.13, .1), (0, 1.155, .0), (0, 1.1, -.12)], [.004, .006, .004], bord, 5, 14)
    # bras : manches bouffantes resserrées au coude, avant-bras et mains d'os
    G = {}
    for s in (-1, 1):
        n = "bras_" + ("g" if s < 0 else "d")
        A, B, W = (e.os_[n + x][0] for x in ("", "2", "3"))
        tissu.boule(n, A + V((s * .01, -.005, 0)), (.066, .066, .064))
        tissu.tube([n, n, n + "2"], [A, lerp(A, B, .55) + V((s * .012, 0, 0)), B + V((s * .01, 0, -.004)), lerp(B, W, .32) + V((s * .006, -.012, 0))], [.06, .066, .074, .05], seg=16)
        q = lerp(B, W, .34)
        for i in range(3):
            e.dur(n + "2").tore(q + V((0, .018 * (1 - i), -.006 * (1 - i))), .047 + .005 * (i % 2), .009, clair if i % 2 else drap, (.35 + .15 * i, 0, s * (.2 - .1 * i)), 18, 6)
        for i in range(5):                                           # bord déchiré
            a = TAU * i / 5
            e.dur(n + "2").cone(q + V((C(a) * .045, -.02, S(a) * .042)), (C(a) * .012, -.055 - .03 * (i % 2), S(a) * .01), .018, drap, 4, plat=(1, .4))
        for o in (-1, 1):                                            # radius et cubitus
            u = V((o * .0135, 0, .004 * o))
            main.tube(n + "2", [lerp(B, W, .1) + u * .7, lerp(B, W, .5) + u * 1.2, W + u], [.0125, .0085, .012], seg=8)
        main.boule(n + "3", W, (.026, .016, .02))
        M = W + V((s * .003, -.034, .014))
        G[s] = M + V((0, 0, .012))
        for i in range(4):
            x = V((s * .004, 0, (i - 1.5) * .0155 + .004))
            main.tube(n + "3", [W + x * .5, M + x + V((0, -.012, 0))], [.0068, .0062], seg=6, n=4)
            P = [M + x + V((0, -.014, 0)), M + x + V((s * .007, -.034, .002)), M + x + V((-s * .006, -.05, .004)), M + x + V((-s * .02, -.053, .005))] if s > 0 else [M + x + V((0, -.014, 0)), M + x * 1.25 + V((-.008, -.042, .008)), M + x * 1.35 + V((.0, -.066, .018)), M + x * 1.3 + V((.016, -.085, .024))]
            main.tube(n + "3", P, [.0066, .0058, .0052, .0026], seg=6, n=9)
            for j in (0, 1, 2):
                main.boule(n + "3", P[j], .0082 - .0008 * j, seg=8)
        main.tube(n + "3", [W + V((0, -.008, .016)), M + V((-s * .004, -.002, .036)), M + V((-s * .014, -.024, .046))], [.0078, .0066, .003], seg=6, n=7)
    # ailes
    D = {"p": {}, "c": [mixc(c1, c2, .45), mixc(c2, 0xFFFFFF, .12), mixc(c2, 0xFFFFFF, .4)]}
    plumage(e, D["c"])
    faux(e, G[1], c2)
    ornements(e, R)
    e.selle = None


def plumage(e, c):
    """Ailes dressées : le bras monte au-dessus de l'épaule puis s'incurve, les longues plumes retombent jusqu'à mi-jambe ; trois rangs de couvertures."""
    m = [e.mat(f"rang{i}", a, b, "wave", 26, stretch=(2.4, 2.4, .5), bump=.4, dark=lum(a, .5)) for i, (a, b) in enumerate(((c[0], lum(c[0], .5)), (mixc(c[0], c[1], .45), c[0]), (c[1], mixc(c[0], c[1], .4)), (c[2], c[1])))]
    for s in (-1, 1):
        n = "aile_" + ("g" if s < 0 else "d")
        A = [V((s * x, y, z)) for x, y, z in ((.05, .8, -.1), (.13, .98, -.15), (.22, 1.17, -.19), (.35, 1.27, -.2), (.49, 1.21, -.18), (.58, 1.06, -.15))]
        e.os(n, A[0], "buste")
        e.os(n + "2", A[2], n)
        e.bouge(n, "y", s * .1, s * .09, 1.15)
        e.bouge(n, "z", 0, s * .04, 1.15, .6)
        e.bouge(n + "2", "y", 0, s * .1, 1.15, -.8)
        W = lambda p, n=n, s=s: (lambda t: {n: 1 - t + .001, n + "2": t + .001})(smooth(s * p[0], .17, .29))
        d, q = e.dur(W), [V(p) for p in spline([tuple(p) for p in A], 40)]
        d.tube(A, [.042, .046, .044, .04, .03, .008], m[2], 9, 18)

        def plume(o, u, L, l, mat, courbe, av, recul):
            """De o, direction u (vers le bas), largeur l ; courbe > 0 : la pointe rentre vers le corps ; av = décalage vers l'avant."""
            poids = W(o)
            lat = V((u.y, -u.x, 0)) * s
            pts, axe = [], []
            for t, k in ((0, .3), (.2, .85), (.5, 1), (.78, .8), (.93, .42), (1, .05)):
                p = o + u * L * t - lat * courbe * L * t * t + V((0, 0, av - recul * t))
                pts.append((p + lat * l * k, p - lat * l * k * .8))
                axe.append(p + V((0, 0, .008 * (1 - t * .6))))
            v, N, f = [x for a in pts for x in a] + axe, len(pts), []
            for i in range(N - 1):
                a0, b0, a1, b1, m0, m1 = 2 * i, 2 * i + 1, 2 * i + 2, 2 * i + 3, 2 * N + i, 2 * N + i + 1
                f += [(a0, m0, m1, a1), (m0, b0, b1, m1), (a0, a1, b1, b0)]
            d.add(v, f, mat, os_=lambda _: poids)
        vers = lambda a: V((s * S(a), -C(a), 0))                     # a = ouverture vers l'extérieur
        for i in range(17):                                          # rémiges, de l'épaule au bout
            t = i / 16
            o = q[int(4 + 35 * t)]
            plume(o, vers(lerp(.0, .2, t) + .05 * S(i)), lerp(.32, .84, smooth(t, 0, .75)) * (1 if t < .93 else .9), .043, m[0], lerp(-.02, .17, t), -.012 - .0015 * (i % 3), .03)
        for r, (L0, L1, l, mm, av, k) in enumerate(((.24, .46, .038, 1, .006, 19), (.15, .27, .032, 2, .018, 23), (.08, .13, .026, 3, .032, 26))):
            for i in range(k):
                t = i / (k - 1)
                plume(q[int(3 + 36 * t)], vers(lerp(.02, .42, t) + .07 * S(i * 2.1)), lerp(L0, L1, S(PI * min(1, .15 + t * .7))), l, m[mm] if (i + r) % 3 else m[max(0, mm - 1)], .1, av, .012)
        for i in range(24):                                          # petites plumes hérissées du bord d'attaque
            p = q[int(2 + 37 * i / 23)]
            tg = (q[min(40, int(3 + 37 * i / 23))] - q[max(0, int(1 + 37 * i / 23))]).normalized()
            d.cone(p + V((0, 0, .02)), tg * .085 + V((s * .01, .012 * (-1) ** i, .012)), .02, m[3 if i % 2 else 2], 5, (0, .01, .008), plat=(1, .45))


def faux(e, G, c2):
    """Grande faux : manche noueux, lame large à fil lumineux, vertèbres à l'emmanchure."""
    n, D = "bras_d3", G
    d, lu = e.dur(n), e.lueur(n)
    bois, acier, osm = e.mat("manche", 0x3A3238, 0x1A1618, "wave", 14, bump=.7), e.mat("lame", 0xA8BCCB, 0x4C6274, bump=.3), e.mat("os2", 0xC4D2DA, 0x6E8290)
    d.tube([(D.x + .015, .0, D.z + .012), (D.x - .006, .3, D.z), (D.x + .008, .62, D.z - .004), (D.x - .008, 1.0, D.z + .014), (D.x + .004, 1.46, D.z + .018)], [.012, .0155, .014, .0165, .018], bois, 9, 26)
    for y in (.16, .36, .7, .9, 1.16):
        d.tore((D.x, y, D.z + .005), .018, .0055, osm, (.1, 0, .1), 12, 5)
    T = V((D.x + .004, 1.45, D.z + .018))
    q = spline([tuple(T + V(a)) for a in ((.07, -.02, 0), (-.08, .085, 0), (-.28, .125, 0), (-.47, .05, 0), (-.62, -.12, 0), (-.69, -.33, 0))], 22)
    larg, g = spline([(x,) for x in (.05, .12, .135, .115, .07, .003)], 22), []
    for i, p in enumerate(q):
        t = (V(q[min(22, i + 1)]) - V(q[max(0, i - 1)])).normalized()
        b, l = V((-t.y, t.x, 0)), larg[i][0]                         # vers le bas et l'intérieur
        g.append([V(p) - b * l * .12, V(p) + b * l * .5, V(p) + b * l * .97])
    d.nappe(g, acier, .015)
    d.tube([a[0] for a in g], [.011 * (1 - i / 24) + .001 for i in range(23)], e.mat("dos_lame", 0x4A5C6A, 0x26323C), 6, 40)
    lu.tube([a[2] for a in g[1:]], [.0045] * 20 + [.003, .001], e.glow(mixc(c2, 0xE0F6FF, .6), 2), 5, 40)
    for i in range(5):
        d.boule(T + V((0, -.075 + .035 * i, 0)), (.029 - .002 * abs(i - 2), .0135, .027), osm, 10)
        for s in (-1, 1):
            d.cone(T + V((0, -.075 + .035 * i, 0)), (.01, .008, s * .042), .0085, osm, 5)
    d.cone(T + V((0, .08, 0)), (.0, .12, 0), .018, acier, 6)


def ornements(e, R):
    """Le rang ne cache pas la tenue : seulement des clous de ceinture, une agrafe et un fin diadème sous la capuche (pièces teintées par le jeu)."""
    m = e.mat("metal_rang", 0xF4F4F4, 0xC4C4C4, bump=.25)
    for i in range(7):
        a = -1.3 + 2.6 * i / 6
        e.dur("bassin", "rang_2_5").boule((S(a) * .142, .468, C(a) * .117), .0075, m, 8)
    for s in (-1, 1):
        e.dur("buste", "rang_3_5").boule((s * .118, .852, .078), (.018, .018, .01), m, 10)
    e.dur("buste", "rang_3_4").boule((0, .69, .155), (.014, .018, .008), m, 9)
    e.dur("buste", "rang_5_5").lame([(0, .034), (.011, .009), (.03, 0), (.011, -.009), (0, -.04), (-.011, -.009), (-.03, 0), (-.011, .009)], .009, m, Matrix.Translation((0, .69, .157)))
