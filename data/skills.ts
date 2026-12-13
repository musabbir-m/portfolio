// Skills: grouped chips + marquee of tool names.
export const skillGroups: { label: string; skills: string[] }[] = [
  {
    label: 'Frontend',
    skills: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'shadcn/ui'],
  },
  {
    label: 'Backend & Data',
    skills: ['Node.js', 'PostgreSQL', 'Supabase', 'FastAPI'],
  },
  {
    label: 'AI Engineering',
    skills: ['LangGraph', 'OpenAI API', 'Multi-agent systems', 'RAG pipelines'],
  },
  {
    label: 'Geospatial',
    skills: ['Google Earth Engine', 'MapLibre GL', 'QGIS', 'GDAL', 'Sentinel-2'],
  },
];

// Shown twice in the DOM for a seamless loop.
export const marqueeTools = [
  'Google Earth Engine',
  'MapLibre GL',
  'QGIS',
  'GDAL',
  'Python',
  'TypeScript',
  'LangGraph',
  'FastAPI',
  'PostgreSQL',
  'Supabase',
  'Next.js',
  'Sentinel-2',
  'Docker',
  'GeoPandas',
];
