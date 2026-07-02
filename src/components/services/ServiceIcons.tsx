/** Premium 3-D glass icon for each service — pure SVG, no deps */

interface IconProps {
  accent: string;
  accent2: string;
  size?: number;
}

function GlassShell({
  accent,
  accent2,
  size = 56,
  children,
}: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 56 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={`g1-${accent.replace("#", "")}`} x1="0" y1="0" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={accent} stopOpacity="0.18" />
          <stop offset="100%" stopColor={accent2} stopOpacity="0.08" />
        </linearGradient>
        <linearGradient id={`g2-${accent.replace("#", "")}`} x1="0" y1="0" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={accent} />
          <stop offset="100%" stopColor={accent2} />
        </linearGradient>
        <filter id={`glow-${accent.replace("#", "")}`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      {/* Glass background */}
      <rect width="56" height="56" rx="16" fill={`url(#g1-${accent.replace("#", "")})`} />
      {/* Top-left glint */}
      <rect x="1" y="1" width="54" height="54" rx="15" fill="none"
        stroke="white" strokeOpacity="0.25" strokeWidth="1" />
      {/* Bottom-right edge */}
      <rect x="1" y="1" width="54" height="54" rx="15" fill="none"
        stroke={accent} strokeOpacity="0.15" strokeWidth="1" />
      {/* Inner gloss highlight */}
      <path d="M8 8 Q28 4 48 8 Q52 16 48 8" fill="white" fillOpacity="0.12" />
      {children}
    </svg>
  );
}

export function ERPIcon({ accent, accent2, size }: IconProps) {
  const id = accent.replace("#", "");
  return (
    <GlassShell accent={accent} accent2={accent2} size={size}>
      <g filter={`url(#glow-${id})`}>
        {/* Grid/database symbol */}
        <rect x="13" y="13" width="12" height="9" rx="2" fill={`url(#g2-${id})`} fillOpacity="0.9" />
        <rect x="31" y="13" width="12" height="9" rx="2" fill={`url(#g2-${id})`} fillOpacity="0.6" />
        <rect x="13" y="27" width="12" height="9" rx="2" fill={`url(#g2-${id})`} fillOpacity="0.6" />
        <rect x="31" y="27" width="12" height="9" rx="2" fill={`url(#g2-${id})`} fillOpacity="0.9" />
        <line x1="25" y1="17.5" x2="31" y2="17.5" stroke={accent} strokeWidth="1.5" strokeOpacity="0.7" />
        <line x1="19" y1="22" x2="19" y2="27" stroke={accent} strokeWidth="1.5" strokeOpacity="0.7" />
        <line x1="37" y1="22" x2="37" y2="27" stroke={accent2} strokeWidth="1.5" strokeOpacity="0.7" />
        <line x1="25" y1="31.5" x2="31" y2="31.5" stroke={accent2} strokeWidth="1.5" strokeOpacity="0.7" />
      </g>
    </GlassShell>
  );
}

export function SoftwareIcon({ accent, accent2, size }: IconProps) {
  const id = accent.replace("#", "");
  return (
    <GlassShell accent={accent} accent2={accent2} size={size}>
      <g filter={`url(#glow-${id})`}>
        {/* Code brackets */}
        <path d="M20 22 L14 28 L20 34" stroke={accent} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M36 22 L42 28 L36 34" stroke={accent2} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <line x1="30" y1="19" x2="26" y2="37" stroke={accent} strokeWidth="1.5" strokeOpacity="0.6" strokeLinecap="round" />
      </g>
    </GlassShell>
  );
}

export function WebIcon({ accent, accent2, size }: IconProps) {
  const id = accent.replace("#", "");
  return (
    <GlassShell accent={accent} accent2={accent2} size={size}>
      <g filter={`url(#glow-${id})`}>
        {/* Browser window */}
        <rect x="12" y="16" width="32" height="24" rx="3" fill="none" stroke={accent} strokeWidth="1.5" strokeOpacity="0.8" />
        <line x1="12" y1="22" x2="44" y2="22" stroke={accent} strokeWidth="1.2" strokeOpacity="0.5" />
        <circle cx="17" cy="19" r="1.2" fill={accent} fillOpacity="0.7" />
        <circle cx="22" cy="19" r="1.2" fill={accent2} fillOpacity="0.5" />
        <rect x="27" y="17.5" width="13" height="3" rx="1.5" fill={accent} fillOpacity="0.2" />
        {/* Content lines */}
        <rect x="16" y="26" width="18" height="2" rx="1" fill={accent} fillOpacity="0.6" />
        <rect x="16" y="30" width="12" height="2" rx="1" fill={accent2} fillOpacity="0.4" />
        <rect x="32" y="26" width="8" height="8" rx="2" fill={accent2} fillOpacity="0.25" />
      </g>
    </GlassShell>
  );
}

