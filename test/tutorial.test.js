import { describe, it, expect } from 'vitest';
import { STEPS, cardPos, capitalOf } from '../src/lib/tutorial.js';
describe('tutoriel', () => {
  it('chaque étape a un titre et un texte, chaque légende ses trois champs', () => {
    for (const s of STEPS) { expect(s.title && s.text).toBeTruthy(); for (const it of s.items ?? []) expect(it.every(Boolean) && it.length === 3).toBe(true); }
  });
  it('carte sous une cible du haut, au-dessus d’une cible du bas, toujours dans l’écran', () => {
    expect(cardPos({ left: 500, top: 10, width: 100, height: 50 }, 300, 200, 1200, 800)).toEqual({ left: 400, top: 76 });
    expect(cardPos({ left: 1150, top: 740, width: 40, height: 40 }, 300, 200, 1200, 800)).toEqual({ left: 892, top: 524 });
    expect(cardPos(null, 300, 200, 1200, 800)).toEqual({ left: 450, top: 300 });
    expect(cardPos(null, 380, 200, 360, 640).left).toBe(8);   // écran plus étroit que la carte
    expect(cardPos({ left: 6, top: 164, width: 60, height: 52 }, 380, 700, 1440, 900)).toEqual({ left: 82, top: 8 });   // trop haute dessous : à droite de la cible
  });
});

it('capitale mise en lumière : celle de la race, sinon la première visible, sinon aucune', () => {
  const caps = [{ kind: 'building', building_kind: 'capital', building_race: 'demon', x: 1, y: 1 }, { kind: 'building', building_kind: 'capital', building_race: 'angel', x: 5, y: 5 }, { kind: 'monster', x: 0, y: 0 }];
  expect(capitalOf(caps, 'angel').x).toBe(5); expect(capitalOf(caps, 'human').x).toBe(1); expect(capitalOf([], 'angel')).toBe(null); expect(capitalOf(undefined, 'angel')).toBe(null);
});
it('le tutoriel explique le panneau de droite et la capitale', () => {
  expect(STEPS.some(x => x.target === 'aside.portrait')).toBe(true); expect(STEPS.find(x => x.spot === 'capital').items.map(i => i[1])).toEqual(['Boutique', 'Carte des ressources', 'Marché', 'Coffre']);
});
