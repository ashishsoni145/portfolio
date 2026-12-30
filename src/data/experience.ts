export interface TimelineItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  type: 'Experience' | 'Education' | 'Milestone';
  description: string;
  highlights: string[];
}

/**
 * Editable placeholders — replace with your actual university, internships, and milestones.
 */
export const TIMELINE: TimelineItem[] = [
  {
    id: 'indep-dev',
    period: '2025 — Present',
    role: 'Independent Full-Stack & AI Automation Developer',
    organization: 'Self-Employed / Open Source',
    location: 'Delhi, India · Remote',
    type: 'Experience',
    description:
      'Designing and shipping high-performance web applications, mobile prototypes, and LLM-powered automation workflows end to end for real-world use cases.',
    highlights: ['Next.js & React', 'Python AI Agents', 'Node.js APIs'],
  },
  {
    id: 'internship-placeholder',
    period: 'Summer 2025',
    role: 'Software Engineering Intern (Placeholder)',
    organization: 'Product Engineering Team',
    location: 'Hybrid · New Delhi',
    type: 'Experience',
    description:
      'Collaborated on responsive frontend modules, streamlined REST API integrations, and automated repetitive internal testing workflows to speed up release cycles.',
    highlights: ['TypeScript', 'Tailwind CSS', 'CI Automation'],
  },
  {
    id: 'btech-cse',
    period: '2023 — 2027',
    role: 'B.Tech in Computer Science & Engineering (Placeholder)',
    organization: 'University Name, Delhi',
    location: 'Delhi, India',
    type: 'Education',
    description:
      'Core coursework in Data Structures & Algorithms, Operating Systems, Database Management Systems, Computer Networks, and Applied Artificial Intelligence.',
    highlights: ['DSA & Systems', 'DBMS', 'AI / ML Foundations'],
  },
  {
    id: 'mobile-start',
    period: '2024',
    role: 'Android & UI Craft Foundations',
    organization: 'Personal Builds & Hackathons',
    location: 'Delhi, India',
    type: 'Milestone',
    description:
      'Started shipping native Android apps and web interfaces focused on crisp typography, clean layout hierarchy, and smooth user interaction patterns.',
    highlights: ['Java / Android', 'UI Engineering', 'Rapid Prototyping'],
  },
];
