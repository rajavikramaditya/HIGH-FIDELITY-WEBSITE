// Generated from the reference content model — field names kept verbatim.
export type ProjectDetail = { label: string; value: string };

export type Project = {
  slug: string;
  index: string;
  name: string;
  category: "Architecture" | "Interior" | "Landscape";
  location: string;
  year: string;
  type: string;
  hero: string;
  cover: string;
  statement: string;
  intro: string;
  gallery: string[];
  details: ProjectDetail[];
  home?: boolean;
  featured?: boolean;
  published?: boolean;
};

export type Transformation = {
  title: string;
  project: string;
  before: string;
  after: string;
  beforeLabel: string;
  afterLabel: string;
  note: string;
};

export const projects: Project[] = [
  {
    "slug": "dharvendra-residence",
    "index": "01",
    "name": "Dharvendra Residence",
    "category": "Architecture",
    "location": "India",
    "year": "2026",
    "type": "Residential · Elevation & interiors",
    "hero": "/projects/dharvendra-residence/render-front.jpg",
    "cover": "/projects/dharvendra-residence/render-corner.jpg",
    "statement": "An old house given a new face — timber, white planes and warm light.",
    "intro": "A family home rebuilt from its old shell. The design began as 3D views of a modern elevation — deep white frames, wood-finish cladding and slatted screens — and was carried through on site to the finished facade, with a backlit pooja unit and feature wall panels inside.",
    "gallery": [
      "/projects/dharvendra-residence/built-front.jpg",
      "/projects/dharvendra-residence/render-garden.jpg",
      "/projects/dharvendra-residence/built-night.jpg",
      "/projects/dharvendra-residence/mandir.jpg",
      "/projects/dharvendra-residence/built-side.jpg",
      "/projects/dharvendra-residence/wall-panel.jpg",
      "/projects/dharvendra-residence/before.jpg"
    ],
    "details": [
      {
        "label": "Scope",
        "value": "Elevation design, 3D views, site execution"
      },
      {
        "label": "Inside",
        "value": "Backlit pooja unit, feature wall panels"
      },
      {
        "label": "Stage",
        "value": "Built"
      }
    ],
    "home": true,
    "featured": true,
    "published": true
  },
  {
    "slug": "narendra-residence",
    "index": "02",
    "name": "Narendra Residence",
    "category": "Interior",
    "location": "Itora",
    "year": "2026",
    "type": "Residential · Master suite",
    "hero": "/projects/narendra-residence/render-bedroom.jpg",
    "cover": "/projects/narendra-residence/render-partition.jpg",
    "statement": "A master suite where the bed, the TV and the wardrobe share one wall of wood.",
    "intro": "A bedroom suite designed in 3D and then built to match: a curved timber partition that holds the TV and divides the sleeping and lounge areas, a walk-in wardrobe, sculpted ceiling panels and cove lighting throughout.",
    "gallery": [
      "/projects/narendra-residence/built-partition.jpg",
      "/projects/narendra-residence/render-lounge.jpg",
      "/projects/narendra-residence/built-ceiling.jpg",
      "/projects/narendra-residence/render-wardrobe.jpg",
      "/projects/narendra-residence/built-shelves.jpg",
      "/projects/narendra-residence/render-suite.jpg",
      "/projects/narendra-residence/built-cove.jpg",
      "/projects/narendra-residence/render-wallpaper.jpg"
    ],
    "details": [
      {
        "label": "Scope",
        "value": "Interior design, 3D views, carpentry & ceilings"
      },
      {
        "label": "Details",
        "value": "Timber partition, walk-in wardrobe, cove-lit ceiling"
      },
      {
        "label": "Stage",
        "value": "Built"
      }
    ],
    "home": true,
    "featured": true,
    "published": true
  },
  {
    "slug": "thakur-elevation",
    "index": "03",
    "name": "Thakur Elevation",
    "category": "Architecture",
    "location": "India",
    "year": "2026",
    "type": "Commercial · Elevation",
    "hero": "/projects/thakur-elevation/built-night.jpg",
    "cover": "/projects/thakur-elevation/render.jpg",
    "statement": "A corner building wrapped in timber, with a carved screen that glows at night.",
    "intro": "The elevation of a multi-storey corner building: rounded balconies, wood-finish cladding and a large perforated screen with a carved motif. Designed as 3D views, then built — and lit so the screen reads from the street after dark.",
    "gallery": [
      "/projects/thakur-elevation/render-2.jpg",
      "/projects/thakur-elevation/built-day.jpg",
      "/projects/thakur-elevation/built-night.jpg",
      "/projects/thakur-elevation/progress.jpg"
    ],
    "details": [
      {
        "label": "Scope",
        "value": "Elevation design, 3D views, facade lighting"
      },
      {
        "label": "Materials",
        "value": "Wood-finish cladding, perforated screen"
      },
      {
        "label": "Stage",
        "value": "Built"
      }
    ],
    "home": true,
    "featured": true,
    "published": true
  },
  {
    "slug": "kirti-apartment",
    "index": "04",
    "name": "Kirti Apartment",
    "category": "Interior",
    "location": "Ganpati World",
    "year": "2026",
    "type": "Residential · Full apartment",
    "hero": "/projects/kirti-apartment/kitchen-cove.jpg",
    "cover": "/projects/kirti-apartment/bedroom.jpg",
    "statement": "A bare new flat, finished room by room.",
    "intro": "A full apartment interior, taken on as a bare flat: a modular kitchen with handleless shutters and lit upper cabinets, an arched pooja niche, bedrooms with upholstered beds and dressing units, and bathrooms in warm stone tones.",
    "gallery": [
      "/projects/kirti-apartment/kitchen.jpg",
      "/projects/kirti-apartment/mandir.jpg",
      "/projects/kirti-apartment/bedroom.jpg",
      "/projects/kirti-apartment/bathroom.jpg",
      "/projects/kirti-apartment/kitchen-before.jpg",
      "/projects/kirti-apartment/living-before.jpg"
    ],
    "details": [
      {
        "label": "Scope",
        "value": "Full apartment interior"
      },
      {
        "label": "Rooms",
        "value": "Kitchen, bedrooms, pooja, bathrooms"
      },
      {
        "label": "Stage",
        "value": "Completed"
      }
    ],
    "home": true,
    "featured": false,
    "published": true
  },
  {
    "slug": "veer-restaurant",
    "index": "05",
    "name": "Veer Restaurant",
    "category": "Architecture",
    "location": "Dhanoli, Agra",
    "year": "2025",
    "type": "Commercial · Restaurant",
    "hero": "/projects/veer-1.jpg",
    "cover": "/projects/veer-1.jpg",
    "statement": "Raw materiality meets refined hospitality.",
    "intro": "Veer Restaurant is a bold statement in contemporary dining design. The interiors are conceived around dramatic contrasts — textured stone surfaces against warm ambient lighting, open volumes broken by intimate zones, and a material palette that feels both grounded and aspirational.",
    "gallery": [
      "/projects/veer-4.jpg",
      "/projects/veer-5.jpg",
      "/projects/veer-3.jpg",
      "/projects/veer-after.jpg"
    ],
    "details": [
      {
        "label": "Scope",
        "value": "Architecture, full interior, elevations & sections"
      },
      {
        "label": "Focus",
        "value": "Hospitality, lighting design, custom furniture"
      },
      {
        "label": "Materials",
        "value": "Textured stone, warm timber, green walls"
      }
    ],
    "home": true,
    "featured": false,
    "published": true
  },
  {
    "slug": "kala-rooftop-restaurant",
    "index": "06",
    "name": "Kala Rooftop Restaurant",
    "category": "Interior",
    "location": "Florida, USA",
    "year": "2025",
    "type": "Commercial · Rooftop dining",
    "hero": "/projects/kala-3.jpg",
    "cover": "/projects/kala-1.jpg",
    "statement": "A rooftop for long evenings above the city.",
    "intro": "A rooftop restaurant and bar planned around the pool deck and the skyline — bar area design, canopy plan and site layout working together so the space moves easily from daytime lounge to evening dining.",
    "gallery": [
      "/projects/kala-2.jpg",
      "/projects/kala-1.jpg",
      "/projects/kala-3.jpg",
      "/projects/veer-5.jpg"
    ],
    "details": [
      {
        "label": "Scope",
        "value": "Bar area design, canopy plan, site layout"
      },
      {
        "label": "Program",
        "value": "Restaurant, bar, pool deck lounge"
      },
      {
        "label": "Approach",
        "value": "Open-air comfort, clear circulation, night ambience"
      }
    ],
    "home": false,
    "featured": false,
    "published": true
  },
  {
    "slug": "manivannen-residence",
    "index": "07",
    "name": "Manivannen Residence",
    "category": "Landscape",
    "location": "Frisco, Texas",
    "year": "2025",
    "type": "Residential · Landscape",
    "hero": "/projects/mani-1.jpg",
    "cover": "/projects/mani-2.jpg",
    "statement": "A backyard shaped for climate and calm.",
    "intro": "A residential landscape in Frisco, Texas: lawns, layered planting and a shaded pergola arranged along clear circulation, with lighting that carries the garden comfortably into the evening.",
    "gallery": [
      "/projects/mani-2.jpg",
      "/projects/mani-4.jpg",
      "/projects/mani-3.jpg",
      "/projects/mani-1.jpg"
    ],
    "details": [
      {
        "label": "Scope",
        "value": "Landscape design, planting, lighting"
      },
      {
        "label": "Focus",
        "value": "Climate-responsive planting, outdoor living"
      },
      {
        "label": "Deliverables",
        "value": "Render shots, layout plan"
      }
    ],
    "home": false,
    "featured": false,
    "published": true
  },
  {
    "slug": "mrs-raagini-apartment",
    "index": "08",
    "name": "Mrs. Raagini Apartment",
    "category": "Interior",
    "location": "Sanjay Nagar",
    "year": "2026",
    "type": "Residential · Full home",
    "hero": "/projects/raagini-1.jpg",
    "cover": "/projects/raagini-2.jpg",
    "statement": "A home designed around everyday elegance.",
    "intro": "A warm and considered home built around personal identity. Walnut-toned woodwork, fluted panel detailing and artisanal wallcoverings are anchored by a custom TV wall, while cove-lit false ceilings add depth and curated décor brings character.",
    "gallery": [
      "/projects/raagini-2.jpg",
      "/projects/mrs-raagini-apartment/bedroom.jpg",
      "/projects/raagini-4.jpg",
      "/projects/mrs-raagini-apartment/ceiling.jpg",
      "/projects/mrs-raagini-apartment/study.jpg",
      "/projects/raagini-3.jpg",
      "/projects/mrs-raagini-apartment/wardrobes.jpg",
      "/projects/raagini-5.jpg"
    ],
    "details": [
      {
        "label": "Scope",
        "value": "Full home interior"
      },
      {
        "label": "Details",
        "value": "Woodwork, false ceiling, wallcovering"
      },
      {
        "label": "Mood",
        "value": "Personal, unhurried, beautifully crafted"
      }
    ],
    "home": true,
    "featured": true,
    "published": true
  },
  {
    "slug": "johari-beach",
    "index": "09",
    "name": "Johari Beach",
    "category": "Landscape",
    "location": "Coastal resort",
    "year": "2025",
    "type": "Hospitality · Master plan",
    "hero": "/projects/johari-aerial.jpg",
    "cover": "/projects/johari-aerial.jpg",
    "statement": "Villas set into a tropical shoreline.",
    "intro": "A coastal resort of private villas, pools and gardens, planned so that every unit opens to green and water while the landscape stitches the whole site together.",
    "gallery": [
      "/projects/johari-villa.jpg",
      "/projects/villa-pool.jpg",
      "/projects/hero-villa.jpg",
      "/projects/pavilion.jpg"
    ],
    "details": [
      {
        "label": "Scope",
        "value": "Landscape master plan, villa architecture"
      },
      {
        "label": "Program",
        "value": "Private villas, pools, gardens"
      },
      {
        "label": "Focus",
        "value": "Tropical planting, privacy, sea views"
      }
    ],
    "home": true,
    "featured": false,
    "published": true
  },
  {
    "slug": "interior-studio-front",
    "index": "10",
    "name": "Interior Studio Front",
    "category": "Architecture",
    "location": "Tanzania",
    "year": "2025",
    "type": "Commercial · Facade",
    "hero": "/projects/studio-night.jpg",
    "cover": "/projects/studio-day.jpg",
    "statement": "A storefront that introduces the brand from the street.",
    "intro": "Front elevation for an interior design studio in Tanzania — a sculpted entrance wall, layered lighting and planting that give the brand a clear, welcoming presence by day and by night.",
    "gallery": [
      "/projects/studio-day.jpg",
      "/projects/studio-render.jpg",
      "/projects/studio-night.jpg",
      "/projects/gate-45.jpg"
    ],
    "details": [
      {
        "label": "Scope",
        "value": "Front elevation, signage, lighting"
      },
      {
        "label": "Deliverables",
        "value": "Renders and after shots"
      },
      {
        "label": "Focus",
        "value": "Brand identity, night presence"
      }
    ],
    "home": false,
    "featured": false,
    "published": true
  },
  {
    "slug": "kids-park",
    "index": "11",
    "name": "Kids Park",
    "category": "Landscape",
    "location": "Raigad, Maharashtra",
    "year": "2025",
    "type": "Township · Public park",
    "hero": "/projects/kids-aerial.jpg",
    "cover": "/projects/kids-park.jpg",
    "statement": "Play, shade and green at the heart of a township.",
    "intro": "A township park in Raigad planned around children's play — colourful play zones, shaded seating and planted edges arranged so families can move easily through the whole park.",
    "gallery": [
      "/projects/kids-park.jpg",
      "/projects/kids-aerial.jpg",
      "/projects/pavilion.jpg",
      "/projects/towers.jpg"
    ],
    "details": [
      {
        "label": "Scope",
        "value": "Park planning and construction drawings"
      },
      {
        "label": "Program",
        "value": "Play areas, seating, planting, walkways"
      },
      {
        "label": "Focus",
        "value": "Safety, shade, durable materials"
      }
    ],
    "home": false,
    "featured": false,
    "published": true
  },
  {
    "slug": "mr-jay-verma-home",
    "index": "12",
    "name": "Mr. Jay Verma Home",
    "category": "Interior",
    "location": "India",
    "year": "2025",
    "type": "Residential · Home interior",
    "hero": "/projects/verma-1.jpg",
    "cover": "/projects/verma-2.jpg",
    "statement": "Soft light, quiet textures, rooms made for rest.",
    "intro": "A residential interior of calm bedrooms and lounges — layered neutrals, screen partitions and warm accent lighting creating spaces that feel restful and personal.",
    "gallery": [
      "/projects/verma-2.jpg",
      "/projects/verma-3.jpg",
      "/projects/verma-4.jpg",
      "/projects/verma-1.jpg"
    ],
    "details": [
      {
        "label": "Scope",
        "value": "Home interior"
      },
      {
        "label": "Details",
        "value": "Screens, custom furniture, lighting"
      },
      {
        "label": "Mood",
        "value": "Calm, layered, restful"
      }
    ],
    "home": false,
    "featured": false,
    "published": true
  },
  {
    "slug": "dharmendra-residence",
    "index": "13",
    "name": "Dharmendra Residence",
    "category": "Architecture",
    "location": "Rahul Vihar",
    "year": "2025",
    "type": "Residential · Facade renovation",
    "hero": "/projects/dharmendra-residence/render-front.jpg",
    "cover": "/projects/dharmendra-residence/built-street.jpg",
    "statement": "An existing house given a bold new front.",
    "intro": "A renovation of an existing two-storey home's front. The new elevation was designed in 3D — a deep red framed band across the balcony, slim columns and a fresh entrance — and built over the old structure.",
    "gallery": [
      "/projects/dharmendra-residence/built-front.jpg",
      "/projects/dharmendra-residence/render-corner.jpg",
      "/projects/dharmendra-residence/built-night.jpg",
      "/projects/dharmendra-residence/built-entrance.jpg",
      "/projects/dharmendra-residence/before.jpg"
    ],
    "details": [
      {
        "label": "Scope",
        "value": "Facade renovation, 3D views, site supervision"
      },
      {
        "label": "Focus",
        "value": "New elevation over an existing house"
      },
      {
        "label": "Stage",
        "value": "Built"
      }
    ],
    "home": false,
    "featured": false,
    "published": true
  },
  {
    "slug": "rohit-jain-residence",
    "index": "14",
    "name": "Rohit Jain Residence",
    "category": "Architecture",
    "location": "Sector 4, Shastripuram",
    "year": "2026",
    "type": "Residential · Elevation",
    "hero": "/projects/rohit-jain-residence/render-night.jpg",
    "cover": "/projects/rohit-jain-residence/render-front.jpg",
    "statement": "New looks for a narrow front, drawn over the house as it stands.",
    "intro": "Elevation options for a narrow two-storey home: day and night 3D views exploring timber cladding, jaali screens and a glazed balcony on the existing structure.",
    "gallery": [
      "/projects/rohit-jain-residence/render-day.jpg",
      "/projects/rohit-jain-residence/render-night-2.jpg",
      "/projects/rohit-jain-residence/render-front.jpg",
      "/projects/rohit-jain-residence/before.jpg"
    ],
    "details": [
      {
        "label": "Scope",
        "value": "Elevation design, 3D views"
      },
      {
        "label": "Focus",
        "value": "Timber cladding, jaali screens, night lighting"
      },
      {
        "label": "Stage",
        "value": "Design"
      }
    ],
    "home": false,
    "featured": false,
    "published": true
  },
  {
    "slug": "dr-bajaj-apartment",
    "index": "15",
    "name": "Dr. Bajaj Apartment",
    "category": "Interior",
    "location": "Ganpati World",
    "year": "2026",
    "type": "Residential · Bedroom interiors",
    "hero": "/projects/dr-bajaj-apartment/window-seat.jpg",
    "cover": "/projects/dr-bajaj-apartment/window-seat.jpg",
    "statement": "Quiet bedrooms, and a window seat in warm light.",
    "intro": "Bedroom interiors for an apartment: a timber-framed window seat with warm wall lights, full-height wardrobes and a storage bed.",
    "gallery": [
      "/projects/dr-bajaj-apartment/bedroom.jpg",
      "/projects/dr-bajaj-apartment/progress.jpg"
    ],
    "details": [
      {
        "label": "Scope",
        "value": "Bedroom interiors, carpentry"
      },
      {
        "label": "Details",
        "value": "Window seat, wardrobes, storage bed"
      },
      {
        "label": "Stage",
        "value": "Completed"
      }
    ],
    "home": false,
    "featured": false,
    "published": true
  }
];

