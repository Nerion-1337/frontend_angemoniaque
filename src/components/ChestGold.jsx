// Trésor du coffre de la capitale : or au coffre (jauge sous le plafond), or porté, montant avec raccourcis, Déposer / Retirer.
// L'or du coffre est à l'abri : la perte à la mort ne touche que l'or porté (divine.ts, deathLoss).
import { useState } from 'react'; import { Coins, ArrowDownToLine, ArrowUpFromLine, ShieldCheck } from 'lucide-react'; import { goldMoves } from '../lib/chestGold.js';
export default function ChestGold({ ch, onHand, move }) {
  const [amt, setAmt] = useState(''), g = goldMoves(amt, onHand, ch.gold, ch.goldCap);
  const go = sign => move(sign * g.n, () => setAmt(''));
  return <section className="cap-vault" aria-label="Or du coffre">
    <div className="cap-vault-sum">
      <span className="cap-vault-ico" aria-hidden="true"><Coins size={28} /></span>
      <div><small>Or au coffre</small><b className="cap-vault-amt">{ch.gold}</b><small>sur {ch.goldCap} max</small></div>
      <div className="cap-vault-hand"><small>Sur vous</small><b>{onHand}</b></div>
    </div>
    <span className="cap-meter gold"><i style={{ '--p': (100 * ch.gold) / Math.max(1, ch.goldCap) }} /></span>
    <div className="cap-vault-act">
      <input type="number" min="1" inputMode="numeric" placeholder="Montant" value={amt} onChange={e => setAmt(e.target.value)} aria-label="Montant d'or" />
      <div className="cap-chips">
        <button className="sm" disabled={!g.depositMax} onClick={() => setAmt(String(g.depositMax))}>Max à déposer</button>
        <button className="sm" disabled={!g.withdrawMax} onClick={() => setAmt(String(g.withdrawMax))}>Tout retirer</button></div>
      <button className="primary" disabled={!g.canDeposit} onClick={() => go(1)}><ArrowDownToLine size={15} /> Déposer</button>
      <button className="ghost-gold" disabled={!g.canWithdraw} onClick={() => go(-1)}><ArrowUpFromLine size={15} /> Retirer</button>
    </div>
    {g.why ? <small className="err">{g.why}</small> : <small className="cap-vault-note"><ShieldCheck size={13} /> À l'abri : à la mort, seul l'or porté est en partie perdu. Plafond : or par emplacement × emplacements.</small>}
  </section>;
}
