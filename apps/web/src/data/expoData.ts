export interface NavColumn {
  heading: string;
  links: { label: string; href: string; description?: string }[];
}

export interface NavItem {
  id: string;
  label: string;
  columns: NavColumn[];
}

export const NAVIGATION_ITEMS: NavItem[] = [
  {
    id: "exhibit",
    label: "Exhibit",
    columns: [
      {
        heading: "Exhibition Opportunities",
        links: [
          {
            label: "Why Exhibit",
            href: "#audience",
            description: "Reach 42,000+ qualified procurement leaders",
          },
          {
            label: "2027 Floor Plan & Halls",
            href: "#categories",
            description: "Explore 68,000 m² across 6 interconnected halls",
          },
          {
            label: "Book a Stand",
            href: "#editions",
            description: "Reserve turnkey or custom island pavilions",
          },
        ],
      },
      {
        heading: "Exhibitor Resources",
        links: [
          {
            label: "Post-Show Impact Report",
            href: "#stats",
            description: "Verified buyer demographics & trade volume",
          },
          {
            label: "Modular Sustainable Booths",
            href: "#sustainability",
            description: "Zero-waste stand guidelines & credits",
          },
          {
            label: "Sponsorship Packages",
            href: "#tech-showcase",
            description: "High-visibility brand & digital placements",
          },
        ],
      },
    ],
  },
  {
    id: "visit",
    label: "Visit",
    columns: [
      {
        heading: "Plan Your Visit",
        links: [
          {
            label: "Why Attend",
            href: "#pillars",
            description: "6 strategic advantages for trade buyers",
          },
          {
            label: "Product Sectors",
            href: "#categories",
            description: "Browse 8 industrial & commercial categories",
          },
          {
            label: "Visitor Badge Registration",
            href: "#hero",
            description: "Fast-track accreditation for trade professionals",
          },
        ],
      },
      {
        heading: "Buyer Programs",
        links: [
          {
            label: "Hosted Buyer Matchmaking",
            href: "#side-events",
            description: "Pre-scheduled 1-on-1 sourcing meetings",
          },
          {
            label: "Technology Showcase",
            href: "#tech-showcase",
            description: "Live equipment & software demonstrations",
          },
          {
            label: "Upcoming Editions",
            href: "#editions",
            description: "Spring & Autumn 2027 calendar",
          },
        ],
      },
    ],
  },
  {
    id: "program",
    label: "Program & Events",
    columns: [
      {
        heading: "Concurrent Agenda",
        links: [
          {
            label: "Executive Trade Summit",
            href: "#side-events",
            description: "Keynotes on resilient global supply chains",
          },
          {
            label: "Applied Tech Workshops",
            href: "#side-events",
            description: "Hands-on engineering & automation labs",
          },
          {
            label: "Sustainability Forum",
            href: "#sustainability",
            description: "Circular manufacturing & green logistics",
          },
        ],
      },
    ],
  },
  {
    id: "venue",
    label: "Venue & Travel",
    columns: [
      {
        heading: "Logistics & Hospitality",
        links: [
          {
            label: "Metro International Expo Center",
            href: "#editions",
            description: "Direct rail link to international airport",
          },
          {
            label: "Partner Hotels & Shuttles",
            href: "#footer",
            description: "Negotiated delegate rates across the district",
          },
          {
            label: "Accessibility & Concierge",
            href: "#footer",
            description: "Multilingual on-site assistance desks",
          },
        ],
      },
    ],
  },
  {
    id: "media",
    label: "Media",
    columns: [
      {
        heading: "Press & Insights",
        links: [
          {
            label: "Press Accreditation",
            href: "#newsletter",
            description: "Media lounge access & interview booking",
          },
          {
            label: "Industry Updates",
            href: "#newsletter",
            description: "Monthly trade briefs & exhibitor spotlights",
          },
        ],
      },
    ],
  },
];

export interface EditionCard {
  id: string;
  season: string;
  badge: string;
  title: string;
  dates: string;
  venue: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  accentStyle: "gold" | "dark";
}

export const UPCOMING_EDITIONS: EditionCard[] = [
  {
    id: "spring-2027",
    season: "Spring Edition",
    badge: "Registration Open",
    title: "Global Trade Expo — Spring 2027",
    dates: "15–18 April 2027",
    venue: "Halls 1–4 · Metro International Expo Center",
    description:
      "Focused on agile sourcing, mid-year inventory procurement, and emerging regional manufacturing partnerships across 45+ product pavilions.",
    highlights: [
      "950+ Verified Suppliers",
      "Spring Sourcing Forum",
      "4-Day Buyer Concierge",
    ],
    ctaLabel: "Explore Spring Edition",
    accentStyle: "gold",
  },
  {
    id: "autumn-2027",
    season: "Flagship Edition",
    badge: "Stand Booking Active",
    title: "Global Trade Expo — Autumn 2027",
    dates: "14–17 October 2027",
    venue: "Halls 1–6 · Metro International Expo Center",
    description:
      "Our flagship annual gathering uniting global industrial leaders, enterprise tech pioneers, and national trade delegations under one roof.",
    highlights: [
      "1,450+ Global Exhibitors",
      "Executive Trade Summit",
      "68,000 m² Exhibition Floor",
    ],
    ctaLabel: "Explore Autumn Flagship",
    accentStyle: "dark",
  },
];

