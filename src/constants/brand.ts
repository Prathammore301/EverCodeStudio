export const BRAND_COLORS = {
  text: "#0D0E15",
  cyan: "#00D4FF",
  blue: "#2563EB",
  purple: "#7C3AED",
  pink: "#EC4899",
  orange: "#F97316",
  yellow: "#FBBF24",
  green: "#22C55E",
  bgLight: "#F8F9FA",
  bgWhite: "#ffffff",
} as const;

export const BRAND_GRADIENT =
  "linear-gradient(135deg, #00D4FF 0%, #2563EB 35%, #7C3AED 65%, #EC4899 100%)";

export const BRAND_GRADIENT_H =
  "linear-gradient(90deg, #00D4FF, #2563EB, #7C3AED, #EC4899)";

export const CONTENT_MAX_WIDTH = 1152;

export const FONT_FAMILY = "'Inter', system-ui, -apple-system, sans-serif";

export const ENGINEERING_GRID = {
  backgroundImage: `
    linear-gradient(rgba(13,14,21,0.026) 1px, transparent 1px),
    linear-gradient(90deg, rgba(13,14,21,0.026) 1px, transparent 1px)
  `,
  backgroundSize: "48px 48px",
} as const;

export const PAGE_BACKGROUNDS = {
  home: BRAND_COLORS.bgLight,
  default: BRAND_COLORS.bgWhite,
} as const;
