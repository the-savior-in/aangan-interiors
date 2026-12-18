export type ProjectTypology = 'Villa' | 'Coastal' | 'Urban Loft' | 'Heritage Home';

export const PROJECT_TYPOLOGIES: readonly ('All' | ProjectTypology)[] = [
  'All',
  'Villa',
  'Coastal',
  'Urban Loft',
  'Heritage Home',
] as const;

export interface ProjectGalleryImage {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  conceptLabel: string;
  typology: ProjectTypology;
  location: string;
  city: string;
  state: string;
  year: string;
  areaSqFt: string;
  timeline: string;
  budgetInr: string;
  materials: string[];
  summary: string;
  story: string[];
  heroImage: string;
  heroAlt: string;
  gallery: ProjectGalleryImage[];
}

export const projects: ProjectItem[] = [
  {
    slug: 'aravalli-courtyard-villa',
    title: 'Aravalli Courtyard Villa',
    conceptLabel: 'Concept Residence · Udaipur',
    typology: 'Villa',
    location: 'Udaipur, Rajasthan',
    city: 'Udaipur',
    state: 'Rajasthan',
    year: '2025',
    areaSqFt: '4,600 sq.ft.',
    timeline: '8 Months',
    budgetInr: '₹62 Lakhs',
    materials: [
      'Honed Udaipur Sandstone',
      'Reclaimed Burma Teak Jaali',
      'Hand-Trowelled Lime Plaster',
      'Handloom Block-Printed Cotton',
      'Unlacquered Cast Brass',
    ],
    summary:
      'A sunlit courtyard villa shaped around carved teak jaali screens, cool Udaipur sandstone plinths, and breezy linen sanctuaries built for desert summers.',
    story: [
      'Set along the gentle foothills outside Udaipur, Aravalli Courtyard Villa was conceived as an inward-looking sanctuary that tempers the Rajasthani sun without closing out the surrounding palms.',
      'Reclaimed Burma teak jaali screens filter harsh afternoon glare into shifting geometric shadows across honed sandstone walls. In the living pavilion, low timber daybeds upholstered in raw unbleached cotton invite slow afternoons, while louvered courtyard doors draw cool air from the central planted plinth.',
      'In the primary suite, lime-washed walls pair with handloom block-printed textiles from Jaipur and warm cast-brass bedside lamps, keeping the materiality grounded, breathable, and unmistakably regional.',
    ],
    heroImage: '/images/project-aravalli-hero.jpg',
    heroAlt:
      'Aravalli Courtyard Villa living room in Udaipur with warm sandstone walls, carved teak jaali screen casting daylight shadows, low linen daybed, and courtyard palm',
    gallery: [
      {
        src: '/images/project-aravalli-hero.jpg',
        alt: 'Aravalli Courtyard Villa living room with sandstone walls and carved teak jaali screen',
        caption: 'Living Pavilion — Carved teak jaali filtering afternoon Udaipur daylight',
      },
      {
        src: '/images/project-aravalli-2.jpg',
        alt: 'Aravalli Courtyard Villa primary bedroom with low carved teak bed, block-printed cotton bedding, and lime-washed walls',
        caption: 'Primary Suite — Low Burma teak bed with handloom block-printed cotton',
      },
      {
        src: '/images/project-aravalli-3.jpg',
        alt: 'Aravalli Courtyard Villa architectural detail showing sandstone plinth, terracotta planter, and louvered teak doors',
        caption: 'Courtyard Threshold — Sandstone plinth and louvered timber doors',
      },
    ],
  },
  {
    slug: 'malabar-coastal-residence',
    title: 'Malabar Coastal Residence',
    conceptLabel: 'Concept Residence · Alibaug',
    typology: 'Coastal',
    location: 'Alibaug, Maharashtra',
    city: 'Alibaug',
    state: 'Maharashtra',
    year: '2025',
    areaSqFt: '3,400 sq.ft.',
    timeline: '6 Months',
    budgetInr: '₹44 Lakhs',
    materials: [
      'Seasoned Coastal Teak',
      'Woven Natural Jute & Cane',
      'Sheer Mulmul Drapery',
      'Textured Lime Wash',
      'Brushed Marine Brass',
    ],
    summary:
      'An airy weekend retreat tucked among coconut palms in Alibaug, uniting seasoned timber, woven cane, and sheer cotton curtains that catch the Arabian Sea breeze.',
    story: [
      'Designed as a monsoon-resilient coastal escape a short ferry ride from Mumbai, Malabar Coastal Residence prioritizes cross-ventilation, salt-friendly natural finishes, and effortless indoor-outdoor thresholds.',
      'The primary bedroom centers on a ribbed teak headboard wall anchored by a hand-woven jute rug and breathable raw linen bedding. Full-height timber openings frame the swaying palm canopy outside.',
      'Along the breezy verandah lounge, lightweight cane and teak armchairs sit beneath soft mulmul drapes that billow in the coastal wind, creating a serene refuge for unhurried mornings.',
    ],
    heroImage: '/images/project-malabar-hero.jpg',
    heroAlt:
      'Malabar Coastal Residence bedroom in Alibaug with warm timber headboard wall, organic raw linen bedding, woven jute rug, and tall window overlooking palms',
    gallery: [
      {
        src: '/images/project-malabar-hero.jpg',
        alt: 'Malabar Coastal Residence primary bedroom overlooking coastal palms in Alibaug',
        caption: 'Coastal Bedroom — Timber headboard wall and raw organic linen',
      },
      {
        src: '/images/project-malabar-2.jpg',
        alt: 'Malabar Coastal Residence breezy verandah lounge with cane and teak armchairs and sheer cotton curtains',
        caption: 'Verandah Lounge — Woven cane seating and sheer cotton drapery',
      },
      {
        src: '/images/about-closing.jpg',
        alt: 'Malabar Coastal Residence minimalist dining room with lime-plaster walls, solid teak credenza, and paper lantern',
        caption: 'Dining Alcove — Lime-plaster walls with solid teak credenza',
      },
    ],
  },
  {
    slug: 'indiranagar-urban-loft',
    title: 'Indiranagar Urban Loft',
    conceptLabel: 'Concept Residence · Bengaluru',
    typology: 'Urban Loft',
    location: 'Indiranagar, Bengaluru',
    city: 'Bengaluru',
    state: 'Karnataka',
    year: '2024',
    areaSqFt: '2,250 sq.ft.',
    timeline: '5 Months',
    budgetInr: '₹28 Lakhs',
    materials: [
      'White Oak & Teak Cabinetry',
      'Bespoke Terrazzo Island',
      'Brushed Brass Hardware',
      'Hand-Thrown Stoneware',
      'Belgian & Indian Linen',
    ],
    summary:
      'A light-filled Bengaluru apartment reimagined around a social terrazzo island, warm timber joinery, and tranquil views into mature rain-tree canopies.',
    story: [
      'Overlooking the leafy avenue canopy of Indiranagar, this urban apartment was opened up by removing fragmented partitions around the kitchen and dining core.',
      'A custom terrazzo-and-oak island becomes the natural heart of the residence, detailed with tactile brushed brass pulls and framed by corner windows that invite Bengaluru’s mild light deep inside.',
      'Adjacent to the dining room, a quiet study and reading nook combines bespoke teak shelving, local terracotta and stoneware ceramics, and a deep linen armchair tailored for work-from-home ease.',
    ],
    heroImage: '/images/project-indiranagar-hero.jpg',
    heroAlt:
      'Indiranagar Urban Loft open modular warm-wood kitchen cabinetry, travertine-terrazzo island, and brushed brass pendant lighting',
    gallery: [
      {
        src: '/images/project-indiranagar-hero.jpg',
        alt: 'Indiranagar Urban Loft open warm-wood kitchen cabinetry, travertine island, and brass pendant',
        caption: 'Kitchen & Island — Warm oak cabinetry with brass pendant lighting',
      },
      {
        src: '/images/project-indiranagar-2.jpg',
        alt: 'Indiranagar Urban Loft sunlit reading and study nook with teak-and-cane armchair and timber window',
        caption: 'Study & Reading Nook — Teak-and-cane armchair beside tall timber casements',
      },
      {
        src: '/images/about-hero.jpg',
        alt: 'Indiranagar Urban Loft bright living-dining room with French doors opening onto lush garden greenery',
        caption: 'Living-Dining Pavilion — French doors opening onto verdant avenue foliage',
      },
    ],
  },
  {
    slug: 'lutyens-verandah-home',
    title: 'Lutyens Verandah Home',
    conceptLabel: 'Concept Residence · New Delhi',
    typology: 'Heritage Home',
    location: 'New Delhi, Delhi NCR',
    city: 'New Delhi',
    state: 'Delhi',
    year: '2024',
    areaSqFt: '3,900 sq.ft.',
    timeline: '7 Months',
    budgetInr: '₹54 Lakhs',
    materials: [
      'Solid Indian Walnut',
      'Hand-Spun Khadi Bouclé',
      'Fluted Glass & Cane',
      'Hand-Knotted Wool Dhurrie',
      'Antique Brass Lighting',
    ],
    summary:
      'A gracious New Delhi bungalow interior pairing curved khadi-upholstered seating, Indian walnut millwork, and formal dining rooms facing manicured lawns.',
    story: [
      'Rooted in the quiet architectural proportions of South Delhi bungalows, Lutyens Verandah Home honours high ceilings and deep garden verandahs through composed, tactile furnishings.',
      'In the formal drawing room, a curved khadi bouclé sofa anchors a solid Indian walnut coffee table and cane-backed armchairs, looking out over emerald lawns through tall timber casements.',
      'The adjoining dining room pairs a bespoke walnut dining table with a fluted-glass crockery console and a warm pendant lantern, creating an intimate setting for evening entertaining.',
    ],
    heroImage: '/images/project-lutyens-hero.jpg',
    heroAlt:
      'Lutyens Verandah Home living room in New Delhi with curved khadi bouclé sofa, solid walnut coffee table, brass floor lamp, and cane armchairs overlooking a garden lawn',
    gallery: [
      {
        src: '/images/project-lutyens-hero.jpg',
        alt: 'Lutyens Verandah Home drawing room overlooking manicured New Delhi garden lawn',
        caption: 'Drawing Room — Curved khadi sofa, walnut table, and cane armchairs',
      },
      {
        src: '/images/project-lutyens-2.jpg',
        alt: 'Lutyens Verandah Home formal dining room with walnut dining table, fluted-glass console, and warm pendant lantern',
        caption: 'Formal Dining — Indian walnut table and fluted-glass crockery console',
      },
      {
        src: '/images/home-pair-right.jpg',
        alt: 'Lutyens Verandah Home garden lounge with low ivory sofa and hand-knotted wool rug',
        caption: 'Garden Lounge — Low ivory seating facing seasonal greenery',
      },
    ],
  },
];

export function getProjectBySlug(slug: string | undefined): ProjectItem | undefined {
  if (!slug) return undefined;
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  previous: ProjectItem;
  next: ProjectItem;
} {
  const currentIndex = projects.findIndex((project) => project.slug === slug);
  if (currentIndex === -1) {
    return { previous: projects[projects.length - 1], next: projects[0] };
  }
  const previousIndex = (currentIndex - 1 + projects.length) % projects.length;
  const nextIndex = (currentIndex + 1) % projects.length;
  return {
    previous: projects[previousIndex],
    next: projects[nextIndex],
  };
}
