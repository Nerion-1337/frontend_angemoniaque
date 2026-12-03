import { describe, it, expect } from 'vitest';
import { nextDraw, coalesce } from '../src/lib/perf.js';

describe('nextDraw (plafond d’images par seconde)', () => {
  it('écran 60 Hz, cible 60 : chaque image est dessinée', () => {
    let last = 0, n = 0; for (let i = 1; i <= 60; i++) { const r = nextDraw(i * 1000 / 60, last, 60); if (r !== null) { last = r; n++; } }
    expect(n).toBe(60);
  });
  it('écran 144 Hz, cible 60 : environ 60 images par seconde', () => {
    let last = 0, n = 0; for (let i = 1; i <= 144; i++) { const r = nextDraw(i * 1000 / 144, last, 60); if (r !== null) { last = r; n++; } }
    expect(n).toBeGreaterThanOrEqual(58); expect(n).toBeLessThanOrEqual(61);
  });
  it('fenêtre sans le focus, cible 20 sur 60 Hz : une image sur trois', () => {
    let last = 0, n = 0; for (let i = 1; i <= 60; i++) { const r = nextDraw(i * 1000 / 60, last, 20); if (r !== null) { last = r; n++; } }
    expect(n).toBe(20);
  });
  it('après une longue pause, repart de maintenant (pas de rafale de rattrapage)', () => {
    expect(nextDraw(5000, 0, 60)).toBe(5000);
  });
});

describe('coalesce (un seul rechargement à la fois)', () => {
  it('des appels pendant un rechargement en cours donnent UN seul rechargement de plus', async () => {
    let calls = 0, release; const fn = () => { calls++; return new Promise(r => { release = r; }); };
    const run = coalesce(fn);
    const p = run(); run(); run(); run();
    expect(calls).toBe(1); release(); await new Promise(r => setTimeout(r));
    expect(calls).toBe(2); release(); await p;
    expect(calls).toBe(2);
  });
  it('une erreur ne bloque pas les appels suivants', async () => {
    let calls = 0; const run = coalesce(async () => { calls++; throw new Error('réseau'); });
    await run(); await run(); expect(calls).toBe(2);
  });
});
