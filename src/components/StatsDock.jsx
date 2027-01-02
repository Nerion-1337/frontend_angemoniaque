// Caractéristiques : un bouton à gauche pour le personnage (ou l'invocation contrôlée) et un pour la monture quand il est monté.
// Le clic fait apparaître à sa droite une section sur une ligne avec TOUTES ses caractéristiques (vie, énergie, … ; plus rien au centre de l'écran).
// Ouvert / fermé : retenu dans ce navigateur.
import { useState } from 'react'; import { useSelector } from 'react-redux';
import { User, PawPrint, Heart, Zap, Sparkles, Eye, Swords, Wind, ShieldHalf, Coins, Star, RefreshCw, Crosshair, Flame, HeartPulse, Shield } from 'lucide-react';
import { gearPerHour } from '../lib/itemCosts.js'; import { hourlyText } from '../lib/hourly.js'; import { dotChip, shieldChip } from '../lib/dots.js'; import { Chip, Gauge } from './TopBar'; import CreatureIcon from './CreatureIcon';
const KEY = 'ange.statsOpen', read = () => { try { return JSON.parse(localStorage.getItem(KEY)) ?? {}; } catch { return {}; } };
const stats = a => <><Chip I={RefreshCw} v={`+${a.recovery}/h`} t="Régénération unique (Vie, Énergie et Énergie divine)" />{a.see != null && <Chip I={Eye} v={a.see} t="Vision (cases)" />}
  <Chip I={Wind} v={a.agility} t="Agilité — chance de toucher = (votre agilité + 5) ÷ (votre agilité + celle de la cible + 10), entre 10 % et 95 %" /><Chip I={Swords} v={a.strength} t="Force" />
  <Chip I={Crosshair} v={a.damage} t="Dégâts = arme × (Force − Force requise des équipements), réduits de l'armure de la cible" /><Chip I={ShieldHalf} v={`${a.armor}/${a.magic_armor ?? 0}`} t="Armure physique / magique — réduit directement les dégâts reçus" /></>;
export default function StatsDock() {
  const me = useSelector(s => s.game.me), [open, setOpen] = useState(read);
  if (!me) return null;
  const a = me.actor, hero = a.kind === 'hero', m = hero ? me.mount : null, burning = !!(hero && me.burn_until && new Date(me.burn_until) > new Date());
  const toggle = k => { const n = { ...open, [k]: !open[k] }; setOpen(n); try { localStorage.setItem(KEY, JSON.stringify(n)); } catch { /* stockage indisponible : l'état reste pour la session */ } };
  const dock = (k, I, label, body) => <div className={`dock statsdock sd-${k}`}>
    <button className={`dockbtn${open[k] ? ' on' : ''}`} aria-expanded={!!open[k]} aria-label={label} title={label} onClick={() => toggle(k)}><I size={20} /></button>
    {open[k] && <section className="glass gauges statsline" aria-label={label}>{body}</section>}</div>;
  const gear = gearPerHour(me.gear_per_h), dot = dotChip(me.dots), sh = shieldChip(me.shields);
  return <>
    {dock('me', hero ? User : PawPrint, hero ? `Caractéristiques de ${me.pseudo}` : `Caractéristiques de ${a.name}`, <>
      {!hero && <CreatureIcon c={a} size={28} title={`Invocation contrôlée : ${a.name}`} />}
      <Gauge I={Heart} v={a.hp_current} m={a.hp_max} c="var(--hp)" label="Points de vie" /><Gauge I={Zap} v={a.energy_current} m={a.energy_max} c="var(--en)" label="Énergie" />
      {hero ? me.hasDivine && <Gauge I={Sparkles} v={me.divine_energy_current} m={me.divine_energy_max} c="var(--div)" label="Énergie divine" />
        : a.divine_energy_max > 0 && <Gauge I={Sparkles} v={a.divine_energy_current} m={a.divine_energy_max} c="var(--div)" label="Énergie divine de l'invocation" />}
      {stats(a)}
      {gear && <Chip I={Sparkles} v={gear.v} t={gear.t} />}
      {hero && <><Chip I={Star} v={me.xp} t={`Expérience libre (à dépenser) — XP totale accumulée : ${me.xp_total ?? me.xp} (ne baisse qu'à la mort)\n${hourlyText(me.hourly, 'xp')}`} /><Chip I={Coins} v={me.gold} t={`Or\n${hourlyText(me.hourly, 'gold')}`} /></>}
      {burning && <Chip I={Flame} v="−10/h" t="Brûlure du volcan : 10 dégâts par heure" />}
      {dot && <span className={`chip hdot${dot.harm ? ' harm' : ' heal'}`} title={dot.t} aria-label={dot.t}>{dot.harm ? <Flame size={15} /> : <HeartPulse size={15} />}{dot.v}</span>}
      {sh && <span className="chip hshield" title={sh.t} aria-label={sh.t}><Shield size={15} />{sh.v}</span>}</>)}
    {m && dock('mount', PawPrint, `Caractéristiques de la monture ${m.name}`, <>
      <CreatureIcon c={m} size={28} title={`Monture : ${m.name}`} />
      <Gauge I={Heart} v={m.hp_current} m={m.hp_max} c="var(--hp)" label="Vie de la monture" /><Gauge I={Zap} v={m.energy_current} m={m.energy_max} c="var(--en)" label="Énergie de la monture" />
      {m.divine_energy_max > 0 && <Gauge I={Sparkles} v={m.divine_energy_current} m={m.divine_energy_max} c="var(--div)" label="Énergie divine de la monture" />}
      {stats({ ...m, see: null })}</>)}
  </>;
}