export const transformations: Transformation[] = [
  {
    "title": "From an old shell to a new front",
    "project": "dharvendra-residence",
    "before": "/projects/dharvendra-residence/before.jpg",
    "after": "/projects/dharvendra-residence/built-front.jpg",
    "beforeLabel": "Before",
    "afterLabel": "After",
    "note": "The same plot and the same gate line — a new elevation of white frames and timber over the old structure."
  },
  {
    "title": "The 3D view, then the house",
    "project": "dharvendra-residence",
    "before": "/projects/dharvendra-residence/render-front.jpg",
    "after": "/projects/dharvendra-residence/built-front.jpg",
    "beforeLabel": "Design",
    "afterLabel": "Built",
    "note": "The rounded white frame, the timber panels and the slatted gate of the 3D view, carried through on site."
  },
  {
    "title": "A bare room becomes the master suite",
    "project": "narendra-residence",
    "before": "/projects/narendra-residence/before.jpg",
    "after": "/projects/narendra-residence/built-bedroom.jpg",
    "beforeLabel": "Before",
    "afterLabel": "After",
    "note": "Raw walls and a ceiling frame, turned into panelled walls, a sculpted ceiling and a timber bed wall."
  },
  {
    "title": "The partition, drawn and then built",
    "project": "narendra-residence",
    "before": "/projects/narendra-residence/render-partition.jpg",
    "after": "/projects/narendra-residence/built-partition.jpg",
    "beforeLabel": "Design",
    "afterLabel": "Built",
    "note": "The curved timber wall that holds the TV and divides the suite — from the 3D view to the finished carpentry."
  },
  {
    "title": "The bedroom wall, finished",
    "project": "mrs-raagini-apartment",
    "before": "/projects/mrs-raagini-apartment/bedroom-before.jpg",
    "after": "/projects/mrs-raagini-apartment/bedroom.jpg",
    "beforeLabel": "During",
    "afterLabel": "After",
    "note": "The headboard wall mid-way through the work, and the same wall finished with its lit panel, wall lights and wardrobes."
  },
  {
    "title": "A bare bed frame to a finished room",
    "project": "dr-bajaj-apartment",
    "before": "/projects/dr-bajaj-apartment/progress.jpg",
    "after": "/projects/dr-bajaj-apartment/bedroom.jpg",
    "beforeLabel": "During",
    "afterLabel": "After",
    "note": "The storage bed and wardrobes in plywood on site, and the room once the shutters, laminates and lights went in."
  },
  {
    "title": "A builder's kitchen, rebuilt",
    "project": "kirti-apartment",
    "before": "/projects/kirti-apartment/kitchen-before.jpg",
    "after": "/projects/kirti-apartment/kitchen.jpg",
    "beforeLabel": "Before",
    "afterLabel": "After",
    "note": "Handleless shutters, lit upper cabinets and a cove-lit ceiling in place of the plain counter the flat came with."
  },
  {
    "title": "A tired facade, renewed",
    "project": "dharmendra-residence",
    "before": "/projects/dharmendra-residence/before.jpg",
    "after": "/projects/dharmendra-residence/built-street.jpg",
    "beforeLabel": "Before",
    "afterLabel": "After",
    "note": "A deep red framed band, slim columns and a new entrance give the existing house a confident face to the street."
  },
  {
    "title": "The render, then the real thing",
    "project": "thakur-elevation",
    "before": "/projects/thakur-elevation/render.jpg",
    "after": "/projects/thakur-elevation/built-night.jpg",
    "beforeLabel": "Design",
    "afterLabel": "Built",
    "note": "The carved screen and rounded balconies of the 3D view, built and lit on a busy corner."
  },
  {
    "title": "The house today, and what it will be",
    "project": "rohit-jain-residence",
    "before": "/projects/rohit-jain-residence/before.jpg",
    "after": "/projects/rohit-jain-residence/render-front.jpg",
    "beforeLabel": "Today",
    "afterLabel": "Design",
    "note": "A narrow two-storey front, redrawn with timber cladding, a jaali screen and a glazed balcony."
  }
];

