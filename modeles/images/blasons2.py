"""Lot 5 : trente-quatre blasons de guilde (ouverts à toutes les races) et douze blasons animés. Cadre, ruban et lumière : `cadre`. Motifs centrés sur (256, 240),
rayon ~130. Tout mouvement est un multiple entier de la boucle (s.t)."""
from pieces import *
from blasons import FORMES, FER, BRONZE, OS, ARG, R_ROUGE, R_BLEU, R_VERT, R_VIO, R_NOIR, R_OR, R_TEAL, R_BLANC
from blasons import OR as ORB
import blasons
blasons.A.clear()
A, ANIM = [], []
FORMES2 = {**FORMES, 'hexa': 'M256,44 L420,124 L420,330 L256,436 L92,330 L92,124Z', 'ecusson': 'M100,70 L412,70 L412,250 C412,360 330,410 256,444 C182,410 100,360 100,250Z', 'etoile': 'M256,36 L306,92 L380,84 L392,158 L452,204 L412,268 L426,342 L352,362 L256,442 L160,362 L86,342 L100,268 L60,204 L120,158 L132,84 L206,92Z'}
MET = {'or': ORB, 'arg': ARG, 'fer': FER, 'bronze': BRONZE, 'os': OS, 'jade': ('#d8ffe8', '#4ab888', '#1a5a40'), 'rubis': ('#ffd0d8', '#d83a5a', '#6a0c20'), 'nuit': ('#c8c0f0', '#5a4a9a', '#221844'), 'cristal': ('#f0fcff', '#8ad0f0', '#3a6a9a')}
def cadre(nom, forme, metal, c1, c2, au, ruban, motif='losanges', anime=False):
    def w(f):
        m = MET[metal]
        def dessin(s):
            langues(s, au, 34, 120, 232, 256, 250, -215, 35); d = FORMES2[forme]; eclat2(s, '#fff', 14)
            s.p(d, INK, 40); s.p(d, s.lg(*m, a=62), 26, m[1]); s.p(d, 'none', 26, s.lg(*m, a=62)); s.p(d, 'none', 3, m[0], .9, 'transform="translate(256,250) scale(1.05) translate(-256,-250)"')
            s.p(d, s.rg(c1, c1, c2, cy=.38, r=.75), 6); s.clip(d)
            for i in range(-10, 22):
                if motif == 'losanges': s.l(f'M{i*36},0 l512,512 M{i*36},512 l512,-512', '#fff', 1.6, .13)
                if motif == 'raies': s.p(f'M{i*56},0 l28,0 l0,520 l-28,0Z', '#000', 0, op=.16)
                if motif == 'ecailles' and i >= 0: [s.l(f'M{j*44+22*(i%2)},{i*26} q22,34 44,0', '#fff', 2.4, .12) for j in range(12)]
            if motif == 'rayons': [s.p('M256,240 L236,-200 L276,-200Z', '#fff', 0, op=.1, x=f'transform="rotate({i*18+18*T(s):.1f} 256 240)"') for i in range(20)]
            if motif == 'etoiles': [etoile(s, s.r.uniform(80, 430), s.r.uniform(50, 430), s.r.uniform(3, 9), '#fff', .35+.3*onde(s, 1, i*.13), 4, .25) for i in range(26)]
            s.p('M60,40 L256,40 L150,440 L60,440Z', '#fff', 0, op=.08); s.e(); f(s)
            if hasattr(s, 't'):   # éclat de lumière qui balaie l'écu
                X = -260+1040*s.t; s.clip(d); s.p(f'M{X:.0f},0 l70,0 l-170,512 l-70,0Z', '#fff', 0, op=.2); s.p(f'M{X+90:.0f},0 l18,0 l-170,512 l-18,0Z', '#fff', 0, op=.24); s.e()
            s.mir(lambda: (s.p('M120,420 L44,404 L66,436 L40,470 L128,470Z', s.lg(ruban[1], ruban[2]), 7), s.p('M120,420 L150,452 L128,470Z', INK, 4)))
            s.p('M112,418 Q256,456 400,418 L406,462 Q256,502 106,462Z', s.lg(ruban[0], ruban[1]), 8); s.l('M124,430 Q256,466 388,430', '#fff', 3.5, .45)
            s.p('M256,438 l9,14 l15,3 l-11,11 l2,15 l-15,-7 l-15,7 l2,-15 l-11,-11 l15,-3Z', m[0], 4)
        (ANIM if anime else A).append(('crest', nom, dessin)); return f
    return w
g3 = lambda s, c, a=90: s.lg(lum(c, 1.5), c, lum(c, .5), a=a)
def yeux(s, x, y, c, r=9): s.mir(lambda: (s.c(x, y, r*1.8, c, op=.7+.3*onde(s), x=s.blur(6)), s.c(x, y, r, c, 3.5), s.c(x-1, y-1, r*.4, '#fff')))
def tr(s, x='', **k): s.g(f'transform="{x}"')

# ── Bêtes ──
@cadre('Dragon d’Obsidienne', 'griffe', 'fer', '#5a1a8a', '#14061e', ['#a050ff', '#ff50c0', '#a050ff'], R_VIO, 'ecailles')
def dragon(s, c='#3a2a4a', x='#d070ff', c2='#8a5ab0'):
    s.mir(lambda: (s.p('M206,150 C170,110 150,70 160,30 C186,70 214,90 240,120Z', g3(s, '#d8cce8'), 7), s.p('M176,190 C130,170 104,130 96,96 C130,126 170,140 204,150Z', g3(s, '#b8a8cc'), 7), s.p('M172,236 L112,216 L160,262 L108,272 L170,296Z', g3(s, c2), 6)))
    s.p('M256,104 C210,106 172,150 168,206 C166,250 190,270 200,300 C208,350 232,384 256,388 C280,384 304,350 312,300 C322,270 346,250 344,206 C340,150 302,106 256,104Z', g3(s, c), 8)
    s.mir(lambda: (s.p('M176,206 Q206,178 248,220 L240,238 Q206,216 184,232Z', lum(c, .5), 6), s.p('M190,222 Q212,206 238,232 Q212,246 196,238Z', x, 6), s.c(216, 226, 4, INK), s.p('M232,330 Q222,318 234,312 Q244,320 240,332Z', INK, 3), s.l('M206,300 Q216,356 256,372', INK, 5), s.p('M214,330 L222,362 L232,344Z', '#fffaf0', 3.5)))
    [s.p(f'M{244-i},{128+i*34} L256,{112+i*34} L{268+i},{128+i*34} L256,{150+i*34}Z', c2, 4) for i in range(5)]; yeux(s, 216, 226, x, 5)