export function ShopifyIcon({ accent, accent2, size }: IconProps) {
  const id = accent.replace("#", "");
  return (
    <GlassShell accent={accent} accent2={accent2} size={size}>
      <g filter={`url(#glow-${id})`}>
        {/* Shopping bag */}
        <path d="M19 23 L20.5 38 L35.5 38 L37 23 Z" fill={accent} fillOpacity="0.25" stroke={accent} strokeWidth="1.4" />
        <path d="M23 23 C23 19 33 19 33 23" fill="none" stroke={accent2} strokeWidth="2" strokeLinecap="round" />
        <circle cx="24.5" cy="30.5" r="1.5" fill={accent2} fillOpacity="0.8" />
        <circle cx="31.5" cy="30.5" r="1.5" fill={accent2} fillOpacity="0.8" />
        <line x1="28" y1="28" x2="28" y2="34" stroke={accent} strokeWidth="1.3" strokeOpacity="0.6" />
      </g>
    </GlassShell>
  );
}

export function WordPressIcon({ accent, accent2, size }: IconProps) {
  const id = accent.replace("#", "");
  return (
    <GlassShell accent={accent} accent2={accent2} size={size}>
      <g filter={`url(#glow-${id})`}>
        {/* W mark */}
        <circle cx="28" cy="28" r="13" fill="none" stroke={accent} strokeWidth="1.5" strokeOpacity="0.6" />
        <path d="M18 24 L21 32 L24.5 24 L28 32 L31.5 24 L35 32 L38 24" fill="none" stroke={`url(#g2-${id})`} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </GlassShell>
  );
}

export function APIIcon({ accent, accent2, size }: IconProps) {
  const id = accent.replace("#", "");
  return (
    <GlassShell accent={accent} accent2={accent2} size={size}>
      <g filter={`url(#glow-${id})`}>
        {/* Node graph / integration */}
        <circle cx="20" cy="20" r="4" fill={accent} fillOpacity="0.85" />
        <circle cx="36" cy="20" r="4" fill={accent2} fillOpacity="0.85" />
        <circle cx="28" cy="35" r="4" fill={accent} fillOpacity="0.5" />
        <line x1="24" y1="20" x2="32" y2="20" stroke={accent} strokeWidth="1.8" strokeOpacity="0.6" />
        <line x1="22" y1="23" x2="25.5" y2="32" stroke={accent2} strokeWidth="1.5" strokeOpacity="0.5" />
        <line x1="34" y1="23" x2="30.5" y2="32" stroke={accent} strokeWidth="1.5" strokeOpacity="0.5" />
        <circle cx="28" cy="20" r="2" fill="white" fillOpacity="0.6" />
      </g>
    </GlassShell>
  );
}

export function AIIcon({ accent, accent2, size }: IconProps) {
  const id = accent.replace("#", "");
  return (
    <GlassShell accent={accent} accent2={accent2} size={size}>
      <g filter={`url(#glow-${id})`}>
        {/* Brain / circuit hybrid */}
        <circle cx="28" cy="28" r="8" fill="none" stroke={`url(#g2-${id})`} strokeWidth="1.8" />
        <circle cx="28" cy="28" r="3" fill={accent} fillOpacity="0.7" />
        {/* Circuit lines */}
        <line x1="28" y1="16" x2="28" y2="20" stroke={accent} strokeWidth="1.5" strokeOpacity="0.7" />
        <line x1="28" y1="36" x2="28" y2="40" stroke={accent2} strokeWidth="1.5" strokeOpacity="0.7" />
        <line x1="16" y1="28" x2="20" y2="28" stroke={accent} strokeWidth="1.5" strokeOpacity="0.7" />
        <line x1="36" y1="28" x2="40" y2="28" stroke={accent2} strokeWidth="1.5" strokeOpacity="0.7" />
        <circle cx="28" cy="15" r="2" fill={accent} fillOpacity="0.8" />
        <circle cx="28" cy="41" r="2" fill={accent2} fillOpacity="0.8" />
        <circle cx="15" cy="28" r="2" fill={accent} fillOpacity="0.8" />
        <circle cx="41" cy="28" r="2" fill={accent2} fillOpacity="0.8" />
      </g>
    </GlassShell>
  );
}

