"""Pièces des avatars du lot 5 (style mascotte de kit.py), assemblées par avatars2.py : fonds, coiffures, coiffes, tenues, visages par race.
`s.t` (0 → 1) = instant d'une image animée : tout mouvement est un multiple entier de la boucle, sinon elle se verrait."""
from kit import *
TAU = math.tau
def T(s): return getattr(s, 't', 0)
def onde(s, k=1, ph=0): return math.sin(TAU*(T(s)*k+ph))
def lum(c, k): r = [int(c[i:i+2], 16) for i in (1, 3, 5)]; return '#%02x%02x%02x' % tuple(max(0, min(255, int(v*k if k <= 1 else v+(255-v)*(k-1)))) for v in r)
def mix(a, b, t): A, B = ([int(c[i:i+2], 16) for i in (1, 3, 5)] for c in (a, b)); return '#%02x%02x%02x' % tuple(int(x+(y-x)*t) for x, y in zip(A, B))
OR = ('#fff4b8', '#f0b838', '#8a5a10'); ACIER = ('#ffffff', '#b8c0d0', '#5a6278')
def etoile(s, x, y, r, col, op=1, n=4, k=.36, rot=0): s.p('M'+' L'.join(f'{x+math.sin(rot+i*math.pi/n)*r*(1 if i%2==0 else k):.1f},{y-math.cos(rot+i*math.pi/n)*r*(1 if i%2==0 else k):.1f}' for i in range(2*n))+'Z', col, 0, op=op)

# ── Fonds ──
def langues(s, cols, n=34, r0=130, r1=262, cx=256, cy=262, a0=-205, a1=25):
    for couche in range(3):
        for i in range(n):
            t = i/(n-1); a = math.radians(a0+(a1-a0)*t+s.r.uniform(-3, 3)); col = cols[min(len(cols)-1, int(t*len(cols)))]; ph = s.r.random()
            L = r1*s.r.uniform(.72, 1.02)*(1+.09*onde(s, 1+i % 2, ph)); w = s.r.uniform(.05, .1)*(1 if couche < 2 else .3); k = s.r.choice((-1, 1))*.1+.05*onde(s, 1, ph+.3)
            q = lambda r, da: (cx+math.cos(a+da)*r, cy+math.sin(a+da)*r); (x0, y0), (x1, y1), (xt, yt), (x2, y2), (x3, y3) = q(r0, -w), q((r0+L)/2, -w+k*.4), q(L, k), q((r0+L)/2, w+k*.4), q(r0, w)
            d = f'M{x0:.0f},{y0:.0f} Q{x1:.0f},{y1:.0f} {xt:.0f},{yt:.0f} Q{x2:.0f},{y2:.0f} {x3:.0f},{y3:.0f}Z'
            s.p(d, col if couche < 2 else '#ffffff', 0, op=(.75, s.r.uniform(.35, .75), .5)[couche], x=s.blur(14) if couche == 0 else '')
def eclat2(s, col='#fff', n=24):
    for i in range(n):
        x, y, r, ph = s.r.uniform(12, 500), s.r.uniform(8, 430), s.r.uniform(1.2, 3.4), s.r.random(); o = .55+.45*onde(s, 1+i % 2, ph) if hasattr(s, 't') else s.r.uniform(.45, 1)
        etoile(s, x, y, r*3.4, col, o, 4, .2) if i % 3 == 0 else s.c(x, y, r, col, op=max(.1, o))
def particules(s, n, dessin, haut=False, v=1, y1=440):
    """Particules qui montent (ou tombent) en boucle : dessin(x, y, i, rotation)."""
    for i in range(n):
        x, y0, a = s.r.uniform(8, 504), s.r.uniform(0, 540), s.r.uniform(0, 360); y = (y0+(-1 if haut else 1)*540*v*T(s)) % 540-14
        if y < y1 or abs(x-256) > 170: s.g(f'transform="translate({x+14*onde(s, 1, i*.37):.1f},{y:.1f}) rotate({a+(360*T(s) if i%2 else -360*T(s)) if hasattr(s, "t") else a:.0f})"'); dessin(i); s.e()
def petale(s, cols): return lambda i: s.p('M0,-13 Q13,-6 6,9 L0,5 L-6,9 Q-13,-6 0,-13Z', cols[i % len(cols)], 3)
def feuille(s, cols): return lambda i: (s.p('M0,-17 Q13,-4 0,17 Q-13,-4 0,-17Z', cols[i % len(cols)], 3.5), s.l('M0,-10 L0,12', INK, 2, .5))
def flocon(s, col): return lambda i: [s.l(f'M{-math.cos(a)*r},{-math.sin(a)*r} L{math.cos(a)*r},{math.sin(a)*r}', col, 2.6, .9) for r in [7+i % 4*2.5] for a in (0, math.pi/3, 2*math.pi/3)]
def bulle(s, col): return lambda i: (s.c(0, 0, 6+i % 5*3, col, 2.5, '#ffffff', .55), s.c(-2, -3, 2, '#fff'))
def braise(s, col): return lambda i: (s.c(0, 0, 7, col, op=.5, x=s.blur(5)), s.c(0, 0, 2+i % 3, '#fff6c0'))
def fond2(s, genre, c0, c1, x, x2=None):
    """c0 sombre, c1 clair, x lumière."""
    x2 = x2 or lum(x, 1.5); fond(s, c0, c1); R = s.r
    if genre == 'aura': langues(s, [x, x2, x]); eclat2(s, lum(x, 1.8))
    if genre == 'rayons':
        for i in range(24): s.p('M256,236 L238,-190 L274,-190Z', x if i % 2 else x2, 0, op=.3 if i % 2 else .16, x=f'transform="rotate({i*15+15*T(s)*2:.1f} 256 236)"')
        s.c(256, 236, 190, x, op=.3, x=s.blur(24)); eclat2(s, x2)
    if genre == 'disque': s.c(256, 206, 190, x, op=.5, x=s.blur(20)); s.c(256, 206, 172, s.lg(x2, x)); [s.c(R.uniform(140, 370), R.uniform(70, 330), R.uniform(8, 24), lum(x, .8), op=.25) for _ in range(9)]; langues(s, [x, c1], 24, 172, 258); eclat2(s, x2)
    if genre == 'orage':
        for i in range(9): s.c(R.uniform(0, 512), R.uniform(0, 130), R.uniform(50, 100), c1, op=.6, ry=40, x=s.blur(8))
        for i in range(5):
            x0 = (40, 140, 372, 470, 256)[i]; o = .35+.65*max(0, onde(s, 2, i*.21)) if hasattr(s, 't') else 1; y, d, px = 0, f'M{x0},0', x0
            while y < 300: y += R.uniform(34, 62); px += R.uniform(-34, 34); d += f' L{px:.0f},{y:.0f}'
            s.g(f'opacity="{o:.2f}"'); s.p(d, 'none', 14, x, .8, s.blur(8)); s.p(d, 'none', 5, x2); s.p(d, 'none', 2, '#fff'); s.e()
        eclat2(s, x2)
    if genre == 'cristal':
        for i in range(26):
            a = math.radians(-195+i*8.4+R.uniform(-4, 4)); L, w = R.uniform(190, 275)*(1+.02*onde(s, 1, i*.3)), R.uniform(12, 24); q = lambda r, u: f'{256+math.cos(a)*r-math.sin(a)*u:.0f},{262+math.sin(a)*r+math.cos(a)*u:.0f}'
            s.p(f'M{q(110,-w)} L{q(L*.85,-w)} L{q(L,0)} L{q(L*.85,w)} L{q(110,w)}Z', s.lg(lum(x, 1.4), x, c1, a=math.degrees(a)+90), 4, op=.85); s.l(f'M{q(120,-w*.3)} L{q(L*.86,-w*.3)}', '#fff', 3, .5)
        eclat2(s, '#fff')
    if genre == 'runes':
        s.c(256, 230, 200, x, op=.35, x=s.blur(24)); s.g(f'transform="rotate({30*T(s):.1f} 256 230)"'); [s.c(256, 230, r, 'none', w, x, .9) for r, w in ((222, 5), (180, 3))]
        for i in range(12): s.g(f'transform="rotate({i*30} 256 230)"'); s.l(R.choice(['M248,20 L264,20 L256,40Z', 'M248,18 L264,42 M264,18 L248,42', 'M256,16 L256,44 M248,26 L264,34', 'M248,40 L256,18 L264,40 M251,32 L261,32']), x2, 4); s.e()
        s.e(); eclat2(s, x2)
    if genre == 'vitrail':
        for i in range(-1, 6):
            for j in range(-1, 7): s.p(f'M{i*96+48*(j%2)},{j*84} l48,42 l-48,42 l-48,-42Z', R.choice([c1, x, x2, lum(c1, 1.3), lum(x, .7)]), 7, op=.55+.1*onde(s, 1, i*.3+j*.2))
        s.c(256, 220, 210, x2, op=.35, x=s.blur(24)); s.p('M20,512 L20,220 C20,80 130,10 256,10 C382,10 492,80 492,220 L492,512', 'none', 16); s.p('M20,512 L20,220 C20,80 130,10 256,10 C382,10 492,80 492,220 L492,512', 'none', 8, OR[1])
    if genre == 'rouages':
        for X, Y, r, v in ((70, 90, 74, 1), (430, 70, 90, -1), (476, 290, 66, 1), (30, 300, 76, -1), (250, 30, 56, 1)):
            s.g(f'transform="rotate({v*45*T(s):.1f} {X} {Y})"'); [s.p(f'M{X-9},{Y-r-13} L{X+9},{Y-r-13} L{X+12},{Y-r+8} L{X-12},{Y-r+8}Z', x, 4, op=.75, x=f'transform="rotate({i*45} {X} {Y})"') for i in range(8)]; s.c(X, Y, r, s.rg(c1, x), 6, op=.8); s.c(X, Y, r*.55, c0, 5, op=.9); s.e()
        s.c(256, 230, 180, x, op=.3, x=s.blur(24)); eclat2(s, x2)
    if genre == 'galaxie':
        for i in range(90): a, r = i*.28, 24+i*2.9; s.c(256+math.cos(a+TAU*T(s)*.0)*r, 236+math.sin(a)*r*.8, R.uniform(4, 16), x if i % 3 else x2, op=.25, x=s.blur(8))
        for i in range(70): a, r, ph = R.uniform(0, TAU), R.uniform(60, 330), R.random(); s.c(256+math.cos(a)*r, 236+math.sin(a)*r, R.uniform(.8, 3), R.choice(['#fff', x2, x]), op=max(.15, .6+.4*onde(s, 1+i % 2, ph)))
        etoile(s, 84, 84, 26, '#fff', .9, 4, .14); etoile(s, 428, 120, 19, x2, .9, 4, .14)
    P = {'petales': (22, petale(s, [x, x2, '#fff']), False), 'feuilles': (20, feuille(s, [x, x2, lum(x, .7)]), False), 'neige': (30, flocon(s, '#f4fcff'), False), 'bulles': (24, bulle(s, x), True), 'braises': (30, braise(s, x), True)}.get(genre)
    if P: s.c(256, 220, 190, x, op=.5, x=s.blur(24)); langues(s, [c1, x, c1], 26, 130, 240) if genre in ('braises', 'bulles') else s.c(256, 210, 150, s.lg(x2, c1), op=.7); particules(s, P[0], P[1], P[2])