@cadre('Loup de la Lune', 'rond', 'arg', '#2a4a8a', '#0a1230', ['#a0c8ff', '#ffffff', '#a0c8ff'], R_BLEU, 'etoiles')
def loup(s, c='#a8b4cc', x='#70d0ff'):
    s.c(256, 210, 118, '#f4f6ff', op=.9); s.c(256, 210, 118, '#a0c0ff', op=.35, x=s.blur(16)); [s.c(X, Y, r, '#c8d0e8', op=.7) for X, Y, r in ((216, 150, 18), (320, 180, 24), (200, 240, 13))]
    s.p('M256,150 L196,70 L178,180 L130,236 L172,246 L160,296 L204,290 L214,344 L256,384 L298,344 L308,290 L352,296 L340,246 L382,236 L334,180 L316,70Z', g3(s, c), 8); s.mir(lambda: (s.p('M200,96 L194,168 L236,158Z', lum(c, .45), 4), s.p('M190,232 Q212,214 242,246 Q212,258 196,246Z', x, 6), s.c(218, 238, 4, INK), s.l('M178,208 Q206,196 238,222', INK, 7)))
    s.p('M256,222 L230,292 L240,330 L256,342 L272,330 L282,292Z', lum(c, 1.5), 5); s.p('M236,304 L276,304 L256,328Z', INK, 3); s.l('M256,328 L256,352 M232,344 Q256,366 280,344', INK, 5); yeux(s, 218, 238, x, 5)
@cadre('Aigle Impérial', 'pointe', 'or', '#8a1a24', '#2a0408', ['#ffc040', '#ff6a3a', '#ffc040'], R_ROUGE, 'rayons')
def aigle(s, c='#f0b838', x='#70d8ff'):
    s.mir(lambda: [s.p(f'M{236-i*6},{216+i*12} Q{170-i*14},{110+i*26} {96+i*5},{106+i*36} Q{130},{196+i*24} {230-i*4},{262+i*12}Z', g3(s, lum(c, 1-.1*(i % 2)), 120), 6) for i in (4, 3, 2, 1, 0)]); s.p('M214,350 L190,396 L236,384 L256,410 L276,384 L322,396 L298,350Z', g3(s, c), 7); s.p('M256,150 C214,170 208,260 224,330 Q256,372 288,330 C304,260 298,170 256,150Z', g3(s, c), 7); [s.l(f'M{232-i%2*6},{230+i*26} q12,16 24,0 q12,16 24,0', lum(c, .5), 4, .8) for i in range(4)]
    s.p('M256,86 C220,86 208,118 214,148 C222,178 244,186 256,206 C268,186 290,178 298,148 C304,118 292,86 256,86Z', g3(s, '#fff6e0'), 7); s.p('M240,148 L272,148 Q276,178 256,200 Q236,178 240,148Z', g3(s, '#f08a20'), 5); yeux(s, 236, 134, x, 6); s.p('M214,92 L206,48 L236,70 L256,36 L276,70 L306,48 L298,92 Q256,74 214,92Z', s.lg(*OR), 6)
@cadre('Ours Grondant', 'large', 'bronze', '#3a6a3a', '#0c1e10', ['#e0a040', '#70d060', '#e0a040'], R_VERT)
def ours(s, c='#8a5a34', x='#ffb040'):
    s.mir(lambda: (s.c(174, 138, 36, g3(s, c), 8), s.c(176, 142, 18, '#d8a888', 4))); s.p('M256,110 C180,108 142,170 146,240 C150,310 196,372 256,378 C316,372 362,310 366,240 C370,170 332,108 256,110Z', g3(s, c), 8); s.mir(lambda: [s.p(f'M{152+i*8},{270+i*26} l-26,18 l34,8Z', g3(s, c), 5) for i in range(3)]); s.p('M256,214 C206,216 194,268 204,308 C214,350 236,366 256,368 C276,366 298,350 308,308 C318,268 306,216 256,214Z', g3(s, '#e0b890'), 6)
    s.p('M214,292 Q256,276 298,292 Q300,350 256,356 Q212,350 214,292Z', '#4a0c14', 6); s.mir(lambda: (s.p('M222,294 L240,290 L232,322Z', '#fffaf0', 4), s.p('M230,350 L244,352 L238,326Z', '#fffaf0', 4), s.l('M182,178 Q212,178 236,206', INK, 10))); s.p('M230,232 Q256,218 282,232 Q280,262 256,266 Q232,262 230,232Z', INK, 4); yeux(s, 208, 204, x, 10)
@cadre('Cobra Royal', 'losange', 'jade', '#1a6a5a', '#041e1a', ['#50ffb0', '#ffe060', '#50ffb0'], R_TEAL, 'ecailles')
def cobra(s, c='#3a9a5a', x='#ffe040'):
    s.l('M256,300 C170,310 150,376 220,386 C300,394 350,366 318,336', INK, 46); s.l('M256,300 C170,310 150,376 220,386 C300,394 350,366 318,336', c, 32); s.l('M250,304 C180,314 166,366 224,374', lum(c, 1.5), 8, .7)
    s.p('M256,96 C180,96 142,160 154,226 C164,280 210,300 226,330 L286,330 C302,300 348,280 358,226 C370,160 332,96 256,96Z', g3(s, c), 8); [s.p(f'M{228-abs(2-i)*0},{206+i*25} L{284},{206+i*25} L{280},{224+i*25} L{232},{224+i*25}Z', '#f0e0a0', 4) for i in range(5)]; s.mir(lambda: (s.c(188, 200, 20, '#f0e0a0', 6), s.c(188, 200, 9, '#a01c24', 3)))
    s.p('M256,88 C220,90 206,126 214,160 C222,190 242,204 256,206 C270,204 290,190 298,160 C306,126 292,90 256,88Z', g3(s, lum(c, 1.2)), 7); s.l('M256,204 L256,232 M256,232 L244,250 M256,232 L268,250', '#e83a48', 5); s.mir(lambda: s.p('M232,186 L242,190 L236,212Z', '#fff', 3)); yeux(s, 232, 146, x, 8)
@cadre('Cerf Sylvestre', 'heaume', 'jade', '#2a6a34', '#08200c', ['#90f060', '#ffffff', '#90f060'], R_VERT, 'rayons')
def cerf(s, c='#b88048', x='#a0ff70'):
    d = 'M226,160 C190,140 140,140 118,84 M170,136 C160,104 168,80 150,56 M140,118 C116,116 100,104 88,80 M200,146 C196,112 212,92 206,62'; s.mir(lambda: (s.l(d, INK, 26), s.l(d, '#e0c898', 14), s.l(d, '#fff8e0', 4, .6), s.p('M206,196 C176,180 150,186 132,206 C156,226 184,226 206,220Z', g3(s, c), 6)))
    s.p('M256,150 C214,152 200,190 206,230 C212,280 228,350 256,376 C284,350 300,280 306,230 C312,190 298,152 256,150Z', g3(s, c), 8); s.p('M256,190 C244,230 242,290 236,330 Q256,352 276,330 C270,290 268,230 256,190Z', '#f8ead0', 0, op=.7); s.p('M236,336 Q256,326 276,336 Q272,358 256,360 Q240,358 236,336Z', INK, 3); yeux(s, 226, 226, x, 9); etoile(s, 256, 186, 16, x, 1, 4, .35)
