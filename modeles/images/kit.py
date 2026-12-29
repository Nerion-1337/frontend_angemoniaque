"""Atelier d’images de la boutique (lot 4, migration 9F) : SVG 512×512, style mascotte (aura, contour épais, ombrage).
`python3 exporter.py` écrit svg.json, puis `node webp.mjs` (Playwright) en fait des WebP 256×256 (img.json)."""
import math, random
INK = '#0c0912'
N = [0]
class Svg:
    def __init__(s, seed=1): s.defs, s.b, s.n, s.r = [], [], 0, random.Random(seed)
    def id(s): N[0] += 1; return f'i{N[0]}'
    def lg(s, *stops, a=90):
        i = s.id(); r = math.radians(a); x, y = math.cos(r)/2, math.sin(r)/2
        s.defs.append(f'<linearGradient id="{i}" x1="{.5-x:.3f}" y1="{.5-y:.3f}" x2="{.5+x:.3f}" y2="{.5+y:.3f}">' + s._st(stops) + '</linearGradient>'); return f'url(#{i})'
    def rg(s, *stops, cx=.5, cy=.5, r=.5):
        i = s.id(); s.defs.append(f'<radialGradient id="{i}" cx="{cx}" cy="{cy}" r="{r}">' + s._st(stops) + '</radialGradient>'); return f'url(#{i})'
    def _st(s, stops):
        n = len(stops); o = ''
        for k, c in enumerate(stops):
            c, op = (c if isinstance(c, tuple) else (c, 1)); o += f'<stop offset="{k/(n-1):.3f}" stop-color="{c}" stop-opacity="{op}"/>'
        return o
    def add(s, x): s.b.append(x)
    def p(s, d, fill='none', sw=7, st=INK, op=1, x=''): s.add(f'<path d="{d}" fill="{fill}" stroke="{st if sw else "none"}" stroke-width="{sw}" stroke-linejoin="round" stroke-linecap="round" opacity="{op}" {x}/>')
    def l(s, d, st=INK, sw=5, op=1, x=''): s.p(d, 'none', sw, st, op, x)
    def c(s, cx, cy, r, fill, sw=0, st=INK, op=1, ry=None, x=''): s.add(f'<ellipse cx="{cx}" cy="{cy}" rx="{r}" ry="{ry or r}" fill="{fill}" stroke="{st if sw else "none"}" stroke-width="{sw}" opacity="{op}" {x}/>')
    def g(s, x=''): s.add(f'<g {x}>')
    def e(s): s.add('</g>')
    def clip(s, d):
        i = s.id(); s.defs.append(f'<clipPath id="{i}"><path d="{d}"/></clipPath>'); s.g(f'clip-path="url(#{i})"')
    def mir(s, f): f(); s.g('transform="matrix(-1,0,0,1,512,0)"'); f(); s.e()
    def blur(s, k):
        i = f'bl{k}'
        if not any(f'id="{i}"' in d for d in s.defs): s.defs.append(f'<filter id="{i}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="{k}"/></filter>')
        return f'filter="url(#{i})"'
    def glow(s, d, col, sw=6, k=8, fill='none', op=1):
        s.p(d, fill, sw*2, col, .85*op, s.blur(k)); s.p(d, fill if fill == 'none' else col, sw, col, op); s.p(d, '#fff' if fill != 'none' else 'none', sw*.4, '#fff', .75*op)
    def out(s): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512"><defs>{"".join(s.defs)}</defs>{"".join(s.b)}</svg>'

