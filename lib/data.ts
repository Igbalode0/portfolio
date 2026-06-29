export const SITE = {
  name: "Emmanuel Terlumun Gesa",
  shortName: "Emmanuel Gesa",
  initials: "EG",
  location: "Nigeria",
  availability: "Available Worldwide",
  roles: ["Digital Product Builder", "Web Developer", "Product Designer"],
  tagline:
    "I design and build modern websites, dashboards, and digital products that solve real business problems.",
  email: "emmanuelgesa04@gmail.com",
  phone: "07062868259",
  socials: {
    linkedin: "https://www.linkedin.com/",
    github: "https://github.com/Igbalode0/portfolio/",
  },
} as const;

export type NavItem = { id: string; index: string; label: string };

export const NAV: NavItem[] = [
  { id: "about", index: "02", label: "About" },
  { id: "work", index: "03", label: "Work" },
  { id: "services", index: "04", label: "Services" },
  { id: "stack", index: "05", label: "Stack" },
  { id: "contact", index: "06", label: "Contact" },
];

export type TimelineItem = {
  year: string;
  title: string;
  detail: string;
};

export const TIMELINE: TimelineItem[] = [
  {
    year: "Now",
    title: "Digital Product Builder",
    detail:
      "Designing and shipping end-to-end web products — from brand and UI to deployed, responsive front-ends.",
  },
  {
    year: "2024",
    title: "Product & UI/UX Design",
    detail:
      "Moved deeper into interface systems, design tokens, and turning business goals into usable flows.",
  },
  {
    year: "2023",
    title: "Web Development",
    detail:
      "Built production websites and dashboards with HTML, CSS, JavaScript and modern no-code tooling.",
  },
  {
    year: "Origin",
    title: "Self-taught, problem-first",
    detail:
      "Started by solving real problems for real businesses — that obsession still drives every build.",
  },
];

export type Project = {
  index: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  features: string[];
  tags: string[];
};

export const PROJECTS: Project[] = [
  {
    index: "01",
    title: "Wilmer Construction Materials Store",
    category: "E-Commerce Website",
    year: "2025",
    summary:
      "A clean, conversion-focused storefront for a construction-materials retailer — built so customers can browse and buy without friction on any device.",
    features: ["Product catalog", "Responsive design", "Modern UI"],
    tags: ["E-Commerce", "Storefront", "Responsive"],
  },
  {
    index: "02",
    title: "Banking Dashboard",
    category: "FinTech Dashboard",
    year: "2025",
    summary:
      "A secure, data-dense banking interface that turns transactions and balances into a calm, readable dashboard — clarity over clutter.",
    features: [
      "Authentication",
      "Transaction history",
      "Beneficiary management",
      "Dashboard analytics",
    ],
    tags: ["FinTech", "Dashboard", "Data Viz"],
  },
  {
    index: "03",
    title: "Beauty Salon Website",
    category: "Service Business Website",
    year: "2024",
    summary:
      "An elegant, mobile-first site for a salon — designed to showcase services and convert visits into booked appointments.",
    features: ["Appointment booking", "Service showcase", "Mobile-first experience"],
    tags: ["Service", "Booking", "Mobile-first"],
  },
];

export type Service = {
  index: string;
  title: string;
  description: string;
};

export const SERVICES: Service[] = [
  {
    index: "01",
    title: "Web Development",
    description:
      "Fast, accessible, responsive websites and front-ends — engineered to perform and easy to maintain.",
  },
  {
    index: "02",
    title: "Product Design",
    description:
      "Translating business problems into coherent product flows, structure, and interface systems.",
  },
  {
    index: "03",
    title: "UI/UX Design",
    description:
      "Interfaces with clear hierarchy, intentional motion, and details that feel considered.",
  },
  {
    index: "04",
    title: "No-Code Development",
    description:
      "Shipping real products quickly with Bubble.io and Wix when speed-to-market matters most.",
  },
  {
    index: "05",
    title: "Prompt Engineering",
    description:
      "Designing AI workflows and prompts that extend what a small team can build and ship.",
  },
];

export type Tool = { name: string; kind: string };

export const TOOLS: Tool[] = [
  { name: "Visual Studio Code", kind: "Editor" },
  { name: "Claude", kind: "AI" },
  { name: "Kimi", kind: "AI" },
  { name: "Bubble.io", kind: "No-Code" },
  { name: "Wix", kind: "No-Code" },
  { name: "HTML", kind: "Markup" },
  { name: "CSS", kind: "Styling" },
  { name: "JavaScript", kind: "Language" },
  { name: "Git", kind: "Versioning" },
];
