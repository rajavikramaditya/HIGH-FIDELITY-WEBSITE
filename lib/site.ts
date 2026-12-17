export const site = {
  name: "Merakk Studios",
  wordmarkFull: "MERAKK / STUDIOS",
  wordmark: "MERAKK",
  tagline: "Architecture · Interior · Landscape",
  established: "Est. 2024 · Agra",
  email: "merakkstudios@gmail.com",
  phonePrimary: "+917906971492",
  phoneSecondary: "+918329263071",
  phoneDisplay: "+91 79069 71492",
  phoneSecondaryDisplay: "+91 83292 63071",
  whatsapp: "917906971492",
  whatsappMessage:
    "Hello Merakk Studios, I found you through your website and would like to talk about a project.",
  address: {
    line1: "Jagner Road, Nagla Nanda, Dhanoli, Agra,",
    line2: "Uttar Pradesh 282001",
    maps: "https://www.google.com/maps/search/?api=1&query=Jagner+Road+Nagla+Nanda+Dhanoli+Agra+282001",
  },
  socials: [
    { name: "Instagram", href: "https://www.instagram.com/studiomerakk/" },
    { name: "LinkedIn", href: "https://in.linkedin.com/company/merakkstudios" },
    { name: "Facebook", href: "https://www.facebook.com/profile.php?id=61581925136612" },
  ],
  hours: [
    { d: "Monday – Friday", t: "9:00 am – 5:00 pm" },
    { d: "Saturday", t: "10:00 am – 3:00 pm" },
    { d: "Sunday", t: "Closed" },
  ],
  credit: { label: "The Angaar Labs", href: "https://theangaarlabs.com/" },
  copyright: "© Merakk Studios 2026",
} as const;

export function whatsappHref(message: string = site.whatsappMessage) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const nav = [
  { name: "Home", href: "/", note: "The studio, the film and our work at a glance", photo: "/hero/poster-d.webp" },
  { name: "Services", href: "/services", note: "Architecture, interiors, landscape and more", photo: "" },
  { name: "Projects", href: "/projects", note: "{count} projects across India, the US and Africa", photo: "" },
  { name: "Studio", href: "/studio", note: "The people and the way we work", photo: "/projects/studio-day.jpg" },
  { name: "Contact", href: "/contact", note: "Start a project, or just ask a question", photo: "/projects/gate-45.jpg" },
] as const;

export const tickerItems = [
  "Now taking projects for 2027",
  "First consultation is free — call or WhatsApp us",
  "Architecture · Interior · Landscape, under one roof",
  "Designed in Agra, built across India, the US and Africa",
  "Site visits across India",
] as const;

export const loader = {
  sheet: "A-101 · Villa, axonometric",
  stages: [
    "Setting out",
    "Drawing the plan",
    "Plinth",
    "Ground floor",
    "Slab & cantilever",
    "Roof",
    "Glazing",
    "Complete",
  ],
  callouts: ["RCC PLINTH +0.60", "CANTILEVER 2.40 M", "TEAK LOUVERS"],
  width: "16.80 M",
  height: "7.80 M",
  stamp: "Approved",
  stampLine: "Merakk Studios · 2026",
  meta: [
    { k: "Project", v: "Merakk villa" },
    { k: "Drawing", v: "A-101" },
    { k: "Scale", v: "1 : 100" },
    { k: "Date", v: "2026" },
  ],
} as const;

export const faqs = [
  {
    q: "How are your design fees worked out?",
    a: "Fees depend on the size and scope of the project — design only, design with site supervision, or full turnkey. After the first meeting we share a clear, itemised proposal, so you know the cost before any work begins.",
  },
  {
    q: "How long does a home take, from first sketch to move-in?",
    a: "Concept, design and working drawings usually take two to three months. Construction depends on the size and scope of the house — we give you a schedule before work starts and report against it every week.",
  },
  {
    q: "Do you only design, or build as well?",
    a: "Both. You can hire us for design alone, or for design and build — we run the site, the contractors and the materials, so you deal with one studio, one budget and one timeline.",
  },
  {
    q: "Where do you work?",
    a: "Our studio is in Agra and we take on projects across India. We have also designed homes, restaurants and resorts for clients in the US, Africa and Europe, working with local teams on site.",
  },
  {
    q: "Is the first meeting or site visit free?",
    a: "The first conversation — on a call or at our studio — is free. If a site visit is needed, we confirm any travel cost with you before we come.",
  },
  {
    q: "Do you design with Vastu in mind?",
    a: "Yes, if it matters to you. We can plan the layout with Vastu principles from the very first sketch, balanced with light, ventilation and how you actually live.",
  },
  {
    q: "Who handles approvals and sanctions?",
    a: "We prepare the drawings and documents needed for the building plan sanction and coordinate the submission with you, so approvals don't hold up the start on site.",
  },
  {
    q: "Will I get updates while it's being built?",
    a: "Yes. You get weekly updates with photos, and one point of contact in our team you can call any time.",
  },
] as const;

