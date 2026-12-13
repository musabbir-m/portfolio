// Featured work: each project gets an image banner or a code-drawn mockup.
import type { StaticImageData } from 'next/image';
import dmaabrurHero from './dmaabrur-hero.jpeg';

export type MockupKind = 'flood-map' | 'agent-diagram' | 'alumni-dashboard' | 'web-app';

export interface Project {
  number: string;
  title: string;
  description: string;
  tags: string[];
  /** Live project URL (external). */
  liveUrl?: string;
  /** Case-study page URL. */
  caseStudyUrl?: string;
  /** Optional image banner; replaces the code-drawn mockup when present. */
  image?: StaticImageData;
  /** Code-drawn mockup kind (used when no image is set). */
  mockup?: MockupKind;
}

export const projects: Project[] = [
  {
    number: '001',
    title: 'DM Alumni Association',
    description:
      'The official platform of the Disaster Management Alumni Association (BURU) — connecting 10 cohorts and 500+ alumni across 8+ countries with batch showcases, an alumni directory, events, and membership.',
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    liveUrl: 'https://www.dmaabrur.org/',
    caseStudyUrl: '/case-study/dmaabrur',
    image: dmaabrurHero,
  },
  {
    number: '002',
    title: 'Flood Extent Mapping Dashboard',
    description:
      'Interactive dashboard that turns satellite imagery into live flood-extent maps, highlighting impacted zones within minutes of new imagery.',
    tags: ['Next.js', 'MapLibre GL', 'Google Earth Engine', 'TypeScript'],
    caseStudyUrl: '#work', // TODO: replace with real case-study link
    mockup: 'flood-map',
  },
  {
    number: '003',
    title: 'Multi-Agent Disaster Response Coordinator',
    description:
      'A coordinated team of AI agents that triage situation reports, retrieve the latest hazard data, and draft field-ready response briefs.',
    tags: ['Python', 'LangGraph', 'OpenAI', 'FastAPI'],
    caseStudyUrl: '#work', // TODO: replace with real case-study link
    mockup: 'agent-diagram',
  },
  {
    number: '004',
    title: 'Department Alumni Platform',
    description:
      'A profile and directory platform for a university department, keeping graduates connected with events, mentorship, and job postings.',
    tags: ['React', 'Supabase', 'PostgreSQL', 'Tailwind'],
    caseStudyUrl: '#work', // TODO: replace with real case-study link
    mockup: 'alumni-dashboard',
  },
  {
    number: '005',
    title: 'Boatfinder',
    description: 'A boat reselling web app for buying and selling used boats.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB'],
    liveUrl: 'https://boatfinder-23f1e.web.app/',
    mockup: 'web-app',
  },
  {
    number: '006',
    title: 'Dentop',
    description:
      'A professional dental service website presenting a provider and its services.',
    tags: ['React', 'Tailwind CSS'],
    liveUrl: 'https://dentop-1.web.app/',
    mockup: 'web-app',
  },
  {
    number: '007',
    title: 'NeuroNex',
    description:
      'An AI-powered learning web app with a personal tutor to learn anything.',
    tags: ['React', 'Node.js', 'AI'],
    liveUrl: 'https://neuronex-client-dev.vercel.app/',
    mockup: 'web-app',
  },
  {
    number: '008',
    title: 'Yogaguru',
    description:
      'A yoga service website for browsing and choosing yoga sessions, built as a CRUD app.',
    tags: ['React', 'Node.js', 'MongoDB'],
    liveUrl: 'https://yoga-guru-e45e1.web.app/',
    mockup: 'web-app',
  },
  {
    number: '009',
    title: 'Edupia',
    description: 'An e-learning landing page built with HTML, CSS, and Bootstrap.',
    tags: ['HTML', 'CSS', 'Bootstrap'],
    liveUrl: 'https://edu-pia.netlify.app/',
    mockup: 'web-app',
  },
  {
    number: '010',
    title: 'Best-5',
    description:
      'A vanilla JavaScript project to select five players and calculate their total cost.',
    tags: ['JavaScript', 'DOM'],
    liveUrl: 'https://extraordinary-frangollo-3f19b3.netlify.app/',
    mockup: 'web-app',
  },
];
