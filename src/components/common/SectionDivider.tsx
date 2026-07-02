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
    <div className="px-6">
      <div
        className="mx-auto max-w-7xl"
        style={{
          height: "1px",
          background: `linear-gradient(90deg, transparent, ${color1}22, ${color2}22, transparent)`,
        }}
      />
    </div>
  );
}