export const testimonials = [
  {
    quote:
      "Their structured process and timely execution made the entire journey smooth and stress-free. Every commitment was honoured.",
    by: "Mr. Zul Kapadiya, Chicago",
    image: "/projects/final-villa-front.jpg",
  },
  {
    quote:
      "What impressed us most was their ownership mindset. They approached the project as if it were their own investment.",
    by: "Mr. Pradip",
    image: "/projects/raagini-2.jpg",
  },
  {
    quote:
      "Merakk understands how to balance aesthetics with practicality. The result is beautiful, but more importantly, it works.",
    by: "Gadiya Constructions",
    image: "/projects/johari-villa.jpg",
  },
] as const;

/** `by` carries "Name, Place"; the avatar initials are derived from the name. */
export const testimonialPeople = testimonials.map((t) => {
  const [name, place] = t.by.split(",").map((part) => part.trim());
  const initials = name
    .replace(/^(Mr|Mrs|Ms|Dr)\.?\s+/i, "")
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return { name, place, initials, image: t.image, words: t.quote.split(" ") };
});

export const processSteps = [
  {
    num: "01",
    title: "Site visit & brief",
    text: "We walk the plot with you, survey levels and boundaries, and write down how you want to live.",
    when: "Week 1",
    photo: "photo-1545186070-de624ed19875",
    alt: "A surveyor taking levels on site with a dumpy level",
  },
  {
    num: "02",
    title: "Concept & layout",
    text: "Sketches first — two or three options for zoning, massing and plans, refined together until one feels right.",
    when: "2–3 weeks",
    photo: "photo-1786477949845-09fe832640c4",
    alt: "A pencil concept sketch in a sketchbook with a ruler",
  },
  {
    num: "03",
    title: "Design development",
    text: "Elevations, 3D views and real samples of stone, timber and finishes, priced as we go.",
    when: "3–4 weeks",
    photo: "photo-1749212387838-c4c4e6e58348",
    alt: "A board of marble and stone material samples",
  },
  {
    num: "04",
    title: "Drawings & approvals",
    text: "Working drawings for every trade and the sanction submissions — so nobody on site has to guess.",
    when: "2–4 weeks",
    photo: "photo-1603901622056-0a5bee231395",
    alt: "Architectural drawings with drafting pens and a scale ruler",
  },
  {
    num: "05",
    title: "Construction",
    text: "Our team runs the site: contractors, materials, quality checks and weekly photo updates.",
    when: "As per scope",
    photo: "photo-1716037991590-c975184b37df",
    alt: "A site engineer in a hard hat checking a drawing on site",
  },
  {
    num: "06",
    title: "Handover",
    text: "Snags closed, documents handed over, and the keys are yours. We stay a call away.",
    when: "Move-in day",
    photo: "photo-1741156386380-0236c72eb6f9",
    alt: "House keys handed over at the door of a new home",
  },
] as const;

/** Unsplash photo IDs used by the studio ring, in reference order. */
export const storyPhotos = [
  "photo-1606857521015-7f9fcf423740",
  "photo-1624066969616-69b0b0301d4d",
  "photo-1560264280-88b68371db39",
  "photo-1598368195835-91e67f80c9d7",
  "photo-1653164488636-7407bec89281",
  "photo-1556761175-4b46a572b786",
  "photo-1581090690925-3898802525e2",
  "photo-1772340163600-ae81082b02df",
  "photo-1504384308090-c894fdcc538d",
  "photo-1649688066810-59a394fc0fef",
  "photo-1633355303026-28d096d08c42",
  "photo-1564069114553-7215e1ff1890",
  "photo-1681949103006-70066fb25dfe",
  "photo-1794209709298-802541a26ed2",
  "photo-1556761175-b413da4baf72",
  "photo-1649688066830-a0cf04d1bc41",
  "photo-1653164579768-ea97833b3b03",
  "photo-1559136555-9303baea8ebd",
] as const;

export const storyNumbers = [
  { n: "10+", l: ["Years of", "experience"] },
  { n: "150+", l: ["Projects", "delivered"] },
  { n: "100+", l: ["Clients", "served"] },
  { n: "24+", l: ["Countries", "reached"] },
] as const;

export const storyValues = [
  "Honesty",
  "Accountability",
  "Precision",
  "Climate",
  "Culture",
  "Materiality",
  "Buildability",
  "Longevity",
] as const;

export const enquireProperties = [
  "Independent house / villa",
  "Apartment / flat",
  "Plot — new build",
  "Office / shop",
  "Restaurant / hotel",
  "Farmhouse / other",
] as const;

export const enquireNeeds = [
  "Architecture",
  "Interior",
  "Landscape",
  "Consultation",
  "Other",
] as const;

/** Builds a sized Unsplash URL for a photo ID. */
export function unsplash(id: string, w = 900, q = 80) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;
}
