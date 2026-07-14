import { siteConfig } from "@/config/site.config";

export const INQUIRY_TYPES = [
  { id: "new-project", label: "New Project", emoji: "🚀", desc: "Build something new" },
  { id: "support", label: "Existing Client Support", emoji: "🛠️", desc: "I'm already a client" },
  { id: "maintenance", label: "Software Maintenance", emoji: "🔧", desc: "Ongoing updates" },
  { id: "erp-support", label: "ERP Support", emoji: "📊", desc: "ERP / POS issue" },
  { id: "tech-issue", label: "Technical Issue", emoji: "⚡", desc: "Something's broken" },
  { id: "partnership", label: "Partnership", emoji: "🤝", desc: "Let's collaborate" },
  { id: "general", label: "General Inquiry", emoji: "💬", desc: "Just a question" },
  { id: "career", label: "Career Opportunity", emoji: "🎯", desc: "I want to join the team" },
];

export const SERVICE_CHIPS = [
  { id: "erp", label: "Enterprise ERP", accent: "#00D4FF", accent2: "#2563EB" },
  { id: "software", label: "Custom Software", accent: "#7C3AED", accent2: "#2563EB" },
  { id: "saas", label: "SaaS Product", accent: "#2563EB", accent2: "#7C3AED" },
  { id: "pos", label: "Restaurant POS", accent: "#EC4899", accent2: "#F97316" },
  { id: "webapp", label: "Web Application", accent: "#2563EB", accent2: "#00D4FF" },
  { id: "website", label: "Business Website", accent: "#7C3AED", accent2: "#EC4899" },
  { id: "shopify", label: "Shopify", accent: "#22C55E", accent2: "#16A34A" },
  { id: "api", label: "API Integration", accent: "#F97316", accent2: "#FBBF24" },
  { id: "maintenance", label: "Maintenance & Support", accent: "#00D4FF", accent2: "#7C3AED" },
];

export const PRIORITY_OPTIONS = [
  { id: "explore", label: "Just Exploring", icon: "🔍", sub: "No rush" },
  { id: "planning", label: "Planning Stage", icon: "📋", sub: "Next 3 months" },
  { id: "ready", label: "Ready to Start", icon: "⚡", sub: "This month" },
  { id: "urgent", label: "Urgent", icon: "🔥", sub: "ASAP" },
];

export const TIMELINE_OPTIONS = [
  { id: "asap", label: "< 2 weeks", sub: "Rush" },
  { id: "month", label: "1 month", sub: "Standard" },
  { id: "quarter", label: "1–3 months", sub: "Relaxed" },
  { id: "half", label: "3–6 months", sub: "Long-form" },
  { id: "year", label: "6+ months", sub: "Ongoing" },
];

export const BUDGET_MARKS = [
  { value: 0, label: "< $1K" },
  { value: 25, label: "$5K" },
  { value: 50, label: "$15K" },
  { value: 75, label: "$30K" },
  { value: 100, label: "$50K+" },
];

export const COMM_OPTIONS = [
  { id: "email", label: "Email", icon: "✉️" },
  { id: "call", label: "Video Call", icon: "🎥" },
  { id: "whatsapp", label: "WhatsApp", icon: "💬" },
  { id: "any", label: "Any works", icon: "👋" },
];

export const CONTACT_INFO = [
  {
    id: "phone",
    icon: "phone",
    label: "Phone",
    value: siteConfig.phone,
    href: siteConfig.phoneHref,
  },
  {
    id: "email",
    icon: "mail",
    label: "Email",
    value: "hello@evercodestudio.com",
    href: "mailto:hello@evercodestudio.com",
  },
  {
    id: "location",
    icon: "map-pin",
    label: "Based in",
    value: "Vadodara, Gujarat, India",
    href: null,
  },
  {
    id: "remote",
    icon: "globe",
    label: "Work Model",
    value: "Remote Worldwide",
    href: null,
  },
];

export const HOURS = [
  { day: "Monday – Saturday", time: "9:00 AM – 7:00 PM IST", active: true },
  { day: "Sunday", time: "Closed", active: false },
];
