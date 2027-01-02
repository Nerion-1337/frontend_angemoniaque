"""Lot 5 : `python3 exporter2.py <dossier> [motif]` écrit un SVG par avatar ou blason, et SIM images par article animé ; puis `node webp2.mjs <dossier>`."""
import json, sys; from kit import Svg
IMAGES = 16
def dessine(f, graine, t=None):
    s = Svg(graine)
    if t is not None: s.t = t
    f(s); return s.out()
if __name__ == '__main__':
    import archange, avatars2, blasons2, decharne; L = []
    for m, kind in ((avatars2, 'avatar'), (blasons2, 'crest')):
        for i, (r, n, f) in enumerate(m.A): L.append({'kind': kind, 'r': r, 'n': n, 'svg': [dessine(f, i+101)]})
        for i, (r, n, f) in enumerate(m.ANIM): L.append({'kind': kind, 'r': r, 'n': n, 'svg': [dessine(f, i+501, q/IMAGES) for q in range(IMAGES)]})
    L.append({'kind': 'avatar', 'r': 'spectre', 'n': 'Le Décharné', 'svg': [dessine(decharne.decharne, 77, q/IMAGES) for q in range(IMAGES)]})
    L.append({'kind': 'avatar', 'r': 'spectre', 'n': 'Regard de l’Ange de la Mort', 'svg': [dessine(archange.ange, 78, q/12) for q in range(12)]})
    if len(sys.argv) > 2: L = [x for x in L if sys.argv[2] in f"{x['kind']}/{x['r']}/{x['n']}/{'anime' if len(x['svg']) > 1 else 'fixe'}"]
    json.dump(L, open(f'{sys.argv[1]}/svg.json', 'w')); print(len(L), 'articles')
