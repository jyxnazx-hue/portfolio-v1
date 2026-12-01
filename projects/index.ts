export interface ProjectItem {
  id: string;
  label: string;
  title: string;
  details: string;
  status?: 'live' | 'overview' | 'lab';
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'artrealm',
    label: 'artrealm',
    title: 'Artrealm — Spatial Art Discovery',
    details: '0-to-1 spatial discovery interface backed by 50+ HCI papers & Horizon Lens X-axis navigation.',
    status: 'live',
  },
  {
    id: 'ai-design-thesis',
    label: 'ai design thesis',
    title: 'Human-AI Interaction Framework',
    details: '5-level interaction taxonomy & deterministic state matrices for non-deterministic systems.',
    status: 'live',
  },
  {
    id: 'fictionflow',
    label: 'fictionflow',
    title: 'FictionFlow AI — Multimodal Narrative OS',
    details: 'Spatial generative writing & lore continuity architecture (IP-protected overview).',
    status: 'overview',
  },
  {
    id: 'analog-app',
    label: 'analog app',
    title: 'Write · Bubbles · Threads',
    details: 'Tactile stitched-booklet mobile concept for quiet, distraction-free personal reflection.',
    status: 'overview',
  },
  {
    id: 'design-experiments',
    label: 'design experiments',
    title: 'Interaction & Motion Studies',
    details: 'Negative-space layouts, tactile spring physics, and seated WebXR spatial prototypes.',
    status: 'lab',
  },
  {
    id: 'software-systems',
    label: 'software systems',
    title: 'IndexLabs R&D & AI Systems',
    details: 'ARC-AGI-2 visual reasoning pipelines, OpenEnv RL research agent & SSE observability logs.',
    status: 'lab',
  },
];