export interface StatMetric {
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
}

export const KEY_STATISTICS: StatMetric[] = [
  {
    value: 1450,
    suffix: "+",
    label: "Global Exhibitors",
    sublabel: "Manufacturers & solution providers",
  },
  {
    value: 42000,
    suffix: "+",
    label: "Trade Visitors",
    sublabel: "Verified procurement decision-makers",
  },
  {
    value: 115,
    suffix: "+",
    label: "Countries Represented",
    sublabel: "International pavilions & delegations",
  },
  {
    value: 68000,
    suffix: " m²",
    label: "Exhibition Space",
    sublabel: "Six interconnected modern halls",
  },
];

export interface PillarItem {
  number: string;
  title: string;
  description: string;
  iconName:
    | "Globe"
    | "Handshake"
    | "Cpu"
    | "ShieldCheck"
    | "TrendingUp"
    | "Layers";
}

export const WHY_ATTEND_PILLARS: PillarItem[] = [
  {
    number: "01",
    title: "Direct Global Sourcing",
    description:
      "Evaluate finished goods, raw components, and OEM capabilities face-to-face with vetted international manufacturers.",
    iconName: "Globe",
  },
  {
    number: "02",
    title: "Curated B2B Matchmaking",
    description:
      "Schedule targeted 1-on-1 commercial meetings before doors open using our AI-assisted buyer-supplier matching portal.",
    iconName: "Handshake",
  },
  {
    number: "03",
    title: "Live Technology Demos",
    description:
      "Inspect next-generation industrial automation, quality inspection rigs, and enterprise supply software running in real time.",
    iconName: "Cpu",
  },
  {
    number: "04",
    title: "Verified Trade Compliance",
    description:
      "Navigate cross-border tariffs, customs standards, and ESG certifications with dedicated regulatory advisory clinics.",
    iconName: "ShieldCheck",
  },
  {
    number: "05",
    title: "Market Intelligence Briefings",
    description:
      "Gain actionable 2027–2028 commodity forecasts and regional demand insights directly from chief economists and analysts.",
    iconName: "TrendingUp",
  },
  {
    number: "06",
    title: "End-to-End Supply Integration",
    description:
      "Connect every link in your operational chain—from upstream materials and tooling to cold-chain freight and packaging.",
    iconName: "Layers",
  },
];

export interface ProductCategory {
  id: string;
  name: string;
  hall: string;
  exhibitorsCount: number;
  summary: string;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: "automation",
    name: "Industrial Automation",
    hall: "Hall 1",
    exhibitorsCount: 240,
    summary: "Robotics, PLC controls, vision sensors, and cobot assembly cells.",
  },
  {
    id: "precision",
    name: "Precision Components",
    hall: "Hall 2",
    exhibitorsCount: 310,
    summary: "CNC machined parts, micro-fasteners, bearings, and custom alloys.",
  },
  {
    id: "logistics",
    name: "Supply Chain & Logistics",
    hall: "Hall 3",
    exhibitorsCount: 185,
    summary: "Autonomous warehousing, freight forwarding, and fleet telemetry.",
  },
  {
    id: "smart-mfg",
    name: "Smart Manufacturing",
    hall: "Hall 1",
    exhibitorsCount: 195,
    summary: "Additive 3D production, digital twins, and predictive maintenance.",
  },
  {
    id: "packaging",
    name: "Materials & Packaging",
    hall: "Hall 4",
    exhibitorsCount: 170,
    summary: "Recyclable polymers, protective crating, and high-speed labeling.",
  },
  {
    id: "software",
    name: "Enterprise Software",
    hall: "Hall 5",
    exhibitorsCount: 120,
    summary: "ERP suites, procurement orchestration, and customs automation.",
  },
  {
    id: "energy",
    name: "Clean Energy Systems",
    hall: "Hall 6",
    exhibitorsCount: 135,
    summary: "Industrial microgrids, battery storage, and heat recovery units.",
  },
  {
    id: "metrology",
    name: "Quality & Testing",
    hall: "Hall 2",
    exhibitorsCount: 95,
    summary: "Non-destructive testing, laser metrology, and ISO calibration labs.",
  },
];

export interface TechShowcaseCard {
  id: string;
  category: string;
  title: string;
  hallTag: string;
  description: string;
  specs: string[];
  gradientClass: string;
}

