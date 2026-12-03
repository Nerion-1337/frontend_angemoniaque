import { test, expect } from 'vitest'; import { goldMoves } from '../src/lib/chestGold.js';
test('dépôt borné par l’or porté et la place sous le plafond ; retrait par l’or au coffre', () => {
  expect(goldMoves('300', 500, 800, 1000)).toMatchObject({ n: 300, room: 200, depositMax: 200, withdrawMax: 800, canDeposit: false, canWithdraw: true, why: 'Plafond du coffre : 200 or de place' });
  expect(goldMoves(150.9, 100, 0, 1000)).toMatchObject({ n: 150, canDeposit: false, why: 'Vous ne portez pas autant d’or' });
  expect(goldMoves('', 100, 50, 1000)).toMatchObject({ n: 0, canDeposit: false, canWithdraw: false, depositMax: 100, why: '' });
  expect(goldMoves(50, 100, 50, 1000)).toMatchObject({ canDeposit: true, canWithdraw: true });
});