@cadre('Kraken des Profondeurs', 'hexa', 'cristal', '#14508a', '#040e26', ['#40d0ff', '#8a60ff', '#40d0ff'], R_BLEU, 'ecailles')
def kraken(s, c='#c03a6a', x='#ffe060'):
    for i, d in enumerate(('M226,270 C160,290 110,260 104,200 C102,170 130,160 138,184', 'M232,290 C190,340 130,340 112,310', 'M244,300 C236,360 190,392 156,372', 'M238,280 C180,310 150,290 148,250')): s.mir(lambda: (s.l(d, INK, 32-i*2), s.l(d, c, 20-i*2), s.l(d, lum(c, 1.6), 5, .6, 'stroke-dasharray="2 14"')))
    s.p('M256,76 C190,80 166,140 178,200 C186,240 206,262 214,296 L298,296 C306,262 326,240 334,200 C346,140 322,80 256,76Z', g3(s, c), 8); [s.c(X, Y, r, lum(c, 1.35), op=.7) for X, Y, r in ((220, 120, 13), (290, 110, 9), (264, 150, 11), (236, 166, 7))]; s.mir(lambda: (s.p('M192,222 Q222,196 248,236 Q222,262 196,246Z', x, 7), s.p('M218,212 L226,212 L226,250 L218,250Z', INK, 0))); yeux(s, 222, 230, x, 2)
@cadre('Corbeaux Jumeaux', 'pointe', 'nuit', '#4a2a6a', '#0c0616', ['#8060ff', '#ff4a6a', '#8060ff'], R_NOIR, 'etoiles')
def corbeaux(s, c='#2a2640', x='#ff4a5a'):
    s.c(256, 150, 52, '#ffe6c0', 0, op=.95); s.c(256, 150, 52, x, op=.35, x=s.blur(14))
    s.mir(lambda: (s.p('M244,330 C200,330 150,300 128,230 C120,190 96,170 84,130 C130,140 170,160 196,200 C196,170 214,150 236,156 C250,160 254,172 252,180 L256,196 C250,200 246,206 246,220 C256,260 256,300 244,330Z', g3(s, c), 8), s.l('M110,160 Q150,190 176,240 M132,216 Q164,250 196,270 M150,262 Q180,290 214,300', lum(c, 1.5), 5, .6), s.c(228, 176, 6, x, 3), s.l('M214,330 L206,372 M232,332 L234,372', INK, 7)))
    s.p('M130,366 Q256,392 382,366 L378,386 Q256,410 134,386Z', g3(s, '#8a5a34'), 6)
@cadre('Scorpion des Sables', 'losange', 'bronze', '#c88a3a', '#4a2408', ['#ffb040', '#ff5a2a', '#ffb040'], R_OR, 'raies')
def scorpion(s, c='#7a2a1a', x='#ffe040'):
    for i in range(3): s.mir(lambda: s.l(f'M232,{244+i*24} L{176-i*4},{226+i*30} L{146-i*2},{262+i*34}', INK, 14)); s.mir(lambda: s.l(f'M232,{244+i*24} L{176-i*4},{226+i*30} L{146-i*2},{262+i*34}', c, 7))
    P = [(256, 300), (262, 262), (290, 222), (318, 180), (322, 138), (296, 106)]; s.l('M'+' L'.join(f'{X},{Y}' for X, Y in P), INK, 34); s.l('M'+' L'.join(f'{X},{Y}' for X, Y in P), lum(c, .6), 20); [s.c(X, Y, 27-i*2.6, g3(s, c), 6) for i, (X, Y) in enumerate(P)]; s.p('M296,112 C262,70 220,86 204,118 C232,104 250,120 272,126Z', g3(s, '#f0c060'), 6); s.c(206, 120, 9+2*onde(s), x, op=.8, x=s.blur(4))
    s.p('M256,232 C218,236 208,290 222,330 Q256,362 290,330 C304,290 294,236 256,232Z', g3(s, c), 7); [s.l(f'M222,{268+i*20} Q256,{282+i*20} 290,{268+i*20}', lum(c, .4), 4) for i in range(3)]; s.mir(lambda: (s.l('M230,334 C196,356 170,350 160,330', INK, 24), s.l('M230,334 C196,356 170,350 160,330', c, 14), s.p('M164,344 C130,336 116,304 136,280 C140,304 156,308 168,312 C168,292 176,282 190,282 C198,308 190,336 164,344Z', g3(s, c), 7))); yeux(s, 242, 336, x, 5)
@cadre('Phénix des Cendres', 'griffe', 'or', '#a8301a', '#2a0606', ['#ff7a1a', '#ffe060', '#ff7a1a'], R_ROUGE, 'rayons')
def phenix(s, c='#ff7a1a', x='#fff0a0'):
    s.mir(lambda: [s.p(f'M{240-i*3},{236+i*10} C{190-i*12},{190+i*10} {150-i*6},{140+i*24} {108+i*12+4*onde(s,1,i*.2):.0f},{84+i*38} C{130+i*6},{190+i*26} {180},{256+i*16} {244},{270+i*10}Z', g3(s, mix(c, '#ffd040', i*.2), 120), 6) for i in (4, 3, 2, 1, 0)])
    [s.p(f'M{256+i*10},{300} Q{256+i*34+6*onde(s,1,i*.1):.0f},{350} {256+i*30},{398-abs(i)*12} Q{256+i*14},{360} {256+i*4},{310}Z', g3(s, mix('#ffd040', c, abs(i)/2)), 5) for i in (-2, 2, -1, 1, 0)]; s.p('M256,170 C226,190 222,260 236,310 Q256,336 276,310 C290,260 286,190 256,170Z', g3(s, c), 7); s.p('M256,108 C228,110 218,140 226,166 C234,190 250,196 256,206 C262,196 278,190 286,166 C294,140 284,110 256,108Z', g3(s, '#ffd060'), 7); s.p('M244,162 L268,162 L256,194Z', '#8a3a10', 4); [s.p(f'M{256+i*16},112 Q{256+i*26},84 {256+i*22},{62+abs(i)*14} Q{256+i*8},86 {256+i*8},112Z', x, 4) for i in (-1, 0, 1)]; yeux(s, 242, 148, '#ff3a1a', 5)