# ── Tenues ──
def tenue(s, g, c1, c2, trim, x):
    if g == 'armure':
        buste(s, lum(c1, .8), lum(c1, .35)); s.p('M150,392 Q256,440 362,392 L376,520 L136,520Z', s.lg(lum(c1, 1.45), c1, lum(c1, .5)), 8); s.l('M256,418 L256,520 M170,440 Q256,486 342,440', lum(c1, .35), 5); s.l('M160,400 Q256,446 352,400', trim, 7); spalliere(s, lum(c1, 1.35), lum(c1, .5), trim); gemme(s, 256, 452, x, 15)
    elif g == 'pics': tenue(s, 'armure', c1, c2, trim, x); spalliere(s, lum(c1, 1.2), lum(c1, .4), trim, 4)
    elif g == 'robe':
        buste(s, c1, lum(c1, .45)); s.mir(lambda: (s.p('M176,370 Q214,420 250,520 L196,520 Q176,440 140,388Z', s.lg(lum(c2, 1.25), lum(c2, .6)), 6), s.l('M150,392 Q186,440 206,520', trim, 4))); s.p('M214,384 Q256,414 298,384 L286,430 Q256,448 226,430Z', s.lg(lum(c2, 1.3), c2), 6); gemme(s, 256, 428, x, 12)
    elif g == 'fourrure':
        buste(s, c1, lum(c1, .45))
        for k in range(3):
            for i in range(17): a = math.radians(188+i*10.2); r = 168-k*26; X, Y = 256+math.cos(a)*-r, 372-math.sin(a)*(46-k*6)*1.0+k*14; s.p(f'M{X-17:.0f},{Y-8:.0f} Q{X+math.cos(a)*-10:.0f},{Y+50:.0f} {X+math.cos(a)*-22:.0f},{Y+62:.0f} Q{X+20:.0f},{Y+34:.0f} {X+17:.0f},{Y-8:.0f}Z', s.lg(lum(c2, 1.5), c2, lum(c2, .55)), 4.5)
    elif g == 'cape':
        buste(s, c1, lum(c1, .45)); s.mir(lambda: (s.p('M178,372 C120,384 60,404 22,520 L170,520 C164,460 176,410 214,388Z', s.lg(lum(c2, 1.2), lum(c2, .45)), 8), s.l('M60,520 Q84,440 140,400 M112,520 Q124,450 164,402', INK, 4, .4))); s.l('M180,386 Q256,436 332,386', trim, 9); gemme(s, 180, 388, x, 11); gemme(s, 332, 388, x, 11)
    elif g == 'plumes':
        buste(s, c1, lum(c1, .45))
        def f():
            for k in range(3):
                for i in range(7): X, Y, a = 190-i*25+k*6, 372+i*8+k*24, 38+i*9; s.p('M0,0 Q16,26 4,64 Q-16,34 0,0Z', s.lg(lum(c2, 1.4), c2, lum(c2, .45)), 4.5, x=f'transform="translate({X},{Y}) rotate({a}) scale({1.1-k*.1})"')
        s.mir(f); gemme(s, 256, 420, x, 13)
    elif g == 'nue':
        buste(s, c1, lum(c1, .5)); s.l('M256,410 L256,500 M176,470 Q216,500 250,470 M336,470 Q296,500 262,470', lum(c1, .4), 6, .8); s.p('M120,392 L170,376 L380,520 L300,520Z', s.lg(lum(c2, 1.2), lum(c2, .5)), 7); s.c(236, 444, 15, trim, 6)
    elif g == 'manteau':
        buste(s, lum(c1, .5), lum(c1, .25)); s.mir(lambda: (s.p('M176,370 L240,520 L60,520 C64,440 104,396 176,370Z', s.lg(c1, lum(c1, .5)), 8), s.p('M180,366 L128,384 L150,420 L128,436 L226,520 L250,520Z', s.lg(lum(c2, 1.25), lum(c2, .6)), 7), [s.c(150+i*18, 462+i*26, 7, trim, 4) for i in range(2)])); s.p('M214,388 L256,424 L298,388 L284,470 L256,520 L228,470Z', '#f4ead8', 6); s.p('M238,404 L274,404 L266,424 L278,480 L256,504 L234,480 L246,424Z', s.lg(lum(x, 1.2), lum(x, .5)), 5)
    else: buste(s, c1, lum(c1, .45)); s.l('M196,380 Q256,430 316,380', trim, 10); s.l('M256,418 L256,520', trim, 6, .8)

