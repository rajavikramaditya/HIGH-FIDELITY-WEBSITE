export type Service = {
  num: number;
  slug: string;
  name: string;
  short: string;
  chips: string[];
  intro: string;
  included: string[];
  goodFor: string[];
  photo: string;
  alt: string;
};

export const services: Service[] = [
  {
    "num": 1,
    "slug": "architecture",
    "name": "Architecture",
    "short": "Homes, villas and commercial buildings, planned from the plot up — light, ventilation, structure and budget worked out before a single brick is laid.",
    "chips": [
      "Concept design",
      "Floor plans",
      "Elevations",
      "Working drawings"
    ],
    "intro": "We design houses, villas and commercial buildings from the plot up. Light, ventilation, structure and budget are worked out on paper before a single brick is laid — so the building works as well as it looks.",
    "included": [
      "Site analysis and orientation",
      "Concept and massing options",
      "Floor plans and elevations",
      "3D views of the building",
      "Working and structural coordination drawings",
      "Sanction drawings for approval"
    ],
    "goodFor": [
      "Independent houses and villas",
      "Farmhouses",
      "Offices and showrooms",
      "Commercial buildings"
    ],
    "photo": "photo-1613977257363-707ba9348227",
    "alt": "A modern villa with deep white frames and timber cladding"
  },
  {
    "num": 2,
    "slug": "interior-design",
    "name": "Interior Design",
    "short": "Interiors built around how you actually live: space planning, woodwork, ceilings, lighting and furniture, detailed down to the last handle.",
    "chips": [
      "Space planning",
      "Woodwork",
      "False ceilings",
      "Lighting",
      "Furniture"
    ],
    "intro": "Interiors planned around the way you live or work — space planning first, then the woodwork, ceilings, lighting, materials and furniture, detailed down to the last handle.",
    "included": [
      "Space planning and furniture layouts",
      "Mood boards and material palettes",
      "False ceiling and lighting design",
      "Custom woodwork and furniture drawings",
      "Kitchen and wardrobe design",
      "Coordination with vendors on site"
    ],
    "goodFor": [
      "Apartments and homes",
      "Restaurants and cafés",
      "Offices",
      "Retail stores"
    ],
    "photo": "photo-1724582586529-62622e50c0b3",
    "alt": "A calm modern living room with a low sofa and a full-height window"
  },
  {
    "num": 3,
    "slug": "landscape",
    "name": "Landscape",
    "short": "Gardens, courtyards and parks that finish the architecture — planting, paths, water and light designed for the local climate.",
    "chips": [
      "Gardens",
      "Courtyards",
      "Parks & play",
      "Planting",
      "Outdoor lighting"
    ],
    "intro": "Gardens, courtyards and parks that finish the architecture — planting chosen for the climate, and paths, shade and water that make outdoor spaces usable all year.",
    "included": [
      "Landscape master plans",
      "Planting plans suited to the climate",
      "Paths, decks and pergolas",
      "Water features and pool surrounds",
      "Outdoor lighting",
      "Irrigation layouts"
    ],
    "goodFor": [
      "Private gardens and terraces",
      "Farmhouses",
      "Township parks and play areas",
      "Resorts"
    ],
    "photo": "photo-1623358519330-00f61d89396b",
    "alt": "A terraced garden with lush planting, steps and a lawn beside a house"
  },
  {
    "num": 4,
    "slug": "design-build",
    "name": "Design & Build",
    "short": "From drawings to keys. Our team runs the site, the contractors and the materials, so you deal with one studio, one budget and one timeline.",
    "chips": [
      "Turnkey delivery",
      "Site execution",
      "Contractor management",
      "Material sourcing",
      "Handover"
    ],
    "intro": "From drawings to keys under one contract. Our team runs the site, the contractors and the materials, so you deal with one studio, one budget and one timeline.",
    "included": [
      "Detailed cost estimate and BOQ",
      "Contractor selection and management",
      "Material sourcing",
      "Weekly site reports with photos",
      "Quality checks against the drawings",
      "Snag list and handover"
    ],
    "goodFor": [
      "Owners who want one point of contact",
      "Clients building from abroad",
      "Busy families and businesses",
      "Commercial fit-outs"
    ],
    "photo": "photo-1621511075938-f03482369feb",
    "alt": "A multi-storey concrete building under construction with scaffolding"
  },
  {
    "num": 5,
    "slug": "renovation",
    "name": "Renovation",
    "short": "New life for existing homes, restaurants and offices — re-planned layouts, upgraded façades and fresh interiors that make the most of what is already there.",
    "chips": [
      "Homes",
      "Restaurants",
      "Façade upgrades",
      "Re-planning"
    ],
    "intro": "New life for existing homes, restaurants and offices — layouts re-planned, façades upgraded and interiors refreshed, making the most of what is already there.",
    "included": [
      "Survey of the existing building",
      "Structure and services review",
      "Re-planned layouts",
      "Façade upgrades",
      "Interior refurbishment",
      "Phased work so you can keep running"
    ],
    "goodFor": [
      "Older homes",
      "Restaurants and cafés",
      "Offices",
      "Shops and showrooms"
    ],
    "photo": "photo-1634586648651-f1fb9ec10d90",
    "alt": "A room mid-renovation, propped up with steel supports"
  },
  {
    "num": 6,
    "slug": "hospitality-commercial",
    "name": "Hospitality & Commercial",
    "short": "Restaurants, rooftop dining, holiday stays and small offices — spaces designed to work hard for a business and stay memorable for its guests.",
    "chips": [
      "Restaurants",
      "Rooftop dining",
      "Holiday stays",
      "Small offices"
    ],
    "intro": "Restaurants, rooftop dining, holiday stays and small offices — spaces designed to work hard for a business and stay memorable for its guests.",
    "included": [
      "Concept and brand-led design",
      "Kitchen and service flow planning",
      "Bar and seating layouts",
      "Lighting and ambience",
      "Signage and façade",
      "Fit-out drawings"
    ],
    "goodFor": [
      "Restaurants and bars",
      "Rooftop and café spaces",
      "Homestays and holiday villas",
      "Small offices"
    ],
    "photo": "photo-1667388969250-1c7220bf3f37",
    "alt": "A warm, elegant restaurant dining room with pendant lights"
  },
  {
    "num": 7,
    "slug": "planning-3d",
    "name": "Planning & 3D",
    "short": "Master plans for plots and townships, plus photoreal 3D views and walkthroughs — so you can see the finished place before it is built.",
    "chips": [
      "Master planning",
      "Site layouts",
      "3D renders",
      "Walkthroughs"
    ],
    "intro": "Master plans for plots and townships, plus photoreal 3D views and walkthroughs — so you can see the finished place, and decide with confidence, before it is built.",
    "included": [
      "Site and township master plans",
      "Plot layouts and zoning",
      "Photoreal 3D renders",
      "Walkthrough videos",
      "Presentation and launch visuals"
    ],
    "goodFor": [
      "Developers and builders",
      "Townships and gated communities",
      "Land owners planning a project",
      "Project launches"
    ],
    "photo": "photo-1782879549420-7cd9dc53d334",
    "alt": "A white architectural model in front of pinned-up drawings"
  },
  {
    "num": 8,
    "slug": "consultation",
    "name": "Consultation",
    "short": "Not sure where to begin? A site visit and a straight conversation about scope, budget and time — before you commit to anything.",
    "chips": [
      "Site visit",
      "Feasibility",
      "Budget planning",
      "Design review"
    ],
    "intro": "Not sure where to begin? A site visit and a straight conversation about scope, budget and time — before you commit to anything.",
    "included": [
      "A site visit",
      "Feasibility and budget check",
      "Review of existing drawings",
      "Vastu-aware planning advice",
      "A clear plan for next steps"
    ],
    "goodFor": [
      "Before buying a plot",
      "Before hiring a contractor",
      "A second opinion on a design",
      "Planning a renovation"
    ],
    "photo": "photo-1714976327073-773f0d83a5be",
    "alt": "A design team talking through floor plans around a table"
  }
];

