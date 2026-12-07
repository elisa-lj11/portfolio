// src/data/projects.js
// The canonical list of projects, in the order they are presented.
//
// Drives the simple view's grid and the previous/next links in the page footer.
// OrbitingNodes.js keeps its own copy because those entries also carry 3D
// placement data, and the order there determines where each node sits in the
// galaxy; it checks itself against this list in development.
//
// `shortTitle` is what the footer uses -- the full titles are too long to sit
// side by side as previous/next links.

const PROJECTS = [
  {
    id: 'flow',
    title: '"flow": An Embodied, Healing Interactive Experience',
    titleMobile: 'Cal: flow',
    shortTitle: '"flow"',
  },
  {
    id: 'spaceship',
    title: '"Scavenger\'s Gain": From Hotel Room to Spaceship Adventure',
    titleMobile: 'Personal: "Scavenger\'s Gain"',
    shortTitle: '"Scavenger\'s Gain"',
  },
  {
    id: 'strivr',
    title: 'Strivr: "Immersive Lobby" Upgrade',
    titleMobile: 'Work: Strivr',
    shortTitle: 'Strivr',
  },
  {
    id: 'mental-meter',
    title: '"Mental Meter": Cognitive Energy Awareness for Sustainable Work',
    titleMobile: 'Cal: Mental Meter',
    shortTitle: '"Mental Meter"',
  },
  {
    id: 'orgasmr',
    title: '"orgASMR": A Head-Scratching Musical Interface',
    titleMobile: 'Stanford: "orgASMR"',
    shortTitle: '"orgASMR"',
  },
  {
    id: 'local-hive',
    title: '"Local Hive": A Human-Centered AI Project',
    titleMobile: 'Stanford: "Local Hive"',
    shortTitle: '"Local Hive"',
  },
  {
    id: 'hifi',
    title: 'High Fidelity: Content Prototyping',
    titleMobile: 'Work: High Fidelity',
    shortTitle: 'High Fidelity',
  },
  {
    id: 'immersive-media',
    title: 'Immersive Media: An Exploration of 360° Video Experiences',
    titleMobile: 'Stanford: 360° Videos',
    shortTitle: 'Immersive Media',
  },
];

// Pages that use PageTemplate but are not part of the project sequence
export const NON_PROJECT_PAGES = ['who-am-i', 'simple-view'];

// Previous/next wrap around, so browsing the work never hits a dead end.
export const getAdjacentProjects = (id) => {
  const index = PROJECTS.findIndex((project) => project.id === id);
  if (index === -1) return { previous: null, next: null };

  const { length } = PROJECTS;
  return {
    previous: PROJECTS[(index - 1 + length) % length],
    next: PROJECTS[(index + 1) % length],
  };
};

export default PROJECTS;