# ── Cheveux ──
def cheveux_dos(s, g, c):
    a, b = lum(c, 1.15), lum(c, .45)
    if g in ('long', 'ondule', 'tresses'):
        s.p('M256,60 C140,60 128,170 134,270 C138,340 96,392 84,452 C130,440 150,420 168,392 L344,392 C362,420 382,440 428,452 C416,392 374,340 378,270 C384,170 372,60 256,60Z', s.lg(a, c, b), 8); s.l('M150,200 Q148,310 116,420 M170,300 Q166,370 146,410 M362,200 Q364,310 396,420 M342,300 Q346,370 366,410', b, 6, .7)
    if g == 'queue': s.p('M300,90 C400,40 460,120 430,230 C420,300 440,350 470,390 C410,384 372,340 378,260 C382,200 360,150 300,140Z', s.lg(a, c, b), 7); s.l('M330,110 Q410,110 404,230 Q404,310 436,366', b, 5, .7); s.p('M292,84 L330,92 L322,142 L288,134Z', '#c89030', 6)
    if g == 'chignon': s.c(256, 62, 50, s.rg(a, c, b), 8); s.l('M226,50 Q256,24 290,56 M220,70 Q256,40 292,78', b, 5, .7)
    if g == 'criniere':
        for i in range(19): t = math.radians(-205+i*12.8); L = 196-abs(i-9)*3; s.p(f'M{256+math.cos(t-.13)*96:.0f},{214+math.sin(t-.13)*96:.0f} L{256+math.cos(t+.04)*L:.0f},{206+math.sin(t+.04)*L:.0f} L{256+math.cos(t+.13)*96:.0f},{214+math.sin(t+.13)*96:.0f}Z', s.lg(c, a, a=math.degrees(t)), 6)
def cheveux(s, g, c):
    a, b = lum(c, 1.2), lum(c, .5)
    if g == 'chauve': return s.p('M176,180 C174,90 338,90 336,180 C316,120 196,120 176,180Z', '#fff', 0, op=.16)
    f = {'court': 'M160,212 C146,110 190,62 258,60 C328,62 364,112 352,212 C346,188 340,170 328,158 C306,166 282,160 268,144 C244,168 206,168 184,160 C172,174 166,190 160,212Z',
         'mi': 'M150,300 C128,180 148,62 258,58 C366,62 384,180 362,300 C348,282 344,232 336,176 C310,178 280,160 264,128 C244,164 206,182 178,180 C170,232 164,282 150,300Z',
         'long': 'M152,290 C132,170 156,60 256,58 C356,60 380,170 360,290 C350,240 344,200 330,168 C300,160 272,140 256,104 C240,140 212,160 182,168 C168,200 162,240 152,290Z',
         'crete': 'M168,196 L150,140 L182,152 L176,92 L214,122 L220,52 L256,104 L292,52 L298,122 L336,92 L330,152 L362,140 L344,196 C320,150 192,150 168,196Z',
         'boucles': None}.get({'queue': 'court', 'chignon': 'long', 'ondule': 'mi', 'tresses': 'long', 'criniere': 'crete'}.get(g, g))
    if f is None:
        for i in range(15): t = math.radians(-200+i*15.7); s.c(256+math.cos(t)*92, 186+math.sin(t)*96, 29, s.rg(a, c, b, cx=.35, cy=.3, r=.8), 6)
        for i in range(6): s.c(190+i*27, 132+abs(i-2.5)*9, 24, s.rg(a, c, b, cx=.35, cy=.3, r=.8), 6)
        return
    s.p(f, s.lg(a, c, b), 8); s.clip(f); s.p('M186,110 Q256,70 326,110 L316,126 Q256,92 196,126Z', '#fff', 0, op=.28); s.l('M206,70 Q186,110 184,160 M240,62 Q226,110 232,150 M300,70 Q326,110 332,160 M276,62 Q288,100 286,150', b, 5, .7); s.e()
    if g == 'tresses': s.mir(lambda: [s.c(140-i*3, 300+i*27, 17, s.rg(a, c, b), 5.5) for i in range(6)]); s.mir(lambda: s.c(122, 466, 9, '#e8b040', 4))
def barbe(s, c, longue=0):
    a, b = lum(c, 1.2), lum(c, .5)
    if longue: s.p('M172,214 C166,270 172,310 190,336 C196,410 232,452 256,492 C280,452 316,410 322,336 C340,310 346,270 340,214 C336,268 314,280 286,276 Q256,264 226,276 C198,280 176,268 172,214Z', s.lg(a, c, b), 7); s.l('M204,320 Q218,390 246,446 M308,320 Q294,390 266,446 M232,330 Q238,390 256,450 M280,330 Q274,390 256,450', b, 4.5, .8)
    else: s.p('M174,232 C180,290 210,294 226,278 Q256,262 286,278 C302,294 332,290 338,232 C344,290 320,326 296,338 Q256,368 216,338 C192,326 168,290 174,232Z', s.lg(c, b), 7); s.l('M206,312 Q222,334 240,344 M306,312 Q290,334 272,344', a, 4, .6)
    s.p('M256,272 Q224,262 202,286 Q228,296 256,284 Q284,296 310,286 Q288,262 256,272Z', s.lg(a, c), 5)

# ── Coiffes (tête 172–340, yeux y = 224) ──
def bijou(s, x, y, c, r=12): gemme(s, x, y, c, r)
def plume(s, x, y, a, k, c, w=1): s.p('M0,0 C-26,-40 -22,-110 6,-150 C30,-104 26,-40 0,0Z', s.lg(lum(c, 1.5), c, lum(c, .5)), 6/k, x=f'transform="translate({x},{y}) rotate({a}) scale({k*w},{k})"'); s.l('M0,-6 Q4,-70 6,-138', lum(c, .4), 3.5/k, .7, f'transform="translate({x},{y}) rotate({a}) scale({k*w},{k})"')
def h_couronne(s, k):
    m = s.lg(*OR); s.p('M158,150 L146,62 L196,104 L222,40 L256,92 L290,40 L316,104 L366,62 L354,150 Q256,116 158,150Z', m, 8); s.l('M166,136 Q256,102 346,136', '#fff', 4, .6); [s.c(x, y, 9, OR[0], 5) for x, y in ((146, 60), (222, 38), (290, 38), (366, 60))]; bijou(s, 256, 112, k.x, 14); bijou(s, 204, 122, '#ff4a5a', 8); bijou(s, 308, 122, '#ff4a5a', 8)
def h_diademe(s, k):
    m = s.lg(*k.metal); s.p('M166,172 Q210,128 246,138 L256,84 L266,138 Q302,128 346,172 Q300,152 256,158 Q212,152 166,172Z', m, 7); s.mir(lambda: (s.p('M206,142 L198,104 L224,134Z', m, 5), s.p('M182,154 L170,124 L200,146Z', m, 5))); bijou(s, 256, 128, k.x, 14)
def h_heaume(s, k):
    a, b = lum(k.c1, 1.55), lum(k.c1, .5); m = s.lg('#f4f6fc', mix('#a8b0c0', a, .5), mix('#3a4054', b, .5), a=60)
    for i in range(7): t = math.radians(-150+i*20); L = 150+10*(i % 2); s.p(f'M{250+i*2},84 Q{256+math.cos(t)*L*.6:.0f},{60+math.sin(t)*L*.9:.0f} {256+math.cos(t)*L+40:.0f},{96+math.sin(t)*L*.6:.0f} Q{256+math.cos(t)*40:.0f},{80} 268,96Z', s.lg(lum(k.c2, 1.4), lum(k.c2, .5)), 5)
    s.p('M150,250 C136,120 190,66 256,64 C322,66 376,120 362,250 C360,310 326,352 256,374 C186,352 152,310 150,250Z', m, 8); s.p('M166,206 Q214,196 246,232 L246,352 Q190,336 172,290Z M346,206 Q298,196 266,232 L266,352 Q322,336 340,290Z', mix('#5a6074', b, .5), 6); s.p('M170,206 Q216,200 246,228 Q214,252 178,238Z M342,206 Q296,200 266,228 Q298,252 334,238Z', '#08060c', 6)
    for m_ in (1, -1): oeil_feu(s, 256-44*m_, 226, k.x, 8, 22, 11, m_)
    s.mir(lambda: [s.l(f'M{196+i*17},{276+i*4} L{200+i*16},{318+i*6}', INK, 6) for i in range(3)]); s.p('M246,64 L266,64 L272,230 L256,366 L240,230Z', s.lg(*k.metal), 6); s.l('M152,178 Q200,150 246,160 M360,178 Q312,150 266,160', k.metal[1], 7); s.l('M176,128 Q196,96 232,86', '#fff', 7, .6)
