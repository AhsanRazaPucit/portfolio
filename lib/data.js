// ============================================================================
//  EDIT YOUR PORTFOLIO CONTENT HERE
//  This is the main file to change. Everything below is pulled from your CV.
//  Update any text, link, or list and the site refreshes automatically.
// ============================================================================

export const profile = {
  name: "Ahsan Raza",
  role: "Software Engineer",
  // Rotating words in the hero headline.
  taglines: [
    "Backend Engineer",
    "Java & Spring Boot",
    "Microservices Architect",
    "AI & Agentic Developer",
  ],
  // Elevator pitch shown in the hero.
  summary:
    "Software Engineer with 2.5+ years building and modernizing Java & Spring Boot backends in enterprise fintech. I design secure, scalable microservices — and I build with AI agents, MCP servers, and LLMs.",
  location: "Lahore, Pakistan",
  email: "ahsanrazapucit@gmail.com",
  phone: "+92 300 7706517",
  // Your CV is bundled in /public — this powers the "Download CV" button.
  resumeUrl: "/Ahsan_Raza_Resume.pdf",
  initials: "AR",
  // To use a real photo: save a .jpg to /public/avatar.jpg and set this to "/avatar.jpg".
  photoUrl: "",
};

export const socials = [
  { label: "GitHub", url: "https://github.com/AhsanRazaPucit", icon: "github" },
  { label: "LinkedIn", url: "https://linkedin.com/in/ahsan-raza-pucit", icon: "linkedin" },
  { label: "Email", url: "mailto:ahsanrazapucit@gmail.com", icon: "mail" },
];

export const stats = [
  { value: "2.5+", label: "Years Experience" },
  { value: "4+", label: "Projects Built" },
  { value: "25+", label: "Technologies" },
  { value: "1", label: "Legacy Migration Led" },
];

// Short list shown in the hero as "tech I reach for".
export const heroTech = ["Java", "Spring Boot", "PostgreSQL", "Redis", "Docker", "AWS S3", "Next.js"];

export const about = {
  paragraphs: [
    "I'm a Software Engineer at i2c, where I build and modernize Java & Spring Boot backend systems inside an enterprise financial-technology environment. My day-to-day is microservices, REST APIs, caching, and keeping production systems secure and reliable.",
    "I led the migration of a legacy Struts 1 application toward a decoupled architecture — a Spring Boot backend with a Next.js/React frontend — running old and new paths side by side through the transition. I care deeply about clean code, SOLID design, and test-driven development.",
    "Beyond traditional backend work, I build with AI: Claude & Claude Code, Model Context Protocol (MCP) servers, custom agents, and LLM integrations. I like being at the edge where solid engineering meets new tooling.",
  ],
  highlights: [
    "Microservice architecture & REST APIs",
    "Spring Security, JWT & secure design",
    "Redis caching & performance tuning",
    "AI agents, MCP servers & LLM integration",
  ],
};

// Grouped skills — straight from your CV.
export const skillGroups = [
  {
    title: "Backend & Java",
    items: [
      "Java",
      "Spring Boot",
      "Spring Framework",
      "Spring Security",
      "Spring Data JPA",
      "JPA / Hibernate",
      "REST APIs",
      "Microservices",
      "Struts",
    ],
  },
  {
    title: "Databases, Caching & Cloud",
    items: ["PostgreSQL", "SQL", "Informix", "MySQL", "MongoDB", "H2", "Redis", "AWS S3"],
  },
  {
    title: "Security, API & Testing",
    items: ["Spring Security", "JWT", "OpenAPI", "JUnit 5", "Testcontainers", "Burp Scanner"],
  },
  {
    title: "Build, CI & Version Control",
    items: ["Maven", "Ant", "Git", "GitHub", "TeamCity"],
  },
  {
    title: "Containers & Tools",
    items: ["Docker", "Docker Compose", "Podman", "Flyway", "Lombok", "MapStruct", "RedisInsight"],
  },
  {
    title: "AI & Agentic Development",
    items: [
      "Claude / Claude Code",
      "MCP Servers",
      "AI Agents",
      "Tool Building",
      "LLM Integration",
      "Prompt Engineering",
    ],
  },
];