export const projectsPage = {
  "hero": {
    "eyebrow": "Work",
    "eyebrowCount": "projects",
    "titleBefore": "Spaces",
    "titleAfter": "we’ve",
    "titleItalic": "shaped.",
    "intro": "Homes, restaurants, resorts and public parks — designed in Agra, built across India, the US and Africa."
  },
  "featured": {
    "label": "Featured project",
    "button": "View project"
  },
  "index": {
    "title": "The index",
    "note": "Every project — by discipline, as a grid or a list",
    "filterAll": "All",
    "filterArchitecture": "Architecture",
    "filterInterior": "Interior",
    "filterLandscape": "Landscape",
    "showing": "Showing",
    "of": "of",
    "grid": "Grid",
    "list": "List",
    "cardCategory": "Category",
    "cardLocation": "Location",
    "cardYear": "Year",
    "cardButton": "View project"
  },
  "beforeAfter": {
    "eyebrow": "Then — now",
    "title": "Before",
    "titleItalic": "& after.",
    "intro": "The same spot, photographed before and after. Drag the line to compare.",
    "drag": "Drag"
  },
  "detail": {
    "metaLocation": "Location",
    "metaYear": "Year",
    "metaCategory": "Category",
    "metaType": "Type",
    "ideaLabel": "The idea",
    "galleryNote": "Every decision is tested against climate, budget and how the space will actually be used.",
    "detailsTitle": "The details",
    "walkLabel": "Gallery",
    "walkTitle": "Through the project.",
    "viewLabel": "Photo",
    "nextLabel": "Next project",
    "nextCursor": "Next"
  }
} as const;

export const projectCategories = ["Architecture", "Interior", "Landscape"] as const;

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const getNextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};

export const countByCategory = (c: string) =>
  c === "All" ? projects.length : projects.filter((p) => p.category === c).length;

export const transformationsFor = (slug: string) =>
  transformations.filter((t) => t.project === slug);

/** The seven panels of the homepage's horizontal gallery, with their widths. */
export const featuredHome: { slug: string; width: string }[] = [
  { slug: "dharvendra-residence", width: "w-[46vw]" },
  { slug: "narendra-residence", width: "w-[30vw]" },
  { slug: "thakur-elevation", width: "w-[46vw]" },
  { slug: "kirti-apartment", width: "w-[30vw]" },
  { slug: "veer-restaurant", width: "w-[46vw]" },
  { slug: "mrs-raagini-apartment", width: "w-[30vw]" },
  { slug: "johari-beach", width: "w-[46vw]" },
];
