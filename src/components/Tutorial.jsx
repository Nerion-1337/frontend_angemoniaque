// Tutoriel guidé (voir lib/tutorial.js) : voile sombre avec un projecteur sur l'élément expliqué, carte d'explication à côté.
// Clavier : → / Entrée = suivant, ← = précédent, Échap = passer. Passer ou terminer : ne se remontre plus (sauf « Revoir »).
import { useEffect, useLayoutEffect, useRef, useState } from 'react'; import { useSelector } from 'react-redux';
import { Swords, Sparkles, Pickaxe, Hammer, Hand, Handshake, PawPrint, Shield, Map as MapIcon, Heart, Zap, RefreshCw, Eye, Wind, Crosshair, ShieldHalf, Star, Coins, MessageCircle, Trophy, Settings, AlertTriangle, X, ChevronLeft, ChevronRight, Check,
  UserCircle, Palette, Backpack, ScrollText, Users, Package, Lock, TrendingUp, Award, Store, ShoppingBag } from 'lucide-react';
import { STEPS, cardPos, capitalOf } from '../lib/tutorial.js'; import { hourlyNow } from '../lib/hourly.js';
const ICONS = { swords: Swords, sparkles: Sparkles, pickaxe: Pickaxe, hammer: Hammer, hand: Hand, handshake: Handshake, paw: PawPrint, shield: Shield, map: MapIcon, heart: Heart, zap: Zap,
  refresh: RefreshCw, eye: Eye, wind: Wind, crosshair: Crosshair, shieldHalf: ShieldHalf, star: Star, coins: Coins, message: MessageCircle, trophy: Trophy, settings: Settings, alert: AlertTriangle,
  user: UserCircle, palette: Palette, backpack: Backpack, scroll: ScrollText, users: Users, package: Package, lock: Lock, trending: TrendingUp, award: Award, store: Store, bag: ShoppingBag };
const PAD = 8;   // marge du projecteur autour de la cible
// Point de la carte 3D → écran (three/scene.js répond à 'ange:project') ; null s'il est derrière la caméra ou hors écran.
const project = (x, y, h) => { const detail = { x, y, h }; dispatchEvent(new CustomEvent('ange:project', { detail })); return detail.at ?? null; };
// Projecteur de la capitale : du pied (case) au sommet (~4 m), borné à l'écran ; pied hors écran → null (carte centrée).
const spotRect = e => { const lo = e && project(e.x, e.y, 0), hi = e && project(e.x, e.y, 4.2);
  if (!lo || !hi || lo.x < 0 || lo.x > innerWidth || lo.y < 0 || lo.y > innerHeight) return null;
  const top = Math.max(0, hi.y), hgt = Math.max(60, lo.y - top + Math.max(20, (lo.y - hi.y) * 0.2)), w = Math.max(80, (lo.y - hi.y) * 0.9);
  return { left: Math.max(0, lo.x - w / 2), top, width: w, height: hgt }; };

export default function Tutorial({ onClose }) {
  const [i, setI] = useState(0), [rect, setRect] = useState(null), [pos, setPos] = useState(null), card = useRef(null);
  const s = STEPS[i], last = i === STEPS.length - 1;
  const cap = useSelector(st => s.spot === 'capital' ? capitalOf(st.game.entities, st.game.me?.race) : null), capRef = useRef(cap); capRef.current = cap;
  const live = useSelector(st => (s.live === 'hourly' ? hourlyNow(st.game.me?.hourly) : null));
  const next = () => (last ? onClose() : setI(i + 1)), prev = () => i > 0 && setI(i - 1);
  // Cible relue à chaque étape et au redimensionnement ; cible absente de l'écran (ex. monture) : carte centrée, sans projecteur.
  useLayoutEffect(() => {
    const measure = () => {
      const el = s.target && document.querySelector(s.target), r = s.spot === 'capital' ? spotRect(capRef.current) : el?.getBoundingClientRect(), shown = r && r.width > 0 && r.height > 0;
      const box = shown ? { left: r.left - PAD, top: r.top - PAD, width: r.width + 2 * PAD, height: r.height + 2 * PAD } : null;
      setRect(box); const c = card.current?.getBoundingClientRect();
      setPos(cardPos(box, c?.width ?? 360, c?.height ?? 240, innerWidth, innerHeight));
    };
    // La capitale bouge à l'écran (caméra qui suit, rotation) : relue toutes les 500 ms pendant son étape.
    measure(); addEventListener('resize', measure); const t = s.spot ? setInterval(measure, 500) : 0;
    return () => { removeEventListener('resize', measure); clearInterval(t); };
  }, [i]);
  useEffect(() => {
    const k = e => { if (e.key === 'Escape') onClose(); else if (e.key === 'ArrowRight' || e.key === 'Enter') { e.preventDefault(); next(); } else if (e.key === 'ArrowLeft') prev(); };
    addEventListener('keydown', k); return () => removeEventListener('keydown', k);
  }, [i]);
  useEffect(() => { card.current?.focus(); }, [i]);
  return <div className="tuto" role="dialog" aria-modal="true" aria-labelledby="tuto-title">
    <div className={'tuto-spot' + (rect ? '' : ' none')} style={rect ?? undefined} />
    <section key={i} ref={card} tabIndex={-1} className={'tuto-card glass' + (s.items?.length > 5 ? ' wide' : '')} style={pos ?? { visibility: 'hidden' }}>
      <header><span className="tuto-step">{i + 1} / {STEPS.length}</span><span className="grow" />
        {!last && <button type="button" className="tuto-skip" onClick={onClose}>Passer le tutoriel <X size={13} /></button>}</header>
      <div className="tuto-bar" aria-hidden="true"><i style={{ width: `${((i + 1) / STEPS.length) * 100}%` }} /></div>
      <h3 id="tuto-title">{s.title}</h3><p>{s.text}</p>
      {live && <p className="tuto-live">{live}</p>}
      {s.items && <ul className={'tuto-items' + (s.items.length > 5 ? ' two' : '')}>{s.items.map(([ic, name, desc]) => { const I = ICONS[ic]; return <li key={name}><span className="tuto-ic"><I size={16} /></span><b>{name}</b><small>{desc}</small></li>; })}</ul>}
      <footer><div className="tuto-dots" aria-hidden="true">{STEPS.map((_, j) => <i key={j} className={j === i ? 'on' : j < i ? 'past' : ''} />)}</div><span className="grow" />
        {i > 0 && <button type="button" className="ghost" onClick={prev} aria-label="Étape précédente"><ChevronLeft size={16} /></button>}
        <button type="button" className="primary" onClick={next}>{last ? <><Check size={15} /> Commencer</> : i === 0 ? <>C’est parti <ChevronRight size={15} /></> : <>Suivant <ChevronRight size={15} /></>}</button></footer>
    </section>
  </div>;
}
