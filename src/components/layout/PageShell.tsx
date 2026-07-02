"use client";

import { usePathname } from "next/navigation";
import { ENGINEERING_GRID, FONT_FAMILY, PAGE_BACKGROUNDS } from "@/constants/brand";
import { getRouteKeyFromPathname } from "@/constants/routes";

interface PageShellProps {
  children: React.ReactNode;
}

export function PageShell({ children }: PageShellProps) {
  const pathname = usePathname();
  const routeKey = getRouteKeyFromPathname(pathname);
  const isHome = routeKey === "home";

  return (
    <div
      className="relative min-h-screen"
      style={{
        background: isHome ? PAGE_BACKGROUNDS.home : PAGE_BACKGROUNDS.default,
        color: "#0D0E15",
        fontFamily: FONT_FAMILY,
      }}
    >
      {isHome && (
        <div
          className="pointer-events-none fixed inset-0 z-0"
          style={{
            backgroundImage: ENGINEERING_GRID.backgroundImage,
            backgroundSize: ENGINEERING_GRID.backgroundSize,
          }}
        />
      )}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
