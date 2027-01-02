"""Avatar animé « Le Décharné » (Spectre), d'après une image fournie : crâne de fibres d'os sous une capuche effilochée, regard turquoise qui palpite, fumée.
Plus réaliste que le reste de la boutique : faisceaux de fibres ombrées une à une, toile et fumée par filtres SVG. Boucle : s.t de 0 à 1."""
from pieces import *
NUIT, FIBRE, CYAN = '#050a10', ('#5d6873', '#aeb9c3', '#eef4f8'), '#28e6f0'
def point(P, t):
    """Courbe de Catmull-Rom par P."""
    n = len(P)-1; i = min(n-1, int(t*n)); u = t*n-i; a, b, c, d = P[max(0, i-1)], P[i], P[i+1], P[min(n, i+2)]
    return tuple(.5*(2*b[k]+(c[k]-a[k])*u+(2*a[k]-5*b[k]+4*c[k]-d[k])*u*u+(3*b[k]-a[k]-3*c[k]+d[k])*u**3) for k in (0, 1))
def faisceau(s, A, B, n, w, sombre=1., bosses=0):
    """n fibres entre les courbes A et B ; w = épaisseur ; sombre < 1 = dans l'ombre."""
    R = s.r
    for i in sorted(range(n), key=lambda i: R.random()):
        v = (i+.5)/n+R.uniform(-.02, .02); d0, d1 = R.uniform(0, .05), R.uniform(.94, 1); ph, am = R.random(), R.uniform(.4, 1.6); pts = []
        for q in range(9):
            t = d0+(d1-d0)*q/8; a, b = point(A, t), point(B, t); o = am*math.sin(TAU*(t*1.5+ph)); pts.append((a[0]+(b[0]-a[0])*v+o, a[1]+(b[1]-a[1])*v+o*.6))
        d = f'M{pts[0][0]:.1f},{pts[0][1]:.1f} '+' '.join(f'Q{pts[q][0]:.1f},{pts[q][1]:.1f} {(pts[q][0]+pts[q+1][0])/2:.1f},{(pts[q][1]+pts[q+1][1])/2:.1f}' for q in range(1, 8))+f' L{pts[8][0]:.1f},{pts[8][1]:.1f}'
        k, W = sombre*R.uniform(.78, 1.08)*(1-.25*abs(v-.45)), w*R.uniform(.75, 1.2); f = lambda c: lum(c, min(1, k))
        s.l(d, '#0b1118', W+3.2); s.l(d, f(FIBRE[0]), W+.6); s.g('transform="translate(-.7,-.9)"'); s.l(d, f(FIBRE[1]), W*.62); s.e(); s.g('transform="translate(-1.2,-1.5)"'); s.l(d, f(FIBRE[2]), W*.24, .85); s.e()
        if bosses and i % bosses == 0: x, y = pts[R.randint(2, 6)]; s.c(x, y, W*.62, '#0b1118', 1.6, f(FIBRE[2])); s.c(x+.4, y+.5, W*.25, '#000')
def fumee(s, n, y0, y1, r0, r1, op, graine, col=('#9fc4d8', '#dcebf4', '#5f8ba4')):
    s.g('filter="url(#volute)"'); R = random.Random(graine)
    for i in range(n):
        x, y, r, ph, k = R.uniform(-30, 542), R.uniform(y0, y1), R.uniform(r0, r1), R.random(), R.choice((-1, 1)); a = TAU*(T(s)*k+ph); b = .72+.28*math.sin(TAU*(T(s)+ph*3))
        s.c(x+26*math.cos(a), y+11*math.sin(a), r, col[i % 3], op=op*b, ry=r*.62, x=s.blur(9))
    s.e()
