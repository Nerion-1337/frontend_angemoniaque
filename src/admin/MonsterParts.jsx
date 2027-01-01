// Fiche monstre : emplacements équipables du type (silhouette cliquable) et réapparition d'un monstre posé (par monstre, migration 35).
import { useState } from 'react';
import { api } from '../lib/api.js';
import { Check, Plus } from 'lucide-react';
import Pick from './Pick.jsx';
import { Empty } from './ui.jsx';
import { SLOTS, SLOT_LABEL, SLOT_SHORT, SLOT_POS, LIMIT_KIND, respawnDraft, respawnBody } from './monsterDetails.js'; import { structureRespawnDraft, structureRespawnBody } from './building.js'; import { useDraft, useSave } from './saveHook.js';

/** Silhouette : chaque partie est un bouton à bascule (cochée = équipable) ; la liste en dessous dit la même chose en texte. */
export function BodyParts({ slots, toggle }) {
  return <div className="bodyparts">
    <div className="bodymap" aria-label="Parties du corps équipables">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <ellipse cx="50" cy="9" rx="7" ry="5.5" /><path d="M46 15h8v5h-8z" />
        <path d="M37 20h26l3 34h-32z" /><path d="M37 21 20 56l5 2 15-28M63 21l17 35-5 2-15-28" />
        <path d="M36 54h13l-1 38h-8zM51 54h13l-4 38h-8z" /></svg>
      {SLOTS.map(s => <button key={s} type="button" className={`bpart${slots.includes(s) ? ' on' : ''}`} style={{ left: `${SLOT_POS[s][0]}%`, top: `${SLOT_POS[s][1]}%` }}
        aria-pressed={slots.includes(s)} title={`${SLOT_LABEL[s]} : ${slots.includes(s) ? 'équipable (cliquer pour retirer)' : 'non équipable (cliquer pour autoriser)'}`} onClick={() => toggle(s)}>
        {slots.includes(s) && <Check size={11} />}{SLOT_SHORT[s]}</button>)}
    </div>
    <div className="bodylist">
      <small>Parties équipables</small>
      {slots.length ? <div className="chips">{slots.map(s => <span key={s} className="chip on">{SLOT_LABEL[s]}<button className="x-in" title="Retirer" onClick={() => toggle(s)}>×</button></span>)}</div>
        : <Empty>Aucune : les monstres de ce type ne peuvent rien porter.</Empty>}
      <p className="note">Mêmes emplacements qu'un personnage : deux armes, deux bracelets, deux bagues. Cliquez un emplacement sur la silhouette pour l'autoriser ou le retirer.
        L'équipement des monstres posés (onglet « Sur les cartes ») n'est possible que sur ces emplacements, avec les objets du bon type.</p>
    </div>
  </div>;
}

