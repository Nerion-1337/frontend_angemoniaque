// Races proposées dans les formulaires de l'admin : lues dans la base à l'ouverture (GET /ranking/races). Une race ajoutée dans
// « Races & rangs » apparaît donc d'elle-même : ne jamais écrire la liste des races en dur dans un formulaire.
import { useEffect, useState } from 'react';
import { api } from '../lib/api.js'; import { RACE_NAME, raceOptions } from '../lib/raceColors.js';
/** Renvoie `opts(sélection)` → [[clé, nom au pluriel], …] ; en attendant la réponse (ou hors ligne) : les races déjà connues. */
export function useRaces() {
  const [list, setList] = useState(() => Object.entries(RACE_NAME).map(([key, name]) => ({ key, name })));
  useEffect(() => { api('/ranking/races').then(setList).catch(() => {}); }, []);
  return selected => raceOptions(list, selected);
}
