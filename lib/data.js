// ============================================================================
//  EDIT YOUR PORTFOLIO CONTENT HERE
//  This is the only file you need to change. Replace the placeholder text,
//  links, and lists below with your real information. Save and the site
//  updates automatically.
// ============================================================================

export const profile = {
  name: "Ahsan Raza",
  // A short role / title shown under your name and in the browser tab.
  role: "Full-Stack Developer",
  // The rotating words in the hero headline. Add or remove freely.
  taglines: ["Full-Stack Developer", "Next.js Engineer", "UI Craftsman", "Problem Solver"],
  // 1-2 sentence elevator pitch shown in the hero.
  summary:
    "I build fast, polished web applications end to end — from pixel-perfect interfaces to reliable APIs and databases. I care about clean code, great UX, and shipping things that work.",
  location: "Lahore, Pakistan",
  email: "you@example.com",
  // Set to a real file in /public (e.g. "/resume.pdf") to enable the Resume button.
  resumeUrl: "",
  // Your avatar initials shown in the hero orb if you don't add a photo.
  initials: "AR",
  // Optional: put a photo at /public/avatar.jpg and set this to "/avatar.jpg".
  photoUrl: "",
};

export const socials = [
  { label: "GitHub", url: "https://github.com/yourusername", icon: "github" },
  { label: "LinkedIn", url: "https://linkedin.com/in/yourusername", icon: "linkedin" },
  { label: "Twitter", url: "https://twitter.com/yourusername", icon: "twitter" },
  { label: "Email", url: "mailto:you@example.com", icon: "mail" },
];

export const stats = [
  { value: "3+", label: "Years Experience" },
  { value: "20+", label: "Projects Shipped" },
  { value: "15+", label: "Happy Clients" },
  { value: "∞", label: "Cups of Coffee" },
];

export const about = {
  // A few paragraphs about you. Each string is one paragraph.
  paragraphs: [
    "Hi! I'm a full-stack developer who loves turning ideas into real, usable products. My sweet spot is the modern web — React, Next.js, and TypeScript on the front, Node and databases on the back.",
    "I started out tinkering with HTML pages and never stopped. Today I build complete applications: authentication, payments, dashboards, and the thousand small details that make software feel good to use.",
    "When I'm not coding, you'll find me exploring new tools, contributing to side projects, or learning something completely new.",
  ],
  highlights: [
    "End-to-end product development",
    "Clean, maintainable architecture",
    "Pixel-perfect, responsive UI",
    "Performance & accessibility focused",
  ],
};

// Grouped skills. Add/remove groups and items freely.
export const skillGroups = [
  {
    title: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Redux", "Framer Motion"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express", "REST APIs", "Prisma", "PostgreSQL", "MongoDB"],
  },
  {
    title: "Tools & DevOps",
    items: ["Git", "Docker", "Vercel", "Figma", "Jest", "CI/CD"],
  },
  {
    title: "Languages",
    items: ["JavaScript", "TypeScript", "Java", "SQL", "Python"],
  },
];

// Your projects. The first one with `featured: true` gets a larger card.
export const projects = [
  {
    title: "ReVibe Marketplace",
    description:
      "A full-stack second-hand marketplace with authentication, product catalog, cart, checkout, and an admin inspection workflow. Built as a single Next.js app with Prisma and PostgreSQL.",
    tags: ["Next.js", "Prisma", "PostgreSQL", "Tailwind"],
    image: "gradient-1",
    liveUrl: "#",
    codeUrl: "#",
    featured: true,
  },
  {
    title: "TaskFlow",
    description:
      "A sleek kanban-style task manager with drag-and-drop, real-time updates, and team collaboration.",
    tags: ["React", "Node.js", "WebSocket"],
    image: "gradient-2",
    liveUrl: "#",
    codeUrl: "#",
  },
  {
    title: "DevWeather",
    description:
      "A minimalist weather dashboard with beautiful data visualizations and location search.",
    tags: ["Next.js", "Charts", "API"],
    image: "gradient-3",
    liveUrl: "#",
    codeUrl: "#",
  },
  {
    title: "SnapNotes",
    description:
      "A markdown note-taking app with instant search, tags, and offline support (PWA).",
    tags: ["React", "IndexedDB", "PWA"],
    image: "gradient-4",
    liveUrl: "#",
    codeUrl: "#",
  },
  {
    title: "ShopKit UI",
    description:
      "An open-source React component library for e-commerce storefronts. Themeable and accessible.",
    tags: ["React", "Storybook", "a11y"],
    image: "gradient-5",
    liveUrl: "#",
    codeUrl: "#",
  },
];

// Work experience / timeline. Most recent first.
export const experience = [
  {
    role: "Full-Stack Developer",
    company: "Freelance / Self-Employed",
    period: "2023 — Present",
    description:
      "Design and build complete web applications for clients across e-commerce, SaaS, and content. Own projects end to end from discovery to deployment.",
  },
  {
    role: "Frontend Developer",
    company: "Tech Company",
    period: "2022 — 2023",
    description:
      "Built and maintained customer-facing React applications. Improved page performance by 40% and shipped a new design system adopted across teams.",
  },
  {
    role: "Junior Developer",
    company: "Startup",
    period: "2021 — 2022",
    description:
      "Started my professional journey building features, fixing bugs, and learning the craft of production software.",
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];
