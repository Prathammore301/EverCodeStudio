export type RouteKey =
  | "home"
  | "services"
  | "portfolio"
  | "whoWeAre"
  | "contact"
  | "privacyPolicy"
  | "termsAndConditions"
  | "cookiePolicy";

export const ROUTES: Record<RouteKey, string> = {
  home: "/",
  services: "/services",
  portfolio: "/portfolio",
  whoWeAre: "/who-we-are",
  contact: "/contact",
  privacyPolicy: "/privacy-policy",
  termsAndConditions: "/terms-and-conditions",
  cookiePolicy: "/cookie-policy",
};

export const STATIC_ROUTES = Object.values(ROUTES);

export function getRouteKeyFromPathname(pathname: string): RouteKey {
  switch (pathname) {
    case "/":
      return "home";
    case "/services":
      return "services";
    case "/portfolio":
      return "portfolio";
    case "/who-we-are":
      return "whoWeAre";
    case "/contact":
      return "contact";
    case "/privacy-policy":
      return "privacyPolicy";
    case "/terms-and-conditions":
      return "termsAndConditions";
    case "/cookie-policy":
      return "cookiePolicy";
    default:
      return "home";
  }
}
