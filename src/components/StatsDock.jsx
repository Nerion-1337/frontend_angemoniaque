// Caractéristiques (bas à gauche) : un bouton comme ceux de la barre d'accès ; le clic déplie vers la droite les caractéristiques
// du personnage (ou de l'invocation contrôlée) et de sa monture quand il est monté.
import { useState } from 'react'; import { useSelector } from 'react-redux';
import { BarChart3, Eye, Swords, Wind, ShieldHalf, Coins, Star, RefreshCw, Crosshair, X } from 'lucide-react';
import { hourlyText } from '../lib/hourly.js'; import { Chip } from './TopBar'; import CreatureIcon from './CreatureIcon';
const base = a => <><Chip I={RefreshCw} v={`+${a.recovery}/h`} t="Régénération unique (Vie, Énergie et Énergie divine)" />{a.see != null && <Chip I={Eye} v={a.see} t="Vision (cases)" />}
  <Chip I={Wind} v={a.agility} t="Agilité — chance de toucher = (votre agilité + 5) ÷ (votre agilité + celle de la cible + 10), entre 10 % et 95 %" /><Chip I={Swords} v={a.strength} t="Force" />
  <Chip I={Crosshair} v={a.damage} t="Dégâts = arme × (Force − Force requise des équipements), réduits de l'armure de la cible" /><Chip I={ShieldHalf} v={`${a.armor}/${a.magic_armor ?? 0}`} t="Armure physique / magique — réduit directement les dégâts reçus" /></>;
export default function StatsDock() {
  const me = useSelector(s => s.game.me), [open, setOpen] = useState(false);
  if (!me) return null;
  const a = me.actor, hero = a.kind === 'hero', m = hero ? me.mount : null;
  return <div className="dock statsdock">
    <button className={`dockbtn${open ? ' on' : ''}`} aria-expanded={open} aria-label="Caractéristiques" onClick={() => setOpen(!open)}><BarChart3 size={20} /><span>Caract.</span></button>
    {open && <section className="glass statsbox" aria-label="Caractéristiques">
      <div className="srow"><b>{hero ? me.pseudo : <><CreatureIcon c={a} size={22} /> {a.name}</>}</b><div className="chips">{base(a)}
        {hero && <><Chip I={Star} v={me.xp} t={`Expérience libre (à dépenser) — XP totale accumulée : ${me.xp_total ?? me.xp} (ne baisse qu'à la mort)\n${hourlyText(me.hourly, 'xp')}`} /><Chip I={Coins} v={me.gold} t={`Or\n${hourlyText(me.hourly, 'gold')}`} /></>}</div></div>
      {m && <div className="srow"><b><CreatureIcon c={m} size={22} /> {m.name}</b><div className="chips">{base({ ...m, see: null })}</div></div>}
      <button className="x" aria-label="Fermer les caractéristiques" onClick={() => setOpen(false)}><X size={14} /></button></section>}
  </div>;
}
