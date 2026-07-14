export type Category = "all" | "erp" | "pos" | "web";
export type CardSize = "featured" | "standard" | "wide" | "video";
export type ProjectStatus = "Completed" | "Internal Product" | "In Production";

export interface Metric {
  label: string;
  value: string;
}

export interface GalleryItem {
  label: string;
  caption: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  client: string;
  clientType: "confidential" | "private-enterprise" | "internal";
  category: Exclude<Category, "all">;
  cardSize: CardSize;
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  features: string[];
  modules: string[];
  industry: string;
  year: string;
  tags: string[];
  metrics: Metric[];
  accentColor: string;
  accentColor2: string;
  mockupType: "browser" | "mobile" | "brand" | "video" | "split" | "cms" | "pos";
  mockupPalette: string[];
  results: string;
  status: ProjectStatus;
  servicesProvided: string[];
  gallery: GalleryItem[];
  liveUrl?: string;
}

export const CATEGORIES: { key: Category; label: string }[] = [
  { key: "all", label: "All Work" },
  { key: "erp", label: "ERP Systems" },
  { key: "pos", label: "POS & Operations" },
  { key: "web", label: "Web & E-Commerce" },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return PROJECTS.map((p) => p.slug);
}

export const PROJECTS: Project[] = [
  {
    id: "construction-erp",
    slug: "construction-erp",
    title: "Construction ERP",
    client: "Confidential Client",
    clientType: "confidential",
    category: "erp",
    cardSize: "featured",
    tagline: "Project costing, billing, and site operations in one platform",
    description:
      "A construction company needed one system to track project costs, subcontractor billing, material purchases, and site-level reporting — instead of spreadsheets shared across departments.",
    problem:
      "Project managers were updating costs in spreadsheets while accounts handled billing separately. Site teams had no real-time view of budget vs actual spend, and management reports took days to compile.",
    solution:
      "We built a module-based ERP with project costing, purchase orders, labour tracking, subcontractor billing, and role-based dashboards for site engineers, accounts, and management.",
    features: [
      "Project-wise cost tracking",
      "Subcontractor billing workflow",
      "Purchase order management",
      "Labour and attendance logs",
      "Management dashboards",
      "Role-based access control",
    ],
    modules: ["Projects", "Procurement", "Billing", "Labour", "Reports", "Admin"],
    industry: "Construction",
    year: "2024",
    tags: ["React", "Node.js", "MySQL", "TypeScript"],
    metrics: [
      { label: "Modules", value: "8" },
      { label: "User Roles", value: "6" },
      { label: "Deployment", value: "Cloud" },
    ],
    accentColor: "#00D4FF",
    accentColor2: "#2563EB",
    mockupType: "browser",
    mockupPalette: ["#f8fafc", "#ffffff", "#00D4FF", "#2563EB"],
    results:
      "Project finance and site reporting moved into one system. Management now reviews cost vs budget from a single dashboard instead of waiting for manual consolidation.",
    status: "Completed",
    servicesProvided: ["Enterprise ERP Development", "API Development & Integration"],
    gallery: [
      { label: "Project Dashboard", caption: "Live project cost vs budget overview" },
      { label: "Billing Module", caption: "Subcontractor invoice workflow" },
      { label: "Site Reports", caption: "Daily site progress and material usage" },
    ],
  },
  {
    id: "manufacturing-erp",
    slug: "manufacturing-erp",
    title: "Manufacturing ERP",
    client: "Private Enterprise Client",
    clientType: "private-enterprise",
    category: "erp",
    cardSize: "standard",
    tagline: "Production planning, inventory, and supplier tracking",
    description:
      "A manufacturing business required tighter control over production schedules, raw material inventory, supplier orders, and quality checkpoints across two plant locations.",
    problem:
      "Production planning lived in one tool, inventory in another, and supplier records in email threads. Operations teams could not see stock levels before scheduling a production run.",
    solution:
      "We delivered an ERP covering BOM management, production scheduling, quality checklists, supplier records, and automated replenishment alerts tied to actual consumption.",
    features: [
      "Bill of materials management",
      "Production scheduling",
      "Quality inspection checklists",
      "Supplier and purchase tracking",
      "Multi-plant inventory",
      "Operations reporting",
    ],
    modules: ["Production", "Inventory", "Procurement", "Quality", "Suppliers", "Reports"],
    industry: "Manufacturing",
    year: "2024",
    tags: ["Next.js", "Laravel", "MySQL", "Docker"],
    metrics: [
      { label: "Modules", value: "7" },
      { label: "Plants", value: "2" },
      { label: "Reports", value: "15+" },
    ],
    accentColor: "#7C3AED",
    accentColor2: "#2563EB",
    mockupType: "browser",
    mockupPalette: ["#f8fafc", "#ffffff", "#7C3AED", "#2563EB"],
    results:
      "Production and inventory data sit in one place. Procurement receives automated low-stock alerts instead of chasing warehouse teams for updates.",
    status: "Completed",
    servicesProvided: ["Enterprise ERP Development", "Custom Software Development"],
    gallery: [
      { label: "Production Plan", caption: "Weekly schedule with capacity view" },
      { label: "Inventory", caption: "Raw material stock by warehouse" },
      { label: "Quality Checks", caption: "Batch inspection workflow" },
    ],
  },
  {
    id: "business-erp",
    slug: "business-erp",
    title: "Business ERP",
    client: "Confidential Client",
    clientType: "confidential",
    category: "erp",
    cardSize: "standard",
    tagline: "CRM, inventory, sales, and accounting in one suite",
    description:
      "A multi-branch trading company needed CRM, inventory, purchase, sales, accounting, and branch administration connected — with each branch operating semi-independently.",
    problem:
      "Sales teams entered orders in one system while inventory updates happened manually. Finance reconciled data at month-end, and branch managers lacked a consolidated view of operations.",
    solution:
      "We built a business ERP linking CRM pipelines, inventory movements, purchase orders, sales invoicing, and accounting entries with branch-level permissions and consolidated reporting.",
    features: [
      "CRM and lead tracking",
      "Multi-branch inventory",
      "Sales and purchase workflows",
      "Accounting integration",
      "User roles and permissions",
      "Branch administration",
    ],
    modules: ["CRM", "Inventory", "Sales", "Purchase", "Finance", "HR", "Admin"],
    industry: "Trading & Distribution",
    year: "2023",
    tags: ["React", "Laravel", "MySQL", "Redis"],
    metrics: [
      { label: "Branches", value: "Multi" },
      { label: "Modules", value: "9" },
      { label: "Access", value: "Role-based" },
    ],
    accentColor: "#F97316",
    accentColor2: "#FBBF24",
    mockupType: "browser",
    mockupPalette: ["#f8fafc", "#ffffff", "#F97316", "#FBBF24"],
    results:
      "Manual data re-entry between sales and inventory dropped significantly. Branch managers review daily operations from one dashboard.",
    status: "Completed",
    servicesProvided: ["Enterprise ERP Development", "Web Application Development"],
    gallery: [
      { label: "CRM Pipeline", caption: "Lead to order conversion tracking" },
      { label: "Branch Dashboard", caption: "Sales and stock by location" },
      { label: "Finance", caption: "Accounts receivable overview" },
    ],
  },
  {
    id: "everpos",
    slug: "everpos",
    title: "EverPOS",
    client: "Internal Product",
    clientType: "internal",
    category: "pos",
    cardSize: "featured",
    tagline: "Restaurant billing, kitchen flow, and outlet reporting",
    description:
      "EverPOS is our in-house restaurant management product — built for outlets that need reliable table billing, kitchen coordination, GST invoicing, and daily sales reporting.",
    problem:
      "Many restaurants still run billing on generic POS tools not designed for table service, kitchen order flow, or GST-compliant invoicing in the Indian market.",
    solution:
      "We designed and built EverPOS as a tablet-first system covering table billing, KOT printing, kitchen display, inventory, GST invoices, role management, and multi-branch analytics.",
    features: [
      "Table billing and split bills",
      "Kitchen order tickets (KOT)",
      "GST-compliant invoicing",
      "Inventory and recipe tracking",
      "Sales analytics and daily reports",
      "Role-based staff access",
    ],
    modules: ["Billing", "Tables", "Kitchen", "Inventory", "Reports", "Roles", "GST"],
    industry: "Restaurant & Hospitality",
    year: "2024",
    tags: ["React", "Node.js", "MongoDB", "Socket.io", "TypeScript"],
    metrics: [
      { label: "Screens", value: "8" },
      { label: "Billing", value: "GST-ready" },
      { label: "Branches", value: "Multi" },
    ],
    accentColor: "#EC4899",
    accentColor2: "#F97316",
    mockupType: "pos",
    mockupPalette: ["#f8fafc", "#ffffff", "#EC4899", "#F97316"],
    results:
      "EverPOS serves as our reusable restaurant platform foundation — ready to deploy for new outlet clients with billing, kitchen, and reporting workflows already in place.",
    status: "Internal Product",
    servicesProvided: ["Restaurant POS Systems"],
    gallery: [
      { label: "Billing Screen", caption: "Table order with GST breakdown" },
      { label: "Kitchen Display", caption: "Live KOT queue for kitchen staff" },
      { label: "Sales Analytics", caption: "Daily revenue and item-wise reports" },
    ],
  },
  {
    id: "shopify-fashion",
    slug: "shopify-fashion-store",
    title: "Shopify Fashion Store",
    client: "Confidential Client",
    clientType: "confidential",
    category: "web",
    cardSize: "featured",
    tagline: "Custom Shopify storefront for a fashion brand",
    description:
      "A fashion brand needed a Shopify store with custom collection layouts, product detail pages, and a checkout flow aligned to their visual identity — not a generic theme.",
    problem:
      "The existing storefront looked templated, loaded slowly on mobile, and did not reflect the brand's premium positioning. Collection pages were hard to navigate during sales periods.",
    solution:
      "We built a custom Shopify theme with tailored homepage, collection, product, cart, and checkout sections — optimised for mobile shopping and seasonal campaigns.",
    features: [
      "Custom homepage layout",
      "Collection and filter pages",
      "Product detail templates",
      "Cart and checkout styling",
      "Mobile-responsive design",
      "SEO-ready page structure",
    ],
    modules: ["Homepage", "Collections", "Product Pages", "Cart", "Checkout"],
    industry: "Fashion & Retail",
    year: "2024",
    tags: ["Shopify", "Liquid", "JavaScript"],
    metrics: [
      { label: "Pages", value: "12+" },
      { label: "Collections", value: "8" },
      { label: "Theme", value: "Custom" },
    ],
    accentColor: "#EC4899",
    accentColor2: "#7C3AED",
    mockupType: "split",
    mockupPalette: ["#fdf2f8", "#ffffff", "#EC4899", "#7C3AED"],
    results:
      "Delivered a production-ready storefront with brand-aligned layouts. The client team can manage products and collections without developer involvement.",
    status: "Completed",
    servicesProvided: ["Shopify Development"],
    gallery: [
      { label: "Homepage", caption: "Hero and featured collection layout" },
      { label: "Product Page", caption: "Size selector and image gallery" },
      { label: "Checkout", caption: "Streamlined cart to payment flow" },
    ],
  },
  {
    id: "corporate-cms",
    slug: "corporate-cms-website",
    title: "Corporate CMS Website",
    client: "Confidential Client",
    clientType: "confidential",
    category: "web",
    cardSize: "standard",
    tagline: "Corporate website with CMS-managed content",
    description:
      "A corporate client needed a fast public website with services, projects, news, and careers sections — all editable by their internal marketing team without touching code.",
    problem:
      "Their previous site required a developer for every content change. Page updates were slow, and the marketing team could not publish news or job listings independently.",
    solution:
      "We built a Next.js frontend with a headless WordPress CMS backend. The client manages pages, blog posts, and career listings from a familiar admin interface.",
    features: [
      "Headless CMS integration",
      "Services and project pages",
      "News and blog section",
      "Careers listing",
      "Contact and lead forms",
      "Fast static deployment",
    ],
    modules: ["Public Site", "CMS Dashboard", "Blog", "Careers", "Contact"],
    industry: "Corporate Services",
    year: "2024",
    tags: ["Next.js", "WordPress", "TypeScript", "Vercel"],
    metrics: [
      { label: "Sections", value: "10+" },
      { label: "CMS", value: "Headless" },
      { label: "Hosting", value: "Vercel" },
    ],
    accentColor: "#2563EB",
    accentColor2: "#00D4FF",
    mockupType: "cms",
    mockupPalette: ["#f8faff", "#ffffff", "#2563EB", "#00D4FF"],
    results:
      "The marketing team now publishes content independently. Site performance improved with static generation and CDN delivery.",
    status: "Completed",
    servicesProvided: ["Business Website Development", "Web Application Development"],
    gallery: [
      { label: "Corporate Homepage", caption: "Services and trust sections" },
      { label: "CMS Dashboard", caption: "Content editing interface" },
      { label: "News Section", caption: "Blog and announcements layout" },
    ],
  },
  {
    id: "static-website-01",
    slug: "professional-services-website",
    title: "Professional Services Website",
    client: "Confidential Client",
    clientType: "confidential",
    category: "web",
    cardSize: "standard",
    tagline: "Service-focused business website with enquiry forms",
    description:
      "A professional services firm needed a clear five-page website explaining their offerings, team credentials, and contact paths — built to generate qualified enquiries.",
    problem:
      "The firm had no dedicated web presence. Prospects found them only through referrals and could not review services or submit enquiries online.",
    solution:
      "We delivered a responsive business website with service pages, project highlights, team overview, and integrated contact forms connected to their email workflow.",
    features: [
      "Service detail pages",
      "Project showcase section",
      "Team and credentials page",
      "Contact and enquiry forms",
      "Mobile-responsive layout",
      "Fast static hosting",
    ],
    modules: ["Home", "Services", "Projects", "About", "Contact"],
    industry: "Professional Services",
    year: "2023",
    tags: ["React", "Tailwind CSS", "Email Integration"],
    metrics: [
      { label: "Pages", value: "5" },
      { label: "Forms", value: "2" },
      { label: "Deploy", value: "Static" },
    ],
    accentColor: "#7C3AED",
    accentColor2: "#EC4899",
    mockupType: "browser",
    mockupPalette: ["#f5f3ff", "#ffffff", "#7C3AED", "#EC4899"],
    results:
      "Launched a lightweight marketing site focused on service clarity. Enquiry forms route directly to the sales inbox.",
    status: "Completed",
    servicesProvided: ["Business Website Development"],
    gallery: [
      { label: "Services Page", caption: "Structured service offerings" },
      { label: "Contact Form", caption: "Enquiry capture with validation" },
      { label: "Mobile View", caption: "Responsive layout on phone screens" },
    ],
  },
  {
    id: "static-website-02",
    slug: "logistics-company-website",
    title: "Logistics Company Website",
    client: "Private Enterprise Client",
    clientType: "private-enterprise",
    category: "web",
    cardSize: "standard",
    tagline: "Corporate website for a logistics and transport business",
    description:
      "A logistics company needed a professional website presenting their fleet services, coverage areas, and quote request flow — aimed at B2B clients evaluating transport partners.",
    problem:
      "Potential clients could not find service details or coverage information online. Quote requests came only through phone calls, creating delays for the sales team.",
    solution:
      "We built a corporate website with fleet overview, service area maps, client trust sections, and a structured quote request form integrated with their sales workflow.",
    features: [
      "Fleet and services overview",
      "Coverage area presentation",
      "Quote request form",
      "Client trust section",
      "Responsive design",
      "SEO-ready structure",
    ],
    modules: ["Home", "Services", "Coverage", "About", "Quote Request"],
    industry: "Logistics & Transport",
    year: "2024",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    metrics: [
      { label: "Pages", value: "5" },
      { label: "Forms", value: "1" },
      { label: "Type", value: "Corporate" },
    ],
    accentColor: "#2563EB",
    accentColor2: "#7C3AED",
    mockupType: "browser",
    mockupPalette: ["#f8f9fa", "#ffffff", "#2563EB", "#7C3AED"],
    results:
      "The sales team now receives structured quote requests with service details pre-filled. The site presents fleet capabilities clearly to B2B prospects.",
    status: "Completed",
    servicesProvided: ["Business Website Development"],
    gallery: [
      { label: "Fleet Overview", caption: "Service and vehicle presentation" },
      { label: "Quote Form", caption: "Structured B2B enquiry capture" },
      { label: "Coverage Map", caption: "Service area visualisation" },
    ],
  },
  {
    id: "static-website-03",
    slug: "healthcare-clinic-website",
    title: "Healthcare Clinic Website",
    client: "Confidential Client",
    clientType: "confidential",
    category: "web",
    cardSize: "standard",
    tagline: "Patient-facing website for a multi-specialty clinic",
    description:
      "A healthcare clinic required a trustworthy website with doctor profiles, department information, appointment enquiry forms, and clear contact details for new patients.",
    problem:
      "Patients called the front desk for basic information about departments and doctors. The clinic had no online presence that reflected their professional standards.",
    solution:
      "We designed a clean, accessible website with department pages, doctor profiles, appointment enquiry forms, and location details — optimised for mobile visitors.",
    features: [
      "Department and service pages",
      "Doctor profile listings",
      "Appointment enquiry form",
      "Location and hours",
      "Accessible colour contrast",
      "Mobile-first layout",
    ],
    modules: ["Home", "Departments", "Doctors", "Appointments", "Contact"],
    industry: "Healthcare",
    year: "2024",
    tags: ["React", "Tailwind CSS", "Vercel"],
    metrics: [
      { label: "Pages", value: "6" },
      { label: "Departments", value: "4" },
      { label: "Type", value: "Clinic" },
    ],
    accentColor: "#00D4FF",
    accentColor2: "#2563EB",
    mockupType: "browser",
    mockupPalette: ["#f0f8ff", "#ffffff", "#00D4FF", "#2563EB"],
    results:
      "Patients can review departments and submit appointment enquiries online. Front desk call volume for basic information decreased.",
    status: "Completed",
    servicesProvided: ["Business Website Development"],
    gallery: [
      { label: "Homepage", caption: "Trust-focused hero and departments" },
      { label: "Doctor Profiles", caption: "Specialist listing with credentials" },
      { label: "Appointment Form", caption: "Patient enquiry capture" },
    ],
  },
];
