// Enregistrement unique de l'admin : chaque bloc modifiable s'inscrit ici (saveHook.js) ; la barre (SaveBar.jsx) enregistre d'un coup
// ceux qui ont changé. Logique pure, testée dans test/saveAll.test.js.
/** Forme comparable d'une valeur : nombres et booléens en texte, vide = absent, clés triées (« 5 » saisi = 5 chargé). */
export const norm = v => JSON.stringify(v, (k, x) => (x == null ? '' : typeof x === 'number' || typeof x === 'boolean' ? String(x)
  : typeof x === 'object' && !Array.isArray(x) ? Object.fromEntries(Object.keys(x).sort().filter(q => x[q] != null && x[q] !== '').map(q => [q, x[q]])) : x)) ?? '""';
export const same = (a, b) => norm(a) === norm(b);
/** Champs de `next` qui diffèrent de `prev` (seuls envoyés au serveur). */
export const changed = (next, prev) => Object.fromEntries(Object.entries(next).filter(([k, v]) => !same(v, prev?.[k])));

export function createStore(ask = q => window.confirm(q)) {
  const items = new Map(), subs = new Set(), later = new Map();
  let n = 0, busy = false, snap = { any: false, dirty: [], busy: false };
  const list = () => [...items.values()].sort((a, b) => a.n - b.n), dirty = scope => list().filter(i => i.dirty && (!scope || i.scope === scope || i.scope?.startsWith(`${scope}/`)));
  const emit = () => { snap = { any: items.size > 0, dirty: dirty().map(i => i.label), busy }; subs.forEach(f => f()); };
  return {
    subscribe: f => { subs.add(f); return () => subs.delete(f); }, snapshot: () => snap,
    /** Inscrit ou met à jour un bloc : { label, dirty, send, check?, after?, group?, reset, scope? }. */
    put(id, item) { const old = items.get(id); items.set(id, { ...item, n: old?.n ?? ++n }); if (!old || old.dirty !== item.dirty || old.label !== item.label) emit(); },
    drop(id) { if (items.delete(id)) emit(); },
    /** Annule les modifications en cours (d'une partie de l'écran si `scope`). */
    reset(scope) { for (const i of dirty(scope)) { i.reset?.(); i.dirty = false; } emit(); },
    /** Avant de quitter une fiche : vrai si rien n'est perdu, ou si l'admin accepte d'abandonner. */
    leave(scope) { const l = dirty(scope); if (!l.length) return true;
      if (!ask(`Modifications non enregistrées (${l.map(i => i.label).join(', ')}) : les abandonner ?`)) return false; this.reset(scope); return true; },
    /** Vérifie tout, puis envoie chaque bloc modifié. Rien ne part si une vérification échoue. Les relectures (`after`, une par `group`)
     *  attendent que tout soit passé : un bloc refusé garde sa saisie. Renvoie { ok, ko } (libellés, messages), ou null si rien n'est parti. */
    async saveAll() {
      const l = busy ? [] : list().filter(i => i.dirty), ok = [], ko = []; if (!l.length) return null;
      for (const i of l) { const m = i.check?.(); if (m === false) return null; if (m) ko.push(`${i.label} : ${m}`); }
      if (ko.length) return { ok, ko };
      busy = true; emit();
      for (const i of l) try { await i.send(); i.dirty = false; ok.push(i.label); if (i.after) later.set(i.group ?? i.id ?? i.n, i.after); } catch (e) { ko.push(`${i.label} : ${e.message}`); }
      for (const i of items.values()) if (l.some(x => x.n === i.n && !x.dirty)) i.dirty = false;   // bloc réinscrit pendant l'envoi
      if (!ko.length) { const f = [...later.values()]; later.clear(); for (const g of f) try { await g(); } catch { /* relecture : l'enregistrement est fait */ } }
      busy = false; emit(); return { ok, ko };
    },
  };
}
export const saves = createStore();
/** Lignes modifiées d'un tableau par rapport à sa version enregistrée (nouvelles lignes comprises). */
export const changedRows = (rows, base, key = 'id') => rows.filter(r => !same(r, base.find(b => b[key] === r[key])));
