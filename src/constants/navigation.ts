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
    title: "Development",
    items: [
      { label: "ERP Development", route: "services" },
      { label: "Custom Software", route: "services" },
      { label: "Web Development", route: "services" },
      { label: "Shopify Dev", route: "services" },
      { label: "WordPress Dev", route: "services" },
      { label: "API Integration", route: "services" },
    ],
  },
  {
    title: "Creative",
    items: [
      { label: "Brand Identity", route: "services" },
      { label: "UI/UX Design", route: "services" },
      { label: "Logo Design", route: "services" },
      { label: "Social Media Design", route: "services" },
      { label: "Video Editing", route: "services" },
      { label: "Motion Graphics", route: "services" },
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