def h_chapeau(s, k):
    plume(s, 330, 130, 62, 1.15, k.x); d = lum(k.c1, .55); s.p('M178,140 C172,70 196,48 256,46 C316,48 340,70 334,140Z', s.lg(lum(d, 1.3), d), 8); s.p('M30,150 C90,196 190,140 256,140 C322,140 422,196 482,150 C470,206 380,200 330,188 Q256,170 182,188 C132,200 42,206 30,150Z', s.lg(lum(d, 1.25), lum(d, .6)), 8); s.p('M176,122 Q256,100 336,122 L334,148 Q256,128 178,148Z', s.lg(lum(k.c2, 1.2), k.c2), 6); s.p('M238,110 L274,110 L274,144 L238,144Z', s.lg(*OR), 5); s.l('M62,166 Q150,180 230,152', '#fff', 5, .25)
def h_sorcier(s, k):
    d = k.c1 if lum(k.c1, 1) else '#333'; s.p('M170,150 C190,90 214,30 290,2 C330,-8 372,20 384,54 C356,36 330,40 318,60 C330,100 340,124 344,150Z', s.lg(lum(d, 1.35), d, lum(d, .5)), 8); s.p('M40,168 C110,120 180,128 256,128 C332,128 402,120 472,168 C430,208 340,192 256,184 C172,192 82,208 40,168Z', s.lg(lum(d, 1.2), lum(d, .5)), 8); s.p('M172,128 Q256,100 344,130 L346,154 Q256,128 168,154Z', s.lg(lum(k.c2, 1.3), k.c2), 6); etoile(s, 256, 84, 20, k.x, 1, 5, .45); etoile(s, 300, 46, 11, k.x, .9, 5, .45); s.p('M238,112 L276,112 L276,150 L238,150Z', s.lg(*OR), 5)
def h_cornes(s, k):
    s.mir(lambda: (s.p('M166,140 C110,144 66,120 50,40 C84,76 124,84 176,96Z', s.lg('#fffaf0', '#d8c8a0', '#7a6440'), 8), s.l('M84,92 L96,76 M112,110 L122,88 M140,120 L146,94', '#7a6440', 5), s.p('M150,146 L186,148 L188,92 L158,92Z', s.lg(*OR), 6))); s.p('M150,190 C146,84 206,52 256,50 C306,52 366,84 362,190 Q256,144 150,190Z', s.lg('#eef2f8', '#8a92a4', '#3e4456'), 8); s.p('M144,196 Q256,136 368,196 L366,166 Q256,106 146,166Z', s.lg(*OR), 7); s.p('M242,52 L270,52 L274,150 L268,234 L256,250 L244,234 L238,150Z', s.lg(*OR), 6); s.mir(lambda: [s.c(166+i*24, 172-i*9, 5, INK) for i in range(3)])
def h_nemes(s, k):
    c = k.c2; s.p('M256,54 C150,54 118,140 112,230 C108,300 92,350 88,410 L176,420 L180,206 Q256,150 332,206 L336,420 L424,410 C420,350 404,300 400,230 C394,140 362,54 256,54Z', s.lg(*OR), 8)
    def f():
        for i in range(8): y = 150+i*34; s.p(f'M{126-i*4},{y} L{178},{y+8} L{178},{y+24} L{122-i*4},{y+16}Z', c, 3.5)
        [s.p(f'M{240-i*26},{62+i*i*3} Q{206-i*24},{110+i*10} {196-i*12},{166+i*4} L{186-i*10},{176+i*4} Q{190-i*26},{110+i*8} {226-i*26},{66+i*i*4}Z', c, 3) for i in range(3)]
    s.mir(f); s.p('M172,178 Q256,126 340,178 L336,202 Q256,152 176,202Z', s.lg(*OR), 6); s.p('M256,168 C236,140 240,112 256,96 C244,84 252,58 270,62 C292,66 284,92 274,104 C284,124 278,146 256,168Z', s.lg(*OR), 6); s.c(268, 76, 4, k.x, 3)
def h_turban(s, k):
    c = k.c2; plume(s, 262, 90, 6, .8, '#f4efe4')
    for i, (x, y, r, a) in enumerate(((200, 150, 74, -24), (312, 150, 74, 24), (214, 108, 70, -14), (298, 108, 70, 14), (256, 80, 66, 0), (256, 152, 84, 0))): s.p(f'M{-r},10 Q0,-54 {r},10 Q0,34 {-r},10Z', s.lg(lum(c, 1.4), c, lum(c, .5)), 7, x=f'transform="translate({x},{y}) rotate({a})"'); s.l(f'M{-r*.7},4 Q0,-30 {r*.7},4', lum(c, .45), 4, .6, f'transform="translate({x},{y}) rotate({a})"')
    s.c(256, 134, 25, s.lg(*OR), 6); bijou(s, 256, 134, k.x, 13)
def h_beret(s, k):
    plume(s, 150, 110, -62, 1.05, k.c2); s.p('M140,160 C90,110 150,46 266,52 C380,56 424,110 372,154 Q256,120 140,160Z', s.lg(lum(k.c1, 1.35), k.c1, lum(k.c1, .5)), 8); s.p('M160,170 Q256,120 352,166 L350,146 Q256,104 156,150Z', s.lg(k.c2, lum(k.c2, .5)), 6); s.l('M176,92 Q240,66 320,78', '#fff', 6, .3); s.c(160, 120, 13, s.lg(*OR), 5)
def h_lunettes(s, k):
    s.p('M156,176 Q256,128 356,176 L354,150 Q256,102 158,150Z', s.lg('#a06a38', '#4a2a12'), 7); s.mir(lambda: (s.c(212, 146, 36, s.lg(*OR), 7), s.c(212, 146, 25, s.rg('#fff', k.x, lum(k.x, .4), cx=.35, cy=.3, r=.8), 6), s.l('M198,138 Q204,126 216,126', '#fff', 5, .9))); s.p('M244,138 L268,138 L268,154 L244,154Z', s.lg(*OR), 5)
def h_loup(s, k):
    c = '#7a7268'; s.p('M256,40 C140,46 104,150 108,260 C108,330 84,380 60,420 L176,404 C160,330 164,250 184,190 Q256,140 328,190 C348,250 352,330 336,404 L452,420 C428,380 404,330 404,260 C408,150 372,46 256,40Z', s.lg('#b8b0a4', c, '#3a342c'), 8)
    s.mir(lambda: (s.p('M150,120 L112,10 L214,74Z', s.lg('#a8a094', '#4a443c'), 7), s.p('M152,96 L134,40 L190,76Z', '#e8b8a8', 4), s.p('M188,112 Q214,96 236,122 Q212,136 196,126Z', k.x, 6), s.c(216, 116, 5, INK), [s.l(f'M{126-i*6},{210+i*50} l-22,40', '#3a342c', 5, .6) for i in range(4)])); s.p('M214,138 Q256,96 298,138 L282,184 Q256,200 230,184Z', s.lg('#d8d0c4', '#8a8274'), 7); s.p('M238,168 Q256,156 274,168 Q270,188 256,190 Q242,188 238,168Z', INK, 3); s.mir(lambda: [s.p(f'M{186+i*18},{184-i*7} l8,-3 l0,22Z', '#fffaf0', 3.5) for i in range(3)])