@cadre('Sphinx d’Émeraude', 'ecusson', 'or', '#1a8a6a', '#04281e', ['#60ffc0', '#ffe080', '#60ffc0'], R_TEAL)
def sphinx(s, c='#d8a040', x='#50ffc0'):
    s.p('M256,96 C190,96 162,150 156,220 L140,376 L206,376 L210,230 Q256,180 302,230 L306,376 L372,376 L356,220 C350,150 322,96 256,96Z', s.lg(*OR), 8); s.mir(lambda: [s.p(f'M{156-i*2},{210+i*34} L208,{218+i*34} L207,{234+i*34} L{154-i*2},{227+i*34}Z', '#1a4a9a', 3.5) for i in range(5)]); s.p('M256,150 C214,152 204,200 212,250 C220,300 240,320 256,324 C272,320 292,300 300,250 C308,200 298,152 256,150Z', g3(s, c), 7)
    s.mir(lambda: (s.p('M218,224 Q234,212 250,230 Q234,240 218,224Z', '#fff', 5), s.c(236, 226, 6, x, 3), s.l('M214,208 Q232,196 250,212', INK, 6), s.l('M216,228 L200,240', INK, 5))); s.l('M256,232 L262,262 L250,264', INK, 4.5); s.l('M238,286 Q256,296 274,286', INK, 6); s.p('M246,320 L266,320 L262,372 L250,372Z', s.lg(*OR), 5); gemme(s, 256, 134, x, 15)
@cadre('Tigre Blanc', 'large', 'cristal', '#3a5a9a', '#0c1430', ['#ffffff', '#70b8ff', '#ffffff'], R_BLEU)
def tigre(s, c='#f0f2fa', x='#50c0ff'):
    s.mir(lambda: (s.p('M176,170 C150,140 148,104 164,86 C196,90 220,108 226,130Z', g3(s, c), 7), s.p('M180,150 C168,130 168,114 174,106 C192,110 204,120 208,132Z', '#e8a0a8', 3))); s.p('M256,112 C186,112 150,170 152,230 C130,262 140,292 160,300 C170,350 220,382 256,384 C292,382 342,350 352,300 C372,292 382,262 360,230 C362,170 326,112 256,112Z', g3(s, c), 8)
    s.p('M256,126 L244,176 L256,166 L268,176Z', INK, 0); s.mir(lambda: [s.p(q, INK, 0) for q in ('M214,128 L230,176 L238,150Z', 'M160,216 L200,214 L164,238Z', 'M150,258 L196,250 L158,284Z', 'M166,310 L204,282 L186,330Z', 'M182,160 L212,186 L196,184Z')]); s.mir(lambda: (s.p('M194,222 Q218,200 244,236 Q216,248 200,240Z', x, 6), s.c(222, 226, 4.5, INK), s.p('M230,346 L242,350 L238,322Z', '#fff', 3), s.l('M218,306 L150,296 M220,316 L156,324', INK, 3, .7)))
    s.p('M232,264 L280,264 Q276,290 256,292 Q236,290 232,264Z', '#e88a98', 5); s.l('M256,292 L256,308 M256,308 Q232,328 212,306 M256,308 Q280,328 300,306', INK, 6); yeux(s, 222, 226, x, 4)
# ── Armes et emblèmes ──
def lame(s, L=170, w=17, c='#b8c4d8', x=None): s.p(f'M{-w},{-L*.82} L0,{-L} L{w},{-L*.82} L{w*.9},20 L{-w*.9},20Z', s.lg('#fff', c, lum(c, .5), a=0), 7); s.p(f'M-3,{-L*.8} L3,{-L*.8} L4,16 L-4,16Z', x or '#fff', 0, op=.8); s.p('M-50,16 Q0,2 50,16 L44,38 Q0,26 -44,38Z', s.lg(*OR), 6); s.p('M-9,34 L9,34 L9,88 L-9,88Z', '#5a2c18', 6); s.c(0, 96, 14, s.lg(*OR), 6)
@cadre('Lames Croisées', 'ecusson', 'fer', '#9a1c2a', '#2a0408', ['#ff5040', '#ffb060', '#ff5040'], R_ROUGE, 'raies')
def lames(s, x='#ffd060'):
    for a in (42, -42): s.g(f'transform="translate(256,262) rotate({a})"'); lame(s, 170, 17, x=x); s.e()
    s.p('M256,186 L316,212 C316,262 296,300 256,322 C216,300 196,262 196,212Z', s.lg(*ARG), 8); s.p('M256,204 L300,222 C298,260 284,286 256,302 C228,286 214,260 212,222Z', g3(s, '#c02a3a'), 5); etoile(s, 256, 250, 30, x, 1, 5, .42)
@cadre('Tour du Serment', 'heaume', 'arg', '#3a5a8a', '#0c162c', ['#90c0ff', '#ffe090', '#90c0ff'], R_BLEU, 'etoiles')
def tour(s, x='#ffd880'):
    s.mir(lambda: (s.p('M150,372 L154,262 L146,262 L146,232 L160,232 L160,244 L174,244 L174,232 L188,232 L188,244 L204,244 L204,372Z', g3(s, '#8a96ac'), 7), s.p('M168,290 Q178,276 188,290 L188,318 L168,318Z', x, 5), s.p('M146,232 L176,178 L206,232Z', g3(s, '#c03040'), 6)))
    s.p('M198,376 L204,196 L192,196 L192,158 L212,158 L212,174 L232,174 L232,158 L280,158 L280,174 L300,174 L300,158 L320,158 L320,196 L308,196 L314,376Z', g3(s, '#b0bccc'), 8); s.p('M232,158 L256,92 L280,158Z', g3(s, '#c03040'), 7); s.l('M256,92 L256,54', INK, 6); s.p(f'M258,54 Q{284},{50+5*onde(s):.0f} 306,{60+5*onde(s,1,.3):.0f} Q284,{72} 258,78Z', x, 5); s.p('M230,376 L230,318 Q256,288 282,318 L282,376Z', '#3a2010', 7); s.l('M256,300 L256,374 M232,340 L280,340', '#8a5a2c', 4); s.p('M244,214 Q256,198 268,214 L268,250 L244,250Z', x, 6); s.l('M206,284 L236,284 M276,270 L304,270 M212,330 L226,330 M290,310 L308,310', INK, 4, .5)
@cadre('Couronne des Cinq Joyaux', 'pointe', 'or', '#5a2a9a', '#160630', ['#ffd060', '#c070ff', '#ffd060'], R_VIO, 'rayons')
def couronne(s, x='#ff4a6a'):
    s.p('M140,300 L112,148 L186,222 L214,106 L256,204 L298,106 L326,222 L400,148 L372,300Z', s.lg(*OR), 9); s.p('M134,292 Q256,340 378,292 L372,350 Q256,394 140,350Z', s.lg(*OR), 8); s.l('M150,306 Q256,350 362,306 M150,338 Q256,378 362,338', '#8a5a10', 5); [s.c(X, Y, 14, s.lg(*OR), 6) for X, Y in ((112, 146), (214, 104), (298, 104), (400, 146))]; gemme(s, 256, 340, x, 20); [gemme(s, X, Y, c, 12) for X, Y, c in ((196, 330, '#50b0ff'), (316, 330, '#50b0ff'), (160, 316, '#60f0a0'), (352, 316, '#60f0a0'), (256, 262, '#50b0ff'))]