/** Conditions de réapparition (éléments limités chez les joueurs) : monstre posé, structure, groupe de monstres. */
export function LimitsEditor({ limits, set, cats, building }) {
  const [nl, setNl] = useState({ kind: 'item', ref: '', max: 1 }), lists = { item: cats?.items ?? [], spell: cats?.spells ?? [], resource: cats?.resources ?? [] };
  const nameOf = l => lists[l.kind].find(o => String(o.id) === String(l.ref))?.name ?? `n°${l.ref}`;
  return <>
      <h5>Conditions (éléments limités)</h5>
      <p className="note">Tant qu'au moins le nombre indiqué d'exemplaires est chez les joueurs (objets : sac, coffre et équipés ; sorts : appris ; ressources : stocks),
        {building ? 'la structure n\'est pas reconstruite. Revérifié chaque heure : elle revient sur sa dernière case dès que ce n\'est plus le cas.' : 'le monstre ne réapparaît pas. Revérifié chaque heure : il réapparaît dès que ce n\'est plus le cas.'}</p>
      <div className="row add">
        <select value={nl.kind} onChange={e => setNl({ ...nl, kind: e.target.value, ref: '' })}>{Object.entries(LIMIT_KIND).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
        <Pick options={lists[nl.kind]} value={nl.ref} onPick={v => setNl({ ...nl, ref: v })} labelOf={o => o.name} placeholder={`— ${LIMIT_KIND[nl.kind]} —`} />
        <label className="inlabel"><small>bloque à</small><input type="number" min="1" className="nb" value={nl.max} onChange={e => setNl({ ...nl, max: e.target.value })} /></label>
        <button className="sm" disabled={!nl.ref} onClick={() => { set([...limits.filter(l => !(l.kind === nl.kind && String(l.ref) === String(nl.ref))), { ...nl }]); setNl({ ...nl, ref: '' }); }}><Plus size={14} /> Ajouter</button>
      </div>
      {limits.length ? <div className="chips">{limits.map(l => <span key={`${l.kind}:${l.ref}`} className="chip on">{LIMIT_KIND[l.kind]} « {nameOf(l)} » : bloque à {l.max}
        <button className="x-in" onClick={() => set(limits.filter(x => x !== l))}>×</button></span>)}</div> : <Empty>Aucune condition.</Empty>}
    </>;
}
/** Réapparition d'UN monstre posé : recréé ou non, délai, conditions sur les éléments limités (objets divins compris).
 *  L'objet divin porté vient du type (copié au placement) et n'est plus réglé ici (demande du 2026-11-27 : doublon des conditions). */
/** Aussi pour une structure (migration 48) : `kind="building"` (délai décimal, détruite au lieu de tuée, PUT /admin/content/buildings). */
/** `onDraft` (création d'une structure, sans id) : hors de l'enregistrement unique, le corps est remonté au formulaire à chaque changement. */
export function RespawnPanel({ monster, cats, onSaved, kind = 'monster', onDraft }) {
  const B = kind === 'building', dr = useDraft(() => (B ? structureRespawnDraft(monster) : respawnDraft(monster))), r = dr.v;
  const setR = v => { dr.set(v); onDraft?.(B ? structureRespawnBody(v) : respawnBody(v)); };
  useSave('réapparition', { on: !onDraft, dirty: dr.dirty, reset: dr.reset, after: onSaved, group: B ? 'struct' : 'inst', scope: B ? 'struct' : 'monster/inst',
    send: async () => { await api(`/admin/content/${B ? 'buildings' : 'monsters'}/${monster.id}`, B ? structureRespawnBody(r) : respawnBody(r), 'PUT'); dr.keep(); } });
  return <div className="respawn">
    <label className="check"><input type="checkbox" checked={r.respawn} onChange={e => setR({ ...r, respawn: e.target.checked })} /> <b>{B ? 'Reconstruite après sa destruction' : 'Recréé après sa mort'}</b></label>
    {!r.respawn ? <p className="note">{B ? 'Une fois détruite, elle disparaît de la carte (sa fiche reste et peut être reposée).' : 'Une fois tué, il disparaît de la carte (le type reste au catalogue et peut être reposé). Les monstres sauvages (règles d\'apparition) suivent leurs propres règles.'}</p> : <>
      <div className="form"><div className="cell"><small>{B ? 'Délai avant reconstruction (heures, 0 = au tick suivant)' : 'Délai avant réapparition (heures, 0 = aussitôt)'}</small><input type="number" min="0" value={r.delayH} onChange={e => setR({ ...r, delayH: e.target.value })} /></div></div>
      <LimitsEditor limits={r.limits} set={v => setR({ ...r, limits: v })} cats={cats} building={B} />
    </>}
  </div>;
}

/** Berserker automatique (migration 87) : le monstre passe en IA berserker quand TOUTES ces conditions sont remplies
 *  (au moins N exemplaires chez les joueurs ; même comptage que les conditions de réapparition). */
export function BerserkWhen({ value, cats, onChange }) {
  const [nl, setNl] = useState({ kind: 'item', ref: '', min: 1 }), lists = { item: cats?.items ?? [], spell: cats?.spells ?? [], resource: cats?.resources ?? [] };
  const nameOf = l => lists[l.kind].find(o => String(o.id) === String(l.ref))?.name ?? `n°${l.ref}`;
  return <div className="cell span-all respawn">
    <h5>Berserker automatique</h5>
    <p className="note">Le monstre combat en berserker dès que toutes ces conditions sont remplies (exemplaires chez les joueurs : sac, coffre, équipés ; sorts appris ; ressources), revérifié à chaque action. Ex. : à partir de 3 « Arcane ».</p>
    <div className="row add">
      <select value={nl.kind} onChange={e => setNl({ ...nl, kind: e.target.value, ref: '' })}>{Object.entries(LIMIT_KIND).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
      <Pick options={lists[nl.kind]} value={nl.ref} onPick={v => setNl({ ...nl, ref: v })} labelOf={o => o.name} placeholder={`— ${LIMIT_KIND[nl.kind]} —`} />
      <label className="inlabel"><small>à partir de</small><input type="number" min="1" className="nb" value={nl.min} onChange={e => setNl({ ...nl, min: e.target.value })} /></label>
      <button className="sm" disabled={!nl.ref} onClick={() => { onChange([...(value ?? []).filter(l => !(l.kind === nl.kind && String(l.ref) === String(nl.ref))), { ...nl }]); setNl({ ...nl, ref: '' }); }}><Plus size={14} /> Ajouter</button>
    </div>
    {value?.length ? <div className="chips">{value.map(l => <span key={`${l.kind}:${l.ref}`} className="chip on">{LIMIT_KIND[l.kind]} « {nameOf(l)} » : à partir de {l.min}
      <button className="x-in" onClick={() => onChange(value.filter(x => x !== l))}>×</button></span>)}</div> : <Empty>Jamais automatiquement.</Empty>}
  </div>;
}