def h_cimier(s, k):
    for i in range(17): t = math.radians(-172+i*10.2); s.p(f'M{256+math.cos(t-.07)*90:.0f},{160+math.sin(t-.07)*96:.0f} L{256+math.cos(t-.05)*152:.0f},{156+math.sin(t-.05)*150:.0f} L{256+math.cos(t+.05)*152:.0f},{156+math.sin(t+.05)*150:.0f} L{256+math.cos(t+.07)*90:.0f},{160+math.sin(t+.07)*96:.0f}Z', s.lg('#ff6a4a', '#a01a14', a=math.degrees(t)+180), 4)
    s.p('M148,330 C130,160 176,62 256,60 C336,62 382,160 364,330 L320,352 L312,246 Q292,188 262,200 L256,286 L250,200 Q220,188 200,246 L192,352Z', s.lg(*OR), 8); s.l('M172,160 Q196,92 246,80', '#fff', 7, .6); s.mir(lambda: s.l('M166,310 Q164,210 200,180', '#8a5a10', 5, .7)); bijou(s, 256, 128, k.x, 12)
def h_plumes(s, k):
    for i in range(13): a = -78+i*13; plume(s, 256+math.sin(math.radians(a))*92, 168-math.cos(math.radians(a))*64, a, .98 if i % 2 == 0 else .8, '#f4efe4' if i % 2 == 0 else k.c2, 1.1)
    s.p('M160,178 Q256,112 352,178 L350,146 Q256,80 162,146Z', s.lg(lum(k.c2, 1.3), lum(k.c2, .6)), 7); [s.p(f'M{186+i*35},{150-(2-abs(i-2))*11} l12,-13 l12,13 l-12,13Z', (k.x, '#f4efe4')[i % 2], 4) for i in range(5)]; s.mir(lambda: (s.l('M170,180 L150,260', INK, 7), s.l('M170,180 L150,260', '#c89050', 3.5), s.c(148, 268, 9, k.x, 4)))
def h_cristaux(s, k):
    for i, (x, h, a) in enumerate(((176, 74, -30), (338, 74, 30), (206, 104, -17), (306, 104, 17), (256, 138, 0), (232, 84, -8), (282, 84, 8))): s.p(f'M-15,0 L-15,{-h*.68} L0,{-h} L15,{-h*.68} L15,0Z', s.lg('#fff', lum(k.x, 1.3), k.x, lum(k.x, .5)), 6, x=f'transform="translate({x},{166-(40-abs(x-256)*.42)}) rotate({a})"'); s.l(f'M-5,-4 L-5,{-h*.66} L0,{-h+8}', '#fff', 3.5, .7, f'transform="translate({x},{166-(40-abs(x-256)*.42)}) rotate({a})"')
    s.p('M162,176 Q256,116 350,176 L348,154 Q256,96 164,154Z', s.lg(*k.metal), 6)
def h_soleil(s, k):
    h_diademe(s, k)
def d_soleil(s, k):
    s.g(f'transform="rotate({360/8*T(s):.1f} 256 190)"'); [s.p('M238,30 L256,-36 L274,30Z', s.lg('#fff4b8', k.x), 6, x=f'transform="rotate({i*22.5} 256 190)"') if i % 2 == 0 else s.p('M247,34 L256,0 L265,34Z', s.lg(*OR), 5, x=f'transform="rotate({i*22.5} 256 190)"') for i in range(16)]; s.e(); s.c(256, 190, 156, 'none', 24); s.c(256, 190, 156, 'none', 13, OR[1]); s.c(256, 190, 159, 'none', 3, OR[0])
def h_lauriers(s, k):
    c = OR if k.au else ('#d8ffa0', '#6ab03a', '#2a5a1a')
    def f():
        for i in range(8): t = math.radians(-96-i*13.5); X, Y = 256+math.cos(t)*100, 206+math.sin(t)*92; [s.p('M0,0 Q15,-15 0,-42 Q-15,-15 0,0Z', s.lg(*c), 4.5, x=f'transform="translate({X:.0f},{Y:.0f}) rotate({-62-i*13+q})"') for q in (-26, 30)]
    s.mir(f); bijou(s, 256, 112, k.x, 10)
def h_flammes(s, k):
    for c, kx, w in ((lum(k.x, .8), 1, 0), (k.x, .78, 0), ('#fff4b0', .45, 0)):
        for i in range(9): X = 164+i*23; h = (74, 118, 90, 138, 104, 140, 92, 120, 74)[i]*kx*(1+.13*onde(s, 2, i*.29)); Y = 168-(1-((X-256)/110)**2)*44; u = 9*onde(s, 1, i*.4); s.p(f'M{X-19*kx:.0f},{Y:.0f} Q{X-20*kx:.0f},{Y-h*.5:.0f} {X+u:.0f},{Y-h:.0f} Q{X+20*kx:.0f},{Y-h*.5:.0f} {X+19*kx:.0f},{Y:.0f}Z', c, 5 if kx == 1 else 0, op=1 if kx == 1 else .9)
    s.p('M160,178 Q256,118 352,178 L350,156 Q256,98 162,156Z', s.lg(*k.metal), 6)
def rose(s, x, y, r, c):
    a, b = lum(c, 1.3), lum(c, .45)
    for i in range(6): t = math.radians(i*60+15); s.c(x+math.cos(t)*r*.62, y+math.sin(t)*r*.62, r*.58, s.rg(a, c, b), 4.5)
    s.c(x, y, r*.6, s.rg(a, b), 4); s.l(f'M{x-r*.3:.0f},{y} Q{x},{y-r*.42:.0f} {x+r*.28:.0f},{y-r*.05:.0f} Q{x+r*.1:.0f},{y+r*.32:.0f} {x-r*.14:.0f},{y+r*.1:.0f}', INK, 3.5, .8)
def h_fleurs(s, k):
    for i in range(10): t = math.radians(-168+i*17.4); s.p('M0,-36 Q19,-10 0,18 Q-19,-10 0,-36Z', s.lg('#8ad86a', '#2a6a34'), 5, x=f'transform="translate({256+math.cos(t)*104:.0f},{196+math.sin(t)*112:.0f}) rotate({-78+i*17.4:.0f})"')
    for i in range(7): t = math.radians(-162+i*24); rose(s, 256+math.cos(t)*94, 190+math.sin(t)*92, 36 if i % 2 else 28, (k.x, '#fff0f0', k.c2)[i % 3])
def h_bois(s, k):
    def f(): d = 'M198,124 C176,80 116,92 92,26 M146,82 C142,46 158,26 146,0 M112,72 C86,76 58,58 44,26 M172,98 C178,66 198,54 198,22'; s.l(d, INK, 27); s.l(d, '#a07c4c', 15); s.l(d, '#e0c090', 4, .7)
    s.mir(f); [s.p('M0,-26 Q18,-6 0,22 Q-18,-6 0,-26Z', s.lg('#c8f06a', '#3a8a2a') if not k.sp else s.lg('#f0b04a', '#8a4a1a'), 4.5, x=f'transform="translate({256+math.cos(t)*102:.0f},{200+math.sin(t)*92:.0f}) rotate({i*20-80+(20 if i%2 else -20)})"') for i in range(9) for t in [math.radians(-170+i*20)]]; bijou(s, 256, 116, k.x, 11)
def h_lune(s, k):
    h_diademe(s, k); d = 'M256,92 C206,92 170,58 166,8 C190,48 222,58 256,58 C290,58 322,48 346,8 C342,58 306,92 256,92Z'; s.p(d, k.x, 18, k.x, .6, s.blur(8)); s.p(d, s.lg('#ffffff', lum(k.x, 1.5), k.x), 7); etoile(s, 256, 34, 20+2*onde(s), '#fff', 1, 4, .3)
def h_masque(s, k):
    c = '#f4efe6' if k.race == 'nephilim' else '#d02a2a' if k.key != 'venin' else k.c2; s.p('M172,246 Q214,262 246,250 L256,236 L266,250 Q298,262 340,246 C340,300 312,336 256,352 C200,336 172,300 172,246Z', s.lg(lum(c, 1.35), c, lum(c, .5)), 8); s.p('M206,290 Q256,270 306,290 Q300,330 256,334 Q212,330 206,290Z', '#14060a', 6); s.mir(lambda: (s.p('M214,290 L232,284 L226,262Z', '#fffaf0', 3.5), s.p('M236,328 L248,330 L243,306Z', '#fffaf0', 3.5), s.l('M178,262 Q196,276 200,296', lum(c, .4), 5))); s.l('M222,308 L290,308', '#fffaf0', 4, .7); s.mir(lambda: s.p('M176,186 Q206,160 244,190 L240,202 Q206,178 180,200Z', s.lg(*OR), 5))
