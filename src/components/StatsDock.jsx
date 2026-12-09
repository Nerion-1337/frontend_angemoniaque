// Caractéristiques : un bouton à gauche, à la hauteur de la barre de vie du personnage (ou de l'invocation contrôlée), et un second à la
// hauteur de la barre de la monture quand il est monté. Le clic déplie vers la droite toutes ses caractéristiques, vie et énergie comprises.
import { useLayoutEffect, useState } from 'react'; import { useSelector } from 'react-redux';
import { User, PawPrint, Heart, Zap, Sparkles, Eye, Swords, Wind, ShieldHalf, Coins, Star, RefreshCw, Crosshair, X } from 'lucide-react';
import { hourlyText } from '../lib/hourly.js'; import CreatureIcon from './CreatureIcon';
const Row = ({ I, l, v, t }) => <div className="srow" title={t}><I size={15} /><span>{l}</span><b>{v}</b></div>;
const rows = (a, divine) => <>
  <Row I={Heart} l="Vie" v={`${a.hp_current}/${a.hp_max}`} /><Row I={Zap} l="Énergie" v={`${a.energy_current}/${a.energy_max}`} />
  {divine && <Row I={Sparkles} l="Énergie divine" v={`${divine[0]}/${divine[1]}`} />}
  <Row I={RefreshCw} l="Régénération" v={`+${a.recovery}/h`} t="Régénération unique (Vie, Énergie et Énergie divine)" />{a.see != null && <Row I={Eye} l="Vision" v={a.see} t="Vision (cases)" />}
  <Row I={Wind} l="Agilité" v={a.agility} t="Chance de toucher = (votre agilité + 5) ÷ (votre agilité + celle de la cible + 10), entre 10 % et 95 %" /><Row I={Swords} l="Force" v={a.strength} />
  <Row I={Crosshair} l="Dégâts" v={a.damage} t="Dégâts = arme × (Force − Force requise des équipements), réduits de l'armure de la cible" /><Row I={ShieldHalf} l="Armure phys. / mag." v={`${a.armor}/${a.magic_armor ?? 0}`} /></>;
const mid = sel => { const e = document.querySelector(sel); if (!e) return null; const r = e.getBoundingClientRect(); return Math.round(r.top + r.height / 2); };
export default function StatsDock() {
  const me = useSelector(s => s.game.me), [open, setOpen] = useState(null), [ys, setYs] = useState({});
  const hero = me?.actor?.kind === 'hero', m = hero ? me.mount : null;
  useLayoutEffect(() => { const f = () => setYs({ me: mid('.hud .gauges:not(.mountbar)'), mount: mid('.hud .mountbar') }); f(); addEventListener('resize', f); return () => removeEventListener('resize', f); }, [!!me, !!m, hero]);
  if (!me) return null;
  const a = me.actor;
  const dock = (k, y, I, label, title, body) => y != null && <div className="dock statsdock" style={{ top: y - 22 }}>
    <button className={`dockbtn${open === k ? ' on' : ''}`} aria-expanded={open === k} aria-label={label} title={label} onClick={() => setOpen(open === k ? null : k)}><I size={20} /></button>
    {open === k && <section className="glass statsbox" aria-label={label}><header>{title}<button className="x" aria-label="Fermer" onClick={() => setOpen(null)}><X size={14} /></button></header>{body}</section>}</div>;
  return <>
    {dock('me', ys.me, hero ? User : PawPrint, hero ? `Caractéristiques de ${me.pseudo}` : `Caractéristiques de ${a.name}`, hero ? <b>{me.pseudo}</b> : <b><CreatureIcon c={a} size={22} /> {a.name}</b>,
      <>{rows(a, hero ? (me.hasDivine ? [me.divine_energy_current, me.divine_energy_max] : null) : a.divine_energy_max > 0 ? [a.divine_energy_current, a.divine_energy_max] : null)}
        {hero && <><Row I={Star} l="XP libre" v={me.xp} t={`XP totale accumulée : ${me.xp_total ?? me.xp}\n${hourlyText(me.hourly, 'xp')}`} /><Row I={Coins} l="Or" v={me.gold} t={hourlyText(me.hourly, 'gold')} /></>}</>)}
    {m && dock('mount', ys.mount, PawPrint, `Caractéristiques de la monture ${m.name}`, <b><CreatureIcon c={m} size={22} /> {m.name}</b>,
      rows({ ...m, see: null }, m.divine_energy_max > 0 ? [m.divine_energy_current, m.divine_energy_max] : null))}
  </>;
}
