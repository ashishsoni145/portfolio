export type ProjectCategory = 'Full-Stack' | 'AI & Automation' | 'Mobile';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  category: ProjectCategory;
  year: string;
  role: string;
  timeline: string;
  tagline: string;
  summary: string;
  image: string;
  techStack: string[];
  liveUrl: string;
  repoUrl: string;
  metrics: ProjectMetric[];
  challenge: string;
  solution: string;
  architecture: string[];
  featured: boolean;
}

export const PROJECT_CATEGORIES = ['All', 'Full-Stack', 'AI & Automation', 'Mobile'] as const;
export type ProjectFilter = (typeof PROJECT_CATEGORIES)[number];

/**
 * Edit this single file to replace placeholder case studies with your own projects.
 * Images live in /public/images/ and can be swapped with your screenshots anytime.
 */
export const PROJECTS: Project[] = [
  {
    id: 'aether-flow',
    index: '01',
    title: 'Aether Flow',
    category: 'AI & Automation',
    year: '2026',
    role: 'Full-Stack & AI Engineer',
    timeline: '6 Weeks',
    tagline: 'Visual orchestration studio for multi-step AI pipelines.',
    summary:
      'Eliminated brittle glue scripts by turning LLM extraction, schema validation, and webhook dispatch into a deterministic, observable node graph.',
    image: '/images/aether-flow.jpg',
    techStack: ['TypeScript', 'React', 'Python', 'FastAPI', 'Redis'],
    liveUrl: 'https://github.com/ashishsoni145',
    repoUrl: 'https://github.com/ashishsoni145',
    metrics: [
      { label: 'Median Run Latency', value: '142 ms' },
      { label: 'Schema Pass Rate', value: '99.4%' },
      { label: 'Boilerplate Cut', value: '~70%' },
    ],
    challenge:
      'Teams building internal AI automations kept shipping fragile cron jobs with silent prompt failures, inconsistent JSON payloads, and zero execution replay.',
    solution:
      'Built a canvas-based workflow engine with strict runtime schema gates, conditional fallback routing, live trace inspection, and deterministic step retries.',
    architecture: [
      'Typed DAG execution planner decoupling trigger ingestion from stateless worker nodes.',
      'Strict JSON schema validator forcing automatic structured retries before downstream side effects.',
      'Real-time run inspector capturing token usage, latency curves, and node-level diff payloads.',
      'Webhook dispatcher with signed payloads, backoff policies, and dead-letter recovery.',
    ],
    featured: true,
  },
  {
    id: 'pulsegrid',
    index: '02',
    title: 'PulseGrid',
    category: 'Full-Stack',
    year: '2026',
    role: 'Systems & Frontend Architect',
    timeline: '5 Weeks',
    tagline: 'High-density API telemetry and latency observability console.',
    summary:
      'Surfaced hidden P99 tail spikes across distributed endpoints with zero-jank real-time sparklines and percentile histogram breakdowns.',
    image: '/images/pulsegrid.jpg',
    techStack: ['Next.js', 'TypeScript', 'Node.js', 'Tailwind CSS', 'PostgreSQL'],
    liveUrl: 'https://github.com/ashishsoni145',
    repoUrl: 'https://github.com/ashishsoni145',
    metrics: [
      { label: 'Events / Day', value: '48M+' },
      { label: 'Dashboard FPS', value: '60 fps' },
      { label: 'Error Rate Floor', value: '0.012%' },
    ],
    challenge:
      'Traditional monitoring dashboards buried endpoint regressions behind sluggish charts and noisy alerts, slowing root-cause diagnosis during traffic bursts.',
    solution:
      'Crafted a keyboard-navigable obsidian telemetry console with pre-aggregated rolling buckets, crisp SVG sparklines, and instant route-level latency histograms.',
    architecture: [
      'Batched ingestion pipeline compressing high-frequency request metrics into time-bucket rollups.',
      'Low-overhead streaming updates with memoized row rendering to keep scrolling silky smooth.',
      'Percentile histogram engine isolating P50, P95, and P99 regressions by route and region.',
      'Monochrome signal hierarchy reserving color strictly for operational health state.',
    ],
    featured: true,
  },
  {
    id: 'kinetik-os',
    index: '03',
    title: 'Kinetik OS',
    category: 'Full-Stack',
    year: '2025',
    role: 'Product Designer & Developer',
    timeline: '4 Weeks',
    tagline: 'Keyboard-first workspace and linked knowledge graph.',
    summary:
      'Cut context switching for engineers by uniting instant fuzzy search, backlinked technical specs, and command-driven navigation in one surface.',
    image: '/images/kinetik-os.jpg',
    techStack: ['React', 'TypeScript', 'Vite', 'Framer Motion', 'IndexedDB'],
    liveUrl: 'https://github.com/ashishsoni145',
    repoUrl: 'https://github.com/ashishsoni145',
    metrics: [
      { label: 'Search Latency', value: '< 12 ms' },
      { label: 'Keyboard Coverage', value: '100%' },
      { label: 'Bundle Weight', value: '48 kB' },
    ],
    challenge:
      'Browser-based note tools felt sluggish and mouse-heavy, interrupting flow whenever developers jumped between architecture docs, snippets, and task lists.',
    solution:
      'Engineered an offline-first workspace anchored around a universal command palette, instant client-side fuzzy indexing, and interactive graph backlinks.',
    architecture: [
      'Local-first IndexedDB document store with optimistic mutations and background reconciliation.',
      'Custom fuzzy matcher ranking prefix, acronym, and recency signals in sub-12ms frames.',
      'Shared-layout spring transitions preserving spatial context when opening linked documents.',
      'Zero-dependency Markdown AST renderer tuned for clean code blocks and keyboard selection.',
    ],
    featured: true,
  },
  {
    id: 'strata-mobile',
    index: '04',
    title: 'Strata Mobile',
    category: 'Mobile',
    year: '2025',
    role: 'Mobile & UI Engineer',
    timeline: '4 Weeks',
    tagline: 'Calm offline-first habit, focus timer, and daily archive app.',
    summary:
      'Replaced cluttered gamified trackers with a quiet monochrome companion focused on deep work blocks, tactile streaks, and frictionless logging.',
    image: '/images/strata-mobile.jpg',
    techStack: ['React Native', 'TypeScript', 'SQLite', 'Node.js', 'Tailwind CSS'],
    liveUrl: 'https://github.com/ashishsoni145',
    repoUrl: 'https://github.com/ashishsoni145',
    metrics: [
      { label: 'Cold Start', value: '420 ms' },
      { label: 'Offline Ready', value: '100%' },
      { label: 'Tap-to-Log', value: '1 tap' },
    ],
    challenge:
      'Most productivity apps drown users in streaks alerts, badges, and paywalls—creating anxiety instead of quiet daily consistency.',
    solution:
      'Designed an industrial dark-glass interface featuring a dot-matrix habit grid, distraction-free focus ring timer, and chronological daily archive.',
    architecture: [
      'Embedded SQLite persistence ensuring instant launch and zero network dependency.',
      'Deterministic streak engine handling timezone shifts and flexible rest days cleanly.',
      '60fps gesture-driven cards with haptic confirmation and restrained motion curves.',
      'Compact REST sync layer for optional multi-device backup without blocking local edits.',
    ],
    featured: true,
  },
];