export function BrandIcon({ accent, accent2, size }: IconProps) {
  const id = accent.replace("#", "");
  return (
    <GlassShell accent={accent} accent2={accent2} size={size}>
      <g filter={`url(#glow-${id})`}>
        {/* Diamond / gem shape */}
        <polygon points="28,13 40,24 28,43 16,24" fill={accent} fillOpacity="0.2" stroke={`url(#g2-${id})`} strokeWidth="1.5" />
        <polygon points="28,13 40,24 28,24 16,24" fill={accent2} fillOpacity="0.25" />
        <line x1="28" y1="24" x2="28" y2="43" stroke={accent} strokeWidth="1.2" strokeOpacity="0.4" />
        <line x1="16" y1="24" x2="28" y2="24" stroke={accent2} strokeWidth="1" strokeOpacity="0.4" />
        <line x1="40" y1="24" x2="28" y2="24" stroke={accent} strokeWidth="1" strokeOpacity="0.4" />
      </g>
    </GlassShell>
  );
}

export function UIUXIcon({ accent, accent2, size }: IconProps) {
  const id = accent.replace("#", "");
  return (
    <GlassShell accent={accent} accent2={accent2} size={size}>
      <g filter={`url(#glow-${id})`}>
        {/* Wireframe / layout */}
        <rect x="13" y="14" width="30" height="22" rx="2" fill="none" stroke={accent} strokeWidth="1.4" strokeOpacity="0.7" />
        <rect x="13" y="38" width="14" height="5" rx="1.5" fill={accent} fillOpacity="0.4" />
        <rect x="29" y="38" width="14" height="5" rx="1.5" fill={accent2} fillOpacity="0.4" />
        <rect x="16" y="17" width="10" height="8" rx="1.5" fill={accent} fillOpacity="0.35" />
        <line x1="29" y1="19" x2="40" y2="19" stroke={accent2} strokeWidth="1.3" strokeOpacity="0.6" />
        <line x1="29" y1="22" x2="37" y2="22" stroke={accent} strokeWidth="1.1" strokeOpacity="0.45" />
        <rect x="16" y="28" width="24" height="2" rx="1" fill={accent} fillOpacity="0.4" />
        <rect x="16" y="32" width="18" height="2" rx="1" fill={accent2} fillOpacity="0.3" />
      </g>
    </GlassShell>
  );
}

export function LogoIcon({ accent, accent2, size }: IconProps) {
  const id = accent.replace("#", "");
  return (
    <GlassShell accent={accent} accent2={accent2} size={size}>
      <g filter={`url(#glow-${id})`}>
        {/* Pen / nib tool */}
        <path d="M28 14 L38 24 L28 42 L18 24 Z" fill={accent} fillOpacity="0.2" stroke={`url(#g2-${id})`} strokeWidth="1.6" />
        <path d="M28 14 L34 20" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeOpacity="0.8" />
        <path d="M28 14 L22 20" stroke={accent2} strokeWidth="2" strokeLinecap="round" strokeOpacity="0.8" />
        <circle cx="28" cy="42" r="2.5" fill={accent2} fillOpacity="0.8" />
        <line x1="18" y1="24" x2="38" y2="24" stroke={accent} strokeWidth="1" strokeOpacity="0.35" />
      </g>
    </GlassShell>
  );
}

export function SocialIcon({ accent, accent2, size }: IconProps) {
  const id = accent.replace("#", "");
  return (
    <GlassShell accent={accent} accent2={accent2} size={size}>
      <g filter={`url(#glow-${id})`}>
        {/* Chat bubbles */}
        <rect x="12" y="14" width="22" height="16" rx="4" fill={accent} fillOpacity="0.25" stroke={accent} strokeWidth="1.4" />
        <path d="M16 30 L12 35 L20 32" fill={accent} fillOpacity="0.5" />
        <rect x="22" y="26" width="22" height="14" rx="4" fill={accent2} fillOpacity="0.2" stroke={accent2} strokeWidth="1.3" />
        <path d="M40 40 L44 43 L36 42" fill={accent2} fillOpacity="0.4" />
      </g>
    </GlassShell>
  );
}

