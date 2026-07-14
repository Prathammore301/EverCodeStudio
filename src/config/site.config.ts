export const siteConfig = {
  name: "Evercode Studio",
  legalName: "Evercode Studio",
  tagline: "Custom business software, engineered for long-term growth.",
  description:
    "Evercode Studio builds ERP systems, SaaS platforms, POS solutions, web applications, and business websites for companies that need reliable, maintainable software.",
  url: "https://evercodestudio.com",
  locale: "en_US",
  email: "hello@evercodestudio.com",
  phone: "+91 90169 56789",
  phoneHref: "tel:+919016956789",
  location: "Vadodara, Gujarat, India",
  workModel: "Remote Worldwide",
  copyright: "Evercode Studio. All rights reserved.",
} as const;

export type SiteConfig = typeof siteConfig;
