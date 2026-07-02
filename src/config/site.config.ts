export const siteConfig = {
  name: "Evercode Studio",
  legalName: "Evercode Studio",
  tagline: "Building solutions. Designing brands. Growing businesses.",
  description:
    "Evercode Studio is a premium software engineering company specializing in ERP systems, custom software, web development, Shopify, WordPress, and creative brand services.",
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
