// Experience: vertical timeline entries.
export interface ExperienceItem {
  role: string;
  company: string;
  product?: string;
  period: string;
  duration: string;
  bullets: string[];
}

export const experience: ExperienceItem[] = [
  {
    role: 'Technical Support Agent',
    company: 'Zepto Apps',
    product: 'Zepto Product Personalizer — a Shopify app',
    period: '2021 — 2023',
    duration: 'About 2.5 years',
    bullets: [
      'Placeholder: resolved technical queries for merchants customising products, from setup to advanced configuration.',
      'Placeholder: reproduced and escalated bugs with clear reports, closing the loop between support and engineering.',
      'Placeholder: wrote help-centre articles that reduced repeat tickets.',
    ],
  },
  {
    role: 'IT Executive',
    company: 'Aemers Admission LLC',
    product: '',
    period: '2020 — 2021',
    duration: '1 year',
    bullets: [
      'Placeholder: kept day-to-day IT operations running across admission offices and staff workstations.',
      'Placeholder: maintained records, supported software rollouts, and trained non-technical colleagues.',
    ],
  },
];
