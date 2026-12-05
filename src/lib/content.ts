/**
 * Site content for AUVRION TECHNOLOGIES.
 *
 * Accuracy policy: only verified company information belongs here.
 * Do not add phone numbers, office addresses, branches, certifications,
 * partnerships, testimonials, client logos, team members or metrics unless
 * they are real and verified.
 */

export const company = {
  name: "Auvrion Technologies",
  legalName: "AUVRION TECHNOLOGIES",
  shortName: "Auvrion",
  tagline: "Technology Beyond Limits",
  positioning: "Software Development & Digital Technology Solutions",
  description:
    "AUVRION TECHNOLOGIES is a software development company building websites, web and mobile applications, custom software and automation for startups, businesses and organizations worldwide.",
  shortDescription:
    "Software development and digital technology solutions for startups, businesses and organizations worldwide.",
  email: "AuvrionTechnologies@gmail.com",
  location: "Pakistan",
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "/work", label: "Our Work" },
  { href: "/technologies", label: "Technologies" },
  { href: "/contact", label: "Contact" },
];

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export const approach = [
  {
    title: "Understand the business",
    copy: "Every engagement starts with your goals, users and constraints — not with a technology choice.",
  },
  {
    title: "Plan the right solution",
    copy: "We define scope, architecture and milestones so cost, timeline and trade-offs are clear before development begins.",
  },
  {
    title: "Design for the user",
    copy: "Interfaces are designed around real tasks, with responsive layouts and a consistent design system.",
  },
  {
    title: "Engineer for scale",
    copy: "Clean, typed, maintainable code on proven frameworks, structured so the product can grow after launch.",
  },
  {
    title: "Deliver and support",
    copy: "We test, deploy and stay available for maintenance, improvements and the next phase of the product.",
  },
];

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export type ServiceIcon =
  | "web"
  | "mobile"
  | "software"
  | "automation"
  | "design"
  | "commerce"
  | "api";

export type Service = {
  slug: string;
  number: string;
  title: string;
  icon: ServiceIcon;
  summary: string;
  offerings: string[];
  stack: string[];
};

