export interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  features: string[];
  accent: string;
  accent2: string;
  iconType:
    | "erp"
    | "software"
    | "saas"
    | "pos"
    | "webapp"
    | "website"
    | "shopify"
    | "api"
    | "maintenance";
  featured?: boolean;
}

export const SOFTWARE_SERVICES: ServiceItem[] = [
  {
    id: "erp",
    title: "Enterprise ERP Development",
    tagline: "One system for operations, finance, and reporting",
    description:
      "Custom ERP platforms that connect inventory, billing, HR, procurement, and management reporting — built around how your business actually runs.",
    features: [
      "Module-based architecture",
      "Role-based access & audit logs",
      "Real-time dashboards",
      "Third-party integrations",
      "Deployment & handover documentation",
    ],
    accent: "#00D4FF",
    accent2: "#2563EB",
    iconType: "erp",
    featured: true,
  },
  {
    id: "software",
    title: "Custom Software Development",
    tagline: "Purpose-built applications for specific workflows",
    description:
      "Web and internal tools engineered for your processes — from operational dashboards to client portals and workflow automation.",
    features: [
      "Requirements & scoping workshops",
      "Clean, documented codebase",
      "Staging & production environments",
      "Admin panels & reporting",
    ],
    accent: "#7C3AED",
    accent2: "#2563EB",
    iconType: "software",
  },
  {
    id: "saas",
    title: "SaaS Product Development",
    tagline: "Multi-tenant products built to scale",
    description:
      "Subscription-ready SaaS platforms with authentication, billing hooks, tenant isolation, and infrastructure suited for long-term growth.",
    features: [
      "User & subscription management",
      "API-first architecture",
      "Analytics & usage tracking",
      "Cloud deployment setup",
    ],
    accent: "#2563EB",
    accent2: "#7C3AED",
    iconType: "saas",
    featured: true,
  },
  {
    id: "pos",
    title: "Restaurant POS Systems",
    tagline: "Billing, kitchen flow, and outlet management",
    description:
      "Tablet-first POS software for restaurants — table billing, KOT, kitchen display, inventory, GST billing, and branch-level reporting.",
    features: [
      "Billing & KOT workflow",
      "Kitchen order display",
      "Inventory & daily reports",
      "Multi-branch management",
    ],
    accent: "#EC4899",
    accent2: "#F97316",
    iconType: "pos",
  },
  {
    id: "webapp",
    title: "Web Application Development",
    tagline: "Secure, fast applications for daily business use",
    description:
      "Production web applications using React and Next.js — structured for performance, maintainability, and future feature expansion.",
    features: [
      "React / Next.js frontends",
      "REST API integration",
      "Authentication & permissions",
      "Performance-focused builds",
    ],
    accent: "#2563EB",
    accent2: "#00D4FF",
    iconType: "webapp",
  },
  {
    id: "website",
    title: "Business Website Development",
    tagline: "Professional sites that support sales and trust",
    description:
      "Corporate and marketing websites with clear structure, fast load times, contact flows, and content sections your team can maintain.",
    features: [
      "Responsive layouts",
      "SEO-ready page structure",
      "Contact & lead capture forms",
      "CMS or static deployment",
    ],
    accent: "#7C3AED",
    accent2: "#EC4899",
    iconType: "website",
  },
  {
    id: "shopify",
    title: "Shopify Development",
    tagline: "Custom storefronts and Shopify integrations",
    description:
      "Shopify theme customization, checkout improvements, and app integrations for brands that need a reliable e-commerce foundation.",
    features: [
      "Custom Shopify themes",
      "Product & collection setup",
      "Payment & shipping configuration",
      "Conversion-focused layouts",
    ],
    accent: "#22C55E",
    accent2: "#16A34A",
    iconType: "shopify",
  },
  {
    id: "api",
    title: "API Development & Integration",
    tagline: "Connect systems without manual work",
    description:
      "REST APIs, webhooks, and integrations between your software, payment gateways, CRMs, and third-party platforms.",
    features: [
      "API design & documentation",
      "Authentication & security",
      "Webhook & sync workflows",
      "Error handling & monitoring",
    ],
    accent: "#F97316",
    accent2: "#FBBF24",
    iconType: "api",
  },
  {
    id: "maintenance",
    title: "Software Maintenance & Support",
    tagline: "Keep production systems stable after launch",
    description:
      "Ongoing bug fixes, security updates, server monitoring, and small feature improvements for software we build or inherit.",
    features: [
      "Bug fixes & patch releases",
      "Security & dependency updates",
      "Uptime & backup checks",
      "Monthly support reporting",
    ],
    accent: "#00D4FF",
    accent2: "#7C3AED",
    iconType: "maintenance",
  },
];

/** @deprecated Use SOFTWARE_SERVICES */
export const DEV_SERVICES = SOFTWARE_SERVICES;

export interface TechItem {
  name: string;
  color: string;
  icon:
    | "react"
    | "nextjs"
    | "typescript"
    | "nodejs"
    | "laravel"
    | "shopify"
    | "wordpress"
    | "mysql"
    | "api"
    | "github"
    | "docker"
    | "vercel"
    | "cloudflare";
}

export const TECH_STACK: TechItem[] = [
  { name: "React", color: "#61DAFB", icon: "react" },
  { name: "Next.js", color: "#000000", icon: "nextjs" },
  { name: "TypeScript", color: "#3178C6", icon: "typescript" },
  { name: "Node.js", color: "#339933", icon: "nodejs" },
  { name: "Laravel", color: "#FF2D20", icon: "laravel" },
  { name: "Shopify", color: "#96BF48", icon: "shopify" },
  { name: "WordPress", color: "#21759B", icon: "wordpress" },
  { name: "MySQL", color: "#4479A1", icon: "mysql" },
  { name: "REST APIs", color: "#F97316", icon: "api" },
  { name: "GitHub", color: "#181717", icon: "github" },
  { name: "Docker", color: "#2496ED", icon: "docker" },
  { name: "Vercel", color: "#000000", icon: "vercel" },
  { name: "Cloudflare", color: "#F38020", icon: "cloudflare" },
];
