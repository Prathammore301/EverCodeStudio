"use client";

import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { CATEGORIES, type Category } from "@/data/portfolio";
import { POLISH, glassSurface } from "@/constants/polish";

interface FilterBarProps {
  active: Category;
  onChange: (cat: Category) => void;
}

export function FilterBar({ active, onChange }: FilterBarProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current?.querySelector(`[data-cat="${active}"]`) as HTMLElement;
    el?.scrollIntoView({ inline: "center", behavior: "smooth", block: "nearest" });
  }, [active]);

  return (
    <div className="sticky top-4 z-40 flex justify-center px-4 py-2 pointer-events-none">
      <div
        ref={ref}
        className="pointer-events-auto relative flex items-center gap-1 p-1.5 overflow-x-auto rounded-full"
        style={{
          ...glassSurface({ elevated: true, opacity: 0.9 }),
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          WebkitOverflowScrolling: "touch",
        } as React.CSSProperties}
      >
        <div className="glass-inner-highlight rounded-full" aria-hidden />
        {CATEGORIES.map(({ key, label }) => {
          const isActive = active === key;
          return (
            <button
              key={key}
              data-cat={key}
              onClick={() => onChange(key)}
              className={`relative flex-shrink-0 px-5 py-2 rounded-full text-sm transition-colors duration-200 ${POLISH.focusRing}`}
              style={{
                color: isActive ? "#ffffff" : "rgba(13,14,21,0.6)",
                fontWeight: isActive ? 600 : 400,
              }}
            >
              {isActive && (
                <motion.div
                  layoutId="filter-pill"
                  className="absolute inset-0 rounded-full"
                  style={{
                    background:
                      "linear-gradient(135deg, #00D4FF 0%, #2563EB 40%, #7C3AED 70%, #EC4899 100%)",
                    boxShadow: "0 4px 16px rgba(124,58,237,0.35)",
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 35 }}
                />
              )}
              <span className="relative z-10">{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
