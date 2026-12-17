export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  info: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "artrealm",
    title: "artrealm",
    subtitle: "3d spatial-semantic museum & cultural exploration canvas",
    info: "react · three.js · biaxial x/y navigation, pigment-reactive lighting & x-ray layers",
  },
  {
    id: "ai-design-thesis",
    title: "ai design thesis",
    subtitle: "5-level human-ai interaction taxonomy & delegation model",
    info: "100+ papers synthesized · maps human agency, choice gates & background autonomy",
  },
  {
    id: "fictionflow",
    title: "fictionflow",
    subtitle: "non-linear world-building canvas & narrative lore auditor",
    info: "story canvas · world sheet & live lore consistency checking for writers",
  },
  {
    id: "semantic-locks",
    title: "semantic locks",
    subtitle: "granular meaning-preservation primitive for iterative editing",
    info: "span locking · diff-and-pick merging & non-destructive regeneration controls",
  },
  {
    id: "analog-app",
    title: "analog app",
    subtitle: "personal radio voice-journal & tactile daily relic concepts",
    info: "low-screen-time mobile studies · voice radio notes & physical-feel artifacts",
  },
  {
    id: "design-experiments",
    title: "design experiments",
    subtitle: "kinetic typography, positive friction & spring-physics sketches",
    info: "elastic rope text repulsion · mobile micro-interactions & tactile motion cues",
  },
  {
    id: "software-systems",
    title: "software systems",
    subtitle: "rl environments, mcp knowledge graphs & error storytelling",
    info: "pytorch rl sandboxes · arc-agi grid solvers, mcp graph index & chronicle log",
  },
];
