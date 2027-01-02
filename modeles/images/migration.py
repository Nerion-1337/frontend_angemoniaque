"""Écrit la migration des images du lot 5 : python3 migration.py <img.json…> > infra/db/9N_….sql (prix en centimes)."""
import json, sys
PRIX = {('avatar', False): 199, ('avatar', True): 299, ('crest', False): 499, ('crest', True): 699}
q = lambda t: "'" + t.replace("'", "''") + "'"
print("SET search_path TO game_schema;")
print("""-- 9N (2027-01-02) : cinquième lot de la boutique. 100 avatars (20 par race, 1,99 €) et 15 avatars animés (3 par race, 2,99 €), 34 blasons de guilde
-- (4,99 €) et 12 blasons animés (6,99 €), ouverts à toutes les races, 75 apparences 3D (15 par race, 2,99 € ; clés de lib/heroLooks2.js du front).
-- Images WebP 256×256 (fixes ou animées) dessinées pour le jeu : front/modeles/images. Prix modifiables dans l'admin Boutique. Idempotente.""")
n = 0
for f in sys.argv[1:]:
    for x in json.load(open(f)):
        n += 1; r = 'NULL' if x['kind'] == 'crest' else q(x['r']); p = PRIX[(x['kind'], x['a'])]
        print(f"INSERT INTO cosmetics(kind,race,name,image,price_cents,sort_order) SELECT {q(x['kind'])},{r},{q(x['n'])},{q(x['i'])},{p},{100+n} WHERE NOT EXISTS (SELECT 1 FROM cosmetics WHERE kind={q(x['kind'])} AND name={q(x['n'])}{'' if x['kind'] == 'crest' else ' AND race='+r});")
L = [l for l in json.load(open(__file__.replace('images/migration.py', 'catalogue.json')))['heros'] if l.get('kit')]
for i, l in enumerate(L): print(f"INSERT INTO cosmetics(kind,race,name,model,price_cents,sort_order) SELECT 'look',{q(l['body'])},{q(l['name'])},{q(l['key'])},299,{100+i} WHERE NOT EXISTS (SELECT 1 FROM cosmetics WHERE kind='look' AND model={q(l['key'])});")
