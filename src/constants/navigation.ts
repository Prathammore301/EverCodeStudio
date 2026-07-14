import type { RouteKey } from "@/types/navigation";

export interface NavLink {
  label: string;
  route: RouteKey;
}

export const PRIMARY_NAV_LINKS: NavLink[] = [
  { label: "Home", route: "home" },
  { label: "Services", route: "services" },
  { label: "Portfolio", route: "portfolio" },
  { label: "Who We Are", route: "whoWeAre" },
  { label: "Contact", route: "contact" },
];

export interface FooterNavItem {
  label: string;
  route?: RouteKey;
  href?: string;
}

export interface FooterNavColumn {
  title: string;
  items: FooterNavItem[];
}

export const FOOTER_NAV_COLUMNS: FooterNavColumn[] = [
  {
    title: "Company",
    items: [
      { label: "Home", route: "home" },
      { label: "Who We Are", route: "whoWeAre" },
      { label: "Portfolio", route: "portfolio" },
      { label: "Contact", route: "contact" },
    ],
  },
  {
    title: "Software Services",
    items: [
      { label: "Enterprise ERP", route: "services" },
      { label: "Custom Software", route: "services" },
      { label: "SaaS Development", route: "services" },
      { label: "Restaurant POS", route: "services" },
      { label: "Web Applications", route: "services" },
      { label: "API Integration", route: "services" },
    ],
  },
  {
    title: "Web & Commerce",
    items: [
      { label: "Business Websites", route: "services" },
      { label: "Shopify Development", route: "services" },
      { label: "Software Maintenance", route: "services" },
      { label: "View Portfolio", route: "portfolio" },
    ],
  },
  {
    title: "Legal",
    items: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
      { label: "Cookie Policy", href: "/cookie-policy" },
    ],
  },
];

export const CONTACT_ITEMS = [
  {
    id: "email",
    label: "hello@evercodestudio.com",
    href: "mailto:hello@evercodestudio.com",
  },
  {
    id: "phone",
    label: "+91 90169 56789",
    href: "tel:+919016956789",
  },
  {
    id: "location",
    label: "Vadodara, Gujarat, India",
    href: null,
  },
] as const;
