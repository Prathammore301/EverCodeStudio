import { siteConfig } from "@/config/site.config";
import { getSocialProfileUrls } from "@/constants/social";
import { ROUTES } from "@/constants/routes";
import { getAllProjectSlugs } from "@/data/portfolio";

export const sitemapRoutes = [
  { path: ROUTES.home, changeFrequency: "weekly" as const, priority: 1 },
  { path: ROUTES.services, changeFrequency: "monthly" as const, priority: 0.9 },
  { path: ROUTES.portfolio, changeFrequency: "monthly" as const, priority: 0.9 },
  ...getAllProjectSlugs().map((slug) => ({
    path: `/portfolio/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  })),
  { path: ROUTES.whoWeAre, changeFrequency: "monthly" as const, priority: 0.8 },
  { path: ROUTES.contact, changeFrequency: "monthly" as const, priority: 0.8 },
  { path: ROUTES.privacyPolicy, changeFrequency: "yearly" as const, priority: 0.3 },
  { path: ROUTES.termsAndConditions, changeFrequency: "yearly" as const, priority: 0.3 },
  { path: ROUTES.cookiePolicy, changeFrequency: "yearly" as const, priority: 0.3 },
];

export function getOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Vadodara",
      addressRegion: "Gujarat",
      addressCountry: "IN",
    },
    sameAs: getSocialProfileUrls(),
  };
}

export function getWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
    },
  };
}

export function getLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.name,
    url: siteConfig.url,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Vadodara",
      addressRegion: "Gujarat",
      addressCountry: "IN",
    },
    areaServed: "Worldwide",
    priceRange: "$$",
  };
}
