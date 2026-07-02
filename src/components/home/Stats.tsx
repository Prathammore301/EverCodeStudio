"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";

const stats = [
  {
    value: 15,
    suffix: "+",
    label: "Projects Delivered",
    sub: "And counting",
    gradient: ["#00D4FF", "#2563EB"],
  },
  {
    value: 8,
    suffix: "+",
    label: "Happy Clients",
    sub: "Worldwide",
    gradient: ["#7C3AED", "#EC4899"],
  },
  {
    value: 3,
    suffix: "+",
    label: "Years Experience",
    sub: "Combined expertise",
    gradient: ["#F97316", "#FBBF24"],
  },
  {
    value: 100,
    suffix: "%",
    label: "Custom Solutions",
    sub: "Zero templates",
    gradient: ["#EC4899", "#7C3AED"],
  },
];

function CountUp({
  target,
  suffix,
  active,
}: {
  target: number;
  suffix: string;
  active: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    const duration = 1600;
    const start = Date.now();
    const tick = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [active, target]);

  return (
    <>
      {count}
      {suffix}
    </>
  );
}

export function Stats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 px-6" ref={ref}>
      <div className="container mx-auto max-w-7xl">
        {/* Glass card wrapper */}
        <div
          className="relative rounded-3xl p-10 lg:p-16 overflow-hidden"
          style={{
            background: "linear-gradient(145deg, #ffffff 0%, #f9f5ff 50%, #f0f8ff 100%)",
            border: "1px solid rgba(0,0,0,0.06)",
            boxShadow: "0 20px 72px rgba(0,0,0,0.06), 0 1px 0 rgba(255,255,255,0.9) inset",
          }}
        >
          {/* Subtle grid overlay */}
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.28] rounded-3xl"
            style={{
              backgroundImage:
                "linear-gradient(rgba(124,58,237,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,0.1) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />

          {/* Ambient glows */}
          <div
            className="absolute -top-24 -left-24 w-64 h-64 rounded-full opacity-25 pointer-events-none"
            style={{
              background: "radial-gradient(circle, #00D4FF, transparent 70%)",
              filter: "blur(40px)",
            }}
          />
          <div
            className="absolute -bottom-24 -right-24 w-64 h-64 rounded-full opacity-20 pointer-events-none"
            style={{
              background: "radial-gradient(circle, #F97316, transparent 70%)",
              filter: "blur(40px)",
            }}
          />

          <div className="relative z-10">
            {/* Section label */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-14"
            >
              <p
                className="text-xs font-semibold mb-3 uppercase tracking-[0.18em]"
                style={{
                  background: "linear-gradient(90deg, #7C3AED, #EC4899)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Numbers That Speak
              </p>
              <h2
                className="text-4xl lg:text-5xl text-[#0D0E15] tracking-tight"
                style={{ fontWeight: 800 }}
              >
                Real Results, Real Numbers
              </h2>
              <p className="text-[#0D0E15]/48 mt-4 text-base">
                Every number is earned — no rounding up.
              </p>
            </motion.div>

            {/* Stat cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 24, scale: 0.92 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  transition={{ duration: 0.5, delay: i * 0.09, ease: [0.16, 1, 0.3, 1] }}
                  className="group relative flex flex-col items-center text-center gap-3 p-7 rounded-2xl"
                  style={{
                    background: "rgba(255,255,255,0.75)",
                    border: "1px solid rgba(0,0,0,0.06)",
                    boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
                    backdropFilter: "blur(8px)",
                  }}
                >
                  {/* Hover glow */}
                  <div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-350 pointer-events-none"
                    style={{
                      background: `radial-gradient(ellipse at 50% 0%, ${stat.gradient[0]}10 0%, transparent 70%)`,
                      border: `1.5px solid ${stat.gradient[0]}25`,
                    }}
                  />

                  {/* Number */}
                  <div
                    className="text-5xl lg:text-6xl font-black tracking-tighter relative z-10"
                    style={{
                      background: `linear-gradient(135deg, ${stat.gradient[0]}, ${stat.gradient[1]})`,
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      lineHeight: 1,
                    }}
                  >
                    <CountUp target={stat.value} suffix={stat.suffix} active={isInView} />
                  </div>

                  {/* Gradient progress bar */}
                  <div
                    className="w-full h-1 rounded-full overflow-hidden"
                    style={{ background: "rgba(0,0,0,0.06)" }}
                  >
                    <motion.div
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${Math.min(stat.value, 100)}%` } : { width: 0 }}
                      transition={{ duration: 1.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full rounded-full"
                      style={{
                        background: `linear-gradient(90deg, ${stat.gradient[0]}, ${stat.gradient[1]})`,
                      }}
                    />
                  </div>

                  <div className="relative z-10">
                    <p
                      className="text-sm font-semibold text-[#0D0E15]"
                      style={{ lineHeight: 1.3 }}
                    >
                      {stat.label}
                    </p>
                    <p className="text-xs text-[#0D0E15]/40 mt-1">{stat.sub}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
