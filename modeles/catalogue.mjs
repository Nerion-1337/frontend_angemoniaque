// Recopie le catalogue du jeu pour les scripts Blender : node modeles/catalogue.mjs (à lancer après tout changement de creatureCatalog*.js ou heroLooks*.js).
import fs from 'node:fs'; import { CREATURES } from '../src/lib/creatureCatalog.js'; import { HERO_LOOKS } from '../src/lib/heroLooks.js';
fs.writeFileSync(new URL('./catalogue.json', import.meta.url), JSON.stringify({ creatures: CREATURES.map(({ key, hab, plan, c, p }) => ({ key, hab, plan, c, p })), heros: HERO_LOOKS }) + '\n');