export const services: Service[] = [
  {
    slug: "web-development",
    number: "01",
    title: "Web Development",
    icon: "web",
    summary:
      "Fast, secure and responsive websites and web applications — from corporate sites to complex, data-driven platforms.",
    offerings: [
      "Business websites",
      "Custom web applications",
      "React and Next.js development",
      "Enterprise web solutions",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Laravel"],
  },
  {
    slug: "mobile-development",
    number: "02",
    title: "Mobile Application Development",
    icon: "mobile",
    summary:
      "Mobile applications built around your business processes, connected to the systems and data you already use.",
    offerings: [
      "Modern mobile applications",
      "Business-focused mobile solutions",
      "Application integration",
    ],
    stack: [],
  },
  {
    slug: "custom-software",
    number: "03",
    title: "Custom Software Development",
    icon: "software",
    summary:
      "Software shaped to how your organization actually works, replacing spreadsheets and disconnected tools with one platform.",
    offerings: [
      "Tailored business software",
      "Custom platforms",
      "Workflow-based applications",
    ],
    stack: ["Laravel", "PHP", "Node.js", "MySQL"],
  },
  {
    slug: "ai-automation",
    number: "04",
    title: "AI & Business Automation",
    icon: "automation",
    summary:
      "Practical AI and automation that remove repetitive work and connect the tools your teams rely on every day.",
    offerings: [
      "AI-powered solutions",
      "Workflow automation",
      "Intelligent integrations",
    ],
    stack: ["Node.js", "REST APIs", "TypeScript"],
  },
  {
    slug: "ui-ux-design",
    number: "05",
    title: "UI/UX Design",
    icon: "design",
    summary:
      "Clear, usable interfaces and design systems that keep products consistent as they grow.",
    offerings: [
      "User experience strategy",
      "Interface design",
      "Responsive design systems",
    ],
    stack: ["Figma", "Tailwind CSS"],
  },
  {
    slug: "ecommerce",
    number: "06",
    title: "E-commerce Development",
    icon: "commerce",
    summary:
      "Online stores and commerce platforms built for conversion, easy management and integration with your operations.",
    offerings: [
      "Custom online stores",
      "E-commerce platforms",
      "Business integrations",
    ],
    stack: ["Next.js", "Laravel", "WordPress", "MySQL"],
  },
  {
    slug: "api-integration",
    number: "07",
    title: "API & System Integration",
    icon: "api",
    summary:
      "Reliable APIs and integrations that let your applications, services and data work together.",
    offerings: [
      "REST API development",
      "Third-party integrations",
      "Backend connectivity",
    ],
    stack: ["Node.js", "Laravel", "PHP", "REST APIs"],
  },
];

/* ------------------------------------------------------------------ */
/* Industries                                                          */
/* ------------------------------------------------------------------ */

export type IndustryIcon =
  | "manufacturing"
  | "energy"
  | "retail"
  | "education"
  | "healthcare"
  | "startups"
  | "services";

export type Industry = {
  slug: string;
  title: string;
  icon: IndustryIcon;
  copy: string;
  focus: string[];
  /** Slug of a delivered project in this sector, when one exists. */
  relatedProject?: string;
};

export const industries: Industry[] = [
  {
    slug: "manufacturing",
    title: "Manufacturing",
    icon: "manufacturing",
    copy: "Systems that bring visibility to production, inventory and operations, and websites that present industrial capability clearly.",
    focus: ["Operations dashboards", "Inventory & order tracking", "Corporate websites"],
  },
  {
    slug: "energy",
    title: "Energy & Power",
    icon: "energy",
    copy: "Digital platforms that explain complex technical products and turn interest into qualified project inquiries.",
    focus: ["Product configurators", "Technical product websites", "Inquiry workflows"],
    relatedProject: "ingenev",
  },
  {
    slug: "retail",
    title: "E-commerce & Retail",
    icon: "retail",
    copy: "Online stores, booking engines and customer accounts that make buying simple and keep operations in sync.",
    focus: ["Online stores", "Booking & reservations", "Payment & stock integrations"],
    relatedProject: "yeyo",
  },
  {
    slug: "education",
    title: "Education",
    icon: "education",
    copy: "Portals for learning and knowledge institutions — catalogues, e-services and bilingual content for wide audiences.",
    focus: ["E-service portals", "Bilingual content", "Learning platforms"],
    relatedProject: "kapl",
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    icon: "healthcare",
    copy: "Secure, role-based systems that help care providers manage staff, patients and daily operations.",
    focus: ["Care management systems", "Role-based access", "Scheduling & records"],
    relatedProject: "qhmc",
  },
  {
    slug: "startups",
    title: "Startups & Technology",
    icon: "startups",
    copy: "Focused MVPs and SaaS products that reach users quickly and are built to keep evolving.",
    focus: ["MVP development", "SaaS platforms", "Product iteration"],
  },
  {
    slug: "professional-services",
    title: "Professional Services",
    icon: "services",
    copy: "Brand-led corporate websites and online tools for consulting, training and advisory firms.",
    focus: ["Corporate websites", "Service portfolios", "Customer portals"],
    relatedProject: "mprog",
  },
];

/* ------------------------------------------------------------------ */
/* Projects — descriptions reflect only what each live site presents.  */
/* Stack tags were verified from each site's public response headers   */
/* and page source; leave `stack` empty when it cannot be verified.    */
/* ------------------------------------------------------------------ */

export type Project = {
  slug: string;
  name: string;
  sector: string;
  type: string;
  url: string;
  domain: string;
  image: string;
  imageAlt: string;
  description: string;
  scope: string[];
  stack: string[];
};

export const projects: Project[] = [
  {
    slug: "ingenev",
    name: "INGENEV",
    sector: "Energy & Power",
    type: "Corporate platform",
    url: "https://ingenevpower.com/",
    domain: "ingenevpower.com",
    image: "/projects/ingenev.webp",
    imageAlt: "INGENEV Power website homepage presenting modular power infrastructure",
    description:
      "Web platform for INGENEV, a provider of modular, behind-the-meter power for mission-critical facilities, with an interactive 3D product view, a solution configurator and a deployment inquiry flow.",
    scope: ["Interactive 3D view", "Solution configurator", "Inquiry flow"],
    stack: ["Next.js", "React", "Sanity CMS"],
  },
  {
    slug: "yeyo",
    name: "YEYO Rental",
    sector: "Mobility & Car Rental",
    type: "Booking platform",
    url: "https://rental.yeyocar.com/",
    domain: "rental.yeyocar.com",
    image: "/projects/yeyo.webp",
    imageAlt: "YEYO Rental booking platform homepage with pickup location and date search",
    description:
      "Online booking platform for a car rental service. Customers search by pickup location and dates, browse cars, vans and subscriptions, and manage their bookings in English or French.",
    scope: ["Booking engine", "Fleet & subscriptions", "English / French"],
    stack: ["PHP"],
  },
  {
    slug: "qhmc",
    name: "QHMC Pro",
    sector: "Healthcare",
    type: "Management system",
    url: "https://qhmcpro.com/",
    domain: "qhmcpro.com",
    image: "/projects/qhmc.webp",
    imageAlt: "QHMC Pro — Quality Homecare System sign-in screen",
    description:
      "Quality Homecare System, a secure web application for homecare agencies. Staff access the system through authenticated, role-based accounts.",
    scope: ["Web application", "Secure sign-in", "Homecare operations"],
    stack: ["Laravel", "PHP"],
  },
  {
    slug: "kapl",
    name: "KAPL",
    sector: "Education & Culture",
    type: "Institutional portal",
    url: "https://kapl.org.sa/en",
    domain: "kapl.org.sa",
    image: "/projects/kapl.webp",
    imageAlt: "King Abdulaziz Public Library website homepage",
    description:
      "Bilingual website for King Abdulaziz Public Library in Saudi Arabia, bringing together library services, e-services, catalogue and database search, and the library store.",
    scope: ["E-services", "Catalogue search", "English / Arabic"],
    stack: [],
  },
  {
    slug: "mprog",
    name: "MProG",
    sector: "Professional Services",
    type: "Corporate website",
    url: "https://mprog-website.vercel.app/",
    domain: "mprog-website.vercel.app",
    image: "/projects/mprog.webp",
    imageAlt: "Mobile Product Genius (MProG) website homepage",
    description:
      "Corporate website for Mobile Product Genius, an automotive training, consulting and events specialist, presenting its services and expertise in English and German.",
    scope: ["Brand website", "Service portfolio", "English / German"],
    stack: ["Next.js", "React"],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

/* ------------------------------------------------------------------ */
/* Technologies                                                        */
/* ------------------------------------------------------------------ */

export type TechGroup = {
  group: string;
  description: string;
  items: string[];
};

export const techStack: TechGroup[] = [
  {
    group: "Frontend",
    description: "Responsive, accessible interfaces for the web.",
    items: ["React.js", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    group: "Backend",
    description: "Application logic, services and APIs.",
    items: ["Node.js", "PHP", "Laravel", "REST APIs"],
  },
  {
    group: "Mobile App Development",
    description: "Cross-platform and native mobile applications.",
    items: ["React Native", "Flutter", "Android Development", "iOS Development"],
  },
  {
    group: "Database",
    description: "Structured, reliable data.",
    items: ["MySQL"],
  },
  {
    group: "CMS & Platforms",
    description: "Content your team can manage.",
    items: ["WordPress", "Sanity CMS"],
  },
  {
    group: "Development Tools",
    description: "Design, version control and collaboration.",
    items: ["Git", "GitHub", "Figma"],
  },
];

/* ------------------------------------------------------------------ */
/* Why Auvrion                                                         */
/* ------------------------------------------------------------------ */

export const strengths = [
  {
    title: "Business-focused development",
    copy: "Features are prioritized by the value they bring to your business, not by technical novelty.",
  },
  {
    title: "Modern technology architecture",
    copy: "Current, well-supported frameworks such as Next.js and Laravel, chosen to fit the project.",
  },
  {
    title: "Responsive user experiences",
    copy: "Every interface is designed and tested for desktop, tablet and mobile.",
  },
  {
    title: "Scalable solutions",
    copy: "Code and data structures planned so the product can grow without a rebuild.",
  },
  {
    title: "Clear communication",
    copy: "Agreed milestones, regular updates and direct contact with the people building your product.",
  },
  {
    title: "Quality-focused development",
    copy: "Reviewed code, cross-device testing and attention to performance before every release.",
  },
  {
    title: "Long-term technical support",
    copy: "Maintenance, updates and new features after launch, as your needs evolve.",
  },
];

/* ------------------------------------------------------------------ */
/* Process                                                             */
/* ------------------------------------------------------------------ */

export const processSteps = [
  {
    step: "01",
    title: "Discovery & Requirements",
    copy: "We learn your goals, users and constraints, and document what the product must do.",
  },
  {
    step: "02",
    title: "Planning & Strategy",
    copy: "Scope, architecture, technology choices and milestones are agreed before work begins.",
  },
  {
    step: "03",
    title: "UI/UX Design",
    copy: "User flows, wireframes and interface designs, reviewed with you and refined.",
  },
  {
    step: "04",
    title: "Development",
    copy: "The product is built in iterations, with progress you can review along the way.",
  },
  {
    step: "05",
    title: "Testing & Quality Assurance",
    copy: "Functional, cross-browser and device testing, plus performance checks.",
  },
  {
    step: "06",
    title: "Deployment & Support",
    copy: "Launch to production, handover, and ongoing maintenance and improvements.",
  },
];

/* ------------------------------------------------------------------ */
/* Contact                                                             */
/* ------------------------------------------------------------------ */

export const projectTypes = [
  ...services.map((s) => s.title),
  "Other / Not sure yet",
];

export const budgetRanges = [
  "Under $5,000",
  "$5,000 – $15,000",
  "$15,000 – $50,000",
  "$50,000+",
  "Not sure yet",
];

export const faqs = [
  {
    question: "How do we start a project with you?",
    answer:
      "Send us a short brief through the form or by email. We reply to discuss your goals, ask the questions needed to understand the scope, and then share a proposal with timeline and cost.",
  },
  {
    question: "Do you work with businesses outside Pakistan?",
    answer:
      "Yes. We work remotely with businesses internationally, using email, video calls and shared project tools, and plan meetings around your working hours.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "It depends on scope. A business website usually takes a few weeks; larger applications are planned in phases with agreed milestones. You will have a timeline before development starts.",
  },
  {
    question: "Can you improve or take over an existing website or application?",
    answer:
      "Yes. We can review an existing codebase, fix issues, add features or redesign the interface, depending on what the product needs.",
  },
  {
    question: "Do you provide support after launch?",
    answer:
      "Yes. We offer ongoing maintenance, updates and new feature development after a product goes live.",
  },
];
