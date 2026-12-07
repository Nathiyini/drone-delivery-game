(() => {
const patterns = {
  tutorial: [
    { altitude: "low", route: "left", obstacle: "Rooftop crane", hint: "Clear the crane arm by flying low and taking the left lane." },
    { altitude: "high", route: "right", obstacle: "Skybridge", hint: "Rise above the skybridge, then pass on its right." },
    { altitude: "low", route: "right", obstacle: "Signal mast", hint: "Stay below the mast and swing through the right corridor." },
    { altitude: "high", route: "left", obstacle: "Vent towers", hint: "Climb over the vents and take the left opening." }
  ],
  simple: [
    { altitude: "high", route: "right", obstacle: "Tower billboard", hint: "The billboard blocks the lower-left approach." },
    { altitude: "low", route: "left", obstacle: "Cargo crane", hint: "Take the low left lane under the crane boom." },
    { altitude: "high", route: "left", obstacle: "Power cables", hint: "Fly high and keep left of the cable mast." },
    { altitude: "low", route: "right", obstacle: "Cooling stacks", hint: "Stay low and use the clear right-hand alley." },
    { altitude: "high", route: "right", obstacle: "Transit gantry", hint: "Rise above the gantry and pass to the right." },
    { altitude: "low", route: "left", obstacle: "Rooftop array", hint: "Slip beneath the rooftop array on the left." }
  ],
  multiple: [
    { altitude: "low", route: "right", obstacle: "Crane + antenna", hint: "The crane blocks high flight; the antenna narrows the left lane." },
    { altitude: "high", route: "left", obstacle: "Skybridge + vents", hint: "Keep above the bridge and avoid the right-side vents." },
    { altitude: "high", route: "right", obstacle: "Cable span + tower", hint: "Clear the cables overhead, then use the tower's right opening." },
    { altitude: "low", route: "left", obstacle: "Billboard + rotor wash", hint: "Keep under the billboard and left of the service platform." },
    { altitude: "low", route: "right", obstacle: "Twin rooftop cranes", hint: "Thread the low right gap between the crane bases." },
    { altitude: "high", route: "left", obstacle: "Aerial tram + mast", hint: "Climb above the tram cables and pass left of the mast." }
  ],
  narrow: [
    { altitude: "low", route: "left", obstacle: "Narrow west corridor", hint: "A tight west-side gap runs beneath the rooftop bridge." },
    { altitude: "high", route: "right", obstacle: "Narrow east corridor", hint: "The only clear passage is high on the east side." },
    { altitude: "low", route: "right", obstacle: "Twin tower slot", hint: "Keep low through the narrow slot on the right." },
    { altitude: "high", route: "left", obstacle: "Cable-lined passage", hint: "Rise above the cables and hold the left corridor." },
    { altitude: "low", route: "left", obstacle: "Skyline service gap", hint: "Take the low left passage between the service decks." },
    { altitude: "high", route: "right", obstacle: "Elevated bridge gap", hint: "Use the high right channel over the bridge supports." },
    { altitude: "high", route: "left", obstacle: "Wind-tunnel towers", hint: "Stay high and thread the left-hand gap." }
  ],
  advanced: [
    { altitude: "high", route: "left", obstacle: "Crosswind + crane", hint: "Climb out of the crane's sweep and counter the crosswind left." },
    { altitude: "low", route: "right", obstacle: "Double bridge + vents", hint: "Stay below both bridge decks and use the right-side vent gap." },
    { altitude: "high", route: "right", obstacle: "Cable maze", hint: "The cable maze is clear only above and to the right." },
    { altitude: "low", route: "left", obstacle: "Moving cargo lift", hint: "Drop low and take the left lane past the moving lift." },
    { altitude: "high", route: "left", obstacle: "Tower wake + cables", hint: "Climb over the tower wake; the right lane is cable-blocked." },
    { altitude: "low", route: "right", obstacle: "Stacked skybridges", hint: "Both bridges cover the high lanes. Slip underneath on the right." },
    { altitude: "high", route: "right", obstacle: "Rotor wash + antenna", hint: "Rise above the rotor wash and clear the antenna on its right." },
    { altitude: "low", route: "left", obstacle: "Crane corridor", hint: "A low left turn avoids the crane boom and its suspended load." }
  ],
  difficult: [
    { altitude: "low", route: "right", obstacle: "Crosswind shear", hint: "Drop below the shear layer and use the protected east corridor." },
    { altitude: "high", route: "left", obstacle: "Antenna forest", hint: "Climb over the antenna field; the left side has the widest gap." },
    { altitude: "high", route: "right", obstacle: "Rotating skybridge", hint: "Take the high east passage above the rotating bridge." },
    { altitude: "low", route: "left", obstacle: "Dense rooftop maze", hint: "Keep low through the west service corridor." },
    { altitude: "low", route: "right", obstacle: "Cargo drone traffic", hint: "Traffic is overhead and to the west; take the low east lane." },
    { altitude: "high", route: "left", obstacle: "Tower wake + cable span", hint: "Climb out of the wake and clear the span on the left." },
    { altitude: "high", route: "right", obstacle: "Narrow bridge opening", hint: "A high, precise east turn clears the bridge supports." },
    { altitude: "low", route: "left", obstacle: "Twin crane sweep", hint: "Both crane arms cover the upper lanes. Stay low and left." },
    { altitude: "high", route: "left", obstacle: "Final approach gantry", hint: "Rise above the approach gantry and align on the left." }
  ],
  final: [
    { altitude: "high", route: "right", obstacle: "Stormfront + tower", hint: "Climb above the stormfront and skirt the tower on the east." },
    { altitude: "low", route: "left", obstacle: "Suspended cargo maze", hint: "Cargo blocks the upper lanes; fly low through the west gap." },
    { altitude: "high", route: "left", obstacle: "Cable canyon", hint: "Rise above the cable canyon and hold the narrow west route." },
    { altitude: "low", route: "right", obstacle: "Rotating bridge + traffic", hint: "Stay beneath the bridge and use the traffic-free east lane." },
    { altitude: "high", route: "right", obstacle: "Twin tower crosswind", hint: "Climb above both towers, then compensate to the right." },
    { altitude: "low", route: "left", obstacle: "Crane descent corridor", hint: "The delivery approach is under the cranes on the left." },
    { altitude: "high", route: "left", obstacle: "Beacon array", hint: "Clear the beacon array above and align left for the final turn." },
    { altitude: "low", route: "right", obstacle: "Destination skybridge", hint: "The last bridge blocks high flight. Take the low right opening." },
    { altitude: "high", route: "right", obstacle: "Final delivery tower", hint: "Climb clear of the tower and line up on the beacon's right." }
  ]
};

const levels = [
  { number: 1, title: "First Flight", firstPhase: 1, lastPhase: 6 },
  { number: 2, title: "Skyline Routes", firstPhase: 7, lastPhase: 12 },
  { number: 3, title: "Hazard Control", firstPhase: 13, lastPhase: 18 },
  { number: 4, title: "Precision Run", firstPhase: 19, lastPhase: 24 },
  { number: 5, title: "Final Delivery", firstPhase: 25, lastPhase: 30 }
];

const bands = [
  { first: 1, last: 5, name: "BASIC TUTORIAL", pattern: patterns.tutorial, firstCheckpointCount: 2 },
  { first: 6, last: 10, name: "SIMPLE OBSTACLES", pattern: patterns.simple, firstCheckpointCount: 3 },
  { first: 11, last: 15, name: "MULTIPLE OBSTACLES", pattern: patterns.multiple, firstCheckpointCount: 4 },
  { first: 16, last: 20, name: "NARROW ROUTES", pattern: patterns.narrow, firstCheckpointCount: 5 },
  { first: 21, last: 25, name: "ADVANCED COMBINATIONS", pattern: patterns.advanced, firstCheckpointCount: 6 },
  { first: 26, last: 29, name: "DIFFICULT NAVIGATION", pattern: patterns.difficult, firstCheckpointCount: 7 },
  { first: 30, last: 30, name: "FINAL DELIVERY", pattern: patterns.final, firstCheckpointCount: 9 }
];

function getPhase(phaseNumber) {
  const band = bands.find((item) => phaseNumber >= item.first && phaseNumber <= item.last);
  const phaseOffset = phaseNumber - band.first;
  const checkpointCount = Math.min(band.pattern.length, band.firstCheckpointCount + phaseOffset);
  const levelNumber = Math.ceil(phaseNumber / 6);
  const level = levels[levelNumber - 1];
  const checkpoints = Array.from({ length: checkpointCount }, (_, index) => {
    const source = band.pattern[(index + phaseOffset) % band.pattern.length];
    return { ...source, index: index + 1 };
  });
  return {
    number: phaseNumber,
    title: phaseNumber === 30 ? "The Final Delivery" : `Flight ${String(phaseNumber).padStart(2, "0")}`,
    difficulty: band.name,
    level: levelNumber,
    levelTitle: level.title,
    levelPhase: ((phaseNumber - 1) % 6) + 1,
    checkpoints,
    lives: levelNumber === 1 ? 4 : 3
  };
}

const phases = Array.from({ length: 30 }, (_, index) => getPhase(index + 1));

window.DroneGameData = { levels, phases };
})();