export function PosterIcon({ accent, accent2, size }: IconProps) {
  const id = accent.replace("#", "");
  return (
    <GlassShell accent={accent} accent2={accent2} size={size}>
      <g filter={`url(#glow-${id})`}>
        {/* Poster layout */}
        <rect x="14" y="12" width="28" height="32" rx="3" fill={accent} fillOpacity="0.12" stroke={accent} strokeWidth="1.4" />
        <rect x="17" y="15" width="22" height="12" rx="2" fill={accent} fillOpacity="0.3" />
        <line x1="17" y1="31" x2="39" y2="31" stroke={accent2} strokeWidth="2" strokeLinecap="round" strokeOpacity="0.7" />
        <rect x="17" y="34" width="14" height="2" rx="1" fill={accent} fillOpacity="0.5" />
        <rect x="17" y="38" width="10" height="2" rx="1" fill={accent2} fillOpacity="0.4" />
      </g>
    </GlassShell>
  );
}

export function VideoIcon({ accent, accent2, size }: IconProps) {
  const id = accent.replace("#", "");
  return (
    <GlassShell accent={accent} accent2={accent2} size={size}>
      <g filter={`url(#glow-${id})`}>
        {/* Film frame */}
        <rect x="12" y="17" width="24" height="22" rx="3" fill="none" stroke={accent} strokeWidth="1.5" strokeOpacity="0.8" />
        {/* Play triangle */}
        <path d="M21 23 L32 28 L21 33 Z" fill={`url(#g2-${id})`} fillOpacity="0.9" />
        {/* Camera lens */}
        <path d="M36 22 L44 19 L44 37 L36 34 Z" fill={accent2} fillOpacity="0.4" stroke={accent2} strokeWidth="1.2" />
        <rect x="12" y="17" width="3" height="4" rx="1" fill={accent2} fillOpacity="0.5" />
        <rect x="12" y="35" width="3" height="4" rx="1" fill={accent2} fillOpacity="0.5" />
      </g>
    </GlassShell>
  );
}

export function MotionIcon({ accent, accent2, size }: IconProps) {
  const id = accent.replace("#", "");
  return (
    <GlassShell accent={accent} accent2={accent2} size={size}>
      <g filter={`url(#glow-${id})`}>
        {/* Motion paths */}
        <circle cx="28" cy="28" r="8" fill={accent} fillOpacity="0.2" stroke={`url(#g2-${id})`} strokeWidth="1.6" />
        <circle cx="28" cy="28" r="3.5" fill={accent} fillOpacity="0.7" />
        {/* Orbital rings */}
        <ellipse cx="28" cy="28" rx="14" ry="6" fill="none" stroke={accent} strokeWidth="1.2" strokeOpacity="0.35" strokeDasharray="3 2" />
        <ellipse cx="28" cy="28" rx="6" ry="14" fill="none" stroke={accent2} strokeWidth="1.2" strokeOpacity="0.35" strokeDasharray="3 2" />
        {/* Speed lines */}
        <line x1="14" y1="22" x2="10" y2="20" stroke={accent} strokeWidth="1.5" strokeOpacity="0.5" strokeLinecap="round" />
        <line x1="14" y1="26" x2="8" y2="26" stroke={accent2} strokeWidth="1.2" strokeOpacity="0.4" strokeLinecap="round" />
        <line x1="14" y1="30" x2="10" y2="32" stroke={accent} strokeWidth="1" strokeOpacity="0.3" strokeLinecap="round" />
      </g>
    </GlassShell>
  );
}

type IconType = "erp" | "software" | "web" | "shopify" | "wordpress" | "api" |
               "brand" | "uiux" | "logo" | "social" | "poster" | "video" | "motion";

const ICON_MAP: Record<IconType, React.ComponentType<IconProps>> = {
  erp: ERPIcon,
  software: SoftwareIcon,
  web: WebIcon,
  shopify: ShopifyIcon,
  wordpress: WordPressIcon,
  api: APIIcon,
  brand: BrandIcon,
  uiux: UIUXIcon,
  logo: LogoIcon,
  social: SocialIcon,
  poster: PosterIcon,
  video: VideoIcon,
  motion: MotionIcon,
};

import React from "react";

export function ServiceIcon({ type, accent, accent2, size = 56 }: { type: IconType } & IconProps) {
  const Comp = ICON_MAP[type];
  return <Comp accent={accent} accent2={accent2} size={size} />;
}
