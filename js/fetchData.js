const SOLAR_API = 'https://api.le-systeme-solaire.net/rest/bodies/';
const NASA_APOD_DEMO = 'https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY';

export async function fetchPlanets() {
  try {
    const res = await fetch(SOLAR_API);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    
    // Filter planets (exclude moons, asteroids, etc.)
    return data.bodies.filter(b => 
      b.isPlanet && 
      b.englishName && 
      b.diameter && 
      b.mass
    ).map(p => ({
      id: p.id,
      name: p.name,
      englishName: p.englishName,
      mass: p.mass?.massValue,
      diameter: p.diameter,
      moons: p.moons?.length || 0,
      gravity: p.gravity,
      discoveryDate: p.discoveryDate || 'Ancient times',
      description: p.description || 'A mysterious world waiting to be explored.'
    }));
  } catch (err) {
    console.warn('Using mock planets (API failed)');
    return getMockPlanets(); // fallback
  }
}

export async function fetchAPOD() {
  try {
    const res = await fetch(NASA_APOD_DEMO);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn('APOD fetch failed, skipping');
    return null;
  }
}

// Fallback data (for demo/offline)
function getMockPlanets() {
  return [
    { id: 'earth', englishName: 'Earth', mass: 5.97, diameter: 12742, moons: 1, gravity: 9.8, discoveryDate: 'Ancient' },
    { id: 'mars', englishName: 'Mars', mass: 0.64, diameter: 6779, moons: 2, gravity: 3.7, discoveryDate: 'Ancient' },
    { id: 'jupiter', englishName: 'Jupiter', mass: 1898, diameter: 139820, moons: 95, gravity: 24.8, discoveryDate: 'Ancient' },
    { id: 'saturn', englishName: 'Saturn', mass: 568, diameter: 116460, moons: 146, gravity: 10.4, discoveryDate: 'Ancient' }
  ];
}