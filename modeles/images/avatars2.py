"""Lot 5 : cent avatars (vingt par race) et quinze avatars animés (trois par race). Les quinze premiers de chaque race reprennent le nom et les couleurs
des apparences 3D (catalogue.json) ; le reste est décrit ici. Pièces : pieces.py."""
import json, pathlib
from pieces import *
LOOKS = {l['key']: l for l in json.loads((pathlib.Path(__file__).parent.parent/'catalogue.json').read_text())['heros']}
h6 = lambda n: f'#{n:06x}'
A, ANIM = [], []
FONDS = {'rouge': ('#22060c', '#7a1a24'), 'bleu': ('#06101e', '#1e4a8a'), 'nuit': ('#05060f', '#1c2450'), 'vert': ('#07160a', '#24602c'), 'violet': ('#10061c', '#4a1e7a'), 'or': ('#1e1204', '#8a5a14'), 'cyan': ('#041418', '#14606a'), 'gris': ('#0c0d14', '#3c4258'), 'rose': ('#1e0814', '#8a2a5a'), 'brun': ('#160c06', '#5a3a1e'), 'ciel': ('#12305a', '#6aa8e0'), 'aube': ('#3a1a3a', '#e08a6a')}
def ajoute(liste, race, nom, genre, teinte, k, a): liste.append((race, nom, lambda s: (fond2(s, genre, *FONDS[teinte], k.x, a.get('x2')), personnage(s, k, a))))
def look(key, genre, teinte, **a):
    L = LOOKS[key]; kit = L['kit']; race = L['body']
    a.setdefault('p', h6(L['skin']) if race != 'demon' else lum(h6(L['skin']), 1.15)); a.setdefault('t', kit['t']); a.setdefault('c', (a.pop('ch', 'court'), h6(L['hair']))); a.setdefault('b', kit.get('b', 0))
    if kit.get('o'): a.setdefault('y', h6(kit['o']))
    ajoute(A, race, L['name'], genre, teinte, K(c1=lum(h6(L['cloth']), 1.15), c2=h6(L['cloth2']), x=h6(kit['x']), au=bool(kit.get('au')) or kit['t'] in ('cimier', 'nemes', 'gibus'), sp=race == 'spectre', race=race, key='venin' if key == 'demon_venin' else key), a)
def libre(race, nom, genre, teinte, c1, c2, x, anime=False, au=0, **a): ajoute(ANIM if anime else A, race, nom, genre, teinte, K(c1=c1, c2=c2, x=x, au=au, sp=race == 'spectre', race=race), a)

