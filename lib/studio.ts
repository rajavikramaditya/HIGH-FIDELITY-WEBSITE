// Copy and media for /studio — taken verbatim from the reference content model.
export const studioPage = {
  "hero": {
    "place": "Merakk Studios — Agra, India",
    "disciplines": "Architecture · Interior · Landscape",
    "titleA": "The",
    "titleB": "studio",
    "photo1": "/projects/raagini-2.jpg",
    "photo2": "/projects/mani-2.jpg",
    "photo3": "/projects/hero-villa.jpg",
    "photo3Alt": "A Merakk villa at dusk",
    "photo4": "/projects/veer-1.jpg",
    "photo5": "/projects/mani-3.jpg",
    "line": "Built to endure.",
    "text": "Merakk Studios is a multidisciplinary design studio working across architecture, interior design and landscape architecture, in India and abroad. From the first sketch to the last site visit, design, quality, timelines and budgets stay under one roof."
  },
  "statement": {
    "eyebrow": "What we believe",
    "text": "Our practice extends beyond aesthetics — buildable design, material intelligence and long-term usability, grounded in real-world conditions.",
    "photo1": "/projects/gate-45.jpg",
    "photo2": "/projects/verma-2.jpg",
    "photo3": "/projects/pavilion.jpg",
    "photo4": "/projects/johari-villa.jpg",
    "photo5": "/projects/mani-1.jpg",
    "photo6": "/projects/raagini-1.jpg"
  },
  "disciplines": {
    "eyebrow": "What we do",
    "title": "One studio. Three disciplines.",
    "text": "Under one roof — so the building, the rooms inside it and the garden around it are designed as a single idea.",
    "linkLabel": "Explore",
    "d1Name": "Architecture",
    "d1Text": "Homes, restaurants and resorts — planned, drawn and detailed so they can actually be built, and built well.",
    "d1Image": "/projects/johari-villa.jpg",
    "d2Name": "Interior",
    "d2Text": "Rooms finished to the last joint: material, light, furniture and the way you will live in them every day.",
    "d2Image": "/projects/raagini-2.jpg",
    "d3Name": "Landscape",
    "d3Text": "Gardens, courts and public parks that make a building belong to its site, its climate and its people.",
    "d3Image": "/projects/mani-2.jpg"
  },
  "principles": {
    "eyebrow": "Why choose us",
    "title": "How we work with you.",
    "cardLabel": "Principle",
    "p1Title": "Uncompromised quality",
    "p1Text": "Every project is executed with rigorous attention to detail, materials and long-term performance standards.",
    "p1Image": "/projects/gate-45.jpg",
    "p2Title": "Timely delivery",
    "p2Text": "A streamlined process with clear timelines, so every project is delivered efficiently without compromising quality.",
    "p2Image": "/projects/verma-1.jpg",
    "p3Title": "Timeless design",
    "p3Text": "Buildings that stay relevant, appealing and functional across generations — beyond passing trends and fads.",
    "p3Image": "/projects/pavilion.jpg",
    "p4Title": "Ownership mindset",
    "p4Text": "Each project is approached with the same accountability, care and responsibility as if it were our own.",
    "p4Image": "/projects/mani-1.jpg"
  },
  "founders": {
    "eyebrow": "Meet our founders — Est. 2024",
    "titleA": "Three architects.",
    "titleB": "One practice.",
    "firstRole": "Founder",
    "otherRole": "Co-Founder",
    "signature": "Ar. · Merakk Studios",
    "stamp": "MERAKK · STUDIOS · EST. 2024 · "
  },
  "testimonials": {
    "title": "In their words"
  }
} as const;

export type Founder = { name: string; first: string; role: string; photo: string; pos: string };

export const founders: Founder[] = [
  {
    "name": "Ar. Karan Lodhi",
    "first": "Karan",
    "role": "Founder & Principal Architect",
    "photo": "/team/karan-lodhi.jpg",
    "pos": "50% 55%"
  },
  {
    "name": "Ar. Khushboo Rajput",
    "first": "Khushboo",
    "role": "Co-Founder & Design Director",
    "photo": "/team/khushboo-rajput.jpg",
    "pos": "58% 30%"
  },
  {
    "name": "Ar. Avantika Lodhi",
    "first": "Avantika",
    "role": "Co-Founder & Creative Lead",
    "photo": "/team/avantika-lodhi.jpg",
    "pos": "50% 35%"
  }
];
