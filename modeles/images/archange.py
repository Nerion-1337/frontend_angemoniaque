"""Avatar animé « Regard de l'Ange de la Mort » (rang La Mort) : portrait de l'apparence « L'Ange de la Mort » (heros_lot6.py) — capuche à liseré clair, crâne dans l'ombre,
yeux blancs, ailes de plumes bleu nuit, robe croisée, main d'os sur la grande faux. Boucle : s.t de 0 à 1.
Publié en GIF (gif.sh) : buste, lune et brume ne bougent pas, pour que chaque image n'enregistre que les ailes, le regard, le reflet de la lame et les plumes."""
from pieces import *
from decharne import point, fumee
NUIT, CLAIR, LISERE, OS = '#040a12', '#3f93b4', '#8fd0e4', ('#f2f8fb', '#a9bfcc', '#3f5666')
FILTRES = ('<filter id="volute" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".014 .026" numOctaves="4" seed="7"/><feDisplacementMap in="SourceGraphic" scale="76" xChannelSelector="R" yChannelSelector="G"/></filter>'
    '<filter id="toile" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".09 .35" numOctaves="3" seed="3"/><feDiffuseLighting surfaceScale="1.7" diffuseConstant="1.3" lighting-color="#ffffff"><feDistantLight azimuth="235" elevation="54"/></feDiffuseLighting><feComposite in2="SourceGraphic" operator="in" result="l"/><feBlend in="SourceGraphic" in2="l" mode="multiply"/></filter>'
    '<filter id="effiloche" x="-8%" y="-8%" width="116%" height="116%"><feTurbulence type="fractalNoise" baseFrequency=".06" numOctaves="3" seed="21"/><feDisplacementMap in="SourceGraphic" scale="9" xChannelSelector="R" yChannelSelector="B"/></filter>')
def penne(s, x, y, a, L, w, c, cle):
    """Une plume : lame asymétrique, rachis clair, barbes et une ou deux fentes."""
    R = random.Random(cle); s.g(f'transform="translate({x:.1f},{y:.1f}) rotate({a:.2f})"')
    s.p(f'M0,-6 C{w*1.05:.1f},{L*.12:.1f} {w:.1f},{L*.72:.1f} {w*.1:.1f},{L:.1f} C{-w*.75:.1f},{L*.8:.1f} {-w*.95:.1f},{L*.2:.1f} 0,-6Z', s.lg(lum(c, 1.34), c, lum(c, .5), a=68), 2.8, '#071522')
    for i in range(7): t = .14+.1*i; k = R.uniform(.55, .85); s.l(f'M0,{L*t:.1f} Q{w*.4*k:.1f},{L*(t+.05):.1f} {w*.8*k:.1f},{L*(t+.13):.1f} M0,{L*t:.1f} Q{-w*.35*k:.1f},{L*(t+.05):.1f} {-w*.7*k:.1f},{L*(t+.13):.1f}', lum(c, 1.5) if i % 2 else lum(c, .45), 1.3, .5)
    s.l(f'M0,0 Q{w*.12:.1f},{L*.5:.1f} {w*.08:.1f},{L*.93:.1f}', lum(c, 1.5), 1.6, .55); s.e()
def aile(s):
    BRAS = [(206, 372), (184, 226), (146, 104), (84, 34), (14, 30), (-46, 92)]; b = onde(s, 1)
    s.g(f'transform="rotate({2.6*b:.2f} 206 372)"')
    for rang, (n, t0, L0, L1, w, c, a0, a1) in enumerate(((13, .2, 210, 370, 29, '#1c5272', 2, 34), (13, .16, 130, 230, 26, '#2c7697', 4, 40), (14, .12, 70, 132, 22, '#479bb8', 6, 48), (15, .1, 34, 62, 16, '#86c6d8', 8, 56))):
        for i in range(n):
            u = i/(n-1); x, y = point(BRAS, t0+(1-t0)*u); penne(s, x+2, y+3-rang*2, a0+(a1-a0)*u+1.6*onde(s, 1, .12+u*.3+rang*.06), L0+(L1-L0)*math.sin(min(1, u*1.25)*math.pi/2), w, mix(c, '#0d2233', .28*(i % 2)), rang*50+i)
    d = 'M'+' L'.join(f'{x:.1f},{y:.1f}' for x, y in (point(BRAS, q/30) for q in range(31)))
    s.l(d, '#040a12', 24); s.l(d, '#1d5068', 17); s.g('transform="translate(-2,-4)"'); s.l(d, '#62a9bf', 6, .75); s.e(); s.e()