# ── Humains ──
look('human_lys', 'rayons', 'bleu', v='armure', o='epee'); look('human_mousquetaire', 'petales', 'rouge', v='cape', o='dague', m='rictus', c=('mi', '#3a2010')); look('human_archimage', 'galaxie', 'violet', v='robe', o='livre', c=('mi', '#e8e8f0')); look('human_jarl', 'neige', 'bleu', v='fourrure', o='hache', h=10, c=('mi', '#c8702a'), mq='cicatrice')
look('human_pharaon', 'disque', 'or', v='robe', x2='#ffe9a0', mq='fard', m='dur'); look('human_desert', 'vitrail', 'or', v='cape', o='dague', m='rictus'); look('human_barde', 'aura', 'vert', v='manteau', o='luth', c=('mi', '#b0602a')); look('human_alchimiste', 'bulles', 'vert', v='manteau', o='fiole', c=('crete', '#9a9a9a'), m='rictus')
look('human_louve', 'feuilles', 'vert', v='fourrure', c=('long', '#5a3018'), mq='guerre', m='dur', h=8); look('human_gladiateur', 'braises', 'rouge', v='pics', h=10, m='dur'); look('human_roses', 'petales', 'rose', v='robe', o='eventail', c=('ondule', '#4a1a14'), m='levres', boucle=1); look('human_lotus', 'disque', 'aube', v='nue', c=('chauve', '#3a2a1c'), h=0)
look('human_chamane', 'runes', 'brun', v='plumes', c=('tresses', '#1e1814'), mq='guerre', m='dur'); look('human_ingenieure', 'rouages', 'brun', v='manteau', c=('queue', '#a03a1c'), mq='taches', m='rictus'); look('human_bayou', 'aura', 'vert', v='cape', o='lanterne', c=('long', '#2a2a24'), m='levres', mq='runes')
libre('human', 'Pirate des Cartes', 'bulles', 'cyan', '#8a2a24', '#1a3a5a', '#50d8ff', t='bandeau', v='manteau', c=('mi', '#2a1a14'), p='#b87850', b=1, mq='cicatrice', o='epee', h=8, boucle=1)
libre('human', 'Archère de l’Aurore', 'rayons', 'aube', '#3a6a5a', '#e8b050', '#ffd080', t='diademe', v='cape', c=('tresses', '#f0c868'), p='#f0cba8', m='levres', au=1)
libre('human', 'Maître des Lames', 'orage', 'gris', '#3a3a4a', '#a01c2a', '#a8c8ff', v='armure', c=('chignon', '#14141a'), p='#e0b48c', mq='cicatrice', h=12, m='dur', o='epee')
libre('human', 'Voyante des Brumes', 'galaxie', 'nuit', '#4a2a6a', '#c8a0e0', '#a0b0ff', t='turban', v='robe', c=('ondule', '#1a1420'), p='#a8704a', o='orbe', m='levres', mq='runes', boucle=1)
libre('human', 'Forgeronne ardente', 'braises', 'or', '#5a3a28', '#c8702a', '#ff9a30', t='bandeau', v='nue', c=('boucles', '#8a2a14'), p='#c88a60', mq='taches', m='rictus', o='hache')
libre('human', 'Archimage des Étoiles', 'galaxie', 'violet', '#3a2a8a', '#f0c050', '#a070ff', True, 1, t='sorcier', v='robe', c=('mi', '#f0f0f8'), p='#e8c4a4', b=2, o='orbe')
libre('human', 'Sentinelle des Neiges', 'neige', 'ciel', '#4a6a8a', '#c8d8e8', '#80d8ff', True, t='loup', v='fourrure', c=('long', '#e8e8f0'), p='#f0cdb0', m='levres')
libre('human', 'Roi des Braises', 'braises', 'rouge', '#7a1a1a', '#f0b040', '#ffa030', True, 1, t='couronne', v='fourrure', c=('mi', '#5a2a14'), p='#d8a47c', b=1, h=8, o='epee')

# ── Anges ──
look('angel_cristal', 'cristal', 'violet', v='robe', c=('long', '#e8dcff'), m='levres', o='baton'); look('angel_soleil', 'rayons', 'or', v='armure', c=('mi', '#fff0b0'), m='dur'); look('angel_roses', 'petales', 'rose', v='robe', c=('ondule', '#b04a30'), o='rose', m='levres'); look('angel_hiver', 'neige', 'ciel', v='fourrure', c=('long', '#f4faff'), m='levres', o='baton')
look('angel_archiviste', 'vitrail', 'violet', v='robe', c=('mi', '#d8d8e0'), b=2, o='livre'); look('angel_lames', 'orage', 'gris', v='armure', c=('queue', '#2a2018'), h=10, m='dur', o='epee'); look('angel_archer', 'feuilles', 'vert', v='cape', c=('mi', '#e8c060')); look('angel_guerison', 'bulles', 'cyan', v='robe', c=('long', '#8a5a30'), o='fiole')
look('angel_tonnerre', 'orage', 'nuit', v='armure', c=('mi', '#f0f0f8'), b=1, h=11, m='dur'); look('angel_dechu', 'braises', 'rouge', v='pics', c=('mi', '#1a141c'), ai=('#3a3442', '#24202a', '#5a1420'), au='#ff3a4a', h=12, m='dur', mq='larme'); look('angel_marees', 'bulles', 'bleu', v='robe', c=('ondule', '#2a9ab0'), m='levres', mq='ecailles'); look('angel_moissons', 'feuilles', 'or', v='cape', c=('tresses', '#d89a40'), o='faux')
look('angel_trompette', 'aura', 'bleu', v='cape', c=('mi', '#f0d080'), m='chant'); look('angel_templier', 'vitrail', 'rouge', v='armure', o='epee'); look('angel_songes', 'galaxie', 'nuit', v='robe', c=('long', '#c8b8f0'), o='sablier', m='levres')
libre('angel', 'Séraphin de l’Aurore', 'rayons', 'aube', '#f8e0d0', '#e88a5a', '#ffb070', v='robe', c=('boucles', '#f0b060'), p='#f4d0b0', au=1)
libre('angel', 'Gardienne du Seuil', 'runes', 'bleu', '#dfe6f4', '#3a6ab8', '#80b8ff', t='ailes', v='armure', c=('queue', '#f0e0a0'), p='#8a5a3c', m='dur', h=8, o='epee', au=1)
libre('angel', 'Ange des Cerisiers', 'petales', 'rose', '#f4e0e8', '#8a3a5a', '#ffa0c0', t='lauriers', v='cape', c=('chignon', '#3a2028'), p='#f4d4bc', m='levres')
libre('angel', 'Porteur de Grâce', 'disque', 'ciel', '#ffffff', '#d8b050', '#ffe9a8', v='robe', c=('tresses', '#2a1a14'), p='#7a4a30', h=0, au=1)
libre('angel', 'Chantre des Glaces', 'cristal', 'cyan', '#d0f0f4', '#2a9aa8', '#70e8ff', t='cristaux', v='plumes', c=('mi', '#a0e0e8'), p='#e8d8dc', m='chant')
libre('angel', 'Séraphin des Étoiles', 'galaxie', 'bleu', '#2a3a8a', '#f0d080', '#90b8ff', True, 1, t='diademe', v='robe', c=('long', '#dce8ff'), p='#f0d4c0', m='levres', o='orbe')
libre('angel', 'Flamme céleste', 'braises', 'or', '#f8ecd0', '#e85a1a', '#ffb030', True, 1, t='flammes', v='armure', c=('mi', '#ffd070'), p='#e8b890', h=8, m='dur', o='epee')
libre('angel', 'Ange des Pétales', 'petales', 'aube', '#f8e8f0', '#d86a9a', '#ffb0d0', True, t='fleurs', v='robe', c=('ondule', '#f0a0b8'), p='#f8dcc8', m='sourire', o='rose')

