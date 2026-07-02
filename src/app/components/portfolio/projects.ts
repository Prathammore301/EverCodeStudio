export type Category = "all" | "erp" | "web" | "branding" | "video";
export type CardSize  = "featured" | "standard" | "wide" | "video";

export interface Metric { label: string; value: string; }

export interface Project {
  id: string;
  title: string;
  client: string;
  category: Exclude<Category, "all">;
  cardSize: CardSize;
  tagline: string;
  description: string;
  year: string;
  tags: string[];
  metrics: Metric[];
  accentColor: string;
  accentColor2: string;
  mockupType: "browser" | "mobile" | "brand" | "video" | "split";
  mockupPalette: string[];
  results: string;
}

export const CATEGORIES: { key: Category; label: string }[] = [
  { key: "all",      label: "All Work"               },
  { key: "erp",      label: "ERP & Enterprise"        },
  { key: "web",      label: "Web & E-Commerce"        },
  { key: "branding", label: "Branding & Logos"        },
  { key: "video",    label: "Video & Social Media"    },
];

export const PROJECTS: Project[] = [
  /* ─── ERP: BuildCore Construction ERP ─── */
  {
    id: "buildcore-erp",
    title: "BuildCore — Construction ERP",
    client: "BuildCore Infratech Pvt. Ltd.",
    category: "erp",
    cardSize: "featured",
    tagline: "Unified project & finance management for a growing construction firm",
    description:
      "End-to-end ERP covering project costing, subcontractor billing, equipment tracking, purchase orders, labour payroll, and real-time site-progress dashboards — replacing four disconnected tools with one system.",
    year: "2024",
    tags: ["React", "Node.js", "PostgreSQL", "Redis", "AWS", "TypeScript"],
    metrics: [
      { label: "Billing Cycle",   value: "−68%"   },
      { label: "Cost Saved / yr", value: "₹28L"   },
      { label: "Active Users",    value: "180+"    },
      { label: "Uptime",          value: "99.9%"   },
    ],
    accentColor:  "#00D4FF",
    accentColor2: "#2563EB",
    mockupType:   "browser",
    mockupPalette: ["#0f172a", "#1e3a5f", "#2563EB", "#00D4FF"],
    results:
      "Billing cycle reduced from 22 days to 7. Site cost overruns caught in real-time. ₹28L saved in the first operational year.",
  },

  /* ─── ERP: NexaManufacture ─── */
  {
    id: "nexamanufacture-erp",
    title: "NexaManufacture — Production ERP",
    client: "Nexa Industries Pvt. Ltd.",
    category: "erp",
    cardSize: "standard",
    tagline: "Smart production scheduling for a mid-scale manufacturer",
    description:
      "Custom manufacturing ERP with BOM management, machine scheduling, quality control checklists, supplier performance tracking, and automated inventory replenishment.",
    year: "2024",
    tags: ["Next.js", "Node.js", "MySQL", "Docker", "AWS EC2"],
    metrics: [
      { label: "OEE Increase",   value: "+31%" },
      { label: "Waste Reduced",  value: "−24%" },
      { label: "Delivery OTD",   value: "96%"  },
    ],
    accentColor:  "#7C3AED",
    accentColor2: "#2563EB",
    mockupType:   "browser",
    mockupPalette: ["#0f0a1e", "#1e1b4b", "#7C3AED", "#2563EB"],
    results:
      "On-time delivery improved from 71% to 96%. Machine downtime halved through predictive alerts.",
  },

  /* ─── ERP: BizFlow Suite ─── */
  {
    id: "bizflow-erp",
    title: "BizFlow Suite — Business Management ERP",
    client: "Meridian Trading Co.",
    category: "erp",
    cardSize: "standard",
    tagline: "All-in-one operations hub for a diversified trading business",
    description:
      "Integrated ERP covering CRM, inventory, purchase, sales, accounting, HR, and branch management — accessible across 6 office locations via a single cloud platform.",
    year: "2023",
    tags: ["React", "Laravel", "MySQL", "Redis", "DigitalOcean"],
    metrics: [
      { label: "Branches",         value: "6"       },
      { label: "Monthly Reports",  value: "Auto"    },
      { label: "Data Entry Time",  value: "−55%"    },
    ],
    accentColor:  "#F97316",
    accentColor2: "#FBBF24",
    mockupType:   "browser",
    mockupPalette: ["#0f1117", "#1a2942", "#F97316", "#FBBF24"],
    results:
      "Month-end close dropped from 8 days to same-day. Manual data entry reduced by 55% through automated integrations.",
  },

  /* ─── ERP: TableTech Restaurant POS ─── */
  {
    id: "tabletech-pos",
    title: "TableTech — Restaurant POS System",
    client: "Evercode Studio (Own Product)",
    category: "erp",
    cardSize: "featured",
    tagline: "Our in-house cloud POS built for modern restaurants & food chains",
    description:
      "TableTech is Evercode Studio's own restaurant management product: table-billing, KOT printing, kitchen display, online order integration, inventory, daily reports, GST billing, and multi-branch management — all in one tablet-first interface.",
    year: "2024",
    tags: ["React", "Node.js", "MongoDB", "Socket.io", "Razorpay", "TypeScript"],
    metrics: [
      { label: "Avg. Table Turn",  value: "−18min"  },
      { label: "Order Accuracy",   value: "99.4%"   },
      { label: "Restaurants Live", value: "12+"     },
      { label: "Daily Orders",     value: "3,200+"  },
    ],
    accentColor:  "#EC4899",
    accentColor2: "#F97316",
    mockupType:   "split",
    mockupPalette: ["#0f172a", "#1a0533", "#EC4899", "#F97316"],
    results:
      "Deployed at 12+ restaurants. Average table-turn time reduced by 18 minutes. Kitchen error rate dropped to under 0.6%.",
  },

  /* ─── Web: LuxeWear Shopify ─── */
  {
    id: "luxewear-shopify",
    title: "LuxeWear — Premium Fashion Shopify Store",
    client: "LuxeWear Fashion Studio",
    category: "web",
    cardSize: "featured",
    tagline: "High-converting Shopify 2.0 store driving 3× revenue growth",
    description:
      "Complete Shopify 2.0 rebuild: custom liquid theme, size-guide AR try-on, subscription bundles, loyalty rewards, and a streamlined checkout — designed to convert premium fashion shoppers.",
    year: "2024",
    tags: ["Shopify 2.0", "Liquid", "JavaScript", "Klaviyo", "ReCharge"],
    metrics: [
      { label: "Conversion Rate",  value: "+187%"  },
      { label: "AOV Increase",     value: "+64%"   },
      { label: "Page Load",        value: "0.8s"   },
      { label: "Monthly GMV",      value: "₹1.2Cr" },
    ],
    accentColor:  "#EC4899",
    accentColor2: "#7C3AED",
    mockupType:   "split",
    mockupPalette: ["#fdf2f8", "#fce7f3", "#EC4899", "#7C3AED"],
    results:
      "187% conversion uplift within 90 days of launch. Store achieved ₹1.2Cr monthly GMV within the first quarter.",
  },

  /* ─── Web: Helios Group Corporate ─── */
  {
    id: "helios-corporate",
    title: "Helios Group — Corporate Website & CMS",
    client: "Helios Infrastructure Group",
    category: "web",
    cardSize: "standard",
    tagline: "Multi-branch corporate web presence with headless CMS",
    description:
      "Professional corporate website with headless CMS, investor relations portal, press newsroom, project portfolio, and a careers module — managed entirely by the Helios marketing team.",
    year: "2024",
    tags: ["Next.js", "Contentful", "TypeScript", "Vercel", "i18n"],
    metrics: [
      { label: "Perf Score",      value: "98/100"  },
      { label: "Traffic Growth",  value: "+230%"   },
      { label: "Bounce Rate",     value: "−42%"    },
    ],
    accentColor:  "#2563EB",
    accentColor2: "#00D4FF",
    mockupType:   "browser",
    mockupPalette: ["#f8faff", "#dbeafe", "#2563EB", "#00D4FF"],
    results:
      "Organic traffic grew 230% in 6 months. Core Web Vitals scored 98/100. Lead form submissions increased by 3×.",
  },

  /* ─── Web: ArchPro Solutions ─── */
  {
    id: "archpro-website",
    title: "ArchPro Solutions — Business Website",
    client: "ArchPro Engineering Solutions",
    category: "web",
    cardSize: "standard",
    tagline: "Premium static website for a mid-size engineering consultancy",
    description:
      "Clean, fast, SEO-optimised 5-page static website with animated service sections, team showcase, project gallery, and integrated contact form with CRM webhook.",
    year: "2023",
    tags: ["React", "Framer Motion", "EmailJS", "Netlify"],
    metrics: [
      { label: "Load Time",       value: "0.6s"   },
      { label: "Enquiries / mo",  value: "+84%"   },
      { label: "Google Rank",     value: "Top 5"  },
    ],
    accentColor:  "#7C3AED",
    accentColor2: "#EC4899",
    mockupType:   "browser",
    mockupPalette: ["#f5f3ff", "#ede8ff", "#7C3AED", "#EC4899"],
    results:
      "Monthly enquiries increased by 84% within 3 months. Website ranks on page 1 for 6 target keywords.",
  },

  /* ─── Branding: Apex Corporate Brand ─── */
  {
    id: "apex-brand",
    title: "Apex Corp — Full Brand Identity",
    client: "Apex Corporate Services Pvt. Ltd.",
    category: "branding",
    cardSize: "wide",
    tagline: "A bold, credibility-first brand system for a business consulting firm",
    description:
      "Complete brand identity: logo design (primary, wordmark, icon, animated), brand strategy & positioning, visual language, colour system, typography, stationery, and comprehensive brand guidelines spanning 160 pages.",
    year: "2024",
    tags: ["Brand Strategy", "Logo Design", "Typography", "Stationery", "Brand Guidelines"],
    metrics: [
      { label: "Brand Assets",    value: "180+"   },
      { label: "Deliverables",    value: "14"     },
      { label: "Turnaround",      value: "3 wks"  },
    ],
    accentColor:  "#7C3AED",
    accentColor2: "#EC4899",
    mockupType:   "brand",
    mockupPalette: ["#7C3AED", "#EC4899", "#1e1b4b", "#fdf4ff"],
    results:
      "Brand rolled out across 3 office locations and all digital channels. Client reported 40% increase in pitch meeting success rate.",
  },

  /* ─── Video: Verde Organics Brand Film ─── */
  {
    id: "verde-brand-film",
    title: "Verde Organics — Brand Film",
    client: "Verde Organics Pvt. Ltd.",
    category: "video",
    cardSize: "video",
    tagline: "A cinematic product story film for an organic food brand launch",
    description:
      "2-minute brand film combining product lifestyle footage, motion graphics, and kinetic typography — produced for Verde's national launch campaign across Instagram, YouTube, and in-store digital displays.",
    year: "2024",
    tags: ["Video Edit", "Motion Graphics", "Colour Grade", "Sound Design"],
    metrics: [
      { label: "Views",         value: "1.8M"   },
      { label: "Shares",        value: "12K"    },
      { label: "Brand Recall",  value: "+67%"   },
    ],
    accentColor:  "#22C55E",
    accentColor2: "#00D4FF",
    mockupType:   "video",
    mockupPalette: ["#0a1f0a", "#0d2818", "#22C55E", "#00D4FF"],
    results:
      "1.8M organic views in 45 days. Brand recall score increased 67% post-campaign.",
  },

  /* ─── Video: Konnect Social Suite ─── */
  {
    id: "konnect-social",
    title: "Konnect Realty — Social Media Suite",
    client: "Konnect Realty LLP",
    category: "video",
    cardSize: "standard",
    tagline: "60+ branded social assets for a luxury real-estate launch",
    description:
      "Full social media content package for a high-end residential project launch: 8 short-form video ads, 24 carousel templates, 20 animated story templates, and a YouTube explainer video.",
    year: "2024",
    tags: ["After Effects", "Premiere Pro", "Canva Pro", "Social Design"],
    metrics: [
      { label: "Assets Made",    value: "60+"   },
      { label: "Enquiries",      value: "+220%" },
      { label: "Reel Views",     value: "640K"  },
    ],
    accentColor:  "#F97316",
    accentColor2: "#EC4899",
    mockupType:   "video",
    mockupPalette: ["#1a0520", "#2d0a3e", "#F97316", "#EC4899"],
    results:
      "Project enquiries increased 220% in the launch month. All 3 towers sold within 90 days of campaign go-live.",
  },
];
