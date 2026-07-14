"use client";

import { motion } from "motion/react";
import {
  Database,
  Code2,
  Cloud,
  UtensilsCrossed,
  Globe,
  Layout,
  ShoppingBag,
  Plug,
  Wrench,
} from "lucide-react";

const services = [
  {
    Icon: Database,
    title: "Enterprise ERP Development",
    description:
      "Custom ERP platforms that unify operations, finance, inventory, and reporting into one system built for your workflows.",
    iconColor: "#00D4FF",
    bgColor: "rgba(0, 212, 255, 0.07)",
    borderColor: "rgba(0, 212, 255, 0.2)",
    tag: "Enterprise",
    span: "lg:col-span-2",
  },
  {
    Icon: Code2,
    title: "Custom Software Development",
    description:
      "Purpose-built applications for internal teams, client portals, and operational workflows — from MVP to production.",
    iconColor: "#7C3AED",
    bgColor: "rgba(124, 58, 237, 0.07)",
    borderColor: "rgba(124, 58, 237, 0.2)",
    tag: "Software",
    span: "",
  },
  {
    Icon: Cloud,
    title: "SaaS Product Development",
    description:
      "Multi-tenant SaaS platforms with authentication, billing readiness, and architecture designed for ongoing product growth.",
    iconColor: "#2563EB",
    bgColor: "rgba(37, 99, 235, 0.07)",
    borderColor: "rgba(37, 99, 235, 0.2)",
    tag: "SaaS",
    span: "",
  },
  {
    Icon: UtensilsCrossed,
    title: "Restaurant POS Systems",
    description:
      "Billing, kitchen orders, inventory, and outlet reporting in a tablet-first POS built for restaurants and food businesses.",
    iconColor: "#EC4899",
    bgColor: "rgba(236, 72, 153, 0.07)",
    borderColor: "rgba(236, 72, 153, 0.2)",
    tag: "POS",
    span: "",
  },
  {
    Icon: Globe,
    title: "Web Application Development",
    description:
      "Secure, maintainable web applications using React and Next.js — structured for daily business use and future expansion.",
    iconColor: "#2563EB",
    bgColor: "rgba(37, 99, 235, 0.07)",
    borderColor: "rgba(37, 99, 235, 0.2)",
    tag: "Web App",
    span: "",
  },
  {
    Icon: Layout,
    title: "Business Website Development",
    description:
      "Professional company websites with clear service pages, contact flows, and content structure that supports enquiries.",
    iconColor: "#7C3AED",
    bgColor: "rgba(124, 58, 237, 0.07)",
    borderColor: "rgba(124, 58, 237, 0.2)",
    tag: "Website",
    span: "",
  },
  {
    Icon: ShoppingBag,
    title: "Shopify Development",
    description:
      "Custom Shopify storefronts, theme work, and integrations for brands that need a dependable e-commerce foundation.",
    iconColor: "#22C55E",
    bgColor: "rgba(34, 197, 94, 0.07)",
    borderColor: "rgba(34, 197, 94, 0.22)",
    tag: "Shopify",
    span: "",
  },
  {
    Icon: Plug,
    title: "API Development & Integration",
    description:
      "REST APIs and system integrations that connect your software with payments, CRMs, and third-party platforms.",
    iconColor: "#F97316",
    bgColor: "rgba(249, 115, 22, 0.07)",
    borderColor: "rgba(249, 115, 22, 0.2)",
    tag: "API",
    span: "",
  },
  {
    Icon: Wrench,
    title: "Software Maintenance & Support",
    description:
      "Post-launch support, bug fixes, security updates, and incremental improvements for production systems.",
    iconColor: "#00D4FF",
    bgColor: "rgba(0, 212, 255, 0.07)",
    borderColor: "rgba(0, 212, 255, 0.2)",
    tag: "Support",
    span: "lg:col-span-2",
  },
];

function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[0];
  index: number;
}) {
  const { Icon } = service;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.55,
        delay: index * 0.055,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -5, transition: { duration: 0.22 } }}
      className={`group relative flex flex-col gap-4 overflow-hidden rounded-2xl p-6 ${service.span}`}
      style={{
        background: "rgba(255,255,255,0.72)",
        border: `1px solid ${service.borderColor}`,
        boxShadow: "0 4px 24px rgba(13,14,21,0.05), 0 1px 0 rgba(255,255,255,0.97) inset",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
      }}
    >
      <div className="glass-inner-highlight rounded-2xl" aria-hidden />
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(ellipse at 50% -10%, ${service.bgColor.replace("0.07", "0.22")} 0%, transparent 65%)`,
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-400 group-hover:opacity-100"
        style={{ border: `1.5px solid ${service.borderColor.replace("0.2", "0.4")}` }}
      />

      <div className="flex items-start justify-between gap-3">
        <div
          className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-110"
          style={{
            background: service.bgColor.replace("0.07", "0.16"),
            border: `1px solid ${service.borderColor}`,
          }}
        >
          <Icon size={20} style={{ color: service.iconColor }} />
        </div>

        <span
          className="flex-shrink-0 rounded-full px-2.5 py-1 text-xs font-medium"
          style={{
            background: service.bgColor.replace("0.07", "0.14"),
            border: `1px solid ${service.borderColor}`,
            color: service.iconColor,
          }}
        >
          {service.tag}
        </span>
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="leading-snug font-semibold text-[#0D0E15]">{service.title}</h3>
        <p className="text-sm leading-relaxed text-[#0D0E15]/55">{service.description}</p>
      </div>

      <div
        className="absolute right-6 bottom-0 left-6 h-px rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `linear-gradient(90deg, transparent, ${service.borderColor.replace("0.2", "0.5")}, transparent)`,
        }}
      />
    </motion.div>
  );
}

export function BentoGrid() {
  return (
    <section id="services" className="section-padding">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center sm:mb-16"
        >
          <p
            className="mb-4 text-[11px] font-semibold uppercase tracking-[0.14em]"
            style={{
              background: "linear-gradient(90deg, #00D4FF, #2563EB, #7C3AED)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            What We Build
          </p>
          <h2
            className="mb-5 text-3xl leading-[1.12] tracking-[-0.02em] text-[#0D0E15] sm:text-4xl lg:text-[2.75rem]"
            style={{ fontWeight: 800 }}
          >
            Software Engineering Services
          </h2>
          <p className="prose-width mx-auto text-base leading-relaxed text-[#0D0E15]/52 sm:text-lg sm:leading-[1.65]">
            ERP, SaaS, POS, web applications, and business websites — built as production systems, not templates.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