def faux(s):
    """Lame au-dessus de la capuche, fil lumineux, reflet qui la parcourt."""
    lame = 'M424,62 C352,-8 196,-16 92,142 C88,150 84,160 80,172 C154,92 288,66 420,112Z'; fil = 'M80,172 C154,92 288,66 420,112'
    s.glow(fil, '#8fdcff', 5, 12, op=.8); s.p(lame, s.lg('#eef7fb', '#9db4c3', '#4a6070', a=62), 6, '#050b12'); s.clip(lame)
    s.p('M424,62 C352,-8 196,-16 92,142 L80,172 C170,40 300,22 424,84Z', '#22384a', 0, op=.8); s.l('M414,86 C310,38 190,44 96,148', '#dcebf2', 1.8, .6)
    for x, y, a in ((176, 60, -34), (222, 37, -18), (274, 28, -3), (326, 34, 10), (374, 50, 20)): s.g(f'transform="translate({x},{y}) rotate({a})"'); s.l('M-9,0 L0,-7 L9,0 L0,7Z M0,-7 L0,7', '#7fb6cc', 2, .9); s.e()
    x = -140+760*T(s); s.p(f'M{x:.0f},-20 L{x+46:.0f},-20 L{x-34:.0f},200 L{x-80:.0f},200Z', '#ffffff', 0, op=.55, x=s.blur(9)); s.e(); s.l(fil, '#f2fcff', 3.2)
def manche(s):
    s.g('transform="rotate(3 420 300)"'); s.p('M411,40 L429,40 L432,540 L412,540Z', s.lg('#1a1216', '#6b565a', '#2a1e22', '#0c080b', a=0), 5, '#050508')
    for y in range(150, 540, 26): s.l(f'M414,{y} q7,9 15,4', '#09070a', 2.4, .7)
    for y in (58, 74, 118, 134): s.p(f'M405,{y} Q420,{y+7} 435,{y} L435,{y+9} Q420,{y+16} 405,{y+9}Z', s.lg('#55707f', '#eaf4f8', '#4c6472', a=0), 3, '#050b12')
    s.p('M409,42 L420,-20 L431,42Z', s.lg('#ffffff', '#6f8796', a=0), 4, '#050b12'); s.e()
def main(s):
    """Doigts d'os refermés sur le manche."""
    s.p('M360,486 C366,452 384,438 402,440 L412,512 L366,540Z', s.lg(OS[1], OS[2]), 5, '#050b12')
    for i, (y, l) in enumerate(((430, 50), (447, 54), (464, 52), (481, 45))):
        x = 396; s.l(f'M{x},{y+6} Q{x+l*.55},{y-9} {x+l},{y+5}', '#050b12', 17); s.l(f'M{x},{y+6} Q{x+l*.55},{y-9} {x+l},{y+5}', OS[1], 10.5); s.l(f'M{x},{y+3} Q{x+l*.55},{y-12} {x+l-2},{y+2}', OS[0], 4)
        for k in (0, .52, 1): s.c(x+l*k, y+(6 if k == 0 else 5 if k == 1 else -2), 7.6, OS[0], 3, '#050b12'); s.c(x+l*k-2, y+(4 if k == 0 else 3 if k == 1 else -4), 2.4, '#fff')
    s.l('M400,436 Q414,414 432,418', '#050b12', 17); s.l('M400,436 Q414,414 432,418', OS[1], 10.5); s.l('M401,433 Q414,411 431,415', OS[0], 4)
