
import { initTheme } from './uiController.js';
import { fetchPlanets, fetchAPOD } from './fetchData.js';
import { buildTale } from './storyBuilder.js';
import { renderTale, renderSkyMap, setupEventListeners } from './uiController.js';
import { getFavorites, toggleFavorite } from './storage.js';

let currentTale = null;

document.addEventListener('DOMContentLoaded', async () => {
  initTheme();
  
  try {
    // Fetch data
    const [planets, apod] = await Promise.all([
      fetchPlanets(),
      fetchAPOD()
    ]);

    // Build & render first tale (Earth)
    const earth = planets.find(p => p.englishName === 'Earth');
    if (earth) {
      currentTale = buildTale(earth, 'little');
      renderTale(currentTale);
      renderSkyMap(planets);
    }

    setupEventListeners(planets);
  } catch (err) {
    console.error('App init error:', err);
    document.getElementById('tale-content').innerHTML = `
      <p class="text-center text-red-400">🛸 Oops! Can't reach space right now.<br>Try again later!</p>
    `;
  }
});