@cadre('Arbre des Âges', 'rond', 'bronze', '#3a8a5a', '#0a2a1a', ['#90f070', '#ffe070', '#90f070'], R_VERT, 'rayons')
def arbre(s, c='#5ab04a', x='#ffe070'):
    d = 'M232,372 C240,320 236,290 214,262 C196,240 180,236 166,230 M252,372 C252,300 250,260 256,196 M276,372 C270,320 276,290 300,258 C318,236 336,236 348,228 M230,372 C200,386 170,380 150,392 M282,372 C312,386 342,380 362,392 M256,372 L256,400'; s.l(d, INK, 34); s.l(d, '#7a4a28', 21); s.l(d, '#b8804a', 5, .6)
    for X, Y, r in ((158, 214, 48), (354, 214, 48), (190, 162, 52), (322, 162, 52), (256, 130, 62), (256, 196, 50), (216, 210, 38), (298, 210, 38)): s.p('M'+' '.join(f'{"" if i else ""}{X+math.cos(i*.524)*r*(1.08 if i%2 else .9):.0f},{Y+math.sin(i*.524)*r*(1.08 if i%2 else .9):.0f}' for i in range(12))+'Z', g3(s, mix(c, '#2a7a3a', (X % 3)*.25)), 6)
    for X, Y in ((170, 200), (214, 140), (290, 124), (342, 200), (256, 176), (318, 160), (226, 214)): s.c(X, Y, 13, x, op=.5+.3*onde(s, 1, X*.01), x=s.blur(5)); s.c(X, Y, 8, g3(s, x), 4)
@cadre('Ancre des Mers', 'rond', 'cristal', '#1a6aa0', '#04182e', ['#50d0ff', '#ffffff', '#50d0ff'], R_TEAL, 'ecailles')
def ancre(s, x='#ffd060'):
    d = 'M256,150 L256,360 M196,186 L316,186 M150,280 C150,340 200,366 256,366 C312,366 362,340 362,280'; s.l(d, INK, 46); s.l(d, '#c0ccdc', 29); s.l('M250,154 L250,350 M160,290 C164,334 204,354 250,356', '#fff', 7, .7); s.mir(lambda: s.p('M150,244 L122,300 L182,296Z', g3(s, '#c0ccdc'), 7)); s.c(256, 118, 32, 'none', 32); s.c(256, 118, 32, 'none', 16, '#d8b050')
    s.l('M290,128 C360,140 340,210 268,222 C190,236 176,280 236,296 C296,312 330,340 300,390', INK, 22); s.l('M290,128 C360,140 340,210 268,222 C190,236 176,280 236,296 C296,312 330,340 300,390', '#e0b870', 12); s.l('M290,128 C360,140 340,210 268,222 C190,236 176,280 236,296 C296,312 330,340 300,390', '#8a5a20', 12, .6, 'stroke-dasharray="3 11"')
@cadre('Marteau des Nains', 'hexa', 'fer', '#a05a1a', '#2e1204', ['#ff9a30', '#ffe080', '#ff9a30'], R_OR, 'losanges')
def marteau(s, x='#60d0ff'):
    s.p('M236,210 L276,210 L282,390 L230,390Z', g3(s, '#8a5430', 0), 7); [s.l(f'M232,{300+i*20} L280,{290+i*20}', '#f0c870', 6) for i in range(4)]; s.p('M136,96 L376,96 L396,122 L396,208 L376,234 L136,234 L116,208 L116,122Z', s.lg('#fff', '#a0acc0', '#3a4256'), 9); s.p('M170,96 L196,96 L196,234 L170,234Z M316,96 L342,96 L342,234 L316,234Z', s.lg(*OR), 6); s.p('M256,118 L304,165 L256,212 L208,165Z', g3(s, '#4a5670'), 7); s.glow('M256,136 L256,194 M240,150 L256,136 L272,150 M240,180 L272,180', x, 5, 6)
@cadre('Balance Éternelle', 'ecusson', 'arg', '#4a4a8a', '#101028', ['#c0c8ff', '#ffe090', '#c0c8ff'], R_BLANC, 'etoiles')
def balance(s, x='#ffe090'):
    a = 5*onde(s); s.p('M246,120 L266,120 L270,350 L242,350Z M196,352 L316,352 L336,384 L176,384Z', s.lg(*OR), 8); s.g(f'transform="rotate({a:.1f} 256 150)"'); s.p('M128,150 Q256,118 384,150 L384,164 Q256,136 128,164Z', s.lg(*OR), 7); s.e()
    for q, c in ((-1, '#ffe090'), (1, '#8a70ff')): X, Y = 256+q*124, 158+q*a*2.1; s.l(f'M{X},{Y:.0f} L{X-44},{Y+112:.0f} M{X},{Y:.0f} L{X+44},{Y+112:.0f}', OR[1], 4); s.p(f'M{X-54},{Y+110:.0f} L{X+54},{Y+110:.0f} Q{X},{Y+168:.0f} {X-54},{Y+110:.0f}Z', s.lg(*OR), 7); s.c(X, Y+92, 26, c, op=.6, x=s.blur(8)); s.c(X, Y+92, 19, g3(s, c), 5)
    s.c(256, 112, 24, s.lg(*OR), 7); gemme(s, 256, 112, x, 12)
@cadre('Livre des Secrets', 'heaume', 'nuit', '#6a2a8a', '#1a0628', ['#c070ff', '#70ffd0', '#c070ff'], R_VIO, 'etoiles')
def livre(s, x='#70ffd0'):
    s.p('M104,190 Q180,150 256,196 Q332,150 408,190 L408,350 Q332,312 256,354 Q180,312 104,350Z', g3(s, '#7a2a3a'), 9); s.p('M118,184 Q186,146 252,192 L252,336 Q186,300 118,332Z M394,184 Q326,146 260,192 L260,336 Q326,300 394,332Z', s.lg('#fffaf0', '#e0d0a8'), 6); s.mir(lambda: [s.l(f'M138,{206+i*24} Q186,{184+i*24} 234,{212+i*24}', '#a88a5a', 5, .8) for i in range(5)])
    y = 6*onde(s); s.c(256, 124+y, 46, x, op=.6, x=s.blur(12)); s.p(f'M200,{124+y:.0f} Q256,{74+y:.0f} 312,{124+y:.0f} Q256,{174+y:.0f} 200,{124+y:.0f}Z', '#f4fffa', 7); s.c(256, 124+y, 22, g3(s, x), 5); s.c(256, 124+y, 9, INK)
@cadre('Crâne et Roses', 'griffe', 'os', '#8a1a3a', '#20040c', ['#ff4a7a', '#ffffff', '#ff4a7a'], R_ROUGE)
def crane_roses(s, x='#ff5a8a'):
    s.g('transform="translate(256,236) scale(.86) translate(-256,-222)"'); tete_mort(s, feu=x); s.e(); [s.p('M0,-34 Q18,-10 0,18 Q-18,-10 0,-34Z', g3(s, '#4a9a4a'), 5, x=f'transform="translate({X},{Y}) rotate({a})"') for X, Y, a in ((134, 290, -70), (378, 290, 70), (166, 352, -130), (346, 352, 130), (152, 140, -50), (360, 140, 50))]; [rose(s, X, Y, r, c) for X, Y, r, c in ((172, 318, 40, '#d81c44'), (340, 318, 40, '#d81c44'), (256, 352, 46, '#e83058'), (188, 128, 28, '#e83058'), (324, 128, 28, '#e83058'))]
