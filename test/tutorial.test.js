import { describe, it, expect } from 'vitest';
import { STEPS, cardPos } from '../src/lib/tutorial.js';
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