# ── Démons ──
look('demon_oni', 'braises', 'rouge', v='pics', c=('criniere', '#f4ece4'), cr='haute', cc=('#ffe0a0', '#a87020'), h=12); look('demon_araignee', 'runes', 'violet', v='plumes', c=('long', '#1e1628'), cr='triple', m='levres', o='dague', mq='runes'); look('demon_citrouille', 'feuilles', 'or', v='pics', o='lanterne'); look('demon_avarice', 'rayons', 'or', v='fourrure', c=('mi', '#3a2810'), cr='belier', cc=('#ffe9a0', '#a87818'), m='rictus', boucle=1)
look('demon_fauve', 'braises', 'brun', v='fourrure', c=('criniere', '#3a2418'), m='crocs', h=12); look('demon_sorciere', 'aura', 'rouge', v='robe', c=('long', '#2a0c10'), m='levres', o='livre', mq='fard'); look('demon_chevalier', 'orage', 'rouge', v='pics', cr='taureau', o='epee'); look('demon_geolier', 'aura', 'brun', v='nue', cr='courbe', o='lanterne')
look('demon_venin', 'bulles', 'vert', v='nue', c=('crete', '#2a3a14'), cr='triple', o='fiole'); look('demon_foudre', 'orage', 'nuit', v='armure', c=('crete', '#f0f0ff'), cr='haute', m='dur', mq='runes'); look('demon_amethyste', 'cristal', 'violet', v='nue', c=('mi', '#2a1a48'), cr='belier', cc=('#e8c8ff', '#6a3aa0'), m='dur', mq='runes'); look('demon_corbeau', 'neige', 'gris', v='plumes', o='faux')
look('demon_brasier', 'braises', 'or', v='nue', c=('crete', '#ff9a30'), cr='courbe', m='rictus', o='orbe', mq='runes'); look('demon_cartes', 'vitrail', 'rouge', v='manteau', c=('mi', '#1a1214'), m='rictus', mq='moitie'); look('demon_empereur', 'rayons', 'rouge', v='fourrure', c=('criniere', '#1e0c0c'), cr='taureau', cc=('#ffd890', '#8a3a14'), b=1, h=12)
libre('demon', 'Gardien du Styx', 'bulles', 'cyan', '#14383e', '#3a9a90', '#50ffe0', v='pics', c=('long', '#0e2a30'), p='#4a8a8a', y='#70ffe8', cr='belier', cc=('#a8d8d0', '#1e5a5a'), mq='ecailles', m='dur', h=10)
libre('demon', 'Héritier des Cendres', 'neige', 'gris', '#3a3634', '#8a8078', '#ff7a30', v='cape', c=('crete', '#c8c0b8'), p='#8a7e7a', y='#ff8a3a', cr='haute', m='dur', mq='cicatrice', h=10)
libre('demon', 'Danseuse des Braises', 'braises', 'rouge', '#8a1a1a', '#f0a030', '#ff8040', t='diademe', v='cape', c=('tresses', '#2a0e0e'), p='#c8685a', y='#ffc040', cr='courbe', m='levres', au=1, o='eventail')
libre('demon', 'Cornu des Marais', 'feuilles', 'vert', '#2a3a1e', '#7a8a3a', '#b0e040', v='fourrure', c=('boucles', '#3a4a1e'), p='#7a9a5a', y='#e0ff60', cr='taureau', cc=('#d8d0a0', '#5a5430'), m='crocs')
libre('demon', 'Prince des Ténèbres', 'galaxie', 'violet', '#1e1430', '#7a2aa0', '#d060ff', t='couronne', v='armure', c=('long', '#16101e'), p='#a890c0', y='#f080ff', cr='haute', cc=('#8a6ab0', '#22143a'), m='rictus', au=1)
libre('demon', 'Seigneur du Brasier', 'braises', 'rouge', '#2a1410', '#ff7a1a', '#ff8a20', True, t='flammes', v='pics', c=('crete', '#2a120a'), p='#a84a34', y='#ffd050', cr='taureau', cc=('#6a4a44', '#1e0e0c'), m='crocs', h=12)
libre('demon', 'Reine des Foudres', 'orage', 'violet', '#2a1a4a', '#b070f0', '#d8a0ff', True, t='diademe', v='armure', c=('long', '#e8dcff'), p='#9a80c0', y='#f0d0ff', cr='haute', cc=('#d8c0ff', '#4a2a7a'), m='levres', o='baton')
libre('demon', 'Empoisonneur', 'bulles', 'vert', '#1e2e18', '#8ad020', '#a0ff30', True, t='masque', v='cape', c=('criniere', '#1a2a10'), p='#6a9a4a', y='#e0ff50', cr='triple', o='fiole', h=10)