def decharne(s):
    s.defs.append('<filter id="volute" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".014 .026" numOctaves="4" seed="7"/><feDisplacementMap in="SourceGraphic" scale="76" xChannelSelector="R" yChannelSelector="G"/></filter>'
        '<filter id="toile" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".055 .5" numOctaves="3" seed="3" result="a"/><feTurbulence type="fractalNoise" baseFrequency=".5 .06" numOctaves="3" seed="9" result="b"/><feComposite in="a" in2="b" operator="arithmetic" k2=".5" k3=".5"/>'
        '<feDiffuseLighting surfaceScale="2.6" diffuseConstant="1.25" lighting-color="#ffffff"><feDistantLight azimuth="235" elevation="52"/></feDiffuseLighting><feComposite in2="SourceGraphic" operator="in" result="l"/><feBlend in="SourceGraphic" in2="l" mode="multiply"/></filter>'
        '<filter id="os" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="4" seed="11" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="6" xChannelSelector="R" yChannelSelector="G" result="d"/><feTurbulence type="fractalNoise" baseFrequency=".16 .11" numOctaves="3" seed="2"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 .02 0 0 0 0 .04 0 0 0 2.2 -1.12"/><feComposite in2="d" operator="in" result="t"/><feMerge><feMergeNode in="d"/><feMergeNode in="t"/></feMerge></filter>'
        '<filter id="effiloche" x="-8%" y="-8%" width="116%" height="116%"><feTurbulence type="fractalNoise" baseFrequency=".07" numOctaves="4" seed="21"/><feDisplacementMap in="SourceGraphic" scale="26" xChannelSelector="R" yChannelSelector="B"/></filter>'
        '<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="5"/><feColorMatrix values="0 0 0 0 .5 0 0 0 0 .55 0 0 0 0 .6 0 0 0 .5 -.1"/></filter>')
    vif = .72+.28*onde(s, 1)+.08*onde(s, 3, .2); bat = 2.2*max(0, onde(s, 1, .6))
    s.add(f'<rect width="512" height="512" fill="{s.rg("#1d3a4e", "#0b1a26", NUIT, cy=.5, r=.75)}"/>'); fumee(s, 12, 60, 420, 40, 90, .2, 4)
    # fond du crâne : creux sombres
    s.p('M256,16 C120,20 52,110 48,214 C48,300 84,410 150,470 C190,504 226,516 256,516 C286,516 322,504 362,470 C428,410 464,300 464,214 C460,110 392,20 256,16Z', s.rg('#16222c', '#0a1118', '#04070b', cy=.45, r=.6), 0)
    s.g('filter="url(#os)"')
    def cote():
        faisceau(s, [(70, 214), (72, 300), (106, 390), (168, 462), (226, 510)], [(108, 250), (114, 318), (142, 384), (190, 440), (236, 486)], 11, 6.5, .72, 4)      # mâchoire
        faisceau(s, [(132, 276), (140, 320), (158, 366)], [(184, 284), (186, 320), (188, 352)], 6, 4.5, .5)                                                       # muscle de la joue
        faisceau(s, [(236, 196), (196, 120), (150, 74), (110, 62)], [(250, 196), (238, 120), (226, 54), (214, 18)], 13, 7.5, .95, 5)                                 # front, en éventail
        faisceau(s, [(226, 200), (180, 152), (122, 122), (70, 120)], [(238, 196), (200, 122), (150, 84), (102, 74)], 10, 7, .88, 4)
    s.mir(cote)
    faisceau(s, [(250, 190), (250, 110), (248, 20)], [(262, 190), (262, 110), (264, 20)], 3, 6, .6)
    s.e()
    # orbites
    def orbite():
        d = 'M88,206 C100,176 150,172 196,194 C222,206 240,222 236,236 C220,256 174,262 134,252 C106,244 90,230 88,206Z'
        s.p(d, '#02060a', 0); s.clip(d); s.c(164, 212, 86, s.rg((CYAN, .8), ('#0b8496', .62), ('#06485a', .7), ('#031c26', .9), ('#02080c', 1), ('#02060a', 1)), op=min(1, .5+.5*vif), ry=56)
        for i in range(7): s.p(f'M{164-(24+i*9)},{212+i*2} A{24+i*9},{12+i*6} 0 0 1 {164+(22+i*8)},{206+i*2}', 'none', 2.6, '#04222c', .6, f'transform="rotate({i*23-50+8*onde(s, 1, i*.13):.1f} 164 212)"')
        s.e(); s.p(d, 'none', 5, '#03080c')
    s.mir(orbite)
    s.g('filter="url(#os)"')
    def pourtour():
        faisceau(s, [(250, 214), (208, 176), (146, 148), (72, 148)], [(234, 246), (202, 208), (146, 184), (84, 190)], 10, 8, 1.02, 4)                                  # arcade froncée
        faisceau(s, [(236, 236), (196, 262), (132, 262), (62, 224)], [(214, 306), (176, 302), (112, 306), (56, 262)], 13, 7.5, 1.02, 4)                              # pommette
        faisceau(s, [(248, 214), (232, 262), (206, 306), (190, 350)], [(254, 232), (238, 276), (232, 318), (238, 348)], 9, 6.5, 1)                                   # bord du nez, maxillaire
    s.mir(pourtour); faisceau(s, [(244, 176), (243, 206), (247, 240)], [(268, 176), (269, 206), (265, 240)], 5, 6.5, 1.05); s.e()
    s.p('M256,226 C244,246 228,284 232,302 C240,314 250,306 256,292 C262,306 272,314 280,302 C284,284 268,246 256,226Z', '#020508', 4, '#6d7a86'); s.l('M256,246 L256,306', '#8c99a5', 4.5); s.l('M255,248 L255,300', '#e4ecf2', 1.5)
    # dents : rangée du haut fixe, mâchoire du bas qui se desserre
    s.p('M172,338 Q256,372 340,338 L334,404 Q256,428 178,404Z', '#05080c', 0)
    def dents(y, h, bas):
        for i in (5, -6, 4, -5, 3, -4, 2, -3, 1, -2, 0, -1):
            x, w = 256+(i+.5)*15.2*(1-.018*abs(i+.5)), 15.2*(1-.05*abs(i+.5)); Y = y-(abs(i+.5)**2)*.62*(1 if not bas else .7); k = 1-.075*abs(i+.5); H = h*(1-.03*abs(i+.5)); a, b = (Y, Y+H)
            d = f'M{x-w*.44:.1f},{a:.1f} Q{x:.1f},{a-4:.1f} {x+w*.44:.1f},{a:.1f} L{x+w*.5:.1f},{b-7:.1f} Q{x+w*.4:.1f},{b:.1f} {x:.1f},{b:.1f} Q{x-w*.4:.1f},{b:.1f} {x-w*.5:.1f},{b-7:.1f}Z'
            s.p(d, s.lg(*[lum(c, k) for c in (('#6f7c88', '#c3ced7', '#f4f8fa') if not bas else ('#eef3f6', '#aab6c0', '#56626d'))]), 2.6, '#070b10'); s.l(f'M{x-w*.18:.1f},{a+4:.1f} L{x-w*.2:.1f},{b-8:.1f}', '#fff', 1.8, .55*k)
    s.g(f'transform="translate(0,{bat:.1f})"'); dents(379, 27, True)
    s.g('filter="url(#os)"'); s.mir(lambda: faisceau(s, [(184, 394), (190, 436), (214, 482), (232, 512)], [(252, 406), (252, 440), (250, 476), (250, 512)], 10, 6.5, .9, 5)); s.e(); s.p('M240,414 L272,414 L266,470 L256,484 L246,470Z', s.lg('#dfe7ed', '#8b97a2', '#3a454f'), 3, '#0b1118'); [s.c(x, y, 4.5, '#05090d', 1.8, '#c8d2da') for x, y in ((214, 476), (298, 476), (222, 498), (290, 498), (256, 436))]; s.e(); dents(350, 31, False)
    s.g('filter="url(#os)"'); s.mir(lambda: faisceau(s, [(190, 322), (192, 336), (190, 350)], [(252, 318), (252, 334), (252, 350)], 9, 5.5, .96)); s.e()
    # lueur des yeux sur l'os
    def lueur():
        s.g('style="mix-blend-mode:screen"'); s.c(164, 220, 88, CYAN, op=.24*vif, ry=56, x=s.blur(22)); s.c(176, 222, 26, CYAN, op=.8*vif, ry=20, x=s.blur(12)); s.c(178, 221, 11+2.5*vif, '#8ffbff', op=min(1, .5+.5*vif), x=s.blur(5)); s.c(178, 221, 5, '#ffffff', op=min(1, .5+.5*vif), x=s.blur(2)); s.e()
        a = 7*onde(s, 1, .1); s.g('style="mix-blend-mode:screen"'); s.p(f'M110,218 C84,{204+a:.0f} 78,{176-a:.0f} 52,{160+a:.0f} C74,{190-a:.0f} 78,210 106,232Z', CYAN, 0, op=.5*vif, x=s.blur(5)); s.e()
    s.mir(lueur)
    # capuche de toile effilochée, éclairée par le haut
    R = random.Random(12); bord = []
    for i in range(41): t = i/40; a = math.pi*(1.16-1.32*t); bord.append((256+math.cos(a)*(206+10*math.sin(t*19)+R.uniform(-5, 5)), 262-math.sin(a)*(214+9*math.sin(t*23+1)+R.uniform(-5, 5))*(1 if math.sin(a) > 0 else 1.5)))
    dos = 'M-6,560 C34,470 8,400 2,300 C-8,120 92,-34 256,-40 C420,-34 520,120 510,300 C504,400 478,470 518,560 L440,560 C470,470 474,430 '; d = dos+f'{bord[-1][0]:.0f},{bord[-1][1]:.0f} '+' '.join(f'L{x:.1f},{y:.1f}' for x, y in bord[::-1])+' C38,430 42,470 72,560Z'
    s.p(d, '#000', 0, op=.85, x='transform="translate(0,20)" '+s.blur(14)); s.g('filter="url(#effiloche)"'); s.g('filter="url(#toile)"'); s.p(d, s.lg('#ffffff', '#e8e6e0', '#a4abad', '#4a5862'), 0); s.e()
    # volume : bourrelet clair au bord, creux derrière, plis, bords qui tournent
    s.clip(d); L = 'M'+' L'.join(f'{x:.1f},{y:.1f}' for x, y in bord); s.p(L, 'none', 60, '#05090d', .34, s.blur(14)+' transform="translate(0,-34)"'); s.p(L, 'none', 24, '#ffffff', .42, s.blur(7)+' transform="translate(0,-7)"'); s.p(L, 'none', 9, '#070b10', .8, s.blur(3)+' transform="translate(0,3)"')
    for q, w in (('M256,-40 C250,0 252,26 256,44', 12), ('M120,0 C86,60 60,120 52,190', 20), ('M60,90 C30,160 24,240 34,330', 18), ('M392,0 C426,60 452,120 460,190', 20), ('M452,90 C482,160 488,240 478,330', 18), ('M180,-30 C160,10 150,30 146,56', 12), ('M332,-30 C352,10 362,30 366,56', 12)): s.l(q, '#04080c', w, .55, s.blur(8)); s.g('transform="translate(-9,-4)"'); s.l(q, '#fff', w*.45, .3, s.blur(4)); s.e()
    s.p(dos+'L440,560 L256,560Z', 'none', 56, '#010408', .8, s.blur(24)); s.e(); s.e()
    bord = [(x+(x-256)*.02-3, y+(y-262)*.02) for x, y in bord]
    for i in range(260):                                             # fils qui pendent, agités par un souffle
        x, y = bord[R.randint(1, 39)]; u = math.atan2(262-y, 256-x); L, z = R.uniform(6, 27), R.uniform(-.7, .7); v = 2.4*onde(s, 1, R.random()); x += R.uniform(-4, 4)
        s.l(f'M{x:.1f},{y:.1f} q{math.cos(u+z)*L*.6:.1f},{math.sin(u+z)*L*.4:.1f} {math.cos(u+z*.4)*L+v:.1f},{math.sin(u+z*.4)*L+R.uniform(2, 9):.1f}', R.choice(['#f0eee8', '#c4c6c4', '#8e979c', '#5f6a72']), R.uniform(.9, 2.3), .9)
    # fumée devant, cendres
    fumee(s, 15, 440, 540, 34, 78, .5, 21); fumee(s, 6, 300, 430, 24, 46, .16, 33)
    Q = random.Random(8)
    for i in range(16): x, y, ph = Q.uniform(20, 492), Q.uniform(0, 540), Q.random(); y = (y-540*T(s)) % 540-14; s.c(x+12*onde(s, 1, ph), y, Q.uniform(1, 2.4), '#9ff8ff', op=.25+.5*Q.random()*(.6+.4*onde(s, 2, ph)))
    s.add(f'<rect width="512" height="512" fill="{s.rg(("#000", 0), ("#000", 0), ("#01050a", .8), cy=.46, r=.74)}"/>')
