import json; from kit import Svg
import avatars, blasons
L = []
for m in (avatars, blasons):
    for i, (r, n, f) in enumerate(m.A): s = Svg(i+7); f(s); L.append({'r': r, 'n': n, 'svg': s.out()})
json.dump(L, open('svg.json', 'w'))
