import { cn } from "@/lib/cn";

interface EvercodeLogoProps {
  className?: string;
  showWordmark?: boolean;
  height?: number;
}

/** Inline SVG brand mark — no external image dependency */
export function EvercodeLogo({
  className,
  showWordmark = true,
  height = 32,
}: EvercodeLogoProps) {
  const markSize = height;
  const wordmarkHeight = height * 0.55;

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg
        width={markSize}
        height={markSize}
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
        className="flex-shrink-0"
      >
        <rect width="40" height="40" rx="10" fill="url(#ec-mark-grad)" />
        <path
          d="M11 12h18v4H11v-4zm0 7h14v4H11v-4zm0 7h10v4H11v-4z"
          fill="white"
          fillOpacity="0.92"
        />
        <defs>
          <linearGradient id="ec-mark-grad" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop stopColor="#00D4FF" />
            <stop offset="0.45" stopColor="#2563EB" />
            <stop offset="1" stopColor="#7C3AED" />
          </linearGradient>
        </defs>
      </svg>
      {showWordmark && (
        <span className="flex flex-col leading-none" style={{ height: wordmarkHeight }}>
          <span
            className="text-[15px] font-bold tracking-[-0.02em] text-[#0D0E15]"
            style={{ lineHeight: 1.1 }}
          >
            Evercode
          </span>
          <span
            className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0D0E15]/42"
            style={{ lineHeight: 1.2, marginTop: 2 }}
          >
            Studio
          </span>
        </span>
      )}
    </span>
  );
}
