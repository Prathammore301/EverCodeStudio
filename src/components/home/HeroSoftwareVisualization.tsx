"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { glassSurface, glassHoverShadow } from "@/constants/polish";
import {
  Layers,
  Users,
  UserCog,
  Package,
  Wallet,
  FolderKanban,
  CreditCard,
  Globe,
  Smartphone,
  BarChart3,
  GitBranch,
  Cloud,
  Database,
  Bell,
  FileBarChart,
  type LucideIcon,
} from "lucide-react";

interface EcosystemNode {
  id: string;
  label: string;
  icon: LucideIcon;
  color: string;
  x: number;
  y: number;
  ring: 1 | 2;
}

const HUB = { id: "erp", label: "ERP Core", icon: Layers, color: "#00D4FF", x: 50, y: 50 };

const SATELLITES: EcosystemNode[] = [
  { id: "crm", label: "CRM", icon: Users, color: "#2563EB", x: 50, y: 14, ring: 1 },
  { id: "hr", label: "HR", icon: UserCog, color: "#7C3AED", x: 76, y: 16, ring: 1 },
  { id: "inventory", label: "Inventory", icon: Package, color: "#F97316", x: 90, y: 36, ring: 1 },
  { id: "finance", label: "Finance", icon: Wallet, color: "#22C55E", x: 90, y: 64, ring: 1 },
  { id: "projects", label: "Projects", icon: FolderKanban, color: "#2563EB", x: 76, y: 84, ring: 1 },
  { id: "pos", label: "POS", icon: CreditCard, color: "#EC4899", x: 50, y: 90, ring: 1 },
  { id: "website", label: "Website", icon: Globe, color: "#7C3AED", x: 24, y: 84, ring: 1 },
  { id: "mobile", label: "Mobile App", icon: Smartphone, color: "#00D4FF", x: 10, y: 64, ring: 1 },
  { id: "analytics", label: "Analytics", icon: BarChart3, color: "#22C55E", x: 10, y: 36, ring: 1 },
  { id: "api", label: "API", icon: GitBranch, color: "#F97316", x: 24, y: 16, ring: 1 },
  { id: "cloud", label: "Cloud", icon: Cloud, color: "#7C3AED", x: 62, y: 6, ring: 2 },
  { id: "database", label: "Database", icon: Database, color: "#2563EB", x: 38, y: 6, ring: 2 },
  { id: "users", label: "Users", icon: Users, color: "#00D4FF", x: 4, y: 50, ring: 2 },
  { id: "notifications", label: "Notifications", icon: Bell, color: "#EC4899", x: 96, y: 50, ring: 2 },
  { id: "reports", label: "Reports", icon: FileBarChart, color: "#2563EB", x: 65, y: 93, ring: 2 },
];

const ALL_NODES = [HUB, ...SATELLITES];
const CONNECTIONS: [string, string][] = SATELLITES.map((n) => ["erp", n.id] as [string, string]);

const MOBILE_NODES = ["crm", "finance", "pos", "api", "analytics", "reports"] as const;

function getNode(id: string) {
  return ALL_NODES.find((n) => n.id === id)!;
}

function FlowDot({
  x1,
  y1,
  x2,
  y2,
  delay,
  color,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  delay: number;
  color: string;
}) {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) return null;

  return (
    <motion.circle
      r="0.55"
      fill={color}
      fillOpacity="0.7"
      initial={{ cx: x1, cy: y1, opacity: 0 }}
      animate={{
        cx: [x1, x2, x1],
        cy: [y1, y2, y1],
        opacity: [0, 0.8, 0],
      }}
      transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay }}
    />
  );
}

function ConnectionLayer({
  activeId,
  nodes,
  connections,
}: {
  activeId: string | null;
  nodes: typeof ALL_NODES;
  connections: [string, string][];
}) {
  const reduceMotion = useReducedMotion();
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));

  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" aria-hidden>
      <defs>
        <linearGradient id="eco-line" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.1" />
          <stop offset="50%" stopColor="#7C3AED" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#2563EB" stopOpacity="0.1" />
        </linearGradient>
        <radialGradient id="hub-pulse">
          <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#00D4FF" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Hub pulse ring */}
      <motion.circle
        cx="50"
        cy="50"
        r="8"
        fill="url(#hub-pulse)"
        animate={reduceMotion ? undefined : { r: [8, 14, 8], opacity: [0.4, 0.15, 0.4] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      {connections.map(([from, to], i) => {
        const a = nodeMap.get(from);
        const b = nodeMap.get(to);
        if (!a || !b) return null;
        const lit = activeId === from || activeId === to;

        return (
          <g key={`${from}-${to}`}>
            <motion.line
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke={lit ? "#7C3AED" : "url(#eco-line)"}
              strokeWidth={lit ? 0.22 : 0.14}
              strokeOpacity={lit ? 0.55 : 0.3}
              strokeDasharray="1.2 1.8"
              animate={
                reduceMotion
                  ? undefined
                  : { strokeDashoffset: [0, -6], opacity: lit ? [0.5, 0.75, 0.5] : [0.2, 0.38, 0.2] }
              }
              transition={{
                strokeDashoffset: { duration: 2.5, repeat: Infinity, ease: "linear", delay: i * 0.08 },
                opacity: { duration: 3.5, repeat: Infinity, delay: i * 0.15 },
              }}
            />
            <FlowDot x1={a.x} y1={a.y} x2={b.x} y2={b.y} delay={i * 0.25} color={b.color} />
          </g>
        );
      })}
    </svg>
  );
}

