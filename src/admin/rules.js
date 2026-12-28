// Règles générales (migration 48) : perte à la mort et bonus des portes ouvertes. Miroir de back/routes/admin/faithPact.ts (Rules).
export const FACTION_FR = { demon: 'Démons', angel: 'Anges', demigod: 'Humains en pacte avec un demi-dieu' };
/** Paire de races, sans ordre (miroir de back game/racePvp.ts) ; `togglePair` : permet / interdit l'attaque entre elles sur une carte. */
export const pairKey = (a, b) => [a, b].sort().join('|');
export const togglePair = (pvp, map, a, b) => { const l = pvp?.[map] ?? [], k = pairKey(a, b); return { ...pvp, [map]: l.includes(k) ? l.filter(p => p !== k) : [...l, k] }; };
/** Corps du PUT /admin/content/rules : pourcentage borné 0–100, bonus entiers non nuls seulement. */
export const rulesBody = r => ({
  death_loss_pct: Math.min(100, Math.max(0, Number(r.death_loss_pct) || 0)),
  ...(r.rank_dethrone !== undefined ? { rank_dethrone: !!r.rank_dethrone } : {}),   // rang complet : place prise à un détenteur au Monde des Morts (migration 9E)
  map_players: [...new Set((r.map_players ?? []).filter(Boolean))],   // races qui voient les autres joueurs sur la carte (migration 56)
  // délais de changement d'équipement (heures, décimales permises, 0 = aucun) : personnage, monstre (invocation équipée)
  ...Object.fromEntries(['equip_lock_h', 'summon_equip_lock_h'].filter(k => r[k] !== undefined && r[k] !== '').map(k => [k, Math.min(720, Math.max(0, Number(r[k]) || 0))])),
  // alliés par race (migration 63) : races alliées et / ou même guilde
  ...(r.races?.length ? { allies: Object.fromEntries(r.races.map(x => [x.key, { races: [...new Set(x.allies?.races ?? [x.key])], guild: !!x.allies?.guild }])) } : {}),
  ...(r.race_pvp ? { race_pvp: Object.fromEntries(Object.entries(r.race_pvp).filter(([, l]) => l.length)) } : {}),   // races qui ne s'attaquent pas, par carte (migration 98)
  gate_bonus: Object.fromEntries(['demon', 'angel', 'demigod'].map(f => [f, Object.fromEntries(Object.entries(r.gate_bonus?.[f] ?? {}).map(([k, v]) => [k, Math.trunc(Number(v)) || 0]).filter(([, v]) => v))])),
});