def robe(s):
    d = 'M20,560 C24,452 62,402 128,378 C176,362 206,352 256,352 C306,352 336,362 384,378 C450,402 488,452 492,560Z'
    s.g('filter="url(#toile)"'); s.p(d, s.lg('#3a719c', '#20486a', '#0e2438'), 7, '#03070c'); s.e(); s.clip(d)
    for q in ('M70,420 C60,470 58,510 62,560', 'M112,392 C96,450 94,510 100,560', 'M150,400 C140,460 142,510 150,560'): s.mir(lambda q=q: (s.l(q, '#02060b', 12, .55, s.blur(5)), s.l(q, '#5f9db8', 3.5, .35, s.blur(2)+' transform="translate(-9,0)"')))
    s.p('M120,352 C180,420 332,420 392,352 L392,410 C330,470 182,470 120,410Z', '#000', 0, op=.6, x=s.blur(13))
    def revers(): s.p('M330,366 C318,420 262,480 176,548 L110,560 L96,560 C196,486 262,424 282,358Z', s.lg(lum(CLAIR, 1.2), CLAIR, lum(CLAIR, .42)), 6, '#03070c'); s.l('M324,372 C310,424 254,480 166,546', LISERE, 3.6, .9); s.l('M296,366 C280,424 210,490 120,552', '#0c2536', 3, .8)
    s.g('filter="url(#toile)"'); s.g('transform="matrix(-1,0,0,1,512,0)"'); revers(); s.e(); revers(); s.e(); s.e()
    def col(): s.p('M256,372 C200,374 138,384 92,432 C84,442 78,456 76,472 C130,436 196,428 232,436Z', s.lg('#3f7aa6', '#26547a', '#102a42'), 6, '#03070c'); s.l('M80,464 C132,430 196,422 228,430', LISERE, 4.5, .95)
    s.g('filter="url(#toile)"'); s.mir(col); s.e(); k = .7+.3*onde(s, 1, .3)
    s.c(256, 436, 34, '#ffd98a', op=.4*k, x=s.blur(12)); etoile(s, 256, 436, 33, '#3a2608'); etoile(s, 256, 436, 26, s.lg(*OR)); s.c(256, 436, 7.5, s.rg('#ffffff', '#7fe4ff', '#0f6c9c'), 2.5, '#3a2608')
def crane(s):
    vif = .76+.24*onde(s, 1, .05)
    d = 'M256,148 C204,148 184,186 186,226 C187,246 192,256 198,268 C202,282 212,290 216,304 C220,326 236,340 256,340 C276,340 292,326 296,304 C300,290 310,282 314,268 C320,256 325,246 326,226 C328,186 308,148 256,148Z'
    s.p(d, s.lg('#16242f', '#5b7686', '#a7bfcb', '#54707f'), 5, '#03070c'); s.clip(d)
    s.c(216, 196, 30, '#b8d2de', op=.3, x=s.blur(10)); s.p('M330,140 L330,350 L270,350 C312,300 318,220 300,150Z', '#050d15', 0, op=.55, x=s.blur(9)); s.p('M180,140 L332,140 L332,190 Q256,160 180,190Z', '#03080e', 0, op=.8, x=s.blur(11))
    s.mir(lambda: (s.p('M192,252 C206,262 226,270 240,290 C226,296 214,294 206,284Z', '#0a1620', 0, op=.7, x=s.blur(4)), s.l('M190,250 C206,256 224,258 240,268', '#dcebf2', 4, .6, s.blur(1))))
    for q in ('M268,160 L262,178 L270,190 L264,204', 'M222,172 L228,186 L222,194'): s.l(q, '#08121a', 2.2, .75)
    s.e()
    def orbite():
        o = 'M193,222 C196,206 222,206 246,228 C250,240 244,252 228,254 C208,256 193,242 193,222Z'; s.p(o, '#01040a', 3, '#0b1822'); s.l('M188,210 C208,198 234,208 250,226', '#03080e', 9); s.l('M190,203 C208,192 234,202 249,218', '#bcd4df', 4, .75)
        s.g('style="mix-blend-mode:screen"'); s.c(221, 233, 44, '#7fd0f4', op=.6*vif, ry=28, x=s.blur(13)); s.c(221, 233, 20, '#d8f4ff', op=vif, ry=12, x=s.blur(5)); s.e()
        s.p('M203,226 Q222,222 241,239 Q220,246 203,226Z', '#ffffff', 0, op=min(1, .7+.35*vif), x=s.blur(1))
        a = 5*onde(s, 1, .2); s.g('style="mix-blend-mode:screen"'); s.p(f'M206,226 C192,{218+a:.1f} 188,{200-a:.1f} 172,{190+a:.1f} C184,{208-a:.1f} 188,224 208,238Z', '#9fe2ff', 0, op=.7*vif, x=s.blur(4)); s.e()
    s.mir(orbite); s.p('M256,248 C248,258 242,272 246,278 C250,282 254,278 256,272 C258,278 262,282 266,278 C270,272 264,258 256,248Z', '#01050a', 2, '#1a2d3a')
    s.p('M222,292 Q256,304 290,292 Q288,322 276,328 Q256,334 236,328 Q224,322 222,292Z', '#03080e', 0)
    for i in range(-4, 4): x = 256+(i+.5)*7.6; k = 1-.07*abs(i+.5); [s.p(f'M{x-3.3:.1f},{y:.1f} L{x+3.3:.1f},{y:.1f} L{x+2.7:.1f},{y+h} L{x-2.7:.1f},{y+h}Z', lum(c, k), 1.4, '#050b12') for y, h, c in ((296-abs(i+.5)*.7, 14, '#dfebf1'), (313-abs(i+.5)*.7, 11, '#a3b9c5'))]
