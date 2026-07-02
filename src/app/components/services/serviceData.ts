export interface ServiceFeature {
  label: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  features: string[];
  accent: string;
  accent2: string;
  iconType: "erp" | "software" | "web" | "shopify" | "wordpress" | "api" |
            "brand" | "uiux" | "logo" | "social" | "poster" | "video" | "motion";
  featured?: boolean;
}

export const DEV_SERVICES: ServiceItem[] = [
  {
    id: "erp",
    title: "Custom ERP Systems",
    tagline: "Enterprise intelligence, engineered from scratch",
    description: "End-to-end ERP platforms that unify operations, finance, inventory, HR, and supply chain into one intelligent system tailored to your exact workflows.",
    features: ["Multi-module architecture", "Real-time dashboards & KPIs", "Role-based access control", "Third-party integrations", "Scalable cloud deployment"],
    accent: "#00D4FF",
    accent2: "#2563EB",
    iconType: "erp",
    featured: true,
  },
  {
    id: "software",
    title: "Custom Software",
    tagline: "Bespoke applications built to scale",
    description: "Full-stack web and mobile applications engineered to solve unique business problems — from MVPs to production-grade platforms.",
    features: ["Agile development sprints", "REST & GraphQL APIs", "CI/CD pipeline setup", "Performance optimisation"],
    accent: "#7C3AED",
    accent2: "#2563EB",
    iconType: "software",
  },
  {
    id: "web",
    title: "Web Applications",
    tagline: "Fast, accessible, modern web experiences",
    description: "SEO-optimised, Core Web Vitals–perfect websites and web apps using React, Next.js, and the modern stack.",
    features: ["Next.js / React architecture", "SSR & SSG rendering", "Animation & microinteractions", "CMS integration"],
    accent: "#2563EB",
    accent2: "#00D4FF",
    iconType: "web",
  },
  {
    id: "shopify",
    title: "Shopify Development",
    tagline: "High-converting stores that sell",
    description: "Custom Shopify 2.0 themes, private apps, and deep integrations designed to maximise conversion rates and average order value.",
    features: ["Custom Liquid themes", "Shopify App development", "Checkout extensions", "Analytics & A/B testing"],
    accent: "#22C55E",
    accent2: "#16A34A",
    iconType: "shopify",
  },
  {
    id: "wordpress",
    title: "WordPress Development",
    tagline: "Powerful CMS-driven platforms",
    description: "Custom WordPress themes, Gutenberg blocks, and WooCommerce stores — performant, secure, and editor-friendly.",
    features: ["Custom block editor (Gutenberg)", "WooCommerce stores", "Performance hardening", "Headless WordPress / REST"],
    accent: "#2563EB",
    accent2: "#7C3AED",
    iconType: "wordpress",
  },
  {
    id: "api",
    title: "API Integration",
    tagline: "Connect everything, seamlessly",
    description: "Design, build, and integrate RESTful and GraphQL APIs that bridge your internal systems with third-party services.",
    features: ["OpenAPI / Swagger docs", "OAuth 2.0 & JWT auth", "Webhook management", "Rate limiting & monitoring"],
    accent: "#F97316",
    accent2: "#FBBF24",
    iconType: "api",
  },
];

export const CREATIVE_SERVICES: ServiceItem[] = [
  {
    id: "brand",
    title: "Brand Identity",
    tagline: "Strategy-driven brands that endure",
    description: "Full brand systems — positioning, visual identity, tone of voice, and guidelines — that make your business impossible to forget.",
    features: ["Brand strategy & positioning", "Visual identity system", "Brand guidelines (180+ pages)", "Motion identity"],
    accent: "#7C3AED",
    accent2: "#EC4899",
    iconType: "brand",
    featured: true,
  },
  {
    id: "uiux",
    title: "UI/UX Design",
    tagline: "Interfaces users genuinely love",
    description: "Research-led product design — user flows, wireframes, interactive Figma prototypes, and design systems built to component-level precision.",
    features: ["User research & interviews", "Information architecture", "Interactive Figma prototypes", "Design system components"],
    accent: "#2563EB",
    accent2: "#7C3AED",
    iconType: "uiux",
  },
  {
    id: "logo",
    title: "Logo Design",
    tagline: "Marks that mean something",
    description: "Thoughtfully crafted logos — primary, wordmark, monogram, and animated variants — that represent your brand's core essence.",
    features: ["3–5 concept directions", "All format exports (SVG, PNG, PDF)", "Dark & light variants", "Brand colour palette"],
    accent: "#F97316",
    accent2: "#FBBF24",
    iconType: "logo",
  },
  {
    id: "social",
    title: "Social Media Design",
    tagline: "Consistent presence that converts",
    description: "Branded templates, reel covers, carousels, and animated stories designed to maintain a premium social presence and grow your audience.",
    features: ["Monthly content calendar", "Reel & carousel design", "Copywriting & captions", "Analytics reporting"],
    accent: "#EC4899",
    accent2: "#F97316",
    iconType: "social",
  },
  {
    id: "poster",
    title: "Poster & Print Design",
    tagline: "Print that commands attention",
    description: "Event posters, marketing materials, and large-format print assets designed with the same precision as digital work.",
    features: ["Print-ready CMYK files", "Large format (up to 10m)", "Event & promo posters", "Brand-consistent layouts"],
    accent: "#FBBF24",
    accent2: "#F97316",
    iconType: "poster",
  },
  {
    id: "video",
    title: "Video Editing",
    tagline: "Stories told through motion",
    description: "Brand films, product demos, social reels, and motion graphics — colour-graded and sound-designed to perfection.",
    features: ["Colour grading (DaVinci)", "Sound design & mixing", "Subtitle & caption burn-in", "Multi-platform exports"],
    accent: "#F97316",
    accent2: "#EC4899",
    iconType: "video",
  },
  {
    id: "motion",
    title: "Motion Graphics",
    tagline: "Animation that elevates brands",
    description: "Logo animations, kinetic type, UI transitions, and full motion graphic packages for digital and broadcast use.",
    features: ["After Effects animation", "Lottie / GSAP exports", "Brand motion guidelines", "Social-format variations"],
    accent: "#7C3AED",
    accent2: "#00D4FF",
    iconType: "motion",
    featured: true,
  },
];

export interface TechItem {
  name: string;
  color: string;
  icon: "react" | "nextjs" | "nodejs" | "laravel" | "shopify" | "wordpress" | "figma" | "github";
}

export const TECH_STACK: TechItem[] = [
  { name: "React",     color: "#61DAFB", icon: "react"     },
  { name: "Next.js",   color: "#000000", icon: "nextjs"    },
  { name: "Node.js",   color: "#339933", icon: "nodejs"    },
  { name: "Laravel",   color: "#FF2D20", icon: "laravel"   },
  { name: "Shopify",   color: "#96BF48", icon: "shopify"   },
  { name: "WordPress", color: "#21759B", icon: "wordpress" },
  { name: "Figma",     color: "#F24E1E", icon: "figma"     },
  { name: "GitHub",    color: "#181717", icon: "github"    },
];
