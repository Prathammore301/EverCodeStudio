import { siteConfig } from "@/config/site.config";

export interface SocialLink {
  id: string;
  label: string;
  letters: string;
  href: string;
  color: string;
}

/** Update social URLs here when real profiles are available. */
export const SOCIAL_LINKS: SocialLink[] = [
  { id: "x", label: "X (Twitter)", letters: "X", href: "#", color: "#000000" },
  { id: "linkedin", label: "LinkedIn", letters: "in", href: "#", color: "#0A66C2" },
  { id: "github", label: "GitHub", letters: "gh", href: "#", color: "#181717" },
  { id: "instagram", label: "Instagram", letters: "ig", href: "#", color: "#E1306C" },
  { id: "facebook", label: "Facebook", letters: "fb", href: "#", color: "#1877F2" },
  { id: "youtube", label: "YouTube", letters: "yt", href: "#", color: "#FF0000" },
];

export const COMPANY_CONTACT = {
  email: siteConfig.email,
  emailHref: `mailto:${siteConfig.email}`,
  phone: siteConfig.phone,
  phoneHref: siteConfig.phoneHref,
  location: siteConfig.location,
} as const;
