// Admin › Agent IA : retours de l'agent de maintenance du serveur (back routes/agent.ts, migration 91). Bugs signalés (reproduits ou
// non, solution proposée), incidents du serveur, demandes d'amélioration regroupées par thème (classement par nombre de joueurs),
// et pour chacun un prompt prêt à transmettre au développement. L'admin suit chaque constat (nouveau, accepté, fait, rejeté).
import { useLatest } from '../lib/latest.js'; import { useEffect, useState } from 'react'; import { useDispatch } from 'react-redux';
import { Copy, RefreshCw } from 'lucide-react';
import { api } from '../lib/api.js'; import { Ad } from '../store/admin.js'; import { SubTabs, Empty } from './ui.jsx';

const KINDS = [['bug', 'Bugs signalés'], ['improvement', 'Améliorations'], ['incident', 'Incidents serveur']];
const STATUS = [['new', 'Nouveaux'], ['accepted', 'Acceptés'], ['done', 'Faits'], ['rejected', 'Rejetés'], ['all', 'Tous']];
const ST_LABEL = { new: 'Nouveau', accepted: 'Accepté', done: 'Fait', rejected: 'Rejeté' };
const REPRO = v => (v === true ? 'Reproduit' : v === false ? 'Non reproduit' : 'Non testé');

/** Classement des thèmes d'amélioration (barres proportionnelles au nombre de signalements distincts). */
function Themes({ themes }) {
  if (!themes.length) return null; const max = Math.max(...themes.map(t => t.reports), 1);
  return <div className="apanel"><h4>Demandes les plus fréquentes</h4>
    {themes.map(t => <div key={t.theme} className="agbar"><span className="lbl">{t.theme}</span>
      <span className="bar"><i style={{ width: `${(100 * t.reports) / max}%` }} /></span><b>{t.reports}</b><small>{t.findings} constat(s)</small></div>)}</div>;
}
function Finding({ f, onStatus, copy }) {
  const [open, setOpen] = useState(false);
  return <div className={`apanel agfind ${f.status}`}>
    <div className="row"><b className="grow">{f.title}</b>
      {f.kind === 'bug' && <span className={`chip ${f.reproducible ? 'warn' : ''}`}>{REPRO(f.reproducible)}</span>}
      {f.theme && <span className="chip">{f.theme}</span>}
      {f.report_ids.length > 0 && <small>{f.report_ids.length} signalement(s) : #{f.report_ids.slice(0, 8).join(', #')}{f.report_ids.length > 8 ? '…' : ''}</small>}
      <select value={f.status} onChange={e => onStatus(f.id, e.target.value)} aria-label="Statut">{Object.entries(ST_LABEL).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></div>
    <p className="pre">{f.summary}</p>
    {(f.solution || f.prompt) && <button className="sm ghost" onClick={() => setOpen(!open)}>{open ? 'Masquer' : 'Solution et prompt'}</button>}
    {open && f.solution && <><h5>Solution proposée</h5><p className="pre">{f.solution}</p></>}
    {open && f.prompt && <><h5>Prompt pour le développement <button className="sm" onClick={() => copy(f.prompt)}><Copy size={13} /> Copier</button></h5><pre className="agprompt">{f.prompt}</pre></>}
    <small>{new Date(f.updated_at).toLocaleString('fr-FR')}</small>
  </div>;
}
export default function AgentTab() {
  const d = useDispatch(), [kind, setKind] = useState('bug'), [st, setSt] = useState('new'), [list, setList] = useState(null), [stats, setStats] = useState({ themes: [], counts: [] });
  const ask = useLatest(), load = () => { ask(api(`/admin/agent/findings?kind=${kind}&status=${st}`), r => setList(r.findings), e => d(Ad.msg(e.message)));
    api('/admin/agent/stats').then(setStats).catch(() => {}); };
  useEffect(load, [kind, st]);
  const onStatus = async (id, status) => { try { await api(`/admin/agent/findings/${id}`, { status }, 'PUT'); load(); } catch (e) { d(Ad.msg(e.message)); } };
  const copy = t => navigator.clipboard?.writeText(t).then(() => d(Ad.ok('Prompt copié')), () => d(Ad.msg('Copie impossible : sélectionnez le texte')));
  const fresh = k => stats.counts.filter(c => c.kind === k && c.status === 'new').reduce((a, c) => a + c.n, 0);
  return <>
    <div className="row"><SubTabs items={KINDS.map(([k, l]) => [k, fresh(k) ? `${l} (${fresh(k)})` : l])} value={kind} onChange={setKind} /><span className="grow" />
      <button className="sm ghost" onClick={load}><RefreshCw size={14} /> Actualiser</button></div>
    {kind === 'improvement' && <Themes themes={stats.themes} />}
    <SubTabs items={STATUS} value={st} onChange={setSt} />
    {!list ? <Empty>Chargement…</Empty> : !list.length ? <Empty>Aucun constat de l’agent ici.</Empty> : list.map(f => <Finding key={f.id} f={f} onStatus={onStatus} copy={copy} />)}
  </>;
}