// Projects. The one with `featured: true` gets the large hero card.
export const projects = [
  {
    title: "Digital Wallet Platform",
    subtitle: "Backend",
    description:
      "A Spring Boot backend for a digital wallet covering user & account management and transaction/payment workflows. JWT authentication and authorization secured with Spring Security 6, schema modeled with versioned Flyway migrations on PostgreSQL, and fully containerized with Docker Compose.",
    tags: ["Java 21", "Spring Boot 3", "Spring Security 6", "PostgreSQL", "Flyway", "Docker", "JWT"],
    accent: "violet",
    liveUrl: "",
    codeUrl: "https://github.com/AhsanRazaPucit",
    featured: true,
  },
  {
    title: "Revibe",
    subtitle: "Full-Stack Marketplace",
    description:
      "The backend for a Pakistan-focused youth marketplace — OpenAPI-documented REST APIs with JWT auth, Cloudinary media handling, and Resend email OTP. Covered by JUnit 5 + Testcontainers integration tests and shipped via Docker across Render, Vercel, and Supabase.",
    tags: ["Spring Boot 3", "PostgreSQL", "JUnit 5", "Testcontainers", "OpenAPI", "Next.js"],
    accent: "cyan",
    liveUrl: "",
    codeUrl: "https://github.com/AhsanRazaPucit/revibe",
  },
  {
    title: "RouteMate",
    subtitle: "Ride-Sharing App · Final Year Project",
    description:
      "A ride-sharing mobile application built with Flutter, backed by a Python/Flask REST API handling routing, matching, and user management.",
    tags: ["Flutter", "Dart", "Python", "Flask", "REST"],
    accent: "pink",
    liveUrl: "",
    codeUrl: "https://github.com/AhsanRazaPucit",
  },
  {
    title: "Gym Management System",
    subtitle: "Academic",
    description:
      "A gym management backend built with Python/Flask and MongoDB, implementing full CRUD operations for members, plans, and schedules.",
    tags: ["Python", "Flask", "MongoDB", "CRUD"],
    accent: "amber",
    liveUrl: "",
    codeUrl: "https://github.com/AhsanRazaPucit",
  },
];

// Work experience. Most recent first. `points` are the key bullets.
export const experience = [
  {
    role: "Software Engineer",
    company: "i2c",
    domain: "Financial Technology / Enterprise Software",
    period: "Jul 2024 — Present",
    note: "2 yrs 5 mos",
    points: [
      "Led migration of a legacy Struts 1 enterprise application toward a decoupled architecture — a Spring Boot backend with a Next.js/React frontend — running legacy and modernized paths side by side through the transition.",
      "Built and maintained RESTful backend services consumed by mobile apps, acting as an intermediary to i2c's internal S3-based storage infrastructure.",
      "Structured the modernized system as independently deployable services, each on its own release cycle, with Redis as a shared caching layer to cut database load.",
      "Diagnosed and resolved live production incidents across backend services and databases, including an Informix SQL String-to-Date conversion bug across subqueries and GROUP BY.",
      "Analyzed a Web Cache Deception vulnerability on a dynamic DWR endpoint using Burp Scanner, assessing cache-control and URL manipulation risks.",
      "Supported CI/build pipelines (TeamCity, Ant, Maven) within a multi-branch Git workflow, handling parent/child branch dependencies and pre-deployment validation.",
    ],
  },
];

// Education entries, most recent first.
export const education = [
  {
    degree: "BS Software Engineering",
    school: "Punjab University College of Information Technology (PUCIT)",
    location: "Lahore, Pakistan",
    period: "2020 — 2024",
    detail: "CGPA: 3.44 / 4.0",
  },
  {
    degree: "FSc (Intermediate)",
    school: "Punjab Group of Colleges",
    location: "Lahore, Pakistan",
    period: "2018 — 2020",
    detail: "Grade: A+",
  },
  {
    degree: "Matriculation",
    school: "",
    location: "Lahore, Pakistan",
    period: "2017 — 2018",
    detail: "Grade: A+",
  },
];

export const languages = ["English", "Urdu", "Punjabi"];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