export const servicesPage = {
  hero: {
    eyebrow: "Services",
    title: "What we",
    titleItalic: "do.",
    intro:
      "Architecture, interiors and landscape — and the planning, building and finishing in between. Take one service, or all of them with one team from the first visit to the keys.",
  },
  chapters: {
    serviceLabel: "Service",
    includedLabel: "What’s included",
    goodForLabel: "Good for",
    button: "Talk about",
  },
  ways: {
    eyebrow: "Ways to work with us",
    title: "As much or as little",
    titleItalic: "as you need.",
  },
  models: [
    {
      title: "Design only",
      line: "Drawings and 3D you can build from — with your own contractor.",
      points: [
        "Concept to working drawings",
        "3D views and material palette",
        "Sanction drawings",
        "Answers to the contractor's questions",
      ],
    },
    {
      title: "Design + site supervision",
      line: "We design, then visit the site at every key stage to keep the work true to the drawings.",
      points: [
        "Everything in Design only",
        "Scheduled site visits",
        "Quality checks at each stage",
        "Sign-off on materials and finishes",
      ],
    },
    {
      title: "Turnkey: design + build",
      line: "One contract, one team: design, construction, materials, and the keys at the end.",
      points: [
        "Everything in Design + supervision",
        "Construction and contractors run by us",
        "One budget, one timeline",
        "Weekly photo updates and handover",
      ],
    },
  ],
  consult: {
    question: "Not sure which you need?",
    answer: "Start with a conversation.",
    button: "Book a consultation",
  },
} as const;