def h_citrouille(s, k):
    s.p('M240,84 C232,50 246,26 284,18 L296,38 C272,44 270,60 274,86Z', s.lg('#a8c85a', '#3a5a1a'), 7)
    for x, w, r in ((256, 60, 0), (196, 62, -6), (316, 62, 6), (150, 50, -12), (362, 50, 12), (226, 52, -3), (286, 52, 3)): s.p(f'M{x},76 C{x-w*1.1:.0f},84 {x-w*1.2:.0f},330 {x},350 C{x+w*1.2:.0f},330 {x+w*1.1:.0f},84 {x},76Z', s.lg('#ffb04a', '#f07a1c', '#9a3a08'), 7, x=f'transform="rotate({r} 256 350)"')
    g = s.rg('#fffbd0', k.x, lum(k.x, .7), cy=.6); s.mir(lambda: (s.p('M166,226 L236,240 L206,184Z', k.x, 16, k.x, .6, s.blur(8)), s.p('M166,226 L236,240 L206,184Z', g, 7))); s.p('M244,254 L268,254 L256,236Z', g, 5); d = 'M160,262 L192,278 L204,264 L222,286 L240,272 L256,290 L272,272 L290,286 L308,264 L320,278 L352,262 C340,316 304,336 256,338 C208,336 172,316 160,262Z'; s.p(d, k.x, 16, k.x, .6, s.blur(8)); s.p(d, g, 7)
def h_cagoule(s, k):
    s.p('M256,0 C200,60 148,130 146,240 C146,310 186,352 256,372 C326,352 366,310 366,240 C364,130 312,60 256,0Z', s.lg('#5a4c40', '#2a221c', '#120e0c'), 8); s.l('M220,70 Q180,140 176,240 M292,70 Q332,140 336,240', INK, 5, .6)
    for m in (1, -1): s.p(f'M{256-74*m},216 Q{256-44*m},196 {256-14*m},228 Q{256-44*m},250 {256-74*m},216Z', '#050304', 6); oeil_feu(s, 256-44*m, 224, k.x, 8, 19, 10, m)
    [s.l(f'M{214+i*14},{296+(3-abs(i-3))*3} l0,18', '#8a8078', 5) for i in range(7)]; s.l('M204,306 Q256,322 308,306', INK, 5)
def h_corbeau(s, k):
    for i in range(15): a = -98+i*14; plume(s, 256+math.sin(math.radians(a))*104, 190-math.cos(math.radians(a))*84, a, .62, '#26223a' if i % 2 else '#4a4468')
    s.p('M158,214 C146,110 196,74 256,72 C316,74 366,110 354,214 C330,226 306,232 290,250 L264,336 Q256,350 248,336 L222,250 C206,232 182,226 158,214Z', s.lg('#fffaf0', '#d8caa4', '#8a7448'), 8); s.l('M256,250 L256,330 M236,262 Q242,300 250,326', '#7a6438', 4, .7)
    for m in (1, -1): s.c(256-46*m, 190, 30, '#0a060c', 6); oeil_feu(s, 256-46*m, 190, k.x, 6, 19, 11, m)
    s.l('M262,90 L254,118 L268,136', INK, 4)
def h_gibus(s, k):
    d = '#2a2630'; s.p('M168,150 L154,10 Q256,-14 358,10 L344,150Z', s.lg('#5a5468', d, '#100c16'), 8); s.p('M96,150 Q256,104 416,150 Q396,190 256,172 Q116,190 96,150Z', s.lg('#4a4456', '#100c16'), 8); s.p('M163,108 Q256,86 349,108 L345,140 Q256,118 167,140Z', s.lg(lum(k.c2, 1.3), lum(k.c2, .6)), 6); s.g('transform="rotate(12 318 84)"'); s.p('M298,50 L338,50 L338,110 L298,110Z', '#fffaf0', 5); s.p('M318,64 L328,80 L318,96 L308,80Z', k.x, 0); s.e(); s.l('M180,30 L190,96', '#fff', 8, .3)
def h_arlequin(s, k):
    for d, c in (('M256,60 C200,0 130,10 84,64 C66,90 60,120 44,140 C100,130 150,140 176,170Z', k.x), ('M256,60 C312,0 382,10 428,64 C446,90 452,120 468,140 C412,130 362,140 336,170Z', lum(k.c2, 1.2) if k.c2 > '#333333' else '#3a3450'), ('M196,150 C190,80 220,20 262,-10 C276,40 310,90 316,150Z', '#f4eee8')): s.p(d, s.lg(lum(c, 1.3), c, lum(c, .5)), 8)
    s.p('M156,180 Q256,120 356,180 L352,150 Q256,92 160,150Z', s.lg(*OR), 7); [s.c(x, y+3*onde(s, 2, x/99), 15, s.lg(*OR), 6) for x, y in ((42, 144), (470, 144), (262, 6))]; s.p('M298,206 L318,242 L298,286 L278,242Z', k.x, 4, op=.75)
def h_bandeau(s, k):
    s.p('M340,150 C400,150 430,190 470,180 C440,220 400,216 350,186Z', s.lg(k.c2, lum(k.c2, .5)), 6); s.p('M158,190 Q256,136 354,190 L352,150 Q256,96 160,150Z', s.lg(lum(k.c2, 1.35), k.c2, lum(k.c2, .6)), 7); s.p('M206,134 Q256,116 306,134 L304,160 Q256,142 208,160Z', s.lg(*k.metal), 6); etoile(s, 256, 141, 11, k.x, 1, 4, .4)
def h_ailes(s, k):
    def f(): [s.p('M0,0 C-30,-36 -36,-100 -10,-140 C14,-100 20,-40 0,0Z', s.lg('#fff', '#e8e4dc', '#a8a294'), 5.5, x=f'transform="translate({166-i*5},{150+i*12}) rotate({-16-i*17}) scale({1.06-i*.12})"') for i in range(5)]
    s.mir(f); s.p('M150,196 C144,92 204,58 256,56 C308,58 368,92 362,196 Q310,152 256,206 Q202,152 150,196Z', s.lg(*k.metal), 8); s.p('M240,58 L272,58 L268,150 L256,206 L244,150Z', s.lg(lum(k.c2, 1.3), k.c2), 6); s.l('M176,130 Q196,88 232,76', '#fff', 7, .6); bijou(s, 256, 126, k.x, 13)
COIFFE = {n[2:]: f for n, f in list(globals().items()) if n.startswith('h_')}
PLEIN = {'heaume', 'citrouille', 'cagoule', 'corbeau'}                # couvrent le visage
SUR = {'chapeau', 'sorcier', 'nemes', 'turban', 'beret', 'loup', 'cornes', 'gibus', 'arlequin', 'ailes', 'cimier'}   # couvrent le sommet

