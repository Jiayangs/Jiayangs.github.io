export interface Location {
  id: string;
  lat: number;
  lon: number;
  title: string;
  subtitle: string;
  description: string;
  period: string;
  tags: string[];
}

export const locations: Location[] = [
  {
    id: 'china',
    lat: 35.86,
    lon: 104.2,
    title: 'Roots & Early Education',
    subtitle: 'China',
    description:
      'Where the journey began — foundational education in science and mathematics.',
    period: 'Early Life',
    tags: ['origin', 'education', 'foundation'],
  },
  {
    id: 'college-park',
    lat: 38.9,
    lon: -76.9,
    title: 'Ph.D. at UMD',
    subtitle: 'College Park, Maryland',
    description:
      'Atmospheric Science & Geochemistry research. Published work on air quality modeling and isotope analysis.',
    period: '2015 - 2022',
    tags: ['phd', 'atmospheric-science', 'geochemistry', 'research'],
  },
  {
    id: 'riverside',
    lat: 33.9,
    lon: -117.3,
    title: 'CARB Specialist & Creative Coding',
    subtitle: 'Riverside, California',
    description:
      'Air Pollution Specialist at California Air Resources Board. Transitioning into full-stack engineering and creative coding.',
    period: '2022 - Present',
    tags: ['carb', 'air-quality', 'full-stack', 'creative-coding', 'current'],
  },
];