@cadre('Sablier d’Ambre', 'losange', 'or', '#8a5a1a', '#2a1604', ['#ffc050', '#ffffff', '#ffc050'], R_OR, 'rayons')
def sablier(s, x='#ffc040'):
    t = T(s) if hasattr(s, 't') else .4; s.p('M176,130 L336,130 C336,196 290,214 272,240 C290,266 336,284 336,350 L176,350 C176,284 222,266 240,240 C222,214 176,196 176,130Z', '#e8f4ff', 9, op=.95); h = 20+50*t; s.p(f'M{186+h*.35:.0f},{140+h:.0f} L{326-h*.35:.0f},{140+h:.0f} C310,200 280,210 264,232 L248,232 C232,210 202,200 {186+h*.35:.0f},{140+h:.0f}Z', g3(s, x), 0); s.p(f'M188,342 Q{256},{330-90*(.3+.7*t):.0f} 324,342Z', g3(s, x), 0); s.l('M256,232 L256,330', x, 6); s.p('M152,96 L360,96 L352,134 L160,134Z M152,384 L360,384 L352,346 L160,346Z', s.lg(*OR), 8); s.mir(lambda: s.p('M160,134 L176,134 L180,346 L164,346Z', s.lg(*OR, a=0), 6)); s.l('M196,150 Q198,190 226,214', '#fff', 7, .8); gemme(s, 256, 115, '#ff5a4a', 12)
@cadre('Soleil Ardent', 'etoile', 'or', '#d86a1a', '#5a1404', ['#ffb030', '#ff5a2a', '#ffb030'], R_ROUGE, '')
def soleil(s, x='#ffd040'):
    for n, r, c, v in ((12, 142, '#ff7a1a', 1), (12, 124, x, -1)): s.g(f'transform="rotate({v*30*T(s)+(15 if v < 0 else 0):.1f} 256 240)"'); [s.p(f'M236,180 Q{244},{240-r*.85:.0f} 256,{240-r} Q268,{240-r*.85:.0f} 276,180Z', g3(s, c), 6, x=f'transform="rotate({i*360/n} 256 240)"') for i in range(n)]; s.e()
    s.c(256, 240, 76, g3(s, x), 8); s.mir(lambda: (s.p('M206,226 Q226,208 246,230 Q226,240 206,226Z', '#fff', 5), s.c(228, 226, 6, '#8a2a08'), s.l('M202,210 Q224,194 248,212', '#a04a10', 7), s.c(208, 262, 11, '#ff8a4a', op=.7))); s.l('M254,232 L264,254 L250,258', '#a04a10', 5); s.l('M232,276 Q256,294 280,276', '#8a2a08', 7)
@cadre('Éclair Brisé', 'hexa', 'cristal', '#2a3a9a', '#080c2e', ['#fff060', '#70b0ff', '#fff060'], R_BLEU, 'raies')
def eclair(s, x='#fff060'):
    s.c(256, 240, 108, x, op=.3+.15*onde(s, 2), x=s.blur(24)); [s.p('M0,0 L-14,40 L2,36 L-8,78', 'none', 13, x=f'transform="translate({X},{Y}) rotate({a})"') or s.p('M0,0 L-14,40 L2,36 L-8,78', 'none', 6, '#a0d0ff', 1, f'transform="translate({X},{Y}) rotate({a})"') for X, Y, a in ((160, 140, 20), (352, 140, -20), (150, 270, 40), (362, 270, -40))]; d = 'M300,66 L176,250 L242,250 L204,398 L344,200 L274,200Z'; s.p(d, x, 26, x, .7, s.blur(8)); s.p(d, s.lg('#ffffff', x, '#f09010'), 9); s.l('M290,92 L202,236', '#fff', 6, .8)
@cadre('Rose des Vents', 'rond', 'arg', '#2a7a8a', '#06262e', ['#80f0ff', '#ffe090', '#80f0ff'], R_TEAL, '')
def vents(s, x='#ff5a5a'):
    s.c(256, 240, 134, 'none', 20); s.c(256, 240, 134, 'none', 10, OR[1]); s.g(f'transform="rotate({14*onde(s):.1f} 256 240)"')
    for n, r, c in ((4, 92, '#c0ccdc'), (4, 128, '#f0c050')): [(s.p(f'M256,240 L240,212 L256,{240-r}Z', lum(c, 1.5), 5, x=f'transform="rotate({i*90+(45 if r < 100 else 0)} 256 240)"'), s.p(f'M256,240 L272,212 L256,{240-r}Z', lum(c, .55), 5, x=f'transform="rotate({i*90+(45 if r < 100 else 0)} 256 240)"')) for i in range(n)]
    s.p('M256,112 L242,206 L270,206Z', x, 5); s.e(); s.c(256, 240, 19, s.lg(*OR), 6); [s.l(f'M256,{96} L256,112', INK, 5, 1, f'transform="rotate({i*30} 256 240)"') for i in range(12)]
@cadre('Forge Céleste', 'large', 'bronze', '#6a2a1a', '#1c0804', ['#ff8a2a', '#70c8ff', '#ff8a2a'], R_ROUGE)
def rouages(s, x='#70d8ff'):
    for X, Y, r, v, c in ((210, 210, 74, 1, '#d8a040'), (324, 180, 48, -1, '#b8c4d8'), (316, 302, 58, -1, '#c06a34')):
        s.g(f'transform="rotate({v*45*T(s):.1f} {X} {Y})"'); [s.p(f'M{X-r*.15},{Y-r*1.2} L{X+r*.15},{Y-r*1.2} L{X+r*.2},{Y-r*.85} L{X-r*.2},{Y-r*.85}Z', g3(s, c), 6, x=f'transform="rotate({i*45} {X} {Y})"') for i in range(8)]; s.c(X, Y, r, g3(s, c), 8); s.c(X, Y, r*.62, lum(c, .35), 6); [s.l(f'M{X},{Y-r*.6} L{X},{Y+r*.6}', INK, 17, 1, f'transform="rotate({i*60} {X} {Y})"') or s.l(f'M{X},{Y-r*.6} L{X},{Y+r*.6}', c, 8, 1, f'transform="rotate({i*60} {X} {Y})"') for i in range(3)]; s.c(X, Y, r*.27, g3(s, c), 6); s.e()
    gemme(s, 210, 210, x, 16); s.g('transform="translate(196,340) rotate(-58) scale(.8)"'); s.p('M-14,-70 L14,-70 L14,60 L-14,60Z', g3(s, '#8a5430', 0), 7); s.p('M-50,-110 L50,-110 L58,-92 L58,-66 L-58,-66 L-58,-92Z', s.lg(*ACIER), 8); s.e()
