const FAVORITES_KEY = 'cosmokids_favorites';

export function getFavorites() {
  try {
    const data = localStorage.getItem(FAVORITES_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.warn('Failed to read favorites from localStorage');
    return [];
  }
}

export function toggleFavorite(planetId) {
  const favorites = getFavorites();
  const index = favorites.indexOf(planetId);
  
  if (index > -1) {
    favorites.splice(index, 1);
  } else {
    favorites.push(planetId);
  }

  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    return favorites;
  } catch (e) {
    console.warn('Failed to save favorites');
    return favorites;
  }
}