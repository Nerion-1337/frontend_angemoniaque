// Or du coffre de la capitale (pur) : bornes d'un dépôt / d'un retrait. Dépôt ≤ or porté et ≤ place restante sous le plafond ;
// retrait ≤ or au coffre. Montant saisi tronqué à l'entier ; 0 ou invalide = aucune action possible.
export function goldMoves(amount, onHand, inChest, cap) {
  const n = Math.trunc(Number(amount)) || 0, room = Math.max(0, cap - inChest);
  const depositMax = Math.max(0, Math.min(onHand, room)), withdrawMax = Math.max(0, inChest);
  return { n, room, depositMax, withdrawMax, canDeposit: n > 0 && n <= depositMax, canWithdraw: n > 0 && n <= withdrawMax,
    why: n <= 0 ? '' : n > onHand ? 'Vous ne portez pas autant d’or' : n > room ? `Plafond du coffre : ${room} or de place` : '' };
}
