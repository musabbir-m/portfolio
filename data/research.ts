// Research: featured publications.
export interface Publication {
  title: string;
  journal: string;
  year: number;
  plainLanguageSummary: string;
  paperUrl: string;
}

export const featuredPublication: Publication = {
  title:
    'Spatio-temporal assessment of rainfall erosivity in a monsoon-dominated catchment', // TODO: replace with the real paper title
  journal: 'Catena',
  year: 2023,
  plainLanguageSummary:
    'Placeholder summary: heavy monsoon rain doesn\u2019t just fill rivers \u2014 it also strips soil from fields. This study measures how much erosion-causing power the rain carries across a catchment and maps where it changes through the season, so conservation work can target the worst-hit slopes first.',
  paperUrl: '#research', // TODO: replace with the real DOI link
};