def fond(s, c0, c1): s.add(f'<rect width="512" height="512" fill="{s.rg(c1, c0, INK, cy=.45, r=.75)}"/>')
def aura(s, cols, n=34, r0=130, r1=262, cx=256, cy=262, a0=-205, a1=25, flamme=True):
    """Langues d'énergie autour du buste : une couche floue, une couche nette, des filets clairs."""
    for couche in range(3):
        for i in range(n):
            t = i/(n-1); a = math.radians(a0+(a1-a0)*t+s.r.uniform(-3, 3)); col = cols[min(len(cols)-1, int(t*len(cols)))]
            L = r1*s.r.uniform(.72, 1.02)*(1 if couche else 1.05); w = s.r.uniform(.05, .1)*(1 if couche < 2 else .3)
            q = lambda r, da: (cx+math.cos(a+da)*r, cy+math.sin(a+da)*r)
            k = s.r.choice((-1, 1))*.1 if flamme else 0
            (x0, y0), (x1, y1), (xt, yt), (x2, y2), (x3, y3) = q(r0, -w), q((r0+L)/2, -w+k*.4), q(L, k), q((r0+L)/2, w+k*.4), q(r0, w)
            d = f'M{x0:.0f},{y0:.0f} Q{x1:.0f},{y1:.0f} {xt:.0f},{yt:.0f} Q{x2:.0f},{y2:.0f} {x3:.0f},{y3:.0f}Z'
            if couche == 0: s.p(d, col, 0, op=.75, x=s.blur(14))
            elif couche == 1: s.p(d, col, 0, op=s.r.uniform(.35, .75))
            else: s.p(d, '#ffffff', 0, op=.55)
def eclats(s, col='#fff', n=26, cy=230):
    for _ in range(n):
        x, y, r = s.r.uniform(12, 500), s.r.uniform(8, 420), s.r.uniform(1.2, 3.2)
        if s.r.random() < .3: r *= 2.4; s.p(f'M{x},{y-r} Q{x},{y} {x+r},{y} Q{x},{y} {x},{y+r} Q{x},{y} {x-r},{y} Q{x},{y} {x},{y-r}Z', col, 0, op=.95)
        else: s.c(x, y, r, col, op=s.r.uniform(.4, .9))

FACE = 'M172,196 C168,96 344,96 340,196 C343,252 322,290 290,316 Q256,342 222,316 C190,290 169,252 172,196Z'
def cou(s, skin, om): s.p('M214,290 L212,366 Q256,400 300,366 L298,290Z', s.lg(om, skin), 7); s.p('M216,306 Q256,352 296,306 L296,336 Q256,366 216,336Z', '#000', 0, op=.28)
def visage(s, skin, om, clair, d=FACE):
    s.p(d, s.lg(clair, skin, om, a=62), 8); s.clip(d)
    s.p('M344,80 L344,350 L240,350 C318,300 322,220 300,110Z', om, 0, op=.55)
    s.p('M170,240 Q196,310 256,340 L170,340Z', om, 0, op=.3); s.c(214, 146, 40, '#fff', op=.2, ry=20, x=s.blur(8)); s.e()
def oreilles(s, skin, om, pointe=0):
    def f():
        if pointe: s.p(f'M176,{206} C150,{190-pointe*.2} {150-pointe*.6},{176-pointe*.6} {132-pointe},{160-pointe*.5} C{120-pointe*.6},{210} 148,252 182,246Z', s.lg(skin, om), 7); s.p(f'M172,216 Q150,206 {146-pointe*.6},{182-pointe*.3} Q146,226 174,236Z', om, 0, op=.7)
        else: s.p('M176,204 C146,186 138,246 180,252Z', s.lg(skin, om), 7); s.p('M172,214 Q156,212 160,232 Q166,240 174,238Z', om, 0, op=.7)
    s.mir(f)
