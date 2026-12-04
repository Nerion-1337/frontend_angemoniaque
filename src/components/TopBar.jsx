import { useSelector, useDispatch } from 'react-redux'; import { hourlyText } from '../lib/hourly.js';
import { Handshake, PawPrint, Compass, Shield, Map as MapIcon, Heart, Zap, Sparkles, Eye, Swords, Wind, ShieldHalf, Coins, Star, RefreshCw, Crosshair, Flame, HeartPulse } from 'lucide-react'; import { dotChip, shieldChip } from '../lib/dots.js';
import { A } from '../store'; import { api } from '../lib/api'; import { pct } from '../lib/hooks'; import { useRefreshMe } from './GameCanvas'; import CreatureIcon from './CreatureIcon';
/** Flèche de déplacement : triangle isocèle, pointe vers le haut (tournée selon la direction), base arrondie creusée vers la pointe. */
const DirArrow = () => <svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" fillOpacity=".18" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M12 3.5 L21 19.5 Q12 13.5 3 19.5 Z" /></svg>;
const DIRS = [[0, -1, 0, 'Nord'], [1, -1, 45, 'Nord-Est'], [1, 0, 90, 'Est'], [1, 1, 135, 'Sud-Est'], [0, 1, 180, 'Sud'], [-1, 1, 225, 'Sud-Ouest'], [-1, 0, 270, 'Ouest'], [-1, -1, 315, 'Nord-Ouest']];
function Wheel() {
  const { me } = useSelector(s => s.game), d = useDispatch(), refresh = useRefreshMe(), P = me.actor.pos;
  const go = (dx, dy) => async () => { try { await api('/actions/move', { characterId: me.id, x: P.x + dx, y: P.y + dy }); await refresh(); } catch (e) { d(A.toast(e.message)); } };
  return <div className={`wheel cap-${me.race}`}>{DIRS.map(([dx, dy, a, n]) => <button key={a} className="arrow" style={{ '--a': a + 'deg' }} aria-label={`Aller ${n}`} onClick={go(dx, dy)}><DirArrow /></button>)}
    <button className="core" title="Actions autour du personnage" aria-label="Actions autour du personnage" onClick={() => d(A.setPanel('actions'))}><Compass size={62} strokeWidth={1.4} /></button></div>;
}
const Gauge = ({ I, v, m, c, label }) => <div className="gauge" style={{ '--c': c, '--p': pct(v, m) }} title={`${label} ${v}/${m}`}><I size={16} /><div className="track"><i /></div><b>{v}<small>/{m}</small></b></div>;
const Chip = ({ I, v, t }) => <span className="chip" title={t}><I size={15} />{v}</span>;
export default function TopBar() {
  const { me, panel } = useSelector(s => s.game), d = useDispatch();
  const nav = (k, I, t, l) => <button key={k} className={'mainico' + (panel === k ? ' on' : '')} title={t} aria-label={t} aria-pressed={panel === k} onClick={() => d(A.setPanel(panel === k ? null : k))}><span className="disc"><I size={30} strokeWidth={1.6} /></span><span className="lbl">{l}</span></button>;
  const a = me?.actor, hero = a?.kind === 'hero', m = hero ? me.mount : null, burning = !!(hero && me.burn_until && new Date(me.burn_until) > new Date());
  return <><a className="logo" href="/">Angemoniaque</a><header className="hud"><nav className="mainnav">{nav('faith', Handshake, 'Pactes & Fidèles', 'Pactes')}{nav('mounts', PawPrint, 'Invocations', 'Invocations')}{me ? <Wheel /> : <span className="wheel" />}{nav('guild', Shield, 'Guilde', 'Guilde')}{nav('world', MapIcon, 'Carte du monde', 'Carte')}</nav>
    {me && <div className={'glass gauges' + (hero ? '' : ' summoned')}>{!hero && <CreatureIcon c={a} size={32} title={`Invocation contrôlée : ${a.name}`} />}
      <div className="grp"><Gauge I={Heart} v={a.hp_current} m={a.hp_max} c="var(--hp)" label="Points de vie" /><Gauge I={Zap} v={a.energy_current} m={a.energy_max} c="var(--en)" label="Énergie" />
        {hero && me.hasDivine && <Gauge I={Sparkles} v={me.divine_energy_current} m={me.divine_energy_max} c="var(--div)" label="Énergie divine" />}</div>
      <div className="grp"><Chip I={RefreshCw} v={`+${a.recovery}/h`} t="Régénération unique (Vie, Énergie et Énergie divine)" /><Chip I={Eye} v={a.see} t="Vision (cases)" /><Chip I={Wind} v={a.agility} t="Agilité — chance de toucher = (votre agilité + 5) ÷ (votre agilité + celle de la cible + 10), entre 10 % et 95 %" /><Chip I={Swords} v={a.strength} t="Force" /><Chip I={Crosshair} v={a.damage} t="Dégâts = arme × (Force − Force requise des équipements), réduits de l'armure de la cible" /><Chip I={ShieldHalf} v={`${a.armor}/${a.magic_armor ?? 0}`} t="Armure physique / magique — réduit directement les dégâts reçus" />
        {hero && <><Chip I={Star} v={me.xp} t={`Expérience libre (à dépenser) — XP totale accumulée : ${me.xp_total ?? me.xp} (ne baisse qu'à la mort)\n${hourlyText(me.hourly, 'xp')}`} /><Chip I={Coins} v={me.gold} t={`Or\n${hourlyText(me.hourly, 'gold')}`} />{burning && <Chip I={Flame} v="−10/h" t="Brûlure du volcan : 10 dégâts par heure" />}</>}
        {(c => c && <span className={`chip hdot${c.harm ? ' harm' : ' heal'}`} title={c.t} aria-label={c.t}>{c.harm ? <Flame size={15} /> : <HeartPulse size={15} />}{c.v}</span>)(dotChip(me.dots))}
        {(c => c && <span className="chip hshield" title={c.t} aria-label={c.t}><Shield size={15} />{c.v}</span>)(shieldChip(me.shields))}</div></div>}
    {m && <div className="glass gauges mountbar"><CreatureIcon c={{ ...m, model: m.model, icon: m.icon, locomotion: m.locomotion, flying: m.flying }} size={32} title={`Monture : ${m.name}`} /><div className="grp"><Gauge I={Heart} v={m.hp_current} m={m.hp_max} c="var(--hp)" label="Vie de la monture" /><Gauge I={Zap} v={m.energy_current} m={m.energy_max} c="var(--en)" label="Énergie de la monture" /></div>
      <div className="grp"><Chip I={RefreshCw} v={`+${m.recovery}/h`} t="Régénération unique (Vie et Énergie)" /><Chip I={Wind} v={m.agility} t="Agilité" /><Chip I={Swords} v={m.strength} t="Force" /><Chip I={Crosshair} v={m.damage} t="Dégâts" /><Chip I={ShieldHalf} v={`${m.armor}/${m.magic_armor ?? 0}`} t="Armure physique / magique" /></div></div>}</header></>;
}
