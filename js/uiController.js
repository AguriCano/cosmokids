import { getFavorites, toggleFavorite } from './storage.js';
import { buildTale } from './storyBuilder.js';

let isDark = true;
let favorites = getFavorites();

export function initTheme() {
  isDark = localStorage.theme === 'dark' || 
           (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.body.classList.toggle('theme-dark', isDark);
  document.body.classList.toggle('theme-light', !isDark);
  updateThemeIcon();
}

export function setupEventListeners(planets) {
  // Theme toggle
  document.getElementById('theme-toggle')?.addEventListener('click', toggleTheme);

  // Save button
  document.getElementById('save-btn')?.addEventListener('click', () => {
    if (window.currentTale) {
      toggleFavorite(window.currentTale.id);
      updateSaveButton(window.currentTale.id);
    }
  });

  // Narration
  document.getElementById('narrate-btn')?.addEventListener('click', () => {
    if (window.speechSynthesis) {
      const utterance = new SpeechSynthesisUtterance(
        window.currentTale?.story.replace(/<[^>]*>/g, '') || 'No tale to read.'
      );
      utterance.rate = 0.9;
      utterance.pitch = 1.1;
      speechSynthesis.speak(utterance);
    }
  });

  // Facts toggle
  document.getElementById('facts-toggle')?.addEventListener('click', () => {
    const panel = document.getElementById('facts-panel');
    panel.classList.toggle('hidden');
    const btn = document.getElementById('facts-toggle');
    btn.innerHTML = panel.classList.contains('hidden') ? '▼ Real Facts' : '▲ Hide Facts';
  });

  // Planet cards (future: add event delegation)
}

export function renderTale(tale) {
  if (!tale) return;
  
  window.currentTale = tale;

  document.getElementById('tale-content').innerHTML = `
    <h2 class="text-2xl font-fredoka mb-3">${tale.title}</h2>
    <div class="planet-icon bg-gradient-to-br from-blue-500 to-purple-600 w-24 h-24 rounded-full mx-auto mb-4"></div>
    <div class="font-nunito text-space-gray leading-relaxed">${tale.story}</div>
  `;

  document.getElementById('facts-list').innerHTML = 
    tale.facts.map(f => `<p>• ${f}</p>`).join('');

  updateSaveButton(tale.id);
}

export function renderSkyMap(planets) {
  const container = document.getElementById('sky-map');
  if (!container) return;

  const top4 = planets.slice(0, 4); // Show first 4 planets
  container.innerHTML = top4.map(p => `
    <div class="planet-card" data-id="${p.id}">
      <div class="planet-icon bg-gradient-to-br from-blue-500 to-purple-600 rounded-full"></div>
      <h4>${p.englishName}</h4>
      <p class="text-sm text-space-gray">${p.moons} moon${p.moons !== 1 ? 's' : ''}</p>
    </div>
  `).join('');

  // Add click handlers
  container.querySelectorAll('.planet-card').forEach(card => {
    card.addEventListener('click', () => {
      const id = card.dataset.id;
      const planet = planets.find(p => p.id === id);
      if (planet) {
        const tale = buildTale(planet, 'little');
        renderTale(tale);
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  });
}

export function toggleTheme() {
  isDark = !isDark;
  localStorage.theme = isDark ? 'dark' : 'light';
  document.body.classList.toggle('theme-dark', isDark);
  document.body.classList.toggle('theme-light', !isDark);
  updateThemeIcon();
}

function updateThemeIcon() {
  const icon = document.getElementById('theme-icon');
  if (!icon) return;
  icon.innerHTML = isDark 
    ? `<path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9c0-.46-.04-.92-.1-1.36-.98 1.37-2.58 2.26-4.4 2.26-2.98 0-5.4-2.42-5.4-5.4 0-1.81.89-3.42 2.26-4.4-.44-.06-.9-.1-1.36-.1z" />`
    : `<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>`;
}

export function updateSaveButton(planetId) {
  const isFav = favorites.includes(planetId);
  const btn = document.getElementById('save-btn');
  const icon = document.getElementById('save-icon');
  if (!btn || !icon) return;

  if (isFav) {
    btn.classList.add('text-red-400');
    btn.classList.remove('text-magic-purple');
    icon.innerHTML = `<path fill-rule="evenodd" clip-rule="evenodd" d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9c0-2.21-.89-4.21-2.34-5.7L12 9.6l-4.66-4.3C8.89 4.21 10.59 3 12 3z" fill="currentColor"/>`;
  } else {
    btn.classList.add('text-magic-purple');
    btn.classList.remove('text-red-400');
    icon.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />`;
  }
}