def oeil(s, x, y, iris, hum=0, w=27, h=17, blanc='#fff', fente=False, m=1):
    """Œil gauche (m = 1) ou droit (m = -1) ; hum > 0 = regard dur."""
    s.g(f'transform="translate({x},{y}) scale({m},1)"')
    d = f'M{-w},{2-hum*.2} Q{-w*.5},{-h*1.15+hum*.1} {w*.35},{-h*.62+hum*.75} Q{w*.85},{-h*.1+hum*.7} {w},{6+hum*.4} Q{w*.2},{h*1.05} {-w*.45},{h*.72} Q{-w*.85},{h*.45} {-w},{2-hum*.2}Z'
    s.p(d, blanc, 0); s.clip(d); s.c(2, 1, 13.5, s.rg('#fff', iris, iris, INK, cy=.75, r=.75), 3); 
    if fente: s.c(2, 1, 3, INK, ry=11)
    else: s.c(2, 0, 6, INK)
    s.p(f'M{-w},{-h} L{w},{-h} L{w},{-h*.2+hum*.6} Q0,{-h*.6+hum*.4} {-w},{-h*.1}Z', INK, 0, op=.35); s.e()
    s.c(-3*m, -5, 4.2, '#fff'); s.c(6, 6, 2, '#fff', op=.8)
    s.l(f'M{-w-5},{5-hum*.2} Q{-w*.5},{-h*1.2+hum*.1} {w*.35},{-h*.65+hum*.75} Q{w*.85},{-h*.12+hum*.7} {w+1},{7+hum*.4}', INK, 7); s.l(f'M{-w*.6},{h*.72} Q0,{h*1.02} {w*.8},{h*.62}', INK, 2.5, .55); s.e()
def oeil_feu(s, x, y, col, hum=8, w=28, h=15, m=1):
    s.g(f'transform="translate({x},{y}) scale({m},1)"')
    d = f'M{-w},{-hum*.4} Q0,{-h+hum*.6} {w},{hum} Q{w*.2},{h*1.1} {-w*.5},{h*.7} Q{-w*.9},{h*.3} {-w},{-hum*.4}Z'
    s.p(d, col, 14, col, .8, s.blur(8)); s.p(d, s.rg('#fff', '#fff', col, r=.6), 5); s.e()
def sourcils(s, col, hum=8, y=186, ep=9, x=0):
    s.mir(lambda: s.p(f'M{184-x},{y-hum*.35} Q{208},{y-13+hum*.1} {240},{y+hum} L{238},{y+ep+hum} Q{208},{y-13+ep*1.1+hum*.1} {184-x},{y-hum*.35}Z', col, 4))
def nez(s, om, y=262): s.l(f'M262,{y-26} Q272,{y-4} 262,{y} Q256,{y+4} 248,{y}', om, 5)
def bouche(s, t='sourire', om='#7a3040', y=290):
    if t == 'sourire': s.l(f'M232,{y-2} Q258,{y+12} 284,{y-7}', INK, 5.5); s.l(f'M246,{y+13} Q257,{y+17} 268,{y+12}', om, 3.5, .7)
    if t == 'dur': s.l(f'M232,{y+3} Q256,{y-5} 280,{y+3}', INK, 5.5); s.l(f'M246,{y+13} L267,{y+13}', om, 3.5, .7)
    if t == 'rictus': s.l(f'M226,{y+3} Q262,{y+13} 288,{y-13} L292,{y-17}', INK, 5.5)
    if t == 'crocs': s.p(f'M224,{y-4} Q256,{y+4} 288,{y-4} Q280,{y+21} 256,{y+21} Q232,{y+21} 224,{y-4}Z', '#3a0a14', 5.5); s.mir(lambda: s.p(f'M233,{y-1} L246,{y+1} L240,{y+14}Z', '#fff', 2.5))
    if t == 'chant': s.p(f'M240,{y-2} Q256,{y-10} 272,{y-2} Q274,{y+21} 256,{y+22} Q238,{y+21} 240,{y-2}Z', '#4a1020', 5.5); s.p(f'M246,{y+14} Q256,{y+7} 266,{y+14} Q256,{y+22} 246,{y+14}Z', '#e06a7a', 0)
    if t == 'levres': s.p(f'M230,{y} Q244,{y-9} 256,{y-4} Q268,{y-9} 282,{y} Q268,{y+15} 256,{y+15} Q244,{y+15} 230,{y}Z', om, 4.5); s.l(f'M232,{y} Q256,{y+5} 280,{y}', INK, 3.5); s.l(f'M248,{y+8} L264,{y+8}', '#fff', 3, .4)