@cadre('Main de Cristal', 'hexa', 'cristal', '#5a2a9a', '#120628', ['#e080ff', '#80e0ff', '#e080ff'], R_VIO, 'losanges')
def cristaux(s, x='#c080ff'):
    for X, Y, h, a, c in ((166, 352, 130, -30, '#70d0ff'), (346, 352, 130, 30, '#70d0ff'), (200, 366, 180, -15, x), (312, 366, 180, 15, x), (256, 376, 262, 0, '#f080d0')): s.g(f'transform="translate({X},{Y+4*onde(s,1,a*.01):.0f}) rotate({a})"'); s.p(f'M-30,0 L-30,{-h*.74} L0,{-h} L30,{-h*.74} L30,0Z', s.lg('#fff', lum(c, 1.3), c, lum(c, .5)), 8); s.p(f'M-10,-4 L-10,{-h*.72} L0,{-h+8} L-30,{-h*.74} L-30,-4Z', '#fff', 0, op=.45); s.l(f'M10,-6 L10,{-h*.72} L0,{-h+8}', lum(c, .4), 4, .6); s.e()
    s.p('M140,346 L190,324 L256,352 L322,324 L372,346 L350,392 L162,392Z', g3(s, '#5a5468'), 8)
@cadre('Lanterne des Égarés', 'heaume', 'bronze', '#2a3a5a', '#080c18', ['#ffc060', '#ff8a3a', '#ffc060'], R_OR, 'etoiles')
def lanterne(s, x='#ffb840'):
    a = 5*onde(s); s.g(f'transform="rotate({a:.1f} 256 70)"'); s.c(256, 250, 120, x, op=.45+.12*onde(s, 2), x=s.blur(24)); s.c(256, 98, 30, 'none', 20); s.c(256, 98, 30, 'none', 9, '#c88a4a'); s.p('M256,118 L336,172 L176,172Z M176,332 L336,332 L352,372 L160,372Z', g3(s, '#a86a38'), 8); s.p('M186,172 L326,172 L330,332 L182,332Z', s.rg('#fffbe0', lum(x, 1.5), x), 8); k = 1+.1*onde(s, 2, .2); s.p(f'M256,{318} C214,312 216,270 {246+5*onde(s):.0f},{254-34*(k-1)*4:.0f} C250,232 250,218 {262+7*onde(s,1,.4):.0f},{198-30*(k-1):.0f} C270,232 304,252 296,290 Q288,316 256,318Z', g3(s, '#ff7a1a'), 5); s.p('M256,314 C238,310 238,284 258,262 C272,286 276,308 256,314Z', '#fff4b0', 0); s.l('M224,172 L222,332 M288,172 L290,332', INK, 9); s.e()
@cadre('Trident Abyssal', 'pointe', 'jade', '#146a7a', '#031a24', ['#50ffe0', '#50a0ff', '#50ffe0'], R_TEAL, 'ecailles')
def trident(s, x='#60ffe0'):
    s.p('M246,180 L266,180 L270,396 L242,396Z', g3(s, '#c89a40', 0), 7); s.p('M256,64 L284,120 L270,120 L270,196 C310,190 324,160 322,130 L306,130 L336,76 L362,130 L348,130 C350,200 312,236 256,240 C200,236 162,200 164,130 L150,130 L176,76 L206,130 L190,130 C188,160 202,190 242,196 L242,120 L228,120Z', s.lg(*OR), 9); gemme(s, 256, 218, x, 18); [s.p(f'M{100+i*104-52},{352+(i%2)*6+4*onde(s,1,i*.25):.0f} q26,-34 52,0 q26,34 52,0 l0,26 q-26,34 -52,0 q-26,-34 -52,0Z', g3(s, '#3ab0d0'), 6, op=.92) for i in range(4)]
@cadre('Casque du Vainqueur', 'ecusson', 'bronze', '#a82a2a', '#300606', ['#ffb050', '#ff5040', '#ffb050'], R_ROUGE, 'raies')
def casque(s, x='#ffe080'):
    k = K(c1='#8a3a1a', c2='#c8963c', x=x, au=True); s.mir(lambda: [s.p('M0,0 Q15,-15 0,-44 Q-15,-15 0,0Z', g3(s, '#8ab84a'), 5, x=f'transform="translate({152-abs(i-3)*-6-18},{346-i*34}) rotate({-20+i*10+q})"') for i in range(7) for q in (-34, 26)]); s.g('transform="translate(256,238) scale(.84) translate(-256,-206)"'); s.p('M178,180 L334,180 L326,330 L256,356 L186,330Z', '#0c0608', 0); [oeil_feu(s, 256-32*m, 240, '#ff6a30', 8, 20, 11, m) for m in (1, -1)]; h_cimier(s, k); s.e()
@cadre('Papillon Astral', 'rond', 'nuit', '#3a2a8a', '#0a0628', ['#a080ff', '#60e0ff', '#a080ff'], R_VIO, 'etoiles')
def papillon(s, c='#6a80ff', x='#80f0ff'):
    k = 1-.14*(1+onde(s, 2))/2; s.g(f'transform="translate(256,0) scale({k:.3f},1) translate(-256,0)"'); s.mir(lambda: (s.p('M244,232 C214,130 130,84 96,110 C76,170 130,246 240,256Z', g3(s, c, 45), 8), s.p('M242,256 C170,256 126,300 150,356 C200,380 244,326 248,278Z', g3(s, '#c070f0', 45), 8), s.p('M222,214 C196,156 150,130 126,140 C124,180 160,224 222,232Z', x, 4, op=.75), s.c(148, 168, 13, '#fff', 5), s.c(182, 318, 19, x, 6), s.c(182, 318, 8, '#fff'), s.l('M236,240 L130,136 M236,248 L112,190', lum(c, .4), 4, .6))); s.e()
    s.p('M256,186 C244,196 244,300 256,352 C268,300 268,196 256,186Z', g3(s, '#2a2040'), 6); s.c(256, 180, 15, g3(s, '#2a2040'), 6); s.mir(lambda: (s.l('M252,168 C240,130 224,120 212,124', INK, 6), s.c(211, 124, 6, x, 3)))
