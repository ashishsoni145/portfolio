export interface TechItem {
  name: string;
  group: 'Frontend' | 'Backend' | 'AI & Automation' | 'Mobile & Tools';
}

export const PROFILE = {
  name: 'AASHISH SONI',
  displayName: 'Aashish Soni',
  monogram: 'AS',
  role: 'Full-Stack Web & App Developer · CSE Student · AI Automations',
  location: 'Delhi, India',
  timezone: 'Asia/Kolkata',
  timezoneLabel: 'IST · UTC+5:30',
  coordinates: '28.6139° N, 77.2090° E',
  availability: 'Available for Opportunities',
  tagline: 'Building fast web experiences and intelligent tools.',
  bioLead:
    'I engineer tactile web interfaces, cross-platform apps, and autonomous AI workflows designed to feel effortless.',
  bioBody:
    'Currently pursuing Computer Science & Engineering in Delhi, I bridge systems thinking with visual craft—shipping resilient TypeScript frontends, lean Node & Python backends, and automation pipelines that eliminate repetitive work.',
  email: 'aashishsonimain@gmail.com',
  resumeUrl: '/resume.pdf',
  githubUrl: 'https://github.com/ashishsoni145',
  githubHandle: '@ashishsoni145',
  // Editable social links — update with your personal URLs anytime
  linkedinUrl: 'https://linkedin.com/in/your-handle',
  xUrl: 'https://x.com/your-handle',
  stats: [
    { label: 'Public Repos', value: '13+' },
    { label: 'Primary Focus', value: 'Web · AI' },
    { label: 'Response Time', value: '< 24h' },
    { label: 'Base', value: 'DEL / IN' },
  ],
} as const;

export const TECH_STACK: TechItem[] = [
  { name: 'TypeScript', group: 'Frontend' },
  { name: 'React', group: 'Frontend' },
  { name: 'Next.js', group: 'Frontend' },
  { name: 'Tailwind CSS', group: 'Frontend' },
  { name: 'Framer Motion', group: 'Frontend' },
  { name: 'Vite', group: 'Frontend' },
  { name: 'Node.js', group: 'Backend' },
  { name: 'Express', group: 'Backend' },
  { name: 'Python', group: 'Backend' },
  { name: 'REST APIs', group: 'Backend' },
  { name: 'PostgreSQL', group: 'Backend' },
  { name: 'Firebase', group: 'Backend' },
  { name: 'LLM Pipelines', group: 'AI & Automation' },
  { name: 'AI Agents', group: 'AI & Automation' },
  { name: 'Prompt Eng.', group: 'AI & Automation' },
  { name: 'Webhooks', group: 'AI & Automation' },
  { name: 'Android / Java', group: 'Mobile & Tools' },
  { name: 'Git & GitHub', group: 'Mobile & Tools' },
  { name: 'Docker', group: 'Mobile & Tools' },
  { name: 'Linux', group: 'Mobile & Tools' },
];

export const STACK_GROUPS = ['All', 'Frontend', 'Backend', 'AI & Automation', 'Mobile & Tools'] as const;
export type StackGroup = (typeof STACK_GROUPS)[number];

// Subtle 14-column x 5-row monochrome contribution rhythm (editable placeholder)
export const CONTRIBUTION_PATTERN: number[] = [
  1, 2, 0, 3, 2, 1, 0, 2, 3, 4, 2, 1, 3, 2,
  2, 3, 2, 4, 3, 0, 1, 3, 4, 3, 2, 3, 4, 3,
  0, 1, 3, 2, 4, 2, 2, 4, 2, 1, 3, 4, 2, 4,
  1, 2, 4, 3, 2, 1, 3, 2, 3, 4, 4, 2, 3, 2,
  2, 1, 2, 1, 3, 2, 4, 3, 1, 2, 3, 3, 4, 3,
];
