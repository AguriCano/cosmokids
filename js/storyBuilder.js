export function buildTale(planet, ageGroup = 'little') {
  const name = planet.englishName;
  const moons = planet.moons;
  const gravity = planet.gravity;
  const diameter = planet.diameter;

  let title, story, facts;

  // Age-adaptive content
  if (ageGroup === 'little') {
    title = `The Day ${name} Winked at the Sun!`;
    story = `
      Once upon a time, in a quiet corner of the sky, ${name} stretched tall and gave the Sun a big, friendly wink!
      <br><br>
      “Hello, Sun!” said ${name}. “Today I have ${moons} moon${moons !== 1 ? 's' : ''} playing tag around me!”
      <br><br>
      The Sun smiled warmly and whispered, “You’re doing great, ${name}. Keep spinning and shining!”
    `;
  } else {
    title = `${name}: Guardian of the Solar System`;
    story = `
      ${name} is a remarkable world, ${diameter.toLocaleString()} kilometers wide — that’s over ${Math.round(diameter / 12742)} times the size of Earth!
      <br><br>
      With ${moons} moons orbiting it, ${name} acts like a cosmic shepherd, using its strong gravity (${gravity} m/s²) to protect the inner planets from space rocks.
      <br><br>
      Scientists believe ${name} formed over 4.5 billion years ago — almost as old as the Sun itself!
    `;
  }

  facts = [
    `Name: ${name}`,
    `Diameter: ${diameter.toLocaleString()} km`,
    `Moons: ${moons}`,
    `Gravity: ${gravity} m/s²`,
    `Discovered: ${planet.discoveryDate}`,
    `Fun Fact: ${getFunFact(name)}`
  ];

  return { id: planet.id, title, story, facts, planetName: name };
}

function getFunFact(name) {
  const facts = {
    Earth: "Earth is the only planet known to have life — and liquid water on its surface!",
    Mars: "Mars has the tallest volcano in the solar system: Olympus Mons — 3x taller than Everest!",
    Jupiter: "Jupiter spins so fast that a day there is only 10 hours long!",
    Saturn: "Saturn is so light, it could float in a giant bathtub of water!"
  };
  return facts[name] || "It’s still full of mysteries waiting for you to discover!";
}