# ── Objets de premier plan ──
def objet(s, g, k):
    """Objet tenu, en bas à droite (x ~ 400, y ~ 420)."""
    s.g('transform="translate(408,392)"'); m = s.lg(*k.metal); x = k.x
    if g == 'livre': s.p('M-72,-20 Q-36,-44 0,-22 Q36,-44 72,-20 L72,64 Q36,40 0,62 Q-36,40 -72,64Z', s.lg(k.c2, lum(k.c2, .5)), 7); s.p('M-62,-22 Q-34,-40 -2,-20 L-2,50 Q-34,32 -62,50Z M62,-22 Q34,-40 2,-20 L2,50 Q34,32 62,50Z', '#f8f0d8', 5); [s.l(f'M{q*50},{-6+i*15} Q{q*30},{-16+i*15} {q*12},{-4+i*15}', x, 4) for q in (-1, 1) for i in range(3)]
    elif g == 'fiole': s.p('M-14,-64 L14,-64 L14,-26 C52,-10 56,58 0,62 C-56,58 -52,-10 -14,-26Z', '#dff4f0', 7, op=.95); s.c(0, 20, 50, x, op=.5, x=s.blur(8)); s.p('M-38,8 Q0,-8 38,8 C42,48 20,56 0,56 C-20,56 -42,48 -38,8Z', s.lg(lum(x, 1.5), x), 0); s.p('M-17,-80 L17,-80 L15,-60 L-15,-60Z', '#a87040', 6); [s.c((-12, 10, 0)[i], 30-i*14, 5-i, '#fff', op=.8) for i in range(3)]
    elif g == 'orbe': s.c(0, 0, 62, x, op=.6, x=s.blur(14)); s.c(0, 0, 44, s.rg('#fff', lum(x, 1.3), x, lum(x, .4), cx=.35, cy=.3, r=.8), 7); s.g(f'transform="rotate({-20+360*T(s):.0f})"' if hasattr(s, 't') else 'transform="rotate(-20)"'); s.c(0, 0, 68, 'none', 12, INK, 1, 20); s.c(0, 0, 68, 'none', 6, k.metal[1], 1, 20); s.e()
    elif g == 'eventail': [s.p('M0,70 L-16,-64 L16,-64Z', s.lg(lum((k.c2, k.c1)[i % 2], 1.3), (k.c2, k.c1)[i % 2]), 5, x=f'transform="rotate({i*14-56} 0 70)"') for i in range(9)]; s.c(0, 66, 8, x, 4)
    elif g == 'rose': s.l('M0,20 Q-10,70 6,120', INK, 13); s.l('M0,20 Q-10,70 6,120', '#4a9a3a', 7); rose(s, 0, -6, 44, x)
    elif g == 'dague': s.g('transform="rotate(28)"'); s.p('M-13,-110 L0,-140 L13,-110 L11,10 L-11,10Z', s.lg('#fff', '#b8c0d0', '#5a6278', a=0), 6); s.l('M0,-118 L0,4', '#fff', 3, .7); s.p('M-36,8 L36,8 L30,24 L-30,24Z', m, 6); s.p('M-9,24 L9,24 L9,70 L-9,70Z', '#6a3a1c', 6); s.c(0, 78, 12, x, 5); s.e()
    elif g == 'hache': s.g('transform="rotate(20)"'); s.p('M-9,-130 L9,-130 L9,120 L-9,120Z', s.lg('#a8703c', '#5a3416', a=0), 6); s.p('M8,-118 C60,-140 92,-110 96,-66 C92,-22 60,8 8,-14Z', s.lg('#fff', '#a8b0c0', '#4a5068', a=0), 7); s.p('M-8,-98 L-44,-66 L-8,-34Z', s.lg('#fff', '#a8b0c0'), 6); s.c(0, -66, 14, x, 5); s.e()
    elif g == 'baton': s.g('transform="rotate(8)"'); s.p('M-8,-60 L8,-60 L9,130 L-9,130Z', s.lg('#a8703c', '#5a3416', a=0), 6); s.p('M-30,-64 C-50,-110 -20,-150 0,-170 C-10,-130 10,-130 0,-170 C20,-150 50,-110 30,-64 L0,-48Z', 'none', 13); s.p('M-30,-64 C-50,-110 -20,-150 0,-164 C20,-150 50,-110 30,-64 L0,-48Z', 'none', 7, k.metal[1]); s.c(0, -98, 32, x, op=.6+.3*onde(s), x=s.blur(10)); s.p('M0,-138 L20,-98 L0,-60 L-20,-98Z', s.lg('#fff', x, lum(x, .5)), 6); s.e()
    elif g == 'faux': s.g('transform="translate(14,-96) rotate(8)"'); s.p('M-8,-200 L8,-200 L9,130 L-9,130Z', s.lg('#8a6a48', '#3a2818', a=0), 6); s.p('M14,-206 C-70,-250 -180,-210 -214,-110 C-150,-170 -70,-170 4,-160Z', s.lg('#fff', '#c0c8d8', '#5a6278'), 7); s.c(0, -184, 11, x, 5); s.e()
    elif g == 'lanterne': s.c(0, 10, 66, x, op=.6+.15*onde(s, 2), x=s.blur(14)); s.p('M-34,-34 L0,-66 L34,-34Z M-30,48 L30,48 L36,64 L-36,64Z', s.lg('#6a5c50', '#2a2018'), 7); s.p('M-28,-34 L28,-34 L30,48 L-30,48Z', s.rg('#fff', lum(x, 1.5), x), 6); s.l('M0,-34 L0,48', INK, 5); s.c(0, -76, 12, 'none', 6)
    elif g == 'sablier': s.p('M-34,-60 L34,-60 L34,-48 Q30,-14 6,0 Q30,14 34,48 L34,60 L-34,60 L-34,48 Q-30,14 -6,0 Q-30,-14 -34,-48Z', '#dff0ff', 7); s.p('M-24,-32 L24,-32 Q16,-12 0,-4 Q-16,-12 -24,-32Z M-26,46 Q0,10 26,46Z', x, 0); s.l('M0,-4 L0,34', x, 4); s.p('M-44,-74 L44,-74 L44,-58 L-44,-58Z M-44,58 L44,58 L44,74 L-44,74Z', s.lg(*OR), 6)
    elif g == 'epee': s.g('transform="rotate(22)"'); s.p('M-18,-170 L0,-204 L18,-170 L16,10 L-16,10Z', s.lg('#fff', '#b8c0d0', '#5a6278', a=0), 7); s.p('M-4,-160 L4,-160 L5,4 L-5,4Z', x, 0, op=.8); s.p('M-54,6 L54,6 L44,28 L-44,28Z', m, 7); s.p('M-10,28 L10,28 L10,90 L-10,90Z', '#4a2a18', 6); s.c(0, 100, 14, x, 5); s.e()
    elif g == 'luth': s.g('transform="translate(14,34) rotate(12) scale(.86)"'); s.p('M-11,-180 L11,-180 L11,-40 L-11,-40Z', '#6a3e1c', 6); s.p('M0,-60 C50,-50 62,20 50,60 C36,100 -36,100 -50,60 C-62,20 -50,-50 0,-60Z', s.lg('#f0b860', '#a8622a'), 8); s.c(0, 14, 18, '#3a1c0c', 5); [s.l(f'M{i*4-6},-176 L{i*5-8},66', '#fff4d0', 1.8) for i in range(4)]; s.e()
    elif g == 'balance': s.l('M0,-90 L0,70 M-64,-64 L64,-64', INK, 14); s.l('M0,-90 L0,70 M-64,-64 L64,-64', OR[1], 7); [(s.l(f'M{q*64},-64 L{q*64-24},0 M{q*64},-64 L{q*64+24},0', OR[1], 3), s.p(f'M{q*64-32},0 L{q*64+32},0 Q{q*64},34 {q*64-32},0Z', s.lg(*OR), 6)) for q in (-1, 1)]; s.c(-64, -8, 14, x, 4); s.c(0, -94, 12, x, 5)
    s.e()
class K:
    def __init__(k, **a): k.__dict__.update(dict(c1='#4a4a6a', c2='#c8a040', x='#ffd060', au=False, sp=False, race='human', key=''), **a); k.metal = OR if k.au else ACIER

