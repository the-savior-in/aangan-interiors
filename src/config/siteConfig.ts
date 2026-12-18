export type ServiceIconKey = 'full-service' | 'e-design' | 'space-refresh';

export interface ImageAsset {
  src: string;
  alt: string;
}

export interface NavLinkItem {
  label: string;
  to: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  priceFrom: string;
  timeline: string;
  description: string;
  deliverables: string[];
  iconKey: ServiceIconKey;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  location: string;
  projectTitle: string;
}

export interface ProcessStepItem {
  number: string;
  title: string;
  duration: string;
  description: string;
  image: ImageAsset;
}

export interface ProjectTypeOption {
  value: string;
  label: string;
  budgetHint: string;
}

export const siteConfig = {
  brand: {
    name: 'Aangan Interiors',
    shortName: 'Aangan',
    tagline: 'Bespoke Residential Architecture & Interior Design',
    locationBadge: 'New Delhi & Bengaluru · India',
    currency: 'INR ₹',
    established: '2018',
    copyrightYear: new Date().getFullYear(),
  },

  contact: {
    email: 'studio@aanganinteriors.in',
    phone: '+91 98110 42780',
    phoneHref: 'tel:+919811042780',
    emailHref: 'mailto:studio@aanganinteriors.in',
    cities: [
      {
        city: 'New Delhi',
        address: 'D-24, Defence Colony, New Delhi 110024',
        hours: 'Mon – Fri, 10:00 AM – 6:30 PM IST',
      },
      {
        city: 'Bengaluru',
        address: '12th Main Road, HAL 2nd Stage, Indiranagar, Bengaluru 560038',
        hours: 'By prior studio appointment',
      },
    ],
    social: [
      { label: 'Instagram', handle: '@aanganinteriors', href: 'https://instagram.com' },
      { label: 'Pinterest', handle: 'Aangan Studio Journal', href: 'https://pinterest.com' },
    ],
    sectionImage: {
      src: '/images/contact-atelier.jpg',
      alt: 'Architectural material flat-lay on a warm teak studio desk featuring handloom linen swatches, Udaipur sandstone tile, unlacquered brass hardware, and a ceramic vase with eucalyptus stems',
    } satisfies ImageAsset,
    heading: 'Begin a Conversation',
    subheading:
      'Share a few details about your residence, timeline, and aspirations. Meera personally reviews every residential enquiry within two working days.',
    projectTypeOptions: [
      {
        value: 'full-service',
        label: 'Full-Service Residential Design (from ₹18 Lakhs)',
        budgetHint: '₹18 Lakhs – ₹85 Lakhs+',
      },
      {
        value: 'space-refresh',
        label: 'Space Refresh & Curated Furnishing (from ₹4.5 Lakhs)',
        budgetHint: '₹4.5 Lakhs – ₹16 Lakhs',
      },
      {
        value: 'e-design',
        label: 'E-Design & Spatial Consultation (from ₹1.5 Lakhs)',
        budgetHint: '₹1.5 Lakhs – ₹4 Lakhs',
      },
    ] satisfies ProjectTypeOption[],
  },

  nav: {
    links: [
      { label: 'Home', to: '/' },
      { label: 'About', to: '/about' },
      { label: 'Portfolio', to: '/portfolio' },
      { label: 'Enquire', to: '/#contact' },
    ] satisfies NavLinkItem[],
    ctaLabel: 'Book Consultation',
    ctaTo: '/#contact',
  },

  home: {
    hero: {
      eyebrow: 'Residential Interior Architecture · India',
      title: 'Timeless Spaces for Quiet Indian Living',
      subtitle:
        'Rooted in natural stone, heirloom Burma teak, handloom textiles, and unhurried daylight — residences composed with warmth and enduring restraint.',
      primaryCta: { label: 'Explore Selected Works', to: '/portfolio' },
      secondaryCta: { label: 'About the Studio', to: '/about' },
      image: {
        src: '/images/hero-living.jpg',
        alt: 'Sunlit Indian living room designed by Aangan Interiors with Burma teak panelling, natural woven dhurrie rug, cane and linen lounge chairs opening onto tropical courtyard greenery',
      } satisfies ImageAsset,
    },
    philosophy: {
      eyebrow: 'Studio Philosophy',
      heading: 'We See Your Home As Ours',
      body: [
        'A home should never feel staged. It should carry the quiet cadence of morning light across Kota stone, the patina of hand-rubbed teak, and corners crafted for unhurried family rituals.',
        'Working across New Delhi, Bengaluru, Udaipur, and coastal Maharashtra, Aangan Interiors approaches every residence through climate-conscious architecture, local Indian craftspeople, and bespoke joinery built to age with grace.',
      ],
      ctaLabel: 'Discover Our Approach',
      ctaTo: '/about',
      image: {
        src: '/images/lifestyle-dining.jpg',
        alt: 'Contemporary Indian family gathered around a solid teak dining table with warm brass accents overlooking a sunlit garden and open modular kitchen',
      } satisfies ImageAsset,
    },
    servicesSection: {
      eyebrow: 'Services & Scope',
      heading: 'How We Help',
      intro:
        'Thoughtfully structured engagements tailored to new builds, heritage restorations, and urban apartments across India.',
    },
    portfolioSection: {
      eyebrow: 'Concept & Built Studies',
      heading: 'Our Latest Transformations',
      intro:
        'Four residential concept studies shaped by regional Indian light, stone, timber, and quiet domestic rituals.',
      ctaLabel: 'View Full Portfolio',
      ctaTo: '/portfolio',
    },
    testimonialsSection: {
      eyebrow: 'Client Reflections',
      heading: 'Words from Our Clients',
    },
    bottomPair: {
      left: {
        src: '/images/home-pair-left.jpg',
        alt: 'Quiet sunlit residential reading corner beside a tall timber window with a teak-and-cane armchair, paper pendant lantern, and garden foliage outside',
      } satisfies ImageAsset,
      right: {
        src: '/images/home-pair-right.jpg',
        alt: 'Calm Indian living room featuring a low ivory sofa, hand-knotted wool rug, timber console, and floor-to-ceiling glass opening onto monsoon greenery',
      } satisfies ImageAsset,
      caption: 'Crafted in quiet dialogue with light, timber, and Indian seasonality.',
    },
  },

  services: [
    {
      id: 'full-service',
      number: '01',
      title: 'Full-Service Design',
      priceFrom: 'from ₹18 Lakhs',
      timeline: '4 – 9 months',
      description:
        'End-to-end architectural interior planning, custom teak joinery, lighting, civil coordination, and turnkey styling for whole residences and villas.',
      deliverables: [
        'Architectural spatial layout & elevations',
        'Bespoke millwork, stone & hardware specs',
        'Artisan procurement & site supervision',
      ],
      iconKey: 'full-service',
    },
    {
      id: 'e-design',
      number: '02',
      title: 'E-Design',
      priceFrom: 'from ₹1.5 Lakhs',
      timeline: '4 – 6 weeks',
      description:
        'A cohesive digital design blueprint for homeowners anywhere in India — complete with spatial plans, material palettes, and curated sourcing lists.',
      deliverables: [
        'Room-by-room furniture & lighting layout',
        'Material board & colour specification',
        'Direct Indian vendor & craftsperson links',
      ],
      iconKey: 'e-design',
    },
    {
      id: 'space-refresh',
      number: '03',
      title: 'Space Refresh',
      priceFrom: 'from ₹4.5 Lakhs',
      timeline: '6 – 10 weeks',
      description:
        'Targeted transformation of living, dining, or primary suites through custom furniture, handloom drapery, soft lighting, and art curation without civil work.',
      deliverables: [
        'Furniture, rug & upholstery curation',
        'Custom soft furnishings & brass accents',
        'On-site installation & final styling',
      ],
      iconKey: 'space-refresh',
    },
  ] satisfies ServiceItem[],

  testimonials: [
    {
      id: 'mehta-udaipur',
      quote:
        'Meera understood how our family gathers before drawing a single line. Morning light through the teak jaali now defines every weekend we spend in Udaipur.',
      author: 'Raghav & Nandini Singhania',
      location: 'Udaipur, Rajasthan',
      projectTitle: 'Courtyard Residence Commission',
    },
    {
      id: 'kapoor-delhi',
      quote:
        'There is a rare calmness to the rooms Aangan composed for us. Nothing feels loud or fleeting — every stone slab, linen drape, and brass pull feels deeply considered.',
      author: 'Ananya & Vikramaditya Kapoor',
      location: 'New Delhi',
      projectTitle: 'Verandah Residence Restoration',
    },
    {
      id: 'rao-bengaluru',
      quote:
        'Working with Meera from concept boards to final placement was effortless. She turned a standard Bengaluru apartment into a warm sanctuary framed by rain-tree canopies.',
      author: 'Siddharth & Kavya Narayanan',
      location: 'Indiranagar, Bengaluru',
      projectTitle: 'Urban Loft Interior',
    },
  ] satisfies TestimonialItem[],

  about: {
    eyebrow: 'The Studio & Practice',
    heading: 'The Mind Behind Aangan',
    subtitle:
      'An intimate residential architecture and interior design practice founded on tactile honesty, regional Indian craftsmanship, and spatial stillness.',
    heroImage: {
      src: '/images/about-hero.jpg',
      alt: 'Bright Indian residence living-dining room with French doors opening onto a sunlit garden verandah, warm plaster walls, and a solid timber dining table',
    } satisfies ImageAsset,
    founder: {
      eyebrow: 'Studio Philosophy',
      name: 'Meera Deshmukh',
      role: 'Founder & Principal Interior Architect',
      storyHeading: 'Designing for Quiet Joy',
      paragraphs: [
        'Trained in architecture in Mumbai and grounded by years restoring courtyard homes across Rajasthan and Karnataka, Meera Deshmukh founded Aangan Interiors in 2018 with a singular conviction: great residences whisper rather than perform.',
        'Working personally from initial spatial sketches through final object placement, Meera collaborates closely with independent stone masons, handloom weavers, and Burma teak cabinetmakers across India. Each home is shaped around its residents’ daily rhythms — where morning chai is poured, how monsoon breezes enter, and how surfaces soften over decades.',
      ],
      credentials: [
        'B.Arch, Kamla Raheja Vidyanidhi Institute (KRVIA), Mumbai',
        '7+ years dedicated to residential interior architecture in India',
        'Selective practice taking 6–8 bespoke commissions annually',
      ],
      image: {
        src: '/images/about-founder.jpg',
        alt: 'Meera Deshmukh, Founder and Principal Interior Architect of Aangan Interiors, sketching architectural floor plans with material swatches at a solid teak desk by a sunlit window',
      } satisfies ImageAsset,
    },
    processSection: {
      eyebrow: 'Methodology',
      heading: 'Our Approach',
      intro:
        'Every commission moves through four unhurried stages, ensuring clarity in scope, transparency in INR budgeting, and precision on site.',
      ctaLabel: 'Start Your Journey',
      ctaTo: '/#contact',
    },
    processSteps: [
      {
        number: '01',
        title: 'Discovery',
        duration: 'Weeks 1 – 2',
        description:
          'We begin with an in-depth conversation about how you live, site daylight studies, architectural measurements, and an honest INR investment framework.',
        image: {
          src: '/images/process-01-discovery.jpg',
          alt: 'Architectural floor plan sketches and tactile fabric swatches laid out on a sunlit teak studio desk',
        },
      },
      {
        number: '02',
        title: 'Concept & Materiality',
        duration: 'Weeks 3 – 6',
        description:
          'Spatial layouts evolve alongside physical material trays — testing natural Kota and Udaipur stone, timber veneers, unlacquered brass, and handloom weaves.',
        image: {
          src: '/images/process-02-concept.jpg',
          alt: 'Close-up studio material tray with raw khadi fabric swatches, honed sandstone tile, and unlacquered brass hardware',
        },
      },
      {
        number: '03',
        title: 'Execution & Craft',
        duration: 'Months 2 – 6',
        description:
          'Detailed joinery drawings guide skilled carpenters, stone artisans, and lighting specialists on site, overseen through regular quality walkthroughs.',
        image: {
          src: '/images/process-03-execution.jpg',
          alt: 'Carved Burma teak louvered courtyard doors meeting a honed Udaipur sandstone plinth in warm daylight',
        },
      },
      {
        number: '04',
        title: 'Final Styling',
        duration: 'Final 2 Weeks',
        description:
          'Furniture, bespoke rugs, stoneware ceramics, linen drapery, and botanicals are layered in place so the residence feels complete from day one.',
        image: {
          src: '/images/process-04-styling.jpg',
          alt: 'Styled living corner featuring handcrafted terracotta and brass vessels beside a warm timber console and cane chair',
        },
      },
    ] satisfies ProcessStepItem[],
    closingImage: {
      src: '/images/about-closing.jpg',
      alt: 'Minimalist Indian dining room with textured lime-plaster walls, solid teak credenza, round wooden dining table, and a warm paper pendant lantern',
    } satisfies ImageAsset,
    closingCaption:
      'Every room is composed to hold silence as gracefully as conversation.',
  },
} as const;