export const TECH_SHOWCASE_CARDS: TechShowcaseCard[] = [
  {
    id: "autonomous-cell",
    category: "Automation",
    title: "Modular Robotic Assembly Cell",
    hallTag: "Hall 1 · Booth A14",
    description:
      "Live multi-axis collaborative assembly line demonstrating sub-millimeter repeatability and zero-downtime tool changes.",
    specs: ["±0.02 mm precision", "18-sec cycle changeover", "OPC-UA native"],
    gradientClass:
      "from-grad-showcase-1-start via-grad-showcase-1-via to-brand-gold/40",
  },
  {
    id: "digital-twin",
    category: "Smart Factory",
    title: "Real-Time Supply Digital Twin",
    hallTag: "Hall 5 · Booth C08",
    description:
      "Interactive spatial simulation linking live floor sensors with global port transit feeds to predict bottlenecks days ahead.",
    specs: ["Live telemetry sync", "Scenario stress-testing", "API-first ERP"],
    gradientClass:
      "from-grad-showcase-2-start via-grad-showcase-2-via to-grad-showcase-2-end/50",
  },
  {
    id: "laser-inspection",
    category: "Metrology",
    title: "Inline Optical Defect Scanner",
    hallTag: "Hall 2 · Booth B22",
    description:
      "High-throughput machine vision rig inspecting 1,200 precision components per minute with automated reject sorting.",
    specs: ["1,200 parts/min", "4K multi-angle optics", "Zero contact"],
    gradientClass:
      "from-grad-showcase-3-start via-grad-showcase-3-via to-brand-gold/50",
  },
  {
    id: "green-microgrid",
    category: "Clean Energy",
    title: "Factory Microgrid & Storage Node",
    hallTag: "Hall 6 · Booth F04",
    description:
      "Scalable industrial battery architecture engineered for peak-shaving and uninterrupted automated manufacturing lines.",
    specs: ["2.4 MWh modular rack", "96% round-trip eff.", "UL/IEC certified"],
    gradientClass:
      "from-grad-showcase-4-start via-grad-showcase-4-via to-grad-showcase-4-end/50",
  },
];

export interface SideEventItem {
  id: string;
  tag: string;
  title: string;
  schedule: string;
  location: string;
  description: string;
  highlights: string[];
}

export const SIDE_EVENTS: SideEventItem[] = [
  {
    id: "summit",
    tag: "Conference",
    title: "Executive Trade & Supply Summit",
    schedule: "Day 1–2 · 10:00 – 16:30",
    location: "Main Auditorium, Level 2",
    description:
      "Thirty-plus C-suite panels examining nearshoring economics, resilient supplier diversification, and cross-border trade finance.",
    highlights: [
      "45 International Speakers",
      "Simultaneous Translation",
      "Executive Networking Lunch",
    ],
  },
  {
    id: "workshops",
    tag: "Hands-On Labs",
    title: "Applied Innovation Workshops",
    schedule: "Day 1–4 · Hourly Sessions",
    location: "Tech Arena, Hall 5",
    description:
      "Practical 45-minute engineering clinics covering AI quality control, automated customs compliance, and smart warehouse retrofits.",
    highlights: [
      "Live Equipment Walkthroughs",
      "CPD Accreditation Credits",
      "Open Q&A with Engineers",
    ],
  },
  {
    id: "matchmaking",
    tag: "VIP Sourcing",
    title: "Hosted Buyer Matchmaking Lounge",
    schedule: "Daily · 09:30 – 18:00",
    location: "Executive Lounge, Hall 3",
    description:
      "Private concierge-assisted table meetings pairing qualified volume buyers with pre-vetted export-ready manufacturers.",
    highlights: [
      "Pre-Booked 30-Min Slots",
      "Dedicated Trade Advisors",
      "Private Meeting Suites",
    ],
  },
];

export interface SustainabilityPillar {
  title: string;
  metric: string;
  description: string;
  iconName: "Recycle" | "Leaf" | "Smartphone";
}

export const SUSTAINABILITY_PILLARS: SustainabilityPillar[] = [
  {
    title: "Modular Zero-Waste Stands",
    metric: "85% Reusable Structures",
    description:
      "Our Better-Build standard replaces single-use timber framing with anodized aluminum modular systems and FSC-certified panels.",
    iconName: "Recycle",
  },
  {
    title: "Carbon-Neutral Logistics",
    metric: "100% Renewable Hall Power",
    description:
      "Consolidated freight marshaling, electric shuttle fleets, and verified renewable energy certificates across all six exhibition halls.",
    iconName: "Leaf",
  },
  {
    title: "Paperless Digital Operations",
    metric: "1.2M+ Brochures Saved",
    description:
      "Smart QR badge lead-capture, digital floor maps, and cloud exhibitor catalogs eliminate printed collateral waste.",
    iconName: "Smartphone",
  },
];
