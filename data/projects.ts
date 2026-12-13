// Featured work: each project gets a code-drawn mockup (no image files).
export type MockupKind = 'flood-map' | 'agent-diagram' | 'alumni-dashboard';

export interface Project {
  number: string;
  title: string;
  description: string;
  tags: string[];
  caseStudyUrl: string;
  mockup: MockupKind;
}

// TODO: replace caseStudyUrl with real case-study links
export const projects: Project[] = [
  {
    number: '001',
    title: 'Flood Extent Mapping Dashboard',
    description:
      'Interactive dashboard that turns satellite imagery into live flood-extent maps, highlighting impacted zones within minutes of new imagery.',
    tags: ['Next.js', 'MapLibre GL', 'Google Earth Engine', 'TypeScript'],
    caseStudyUrl: '#work',
    mockup: 'flood-map',
  },
  {
    number: '002',
    title: 'Multi-Agent Disaster Response Coordinator',
    description:
      'A coordinated team of AI agents that triage situation reports, retrieve the latest hazard data, and draft field-ready response briefs.',
    tags: ['Python', 'LangGraph', 'OpenAI', 'FastAPI'],
    caseStudyUrl: '#work',
    mockup: 'agent-diagram',
  },
  {
    number: '003',
    title: 'Department Alumni Platform',
    description:
      'A profile and directory platform for a university department, keeping graduates connected with events, mentorship, and job postings.',
    tags: ['React', 'Supabase', 'PostgreSQL', 'Tailwind'],
    caseStudyUrl: '#work',
    mockup: 'alumni-dashboard',
  },
];
