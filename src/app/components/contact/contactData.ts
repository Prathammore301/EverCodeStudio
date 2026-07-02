export const INQUIRY_TYPES = [
  { id: "new-project",   label: "New Project",            emoji: "🚀", desc: "Build something new"      },
  { id: "support",       label: "Existing Client Support", emoji: "🛠️", desc: "I'm already a client"    },
  { id: "maintenance",   label: "Website Maintenance",    emoji: "🔧", desc: "Ongoing updates"          },
  { id: "erp-support",   label: "ERP Support",            emoji: "📊", desc: "ERP / POS issue"          },
  { id: "tech-issue",    label: "Technical Issue",        emoji: "⚡", desc: "Something's broken"       },
  { id: "partnership",   label: "Partnership",            emoji: "🤝", desc: "Let's collaborate"        },
  { id: "general",       label: "General Inquiry",        emoji: "💬", desc: "Just a question"          },
  { id: "career",        label: "Career Opportunity",     emoji: "🎯", desc: "I want to join the team"  },
];

export const SERVICE_CHIPS = [
  { id: "erp",       label: "ERP System",       accent: "#00D4FF", accent2: "#2563EB" },
  { id: "software",  label: "Custom Software",  accent: "#7C3AED", accent2: "#2563EB" },
  { id: "web",       label: "Web Development",  accent: "#2563EB", accent2: "#00D4FF" },
  { id: "shopify",   label: "Shopify",          accent: "#22C55E", accent2: "#16A34A" },
  { id: "wordpress", label: "WordPress",        accent: "#2563EB", accent2: "#7C3AED" },
  { id: "uiux",      label: "UI/UX Design",     accent: "#7C3AED", accent2: "#EC4899" },
  { id: "branding",  label: "Branding",         accent: "#EC4899", accent2: "#7C3AED" },
  { id: "logo",      label: "Logo Design",      accent: "#F97316", accent2: "#FBBF24" },
  { id: "social",    label: "Social Media",     accent: "#EC4899", accent2: "#F97316" },
  { id: "video",     label: "Video Editing",    accent: "#F97316", accent2: "#EC4899" },
  { id: "video",      label: "Video Editing",    accent: "#F97316", accent2: "#EC4899" },
];

export const PRIORITY_OPTIONS = [
  { id: "explore",  label: "Just Exploring",  icon: "🔍", sub: "No rush"     },
  { id: "planning", label: "Planning Stage",  icon: "📋", sub: "Next 3 months" },
  { id: "ready",    label: "Ready to Start",  icon: "⚡", sub: "This month"  },
  { id: "urgent",   label: "Urgent",          icon: "🔥", sub: "ASAP"        },
];

export const TIMELINE_OPTIONS = [
  { id: "asap",    label: "< 2 weeks",  sub: "Rush"      },
  { id: "month",   label: "1 month",   sub: "Standard"  },
  { id: "quarter", label: "1–3 months",sub: "Relaxed"   },
  { id: "half",    label: "3–6 months",sub: "Long-form"  },
  { id: "year",    label: "6+ months", sub: "Ongoing"   },
];

export const BUDGET_MARKS = [
  { value: 0,   label: "< $1K"  },
  { value: 25,  label: "$5K"    },
  { value: 50,  label: "$15K"   },
  { value: 75,  label: "$30K"   },
  { value: 100, label: "$50K+"  },
];

export const COMM_OPTIONS = [
  { id: "email",  label: "Email",         icon: "✉️"  },
  { id: "call",   label: "Video Call",    icon: "🎥"  },
  { id: "whatsapp", label: "WhatsApp",    icon: "💬"  },
  { id: "any",    label: "Any works",     icon: "👋"  },
];

export const CONTACT_INFO = [
  { id: "email",    icon: "mail",    label: "Email",         value: "hello@evercodestudio.com", href: "mailto:hello@evercodestudio.com" },
  { id: "location", icon: "map-pin", label: "Based in",      value: "Vadodara, Gujarat, India",  href: null },
  { id: "remote",   icon: "globe",   label: "Work Model",    value: "Remote Worldwide",          href: null },
];

export const SOCIAL_LINKS = [
  { id: "twitter",   label: "X / Twitter", letters: "X",  color: "#000000" },
  { id: "linkedin",  label: "LinkedIn",    letters: "in", color: "#0A66C2" },
  { id: "dribbble",  label: "Dribbble",    letters: "dr", color: "#EA4C89" },
  { id: "github",    label: "GitHub",      letters: "gh", color: "#181717" },
  { id: "instagram", label: "Instagram",   letters: "ig", color: "#E1306C" },
];

export const HOURS = [
  { day: "Monday – Saturday", time: "9:00 AM – 7:00 PM IST", active: true  },
  { day: "Sunday",            time: "Closed",                  active: false },
];