# ── Néphilims ──
look('nephilim_arlequin', 'vitrail', 'rose', v='manteau', c=('mi', '#c02a50'), m='rictus', mq='larme'); look('nephilim_temps', 'rouages', 'or', v='manteau', c=('mi', '#d8d8e0'), b=1, o='sablier'); look('nephilim_rose', 'petales', 'rouge', v='cape', c=('long', '#1a1218'), m='levres', o='rose'); look('nephilim_lune', 'galaxie', 'nuit', v='robe', c=('long', '#eef0ff'), m='levres')
look('nephilim_occulte', 'runes', 'vert', v='robe', c=('mi', '#2a2030'), b=1, o='livre', mq='runes'); look('nephilim_givrefeu', 'neige', 'rouge', v='cape', c=('mi', '#f0f4ff'), mq='moitie', o='orbe'); look('nephilim_duelliste', 'aura', 'violet', v='manteau', c=('mi', '#3a2418'), b=1, o='epee', m='rictus'); look('nephilim_papillon', 'aura', 'bleu', v='robe', c=('ondule', '#9a5ad0'), m='levres', o='eventail', mq='fard')
look('nephilim_prisme', 'cristal', 'cyan', v='armure', c=('queue', '#80d0d0'), o='baton', mq='runes'); look('nephilim_paradoxe', 'rayons', 'gris', v='pics', o='epee'); look('nephilim_augure', 'neige', 'nuit', v='plumes', o='faux'); look('nephilim_sylve', 'feuilles', 'vert', v='cape', c=('long', '#6a8a44'), mq='guerre')
look('nephilim_menestrel', 'petales', 'aube', v='manteau', c=('mi', '#d89a50'), o='luth', m='chant'); look('nephilim_yin', 'disque', 'gris', v='cape', c=('chignon', '#16161c'), h=10, o='epee', x2='#ffffff'); look('nephilim_zenith', 'rayons', 'or', v='armure', c=('mi', '#ffe0a0'), m='dur')
libre('nephilim', 'Cœur partagé', 'aura', 'rose', '#f0e4ec', '#7a1430', '#ff5080', v='robe', c=('ondule', '#4a2a3a'), p='#d8bcc0', y='#50b0ff', mq='moitie', m='sourire')
libre('nephilim', 'Veilleur du Gouffre', 'orage', 'cyan', '#24343a', '#3ac0b0', '#60ffe0', v='pics', c=('crete', '#c0e8e4'), p='#a8b4b8', y='#60ffe0', h=12, m='dur', mq='cicatrice', cc=('#8ad0c8', '#1e4a4a'))
libre('nephilim', 'Tisseuse de Destins', 'runes', 'violet', '#e0d4f0', '#5a2a8a', '#c090ff', t='diademe', v='robe', c=('tresses', '#e0d0f0'), p='#8a6a78', y='#c090ff', m='levres', o='orbe')
libre('nephilim', 'Enfant des Cendres', 'braises', 'gris', '#5a5660', '#c84a1a', '#ff8a40', v='fourrure', c=('boucles', '#d8d4dc'), p='#c8b4b4', y='#ffc060', mq='runes')
libre('nephilim', 'Juge de l’Équilibre', 'vitrail', 'bleu', '#e8ecf4', '#2a2a44', '#ffd870', t='bandeau', v='armure', c=('mi', '#4a4458'), p='#d0b8b0', y='#ffd870', o='balance', m='dur', au=1)
libre('nephilim', 'Éclipse vivante', 'disque', 'nuit', '#1e1a2a', '#e0b050', '#ffb840', True, 1, t='lune', v='robe', c=('long', '#f0e8ff'), p='#c8b4c0', y='#70b0ff', m='levres')
libre('nephilim', 'Danse des Contraires', 'neige', 'rouge', '#d8e8f4', '#c02a14', '#70d8ff', True, t='cristaux', v='cape', c=('queue', '#e8f0ff'), p='#d4c0c4', y='#70d8ff', mq='moitie', o='orbe')
libre('nephilim', 'Oracle des Runes', 'runes', 'cyan', '#dcecec', '#2a5a6a', '#50f0e0', True, t='bois', v='plumes', c=('tresses', '#cfe0e0'), p='#b8a8ac', y='#50f0e0', mq='runes', o='livre')

