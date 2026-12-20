export type IslandKey = 'all' | 'tenerife' | 'lanzarote' | 'gran-canaria';

export type ViewingFormat = 'video' | 'in-person';

export interface Residence {
  id: string;
  name: string;
  location: string;
  island: Exclude<IslandKey, 'all'>;
  islandLabel: string;
  bedrooms: number;
  bathrooms: number;
  builtArea: string;
  plotArea: string;
  price: string;
  image: string;
  alt: string;
  tagline: string;
  architecturalNote: string;
  orientation: string;
  materials: string[];
  highlights: string[];
}

export interface PhilosophyPillar {
  index: string;
  title: string;
  description: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_cliffside_villa_1797772258588.jpg';
export const INTERIOR_IMAGE = '/src/assets/images/interior_ocean_living_1797772258450.jpg';

export const HERO_SPECS = [
  'Costa Adeje & Lanzarote',
  '5–7 Bedrooms',
  '720 – 1,350 m²',
  'From €2.8M',
] as const;

export const PHILOSOPHY_PILLARS: PhilosophyPillar[] = [
  {
    index: '01',
    title: 'Volcanic Minimalism',
    description: 'Natural basalt, warm travertine & seamless indoor-outdoor flow.',
  },
  {
    index: '02',
    title: 'Year-Round Spring',
    description: '24°C average climate across Tenerife’s southern coast.',
  },
  {
    index: '03',
    title: 'Smart AI Concierge',
    description: 'Instant virtual tours & automated viewing scheduling 24/7.',
  },
];

export const ISLAND_FILTERS: {key: IslandKey; label: string}[] = [
  {key: 'all', label: 'All Islands'},
  {key: 'tenerife', label: 'Tenerife'},
  {key: 'lanzarote', label: 'Lanzarote'},
  {key: 'gran-canaria', label: 'Gran Canaria'},
];

export const RESIDENCES: Residence[] = [
  {
    id: 'villa-mirador-del-sur',
    name: 'Villa Mirador del Sur',
    location: 'Costa Adeje, Tenerife',
    island: 'tenerife',
    islandLabel: 'Tenerife',
    bedrooms: 6,
    bathrooms: 7,
    builtArea: '890 m²',
    plotArea: '2,150 m²',
    price: '€3.4M',
    image: '/src/assets/images/villa_mirador_sur_1797772258811.jpg',
    alt: 'Villa Mirador del Sur modern travertine and volcanic basalt villa with infinity pool in Costa Adeje, Tenerife',
    tagline: 'Cantilevered travertine sanctuary overlooking La Gomera.',
    architecturalNote:
      'Set above the volcanic ridges of Costa Adeje, twin travertine roof planes shelter an unbroken living gallery that dissolves directly into a heated 22-meter saltwater infinity pool.',
    orientation: 'South-West (Sunset over La Gomera)',
    materials: ['Hand-dressed Tenerife basalt', 'Honed Roman travertine', 'Anodized dark bronze'],
    highlights: [
      'Private elevator across three stepped levels',
      'Climate-controlled 600-bottle volcanic wine cellar',
      'Heated saltwater infinity edge & sunken fire lounge',
      'Discrete guest pavilion with independent terrace access',
    ],
  },
  {
    id: 'casa-volcanica',
    name: 'Casa Volcánica',
    location: 'La Geria, Lanzarote',
    island: 'lanzarote',
    islandLabel: 'Lanzarote',
    bedrooms: 4,
    bathrooms: 5,
    builtArea: '640 m²',
    plotArea: '4,800 m²',
    price: '€2.8M',
    image: '/src/assets/images/casa_volcanica_lanzarote_1797772258470.jpg',
    alt: 'Casa Volcánica sculpted white lime plaster and black volcanic basalt residence in La Geria, Lanzarote',
    tagline: 'Organic modernism sculpted into ancient vineyard ridges.',
    architecturalNote:
      'Conceived in quiet dialogue with Lanzarote’s protected malpaís landscape, hand-troweled lime curves wrap a wind-sheltered courtyard pool carved between dry-stacked lava walls.',
    orientation: 'South (Protected Caldera Views)',
    materials: ['Dry-stacked picón basalt', 'Whitewashed lime plaster', 'Micro-cement & aged oak'],
    highlights: [
      'Private organic Malvasía vineyard parcel',
      'Acoustic sunken lounge opening to starlight courtyard',
      'Geothermal pool heating & passive solar shading',
      'Architectural studio annex suited for gallery or retreat',
    ],
  },
  {
    id: 'the-atlantic-pavilion',
    name: 'The Atlantic Pavilion',
    location: 'Meloneras, Gran Canaria',
    island: 'gran-canaria',
    islandLabel: 'Gran Canaria',
    bedrooms: 5,
    bathrooms: 6,
    builtArea: '950 m²',
    plotArea: '1,920 m²',
    price: '€4.1M',
    image: '/src/assets/images/atlantic_pavilion_gran_canaria_1797772260036.jpg',
    alt: 'The Atlantic Pavilion glass and honed travertine oceanfront residence at twilight in Meloneras, Gran Canaria',
    tagline: 'Front-row glass pavilion anchored directly over coastal basalt.',
    architecturalNote:
      'A disciplined composition of floor-to-ceiling glazing and honed travertine framing an unobstructed 240-degree sweep of the Atlantic, anchored by a 28-meter mirror lap pool.',
    orientation: 'West-South-West (Direct Oceanfront)',
    materials: ['Honed silver travertine', 'Low-iron acoustic glass', 'Brushed champagne bronze'],
    highlights: [
      '28-meter linear dark basalt lap pool at cliff edge',
      'Concealed architectural LED bronze cove lighting',
      'Private spa suite with hammam & ocean plunge deck',
      'Underground four-car collector gallery & EV suite',
    ],
  },
];

export const VIEWING_TIME_SLOTS = [
  'Morning (10:00 WET)',
  'Midday (13:30 WET)',
  'Golden Hour (17:30 WET)',
  'Flexible',
] as const;

export interface SavedInquiry {
  reference: string;
  residenceName: string;
  format: ViewingFormat;
  name: string;
  contact: string;
  timeSlot: string;
  createdAt: string;
}