@cadre('Feu et Glace', 'ecusson', 'arg', '#5a3a6a', '#140a1e', ['#ff7a3a', '#70d8ff'], R_BLANC, 'rayons')
def dualite(s):
    for q, c, l in ((-1, '#ff6a1a', '#ffe070'), (1, '#50c0ff', '#f0fcff')): s.c(256+q*58, 240, 76, c, op=.45+.1*onde(s, 1, q*.25), x=s.blur(18))
    f = 6*onde(s, 2); s.p(f'M250,384 C150,380 120,300 160,236 C168,262 182,270 190,270 C180,200 210,160 {222+f:.0f},96 C240,130 250,160 250,190Z', g3(s, '#ff6a1a'), 9); s.p(f'M250,366 C196,362 182,310 206,272 C214,288 224,290 230,284 C228,250 240,226 {248+f*.4:.0f},204Z', '#ffd860', 0); s.p('M262,384 L262,150 L296,90 L318,168 L352,140 L350,214 L392,214 L358,276 L380,318 L330,334 L310,380Z', s.lg('#f4fdff', '#80d0f8', '#2a6ab0'), 9); s.l('M262,250 L350,214 M262,310 L358,276 M290,110 L300,234 M310,378 L302,294', '#fff', 5, .7); s.l('M256,76 L256,396', INK, 9); s.l('M256,80 L256,392', '#fff', 4)
@cadre('Porte des Mondes', 'heaume', 'nuit', '#2a5a7a', '#060e1e', ['#60f0ff', '#c070ff', '#60f0ff'], R_TEAL, 'losanges')
def porte(s, x='#70f0ff'):
    s.p('M140,384 L140,216 C140,130 196,92 256,92 C316,92 372,130 372,216 L372,384 L324,384 L324,222 C324,170 292,144 256,144 C220,144 188,170 188,222 L188,384Z', g3(s, '#8a90a8'), 9); d = 'M188,384 L188,222 C188,170 220,144 256,144 C292,144 324,170 324,222 L324,384Z'; s.p(d, s.rg('#ffffff', x, '#7a3ae0', '#1a0a3a', cy=.45, r=.65), 7); s.clip(d)
    for i in range(5): r = 18+i*20; a = 360*T(s)+i*50; s.p(f'M{256-r},268 A{r},{r*1.2} 0 0 1 {256+r*.6:.0f},{268-r*.95:.0f}', 'none', 6, '#fff', .55, f'transform="rotate({a:.0f} 256 268)"')
    s.e(); [s.glow(g, x, 4, 5) for g in ('M152,330 L176,330 M164,318 L164,342', 'M336,330 L360,330 M348,318 L348,342', 'M154,262 L174,278 M174,262 L154,278', 'M338,262 L358,278 M358,262 L338,278')]; gemme(s, 256, 116, x, 15)
@cadre('Chope des Compagnons', 'large', 'bronze', '#2a6a4a', '#081e14', ['#ffd060', '#ff9a40', '#ffd060'], R_OR)
def chope(s, x='#ffc040'):
    s.l('M330,200 C400,190 400,310 326,304', INK, 42); s.l('M330,200 C400,190 400,310 326,304', '#a86a34', 24); s.p('M150,170 L338,170 L330,372 Q244,396 158,372Z', g3(s, '#b0743c', 0), 9); [s.l(f'M{186+i*38},176 L{188+i*36},380', '#5a3014', 5, .7) for i in range(4)]; s.p('M148,200 L340,200 L339,228 L149,228Z M154,322 L334,322 L333,350 L155,350Z', s.lg(*ACIER), 6); u = 3*onde(s)
    s.p(f'M140,186 C116,160 136,128 166,136 C170,104 216,98 230,122 C250,{92+u:.0f} 300,98 304,128 C340,118 366,150 346,180 C340,200 320,196 314,186 C306,206 286,206 280,190 C274,222 250,226 242,196 C232,206 212,204 206,190 C196,204 172,204 166,190 C158,200 146,196 140,186Z', s.lg('#ffffff', '#ffe8b0'), 8); [s.c(X, Y+u, r, '#fff', 3.5) for X, Y, r in ((180, 156, 9), (236, 146, 12), (296, 158, 8), (266, 168, 6))]; etoile(s, 244, 276, 32, x, 1, 5, .42); s.l('M172,246 L176,312', '#fff', 8, .35)
# ── Animés : douze motifs repris avec d'autres couleurs, et leur mouvement ──
for nom, f, forme, metal, c1, c2, au, rub, mot, kw in (
    ('Dragon de Feu éternel', dragon, 'griffe', 'or', '#a8241a', '#2a0404', ['#ff8a20', '#ffe060', '#ff5a1a'], R_ROUGE, 'ecailles', dict(c='#a82a1a', x='#ffe040', c2='#ffb040')),
    ('Loup des Aurores', loup, 'rond', 'cristal', '#1a4a6a', '#04101e', ['#50ffc0', '#70a0ff', '#c070ff'], R_TEAL, 'etoiles', dict(c='#6a7aa8', x='#60ffd0')),
    ('Phénix Immortel', phenix, 'etoile', 'or', '#6a1a6a', '#1a041e', ['#ff7a1a', '#ffe060', '#ff50a0'], R_VIO, 'rayons', {}),
    ('Arbre de Lumière', arbre, 'heaume', 'jade', '#1a5a7a', '#04182a', ['#80ffd0', '#fff0a0', '#80ffd0'], R_TEAL, 'rayons', dict(c='#3ac0a0', x='#fff080')),
    ('Lanterne des Âmes', lanterne, 'pointe', 'nuit', '#1e2a5a', '#04061a', ['#60ffd0', '#6080ff', '#60ffd0'], R_VIO, 'etoiles', dict(x='#60ffc0')),
    ('Astre Flamboyant', soleil, 'etoile', 'rubis', '#8a1a4a', '#26040e', ['#ff6a3a', '#ffd040', '#ff6a3a'], R_ROUGE, '', {}),
    ('Foudre Vivante', eclair, 'hexa', 'nuit', '#4a1a8a', '#0e0426', ['#d080ff', '#fff080', '#d080ff'], R_VIO, 'raies', dict(x='#e0a0ff')),
    ('Horloge du Destin', sablier, 'hexa', 'bronze', '#3a4a6a', '#0c1222', ['#ffd070', '#70c0ff', '#ffd070'], R_BLEU, 'rayons', dict(x='#ffd060')),
    ('Mécanique Céleste', rouages, 'ecusson', 'or', '#1a4a6a', '#041424', ['#ffc050', '#60d8ff', '#ffc050'], R_BLEU, 'losanges', {}),
    ('Portail du Néant', porte, 'rond', 'nuit', '#4a1a6a', '#0c0418', ['#c060ff', '#60f0ff', '#c060ff'], R_NOIR, 'etoiles', dict(x='#d080ff')),
    ('Papillon des Songes', papillon, 'losange', 'rubis', '#7a2a6a', '#1e0618', ['#ff90d0', '#90c0ff', '#ff90d0'], R_ROUGE, 'etoiles', dict(c='#ff70b0', x='#ffe0a0')),
    ('Serment du Feu et de la Glace', dualite, 'large', 'fer', '#3a3a5a', '#0c0c1a', ['#ff7a3a', '#70d8ff'], R_BLANC, 'rayons', {})):
    cadre(nom, forme, metal, c1, c2, au, rub, mot, True)(lambda s, f=f, kw=kw: f(s, **kw))
