// Site-wide settings: name, links, contact email, nav items.
import portrait from './Musabbir.jpeg';

export const site = {
  name: 'Musabbir',
  role: 'Developer & Disaster-Management Researcher',
  email: 'hello@musabbir.dev', // TODO: replace with your real email
  tagline:
    'Developer and disaster-management researcher turning satellite data and AI agents into tools for flood response.',
  monoRow: 'Earth Observation · AI · Disaster Resilience',
  location: 'Dhaka, Bangladesh', // TODO: update
  photoUrl: portrait,
  photoCaption: 'Musabbir — Dhaka, Bangladesh',
  socials: {
    github: 'https://github.com/musabbir', // TODO: replace with real links
    linkedin: 'https://linkedin.com/in/musabbir',
    youtube: 'https://youtube.com/@musabbir',
  },
} as const;

export const navItems = [
  { id: 'work', label: 'Work', number: '01' },
  { id: 'research', label: 'Research', number: '02' },
  { id: 'experience', label: 'Experience', number: '03' },
  { id: 'about', label: 'About', number: '05' },
  { id: 'contact', label: 'Contact', number: '06' },
] as const;