def capuche_dos(s): s.p('M256,120 C186,122 164,178 166,238 C168,300 200,352 256,372 C312,352 344,300 346,238 C348,178 326,122 256,120Z', s.rg('#0d1c28', '#050c14', '#010306'), 0)
def capuche(s):
    ouv = 'M256,134 C200,136 176,182 177,236 C178,296 208,340 256,368 C304,340 334,296 335,236 C336,182 312,136 256,134Z'
    d = 'M258,70 C212,66 158,98 142,166 C132,212 138,262 124,312 C116,344 98,376 80,404 C140,430 212,418 256,402 C300,418 372,430 432,404 C414,376 396,344 388,312 C374,262 380,212 370,166 C354,98 304,66 258,70Z '+ouv
    s.g('filter="url(#toile)"'); s.p(d, s.lg('#3a6f98', '#214a70', '#0d2439', a=70), 7, '#03070c', x='fill-rule="evenodd"'); s.e()
    def plis():
        for q, w in (('M204,92 C160,136 152,214 148,290 C144,336 126,374 108,408', 12), ('M236,82 C190,108 172,160 166,214', 9), ('M168,296 C172,340 166,378 152,412', 11), ('M196,346 C204,370 206,392 204,412', 9)): s.l(q, '#02060b', w, .5, s.blur(5)); s.l(q, '#7ab6cf', w*.34, .5, s.blur(2)+' transform="translate(-8,-3)"')
    s.mir(plis); s.l('M256,68 C250,90 252,112 256,130', '#02060b', 5, .5, s.blur(2))
    s.p('M252,132 C190,134 170,184 171,238 C172,300 206,346 256,372', 'none', 30, '#000', .6, s.blur(9)+' transform="translate(14,10)"') ; s.p('M260,132 C322,134 342,184 341,238 C340,300 306,346 256,372', 'none', 30, '#000', .6, s.blur(9)+' transform="translate(-14,10)"')
    s.l(ouv, '#03070c', 17); s.l(ouv, '#3b8ba6', 11); s.l(ouv, LISERE, 5); s.p(ouv, 'none', 11, '#0d2c3c', .6, 'stroke-dasharray="2 9" style="stroke-linecap:butt"')
class Fige:
    """Même dessin, temps arrêté."""
    def __init__(f, s): f.s = s
    def __getattr__(f, n): return 0 if n == 't' else getattr(f.s, n)
def ange(s):
    s.defs.append(FILTRES); k = .9; fige = Fige(s)
    s.add(f'<rect width="512" height="512" fill="{s.rg("#4f8fae", "#1b4560", "#0a1d2e", NUIT, cy=.42, r=.72)}"/>'); fumee(fige, 12, 40, 420, 40, 90, .3, 4)
    s.c(256, 178, 214, '#bfe9fb', op=.55*k, x=s.blur(35)); s.c(256, 178, 176, s.rg('#f4fcff', '#cfeaf5', '#8fc3d8'), op=.92); s.c(210, 130, 20, '#8fc3d8', op=.4); s.c(310, 230, 28, '#8fc3d8', op=.35)
    s.mir(lambda: aile(s))
    def chute(i): c = ('#1c5272', '#2c7697', '#143c56')[i % 3]; s.p('M0,-16 C6,-10 6,8 0,18 C-5,8 -6,-10 0,-16Z', c, 2.4, '#050b12'); s.l('M0,-10 L0,20', lum(c, 1.6), 1.4)
    particules(s, 7, chute)
    faux(s); robe(s); capuche_dos(s); crane(s); capuche(s); manche(s); main(s); fumee(fige, 14, 492, 556, 32, 66, .42, 21)
    Q = random.Random(8)
    for _ in range(16): x, y, ph = Q.uniform(14, 498), Q.uniform(0, 540), Q.random(); y = (y-540*T(s)) % 540-14; s.c(x+12*onde(s, 1, ph), y, Q.uniform(1.2, 2.8), '#dff6ff', op=.35+.5*Q.random()*(.6+.4*onde(s, 2, ph)))
    s.add(f'<rect width="512" height="512" fill="{s.rg(("#000", 0), ("#000", 0), ("#01050a", .6), cy=.46, r=.76)}"/>')
