/** Premium visual polish tokens — Phase 6. Layout-agnostic refinement only. */

export const POLISH = {
  /** Consistent section rhythm */
  section: {
    y: "px-5 py-20 sm:px-6 sm:py-24 lg:py-28",
    yCompact: "px-5 py-16 sm:px-6 sm:py-20 lg:py-24",
    x: "px-5 sm:px-6",
    container: "container mx-auto max-w-7xl",
    containerNarrow: "container mx-auto max-w-6xl",
    containerWide: "container mx-auto max-w-5xl",
  },

  /** Typography scale */
  type: {
    display:
      "text-[2.25rem] leading-[1.06] tracking-[-0.025em] sm:text-5xl sm:leading-[1.05] md:text-6xl lg:text-[4rem] lg:leading-[1.02]",
    sectionTitle: "text-3xl leading-[1.12] tracking-[-0.02em] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]",
    sectionSubtitle: "text-base leading-relaxed text-[#0D0E15]/52 sm:text-lg sm:leading-[1.65]",
    body: "text-[15px] leading-[1.65] text-[#0D0E15]/58 sm:text-base sm:leading-[1.7]",
    bodyMuted: "text-sm leading-relaxed text-[#0D0E15]/50",
    label: "text-[11px] font-semibold uppercase tracking-[0.14em]",
    caption: "text-xs leading-relaxed text-[#0D0E15]/42",
  },

  /** Icon consistency */
  icon: {
    sm: 16,
    md: 18,
    lg: 20,
    xl: 22,
    stroke: 2,
  },

  /** Focus ring — accessibility */
  focusRing:
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-white",

  /** Motion */
  ease: [0.16, 1, 0.3, 1] as const,
  hoverLift: { y: -5, transition: { duration: 0.28, ease: [0.16, 1, 0.3, 1] } },
  hoverLiftSubtle: { y: -3, transition: { duration: 0.24 } },
} as const;

/** Layered glass surface styles */
export function glassSurface(opts?: { accent?: string; elevated?: boolean; opacity?: number }) {
  const bg = opts?.opacity ?? 0.78;
  const accent = opts?.accent;
  return {
    background: `rgba(255,255,255,${bg})`,
    backdropFilter: "blur(20px)",
    WebkitBackdropFilter: "blur(20px)",
    border: accent
      ? `1px solid rgba(255,255,255,0.92)`
      : "1px solid rgba(255,255,255,0.9)",
    boxShadow: opts?.elevated
      ? `0 16px 48px rgba(13,14,21,0.08), 0 1px 0 rgba(255,255,255,0.98) inset, 0 0 0 1px ${accent ? `${accent}14` : "rgba(13,14,21,0.04)"}`
      : `0 4px 24px rgba(13,14,21,0.05), 0 1px 0 rgba(255,255,255,0.97) inset, 0 0 0 1px ${accent ? `${accent}10` : "rgba(13,14,21,0.035)"}`,
  } as const;
}

export function glassHoverShadow(accent: string) {
  return `0 16px 48px ${accent}16, 0 8px 24px rgba(13,14,21,0.06), 0 1px 0 rgba(255,255,255,0.98) inset`;
}

export function cardSurface(hovered: boolean, accent?: string) {
  return {
    ...glassSurface({ accent, elevated: hovered, opacity: hovered ? 0.88 : 0.82 }),
    transition: "box-shadow 0.35s ease, border-color 0.35s ease, transform 0.35s ease",
  };
}

export function primaryButtonShadow(intensity: "default" | "hover" = "default") {
  return intensity === "hover"
    ? "0 10px 36px rgba(124,58,237,0.38), 0 1px 0 rgba(255,255,255,0.25) inset"
    : "0 6px 28px rgba(124,58,237,0.3), 0 1px 0 rgba(255,255,255,0.2) inset";
}

export function innerHighlightStyle() {
  return {
    background: "linear-gradient(180deg, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0.08) 28%, transparent 52%)",
  } as const;
}

export function sectionLabelGradient(from: string, to: string) {
  return {
    background: `linear-gradient(90deg, ${from}, ${to})`,
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  } as const;
}
