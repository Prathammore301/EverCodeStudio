import { siteConfig } from "@/config/site.config";

export interface SocialLink {
  id: string;
  label: string;
  letters: string;
  href: string;
  color: string;
}

const linkedin = process.env.NEXT_PUBLIC_LINKEDIN_URL?.trim();
const github = process.env.NEXT_PUBLIC_GITHUB_URL?.trim();
const instagram = process.env.NEXT_PUBLIC_INSTAGRAM_URL?.trim();

/** Only links with real destinations are exposed — no placeholder `#` hrefs. */
export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "email",
    label: "Email",
    letters: "@",
    href: `mailto:${siteConfig.email}`,
    color: "#2563EB",
  },
  ...(linkedin
    ? [{ id: "linkedin", label: "LinkedIn", letters: "in", href: linkedin, color: "#0A66C2" }]
    : []),
  ...(github
    ? [{ id: "github", label: "GitHub", letters: "gh", href: github, color: "#181717" }]
    : []),
  ...(instagram
    ? [{ id: "instagram", label: "Instagram", letters: "ig", href: instagram, color: "#E1306C" }]
    : []),
];

export function getSocialProfileUrls(): string[] {
  return SOCIAL_LINKS.map((link) => link.href).filter((href) => href.startsWith("http"));
}

export const COMPANY_CONTACT = {
  email: siteConfig.email,
  emailHref: `mailto:${siteConfig.email}`,
  phone: siteConfig.phone,
  phoneHref: siteConfig.phoneHref,
  location: siteConfig.location,
} as const;
