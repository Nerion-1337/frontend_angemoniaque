import { configureStore, createSlice } from '@reduxjs/toolkit'; import adminReducer from './admin.js';
const game = createSlice({ name: 'game', initialState: { auth: null, charId: null, me: null, entities: [], panel: null, hover: null, selected: null, toast: null, teleport: null },
  reducers: { setAuth: (s, { payload }) => { s.auth = payload; }, setChar: (s, { payload }) => { if (s.charId === payload) return; Object.assign(s, { charId: payload, me: null, entities: [], selected: null, hover: null, teleport: null }); }, setMe: (s, { payload }) => { s.me = payload; }, setEntities: (s, { payload }) => { s.entities = payload; },
    setPanel: (s, { payload }) => { s.panel = s.panel === payload ? null : payload; }, setCapPlace: (s, { payload }) => { s.capPlace = payload; },   // capitale ouverte : 'race' | 'guild' (coffre, marché)
    setHover: (s, { payload }) => { s.hover = payload; }, setSelected: (s, { payload }) => { s.selected = payload; }, setTeleport: (s, { payload }) => { s.teleport = payload; },   // sort dont on choisit la destination : { spellId, x, y, ride }
    toast: (s, { payload }) => { s.toast = payload; } } });
export const A = game.actions; export const store = configureStore({ reducer: { game: game.reducer, admin: adminReducer } });