function EcosystemNodeCard({
  node,
  isHub,
  isActive,
  onHover,
  delay,
  compact,
}: {
  node: (typeof ALL_NODES)[number];
  isHub?: boolean;
  isActive: boolean;
  onHover: (id: string | null) => void;
  delay: number;
  compact?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const Icon = node.icon;

  return (
    <motion.div
      className="absolute z-10"
      style={{ left: `${node.x}%`, top: `${node.y}%`, transform: "translate(-50%, -50%)" }}
      initial={{ opacity: 0, scale: 0.88 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.button
        type="button"
        className="focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:ring-offset-2"
        onMouseEnter={() => onHover(node.id)}
        onMouseLeave={() => onHover(null)}
        onFocus={() => onHover(node.id)}
        onBlur={() => onHover(null)}
        animate={reduceMotion ? undefined : { y: isHub ? [0, -3, 0] : [0, -5, 0] }}
        transition={{ duration: 4 + delay * 0.5, repeat: Infinity, ease: "easeInOut", delay }}
        whileHover={reduceMotion ? undefined : { scale: 1.06 }}
        aria-label={node.label}
      >
        <div
          className={`relative flex items-center gap-2 overflow-hidden rounded-2xl transition-all duration-350 ${
            isHub ? "px-4 py-3 sm:px-5 sm:py-3.5" : compact ? "px-2 py-1.5" : "px-2.5 py-2"
          }`}
          style={{
            ...glassSurface({ accent: node.color, elevated: isActive || isHub, opacity: isActive ? 0.92 : 0.8 }),
            boxShadow: isActive ? glassHoverShadow(node.color) : glassSurface({ accent: node.color }).boxShadow,
            minWidth: isHub ? 130 : compact ? 72 : 88,
          }}
        >
          <div className="glass-inner-highlight rounded-2xl" aria-hidden />
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-px"
            style={{ background: `linear-gradient(90deg, transparent, ${node.color}50, transparent)` }}
          />
          <div
            className={`flex flex-shrink-0 items-center justify-center rounded-xl ${isHub ? "h-9 w-9 sm:h-10 sm:w-10" : "h-6 w-6 sm:h-7 sm:w-7"}`}
            style={{
              background: `linear-gradient(135deg, ${node.color}18, ${node.color}08)`,
              border: `1px solid ${node.color}25`,
            }}
          >
            <Icon size={isHub ? 18 : 12} style={{ color: node.color }} aria-hidden />
          </div>
          <span
            className={`whitespace-nowrap font-semibold text-[#0D0E15] ${isHub ? "text-sm sm:text-base" : "text-[10px] sm:text-xs"}`}
          >
            {node.label}
          </span>
          {isHub && (
            <motion.span
              className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full"
              style={{ background: "#22C55E" }}
              animate={reduceMotion ? undefined : { scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          )}
        </div>
      </motion.button>
    </motion.div>
  );
}

function DesktopEcosystem() {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <div className="relative mx-auto hidden aspect-[16/10] w-full max-w-6xl sm:block" style={{ maxHeight: "min(480px, 56vw)" }}>
      <ConnectionLayer activeId={activeId} nodes={ALL_NODES} connections={CONNECTIONS} />
      <EcosystemNodeCard node={HUB} isHub isActive={activeId === "erp"} onHover={setActiveId} delay={0.2} />
      {SATELLITES.map((node, i) => (
        <EcosystemNodeCard
          key={node.id}
          node={node}
          isActive={activeId === node.id}
          onHover={setActiveId}
          delay={0.25 + i * 0.04}
        />
      ))}
    </div>
  );
}

function MobileEcosystem() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const mobileLayout = [
    { ...HUB, x: 50, y: 48 },
    ...MOBILE_NODES.map((id, i) => {
      const n = getNode(id);
      const angle = (i / MOBILE_NODES.length) * Math.PI * 2 - Math.PI / 2;
      return { ...n, x: 50 + Math.cos(angle) * 38, y: 48 + Math.sin(angle) * 36 };
    }),
  ];
  const mobileConnections = MOBILE_NODES.map((id) => ["erp", id] as [string, string]);

  return (
    <div className="relative mx-auto h-[300px] w-full max-w-sm sm:hidden">
      <ConnectionLayer activeId={activeId} nodes={mobileLayout} connections={mobileConnections} />
      {mobileLayout.map((node, i) => (
        <EcosystemNodeCard
          key={node.id}
          node={node}
          isHub={node.id === "erp"}
          isActive={activeId === node.id}
          onHover={setActiveId}
          delay={0.15 + i * 0.06}
          compact={node.id !== "erp"}
        />
      ))}
    </div>
  );
}

export function HeroSoftwareVisualization({ parallaxX = 0, parallaxY = 0 }: { parallaxX?: number; parallaxY?: number }) {
  const reduceMotion = useReducedMotion();
  const px = reduceMotion ? 0 : parallaxX;
  const py = reduceMotion ? 0 : parallaxY;

  return (
    <motion.div
      className="relative mt-10 w-full sm:mt-12"
      initial={{ opacity: 0, y: 32, filter: "blur(8px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
      style={{ transform: `translate(${px * 6}px, ${py * 4}px)` }}
      role="img"
      aria-label="Connected software ecosystem with ERP Core linked to CRM, HR, Inventory, Finance, POS, Analytics, API, Cloud, and other business modules"
    >
      <MobileEcosystem />
      <DesktopEcosystem />
    </motion.div>
  );
}
