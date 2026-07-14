import { cn } from "@/lib/cn";
import { glassSurface, innerHighlightStyle } from "@/constants/polish";

interface GlassSurfaceProps {
  children: React.ReactNode;
  className?: string;
  accent?: string;
  elevated?: boolean;
  as?: "div" | "article" | "section";
}

/** Reusable glass container with inner highlight — no layout opinions */
export function GlassSurface({
  children,
  className,
  accent,
  elevated,
  as: Tag = "div",
}: GlassSurfaceProps) {
  return (
    <Tag className={cn("relative overflow-hidden", className)} style={glassSurface({ accent, elevated })}>
      <div className="glass-inner-highlight" aria-hidden />
      {children}
    </Tag>
  );
}

export function GlassEdgeLight() {
  return <div className="glass-edge-light" aria-hidden />;
}

export function InputFocusStyle(focused: boolean, accent = "#7C3AED") {
  return {
    border: focused ? `1.5px solid ${accent}45` : "1.5px solid rgba(13,14,21,0.1)",
    background: focused ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.72)",
    boxShadow: focused
      ? `0 0 0 3px ${accent}12, 0 4px 16px rgba(13,14,21,0.04)`
      : "0 1px 2px rgba(13,14,21,0.03)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    transition: "border-color 0.2s, box-shadow 0.2s, background 0.2s",
  } as const;
}

export { innerHighlightStyle };