# ── Spectres ──
look('spectre_jack', 'feuilles', 'or', v='manteau', o='lanterne'); look('spectre_chevalier', 'orage', 'bleu', v='pics', o='epee'); look('spectre_brumes', 'galaxie', 'violet', v='robe', tete='fantome', o='baton'); look('spectre_mariee', 'petales', 'rose', v='robe', tete='fantome', o='rose')
look('spectre_corbeaux', 'neige', 'nuit', v='plumes', o='faux'); look('spectre_givre', 'cristal', 'cyan', v='cape', p='#dff2fc'); look('spectre_braise', 'braises', 'rouge', v='pics', p='#6a5248', o='epee'); look('spectre_juge', 'vitrail', 'rouge', v='robe', o='balance')
look('spectre_archer', 'feuilles', 'vert', v='cape', tete='ombre'); look('spectre_bibliotheque', 'runes', 'brun', v='manteau', o='livre'); look('spectre_pharaon', 'disque', 'or', v='robe', o='orbe', p='#c8ae80'); look('spectre_drakkar', 'neige', 'cyan', v='fourrure', o='hache')
look('spectre_funebre', 'aura', 'rose', v='manteau', o='luth'); look('spectre_sylve', 'feuilles', 'vert', v='plumes', p='#b8ac8a', o='baton'); look('spectre_marees', 'bulles', 'cyan', v='cape', p='#b8d8d0')
libre('spectre', 'Ombre sans nom', 'galaxie', 'nuit', '#1c1a2a', '#4a4470', '#b0a0ff', v='cape', tete='ombre', p='#d0c8e0')
libre('spectre', 'Rieur d’Outre-tombe', 'runes', 'vert', '#1e2a1e', '#5a9a4a', '#70ff70', t='arlequin', v='manteau', p='#dce4c8')
libre('spectre', 'Veilleuse pâle', 'bulles', 'bleu', '#3a4a6a', '#a8c0e0', '#90d0ff', t='diademe', v='robe', tete='fantome', p='#c8dcf0', o='lanterne')
libre('spectre', 'Crâne d’Or', 'rayons', 'or', '#3a2a10', '#e0a830', '#ffd050', v='armure', p='#f0c860', bord=1, au=1, o='sablier')
libre('spectre', 'Écorché des Forges', 'rouages', 'rouge', '#2a2020', '#8a4a2a', '#ff6a2a', t='lunettes', v='pics', p='#c8a890', fissure=True, o='hache')
libre('spectre', 'Âme en flammes', 'braises', 'violet', '#1e1430', '#7a3aa0', '#c070ff', True, t='flammes', v='cape', p='#e0d4ec', o='orbe')
libre('spectre', 'Faucheur des Orages', 'orage', 'nuit', '#141a2a', '#4a6a9a', '#90c8ff', True, v='pics', p='#d8dce4', o='faux')
libre('spectre', 'Noyée des Abysses', 'bulles', 'cyan', '#123a44', '#3ab0a0', '#60ffe0', True, t='couronne', v='robe', tete='fantome', p='#b0e0d8', o='lanterne')