def aile(s, c1, c2, c3, dy=0, k=1):
    """Paire d'ailes de plumes, trois rangs."""
    def f():
        s.g(f'transform="translate(256,{330+dy}) scale({k}) translate(-256,-330)"')
        for (n, L, a0, a1, w, col) in ((9, 218, 172, 262, 20, c1), (8, 150, 176, 256, 19, c2), (6, 92, 178, 248, 17, c3)):
            for i in range(n):
                a = math.radians(a0+(a1-a0)*i/(n-1)); l = L*(1-.018*(i-n*.55)**2*.6); x0, y0 = 196-i*2, 352-i*7
                x, y = x0+math.cos(a)*l, y0+math.sin(a)*l; nx, ny = -math.sin(a)*w, math.cos(a)*w; mx, my = x0+math.cos(a)*l*.72, y0+math.sin(a)*l*.72
                s.p(f'M{x0:.0f},{y0:.0f} Q{mx+nx*1.3:.0f},{my+ny*1.3:.0f} {x:.0f},{y:.0f} Q{mx-nx:.0f},{my-ny:.0f} {x0:.0f},{y0:.0f}Z', s.lg('#fff', col, a=math.degrees(a)), 5)
                s.l(f'M{x0+(x-x0)*.35:.0f},{y0+(y-y0)*.35:.0f} L{x0+(x-x0)*.86:.0f},{y0+(y-y0)*.86:.0f}', INK, 2, .35)
        s.e()
    s.mir(f)
def aile_membrane(s, c1, c2, cote=1):
    def f():
        d = 'M196,372 C150,330 110,250 60,150 C52,186 30,214 8,232 C36,244 44,276 34,310 C64,304 84,326 82,362 C112,350 140,372 150,404Z'
        s.p(d, s.lg(c1, c2, a=120), 7); s.clip(d); s.p('M196,372 C150,330 110,250 60,150 L120,200 L200,330Z', '#fff', 0, op=.12); s.e()
        for q in ('M190,366 Q110,270 60,150', 'M176,362 Q110,300 8,232', 'M176,370 Q110,330 34,310', 'M178,380 Q130,360 82,362'): s.l(q, INK, 6)
        s.p('M60,150 Q50,128 58,106 Q74,124 74,150Z', '#e8dcc0', 5)
    if cote in (1, 0): f()
    if cote in (-1, 0): s.g('transform="matrix(-1,0,0,1,512,0)"'); f(); s.e()
def auréole(s, col='#ffd76a', y=84, rx=74, ry=17, x=256):
    s.c(x, y, rx, 'none', 20, col, .6, ry, s.blur(8)); s.c(x, y, rx, 'none', 16, INK, 1, ry); s.c(x, y, rx, 'none', 9, col, 1, ry); s.c(x, y-1, rx, 'none', 3, '#fff', .9, ry)
EPAULES = 'M36,520 C40,430 90,392 176,372 Q256,410 336,372 C422,392 472,430 476,520Z'
def buste(s, c1, c2, d=EPAULES): s.p(d, s.lg(c1, c2), 8); s.clip(d); s.p('M336,372 C422,392 472,430 476,520 L372,520 C380,450 360,400 336,372Z', '#000', 0, op=.25); s.l('M112,520 Q118,456 142,420 M400,520 Q394,456 370,420', INK, 5, .55); s.e()
def spalliere(s, c1, c2, trim, pics=0):
    def f():
        if pics:
            for i in range(pics): x = 62+i*38; s.p(f'M{x-14},{424-i*12} L{x-16-i*2},{364-i*10} L{x+16},{410-i*12}Z', s.lg('#fff', '#b8a888'), 6)
        s.p('M18,470 C14,410 78,376 150,390 C176,400 176,440 160,470 C120,452 60,456 18,470Z', s.lg(c1, c2), 8); s.l('M24,458 C62,444 116,442 158,458', trim, 6); s.l('M46,424 C70,404 104,398 134,402', '#fff', 6, .45)
        s.p('M22,520 C20,486 26,470 34,466 C80,450 126,454 158,468 C164,486 160,506 156,520Z', s.lg(c2, c1), 7)
    s.mir(f)
