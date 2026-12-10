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
export const Gauge = ({ I, v, m, c, label }) => <div className="gauge" style={{ '--c': c, '--p': pct(v, m) }} title={`${label} ${v}/${m}`}><I size={16} /><div className="track"><i /></div><b>{v}<small>/{m}</small></b></div>;
export const Chip = ({ I, v, t }) => <span className="chip" title={t}><I size={15} />{v}</span>;
export default function TopBar() {
  const { me, panel } = useSelector(s => s.game), d = useDispatch();
  const nav = (k, I, t, l) => <button key={k} className={'mainico' + (panel === k ? ' on' : '')} title={t} aria-label={t} aria-pressed={panel === k} onClick={() => d(A.setPanel(panel === k ? null : k))}><span className="disc"><I size={30} strokeWidth={1.6} /></span><span className="lbl">{l}</span></button>;
  const a = me?.actor, hero = a?.kind === 'hero', m = hero ? me.mount : null, burning = !!(hero && me.burn_until && new Date(me.burn_until) > new Date());
  return <><a className="logo" href="/">Angemoniaque</a><header className="hud"><nav className="mainnav">{nav('faith', Handshake, 'Pactes & Fidèles', 'Pactes')}{nav('mounts', PawPrint, 'Invocations', 'Invocations')}{me ? <Wheel /> : <span className="wheel" />}{nav('guild', Shield, 'Guilde', 'Guilde')}{nav('world', MapIcon, 'Carte du monde', 'Carte')}</nav>
</header></>;
}
