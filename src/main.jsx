import { createRoot } from 'react-dom/client'; import { Provider } from 'react-redux'; import { store } from './store'; import App from './App'; import { loadRaceColors } from './lib/raceColors'; import { loadRarities } from './lib/rarities';
loadRaceColors(); loadRarities();
createRoot(document.getElementById('root')).render(<Provider store={store}><App /></Provider>);
