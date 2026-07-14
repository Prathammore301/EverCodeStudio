import { BRAND_COLORS } from "@/constants/brand";

interface SectionDividerProps {
  color1?: string;
  color2?: string;
}

export function SectionDivider({
  color1 = BRAND_COLORS.purple,
  color2 = BRAND_COLORS.cyan,
}: SectionDividerProps) {
  return (
    <div className="relative py-3 sm:py-4" aria-hidden="true">
      {/* Ambient bridge — soft continuity between sections */}
      <div
        className="pointer-events-none absolute inset-x-0 top-1/2 mx-auto h-20 max-w-3xl -translate-y-1/2 opacity-60"
        style={{
          background: `radial-gradient(ellipse at 50% 50%, ${color1}06 0%, ${color2}04 40%, transparent 72%)`,
          filter: "blur(8px)",
        }}
      />
      <div className="relative px-5 sm:px-6">
        <div
          className="mx-auto max-w-7xl"
          style={{
            height: "1px",
            background: `linear-gradient(90deg, transparent 0%, ${color1}14 25%, ${color2}18 50%, ${color1}14 75%, transparent 100%)`,
            boxShadow: `0 0 24px ${color1}08`,
          }}
        />
      </div>
    </div>
  );
}