def gemme(s, x, y, col, r=13): s.c(x, y, r*1.6, col, op=.7, x=s.blur(8)); s.p(f'M{x},{y-r*1.35} L{x+r},{y} L{x},{y+r*1.35} L{x-r},{y}Z', s.lg('#fff', col, a=60), 4.5); s.l(f'M{x-r*.35},{y-r*.5} L{x},{y-r*.9}', '#fff', 3)
def capuche(s, c1, c2, dedans='#08060c', bord=None):
    s.p('M256,34 C140,44 104,150 112,262 C114,330 92,372 60,410 L452,410 C420,372 398,330 400,262 C408,150 372,44 256,34Z', s.lg(c1, c2), 8)
    s.p('M256,86 C178,90 150,170 156,258 C160,320 190,356 256,372 C322,356 352,320 356,258 C362,170 334,90 256,86Z', dedans, 7)
    s.l('M170,92 C134,140 126,210 132,280 M150,330 Q146,366 120,396 M342,92 C378,140 386,210 380,280 M362,330 Q366,366 392,396', INK, 5, .5); s.l('M200,60 Q150,96 138,170', '#fff', 7, .22)
    if bord: s.p('M256,86 C178,90 150,170 156,258 C160,320 190,356 256,372 C322,356 352,320 356,258 C362,170 334,90 256,86Z', 'none', 14); s.p('M256,86 C178,90 150,170 156,258 C160,320 190,356 256,372 C322,356 352,320 356,258 C362,170 334,90 256,86Z', 'none', 7, bord)
CRANE = 'M256,112 C186,110 164,162 170,216 C172,242 186,252 192,266 C196,286 200,292 208,298 L212,330 Q256,350 300,330 L304,298 C312,292 316,286 320,266 C326,252 340,242 342,216 C348,162 326,110 256,112Z'
def tete_mort(s, c1='#f6efdc', c2='#b8a884', feu='#b07aff', fissure=True, oeil_=True, dents=True):
    s.p(CRANE, s.lg('#fffaf0', c1, c2, a=66), 8); s.clip(CRANE); s.p('M350,100 L350,350 L262,350 C318,300 330,200 292,110Z', c2, 0, op=.75); s.c(216, 146, 34, '#fff', op=.7, ry=16, x=s.blur(6)); s.e()
    def orb():
        s.p('M184,214 Q186,192 212,194 Q240,198 242,222 Q238,248 212,248 Q188,246 184,214Z', '#0a060e', 6)
        if oeil_:
            s.c(214, 222, 17, feu, op=.9, x=s.blur(8)); s.p('M202,236 Q196,214 208,196 Q210,208 217,204 Q230,212 226,236 Q214,246 202,236Z', feu, 0); s.c(214, 227, 6.5, '#fff')
    s.mir(orb); s.p('M256,244 Q242,262 244,274 Q250,278 256,270 Q262,278 268,274 Q270,262 256,244Z', '#0a060e', 4)
    s.mir(lambda: s.l('M190,262 Q206,268 212,288', c2, 6, .9))
    if dents:
        s.l('M210,302 Q256,320 302,302', INK, 5)
        for i in range(-3, 4): s.l(f'M{256+i*13},{294+ (3-abs(i))*1.6} L{256+i*12.4},{327+(3-abs(i))*2}', INK, 4)
    if fissure: s.l('M286,116 L278,140 L292,152 L284,172', INK, 4); s.l('M292,152 L306,158', INK, 3)
