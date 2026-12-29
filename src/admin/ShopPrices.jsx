// Boutique : même prix pour tous les articles cochés, envoyé par la barre d'enregistrement unique.
import { useState } from 'react';
import { api } from '../lib/api.js'; import { money, toCents } from '../lib/shop.js'; import { PickHead } from './picks.jsx'; import { useSave } from './saveHook.js';
export default function ShopPrices({ p, currency, reload }) {
  const [price, setPrice] = useState(''), cents = price.trim() === '' ? null : toCents(price), clear = () => { setPrice(''); p.clear(); };
  useSave(`prix de ${p.n} article(s)`, { dirty: p.n > 0 && price.trim() !== '', scope: 'shop/bulk', reset: () => setPrice(''), check: () => (cents == null ? 'prix invalide' : null), after: () => { p.clear(); return reload(); },
    send: async () => { await api('/admin/shop/prices', { ids: p.picked.map(c => c.id), price_cents: cents }, 'PUT'); setPrice(''); } });
  if (!p.n) return null;
  return <div className="bulkbar" role="region" aria-label="Sélection"><PickHead p={p} unit="article(s) sélectionné(s)" onClear={clear} />
    <div className="row"><label className="sm">Nouveau prix ({currency.toUpperCase()} ; 0 = gratuit) <input className="bulkprice" inputMode="decimal" placeholder="inchangé" value={price} onChange={e => setPrice(e.target.value)} /></label>
      <small className="note">{price.trim() === '' ? 'Saisissez le prix commun.' : cents == null ? 'Prix invalide.' : `${money(cents, currency)} pour chacun, dès que vous cliquez sur « Enregistrer ».`}</small></div></div>;
}