# ── Visage complet par race ──
def personnage(s, k, a):
    """a : p peau, c cheveux (genre, couleur), t coiffe, v tenue, o objet, b barbe 0/1/2, y yeux, h dureté, m bouche, mq marque, cr cornes, ai ailes."""
    if a.get('o') == 'faux': s.g(f'transform="translate(18,{4*onde(s):.1f})"'); objet(s, 'faux', k); s.e()
    race, x = k.race, k.x; skin = a.get('p', '#e4b88e'); om, clair = lum(skin, .62), lum(skin, 1.4); hc = a.get('c', ('court', '#4a2a18')); t = a.get('t'); iris = a.get('y', x); hum = a.get('h', 5)
    if t == 'soleil': d_soleil(s, k)
    fl = 5*onde(s)
    if race == 'angel': aile(s, *(a.get('ai') or ('#e8ecf8', '#d0d8f0', '#b0bce0')), dy=fl)
    if race == 'demon' and not a.get('sansailes'): s.g(f'transform="translate(0,{fl:.1f})"'); aile_membrane(s, lum(k.c2, .8), lum(k.c1, .6), 0); s.e()
    if race == 'nephilim': s.g(f'transform="translate(0,{fl:.1f})"'); s.clip('M0,0 L256,0 L256,512 L0,512Z'); aile(s, '#eef0fa', '#d4d8ee', '#b4bce0'); s.e(); aile_membrane(s, lum(k.c2, .8), lum(k.c2, .35), -1); s.e()
    if race != 'spectre': cheveux_dos(s, hc[0], hc[1])
    cor = a.get('cr', 'courbe' if race in ('demon', 'nephilim') else None); tenue(s, a.get('v', ''), k.c1, k.c2, k.metal[1], x)
    if race == 'spectre':
        tete = a.get('tete', 'crane')
        if t not in ('heaume', 'citrouille', 'cagoule'): capuche(s, lum(k.c1, 1.35), lum(k.c1, .5), '#06040a', k.metal[1] if a.get('bord') else None)
        if t not in PLEIN:
            if tete == 'crane': tete_mort(s, skin, lum(skin, .6), x, a.get('fissure', True))
            elif tete == 'ombre': [oeil_feu(s, 256-44*m, 222, x, 9, 31, 17+2*onde(s, 1), m) for m in (1, -1)]; s.glow('M214,292 Q256,312 298,292', x, 4, 5) if a.get('sourire') else None
            else: s.p(FACE, s.lg('#ffffff', skin, lum(skin, .5)), 8); [s.p(f'M{256-74*m},216 Q{256-44*m},190 {256-16*m},224 Q{256-40*m},256 {256-74*m},216Z', '#0a0a18', 6) for m in (1, -1)]; [s.c(256-44*m, 224, 8, x, op=1) for m in (1, -1)]; [s.c(256-44*m, 224, 14, x, op=.7, x=s.blur(6)) for m in (1, -1)]; s.p('M240,282 Q256,266 272,282 Q276,322 256,326 Q236,322 240,282Z', '#0a0a18', 6); s.mir(lambda: s.l('M204,246 Q200,280 210,306', lum(skin, .55), 5, .6))
    elif t not in PLEIN:
        cou(s, skin, om)
        if t not in ('loup', 'nemes'): oreilles(s, skin, om, {'demon': 42, 'nephilim': 16}.get(race, 0))
        visage(s, skin, om, clair); mq = a.get('mq')
        if mq == 'cicatrice': s.l('M300,182 L316,256 M296,204 L316,198 M300,232 L320,226', om, 5)
        if mq == 'guerre': s.mir(lambda: [s.p(f'M184,{246+i*18} L226,{250+i*18} L224,{260+i*18} L186,{256+i*18}Z', k.c2, 0, op=.9) for i in range(2)])
        if mq == 'runes': s.mir(lambda: s.glow('M182,246 L196,262 L188,276 L204,292', x, 3.5, 4)); s.glow('M256,150 L256,178 M246,160 L266,170', x, 3.5, 4)
        if mq == 'taches': s.mir(lambda: [s.c(198+i*11, 256+(i % 2)*8, 3, om, op=.8) for i in range(4)])
        if mq == 'larme': s.p('M214,246 Q226,268 214,276 Q202,268 214,246Z', x, 3.5)
        if mq == 'moitie': s.clip('M256,60 L400,60 L400,360 L256,360Z'); s.p(FACE, k.c2, 0, op=.45); s.e()
        if mq == 'fard': s.mir(lambda: s.p('M180,216 Q206,192 244,214 Q210,206 180,216Z', x, 9, x, .6, s.blur(3)))
        if mq == 'ecailles': s.mir(lambda: [s.p(f'M{186+i*9},{262+j*15+i*4} q7,9 14,0 q-1,13 -7,15 q-6,-2 -7,-15Z', x, 2.5, op=.7) for i in range(3) for j in range(3)])
        iris2 = a.get('y2') or ('#ff4a30' if race == 'nephilim' else iris); clign = hasattr(s, 't') and .44 < s.t < .52
        if clign: s.mir(lambda: s.l('M186,228 Q214,242 240,230', INK, 7))
        elif race == 'demon': oeil_feu(s, 214, 224, iris, hum+4); oeil_feu(s, 298, 224, iris, hum+4, m=-1)
        else: oeil(s, 214, 224, iris, hum); oeil(s, 298, 224, iris2, hum, m=-1)
        if t not in ('lunettes_yeux',): sourcils(s, lum(hc[1], .8), hum+2, 189)
        if t != 'masque': nez(s, om); (None if a.get('b') else bouche(s, a.get('m', 'sourire'), lum(skin, .5)))
        if a.get('b'): barbe(s, hc[1], a['b'] == 2); s.l('M236,300 Q256,308 276,300', INK, 5)
        if a.get('boucle'): s.mir(lambda: s.c(164, 266, 11, 'none', 5, OR[1]))
        if t not in SUR or t in ('cornes', 'ailes'): cheveux(s, hc[0], hc[1]) if t not in ('cornes', 'ailes') else None
        elif t not in ('loup', 'nemes', 'cimier'): s.mir(lambda: s.p('M160,170 C150,230 158,280 176,318 C186,280 180,230 186,176Z', s.lg(hc[1], lum(hc[1], .5)), 6))
    if cor:
        c = a.get('cc', ('#6a4a44', '#2a1614')); P = {'courbe': 'M186,116 C150,96 128,54 142,6 C160,46 192,66 222,96Z', 'belier': 'M192,112 C130,70 66,96 70,166 C74,216 124,222 136,186 C142,160 116,148 106,164 C104,130 150,122 182,150Z', 'haute': 'M192,112 C160,70 176,20 150,-30 C214,6 222,60 222,100Z', 'taureau': 'M180,132 C120,136 70,104 74,30 C96,74 140,86 200,96Z', 'triple': 'M196,104 L168,26 L222,90Z M172,126 L116,68 L194,106Z'}[cor]
        f = lambda: (s.p(P, s.lg(*c[::-1]), 8), s.l({'courbe': 'M152,50 L168,42 M166,78 L184,66', 'belier': 'M100,104 L112,122 M84,140 L104,146 M90,186 L106,176', 'haute': 'M176,30 L196,24 M184,62 L206,58', 'taureau': 'M92,74 L108,62 M118,104 L130,86', 'triple': ''}[cor] or 'M0,0', c[0], 5, .8))
        if t not in ('sorcier', 'gibus', 'chapeau', 'citrouille', 'cornes', 'loup'): s.mir(f) if race == 'demon' else (s.g('transform="matrix(-1,0,0,1,512,0)"'), f(), s.e())
    if t: COIFFE[t](s, k)
    if race == 'angel' and t != 'soleil': auréole(s, a.get('au', '#ffd76a'), 40+fl*.8 if t in (None, 'bandeau', 'lauriers') else 14+fl*.8)
    if race == 'nephilim': y = 34+fl*.8; s.p(f'M182,{y:.0f} A74,17 0 0 1 300,{y-13:.0f}', 'none', 20, '#ffd76a', .6, s.blur(8)); s.p(f'M182,{y:.0f} A74,17 0 0 1 300,{y-13:.0f} M206,{y+12:.0f} A74,17 0 0 1 182,{y:.0f}', 'none', 16); s.p(f'M182,{y:.0f} A74,17 0 0 1 300,{y-13:.0f} M206,{y+12:.0f} A74,17 0 0 1 182,{y:.0f}', 'none', 8, '#ffd76a')
    if a.get('o') and a['o'] != 'faux': s.g(f'transform="translate(0,{fl:.1f})"'); objet(s, a['o'], k); s.e()
