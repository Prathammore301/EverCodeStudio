"use client";

import { motion } from "motion/react";

/* ─── Mini KPI card ──────────────────────────── */
function KPI({ label, value, delta, color }: { label: string; value: string; delta: string; color: string }) {
  return (
    <div
      className="flex flex-col gap-1 px-3 py-2.5 rounded-xl"
      style={{ background: `${color}0e`, border: `1px solid ${color}22` }}
    >
      <p style={{ fontSize: 9, color: "rgba(13,14,21,0.45)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em" }}>{label}</p>
      <p style={{ fontSize: 17, fontWeight: 800, color: "#0D0E15", lineHeight: 1 }}>{value}</p>
      <p style={{ fontSize: 9, color: color, fontWeight: 600 }}>{delta}</p>
    </div>
  );
}

/* ─── Mini bar chart ─────────────────────────── */
function MiniBarChart({ accent }: { accent: string }) {
  const bars = [42, 68, 55, 80, 65, 91, 74, 88, 62, 96, 78, 85];
  return (
    <div className="flex items-end gap-1 h-14">
      {bars.map((h, i) => (
        <motion.div
          key={i}
          initial={{ height: 0 }}
          animate={{ height: `${h}%` }}
          transition={{ duration: 0.6, delay: 0.05 * i, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 rounded-sm"
          style={{
            background: i === bars.length - 1 ? accent : `${accent}55`,
            minWidth: 4,
          }}
        />
      ))}
    </div>
  );
}

/* ─── Mini table row ─────────────────────────── */
function TableRow({
  name, amount, status, color,
}: { name: string; amount: string; status: string; color: string }) {
  return (
    <div
      className="flex items-center gap-2 py-1.5 px-2 rounded-lg"
      style={{ borderBottom: "1px solid rgba(0,0,0,0.04)" }}
    >
      <div
        className="w-5 h-5 rounded-full flex items-center justify-center text-[8px] font-bold text-white flex-shrink-0"
        style={{ background: color }}
      >
        {name[0]}
      </div>
      <span style={{ fontSize: 10, color: "rgba(13,14,21,0.72)", flex: 1 }}>{name}</span>
      <span style={{ fontSize: 10, fontWeight: 600, color: "#0D0E15" }}>{amount}</span>
      <span
        className="px-1.5 py-0.5 rounded-full"
        style={{
          fontSize: 8,
          fontWeight: 700,
          background: status === "Paid" ? "rgba(34,197,94,0.12)" : status === "Pending" ? "rgba(251,191,36,0.15)" : "rgba(239,68,68,0.1)",
          color: status === "Paid" ? "#16A34A" : status === "Pending" ? "#B45309" : "#DC2626",
        }}
      >
        {status}
      </span>
    </div>
  );
}

/* ─── Full dashboard browser ─────────────────── */
function DashboardWindow() {
  return (
    <div
      className="relative rounded-2xl overflow-hidden w-full"
      style={{
        background: "#f1f5f9",
        border: "1px solid rgba(0,0,0,0.1)",
        boxShadow: "0 24px 80px rgba(0,0,0,0.18), 0 8px 24px rgba(0,0,0,0.1)",
      }}
    >
      {/* Browser chrome */}
      <div
        className="flex items-center gap-2 px-4 py-2.5"
        style={{ background: "#e8ecf0", borderBottom: "1px solid rgba(0,0,0,0.08)" }}
      >
        <div className="flex gap-1.5">
          {["#ff5f57", "#ffbd2e", "#28c840"].map((c) => (
            <div key={c} className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />
          ))}
        </div>
        <div
          className="flex-1 mx-2 h-4 rounded-full flex items-center px-2.5 gap-1.5"
          style={{ background: "rgba(0,0,0,0.08)" }}
        >
          <div className="w-2 h-2 rounded-full" style={{ background: "rgba(0,0,0,0.2)" }} />
          <div className="rounded-full" style={{ width: 72, height: 4, background: "rgba(0,0,0,0.15)" }} />
        </div>
        {/* Right icons */}
        <div className="flex gap-1.5">
          {["rgba(0,0,0,0.15)", "rgba(0,0,0,0.1)", "rgba(0,0,0,0.1)"].map((bg, i) => (
            <div key={i} className="w-4 h-4 rounded" style={{ background: bg }} />
          ))}
        </div>
      </div>

      {/* Dashboard layout */}
      <div className="flex" style={{ background: "#f8fafc", minHeight: 340 }}>
        {/* Sidebar */}
        <div
          className="flex flex-col gap-1 py-4 px-2"
          style={{ width: 44, background: "#0f172a", flexShrink: 0 }}
        >
          {/* Logo mark */}
          <div
            className="w-7 h-7 rounded-lg mx-auto mb-3 flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #00D4FF, #7C3AED)" }}
          >
            <div style={{ width: 12, height: 8, background: "rgba(255,255,255,0.9)", borderRadius: 2 }} />
          </div>
          {/* Nav icons */}
          {[
            { color: "#00D4FF", active: true  },
            { color: "#ffffff", active: false },
            { color: "#ffffff", active: false },
            { color: "#ffffff", active: false },
            { color: "#ffffff", active: false },
          ].map((item, i) => (
            <div
              key={i}
              className="w-7 h-7 rounded-lg mx-auto flex items-center justify-center"
              style={{
                background: item.active ? "rgba(0,212,255,0.15)" : "transparent",
                border: item.active ? "1px solid rgba(0,212,255,0.3)" : "none",
              }}
            >
              <div
                className="w-3 h-3 rounded-sm"
                style={{ background: item.active ? item.color : "rgba(255,255,255,0.2)", opacity: item.active ? 1 : 0.6 }}
              />
            </div>
          ))}
        </div>

        {/* Main content */}
        <div className="flex-1 p-4 flex flex-col gap-3 overflow-hidden">
          {/* Header row */}
          <div className="flex items-center justify-between">
            <div>
              <p style={{ fontSize: 13, fontWeight: 700, color: "#0D0E15" }}>Business Dashboard</p>
              <p style={{ fontSize: 9, color: "rgba(13,14,21,0.4)" }}>Overview · July 2025</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="px-2 py-1 rounded-lg" style={{ background: "rgba(0,0,0,0.05)", fontSize: 9, color: "rgba(13,14,21,0.5)" }}>
                Last 30 days ▾
              </div>
              <div
                className="px-2.5 py-1 rounded-lg text-white"
                style={{ background: "linear-gradient(135deg, #00D4FF, #2563EB)", fontSize: 9, fontWeight: 700 }}
              >
                + New Report
              </div>
            </div>
          </div>

          {/* KPI row */}
          <div className="grid grid-cols-4 gap-2">
            <KPI label="Revenue"   value="₹48.2L" delta="↑ 23.4%"  color="#00D4FF" />
            <KPI label="Orders"    value="1,842"   delta="↑ 18.1%"  color="#7C3AED" />
            <KPI label="Customers" value="394"      delta="↑ 9.2%"   color="#EC4899" />
            <KPI label="Expenses"  value="₹12.8L" delta="↓ 4.6%"   color="#F97316" />
          </div>

          {/* Chart + table row */}
          <div className="grid grid-cols-5 gap-3 flex-1">
            {/* Chart */}
            <div
              className="col-span-3 rounded-xl p-3 flex flex-col gap-2"
              style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.06)", boxShadow: "0 1px 8px rgba(0,0,0,0.04)" }}
            >
              <div className="flex items-center justify-between">
                <p style={{ fontSize: 10, fontWeight: 700, color: "#0D0E15" }}>Monthly Revenue</p>
                <div className="flex gap-2">
                  {[{ c: "#00D4FF", l: "Revenue" }, { c: "#EC4899", l: "Target" }].map(({ c, l }) => (
                    <div key={l} className="flex items-center gap-1">
                      <div className="w-2 h-2 rounded-full" style={{ background: c }} />
                      <span style={{ fontSize: 8, color: "rgba(13,14,21,0.45)" }}>{l}</span>
                    </div>
                  ))}
                </div>
              </div>
              <MiniBarChart accent="#00D4FF" />
              {/* X-axis labels */}
              <div className="flex justify-between">
                {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((m) => (
                  <span key={m} style={{ fontSize: 7, color: "rgba(13,14,21,0.3)" }}>{m}</span>
                ))}
              </div>
            </div>

            {/* Recent transactions */}
            <div
              className="col-span-2 rounded-xl p-3 flex flex-col gap-2"
              style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.06)", boxShadow: "0 1px 8px rgba(0,0,0,0.04)" }}
            >
              <p style={{ fontSize: 10, fontWeight: 700, color: "#0D0E15" }}>Recent Transactions</p>
              <div className="flex flex-col gap-0.5">
                <TableRow name="Apex Corp"     amount="₹84,000" status="Paid"    color="#00D4FF" />
                <TableRow name="Nexus Retail"  amount="₹51,200" status="Pending" color="#7C3AED" />
                <TableRow name="Helios Group"  amount="₹1,28,000" status="Paid"  color="#EC4899" />
                <TableRow name="Verde Foods"   amount="₹36,500" status="Overdue" color="#F97316" />
                <TableRow name="BuildCore Ltd" amount="₹95,400" status="Paid"    color="#22C55E" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Floating glass stat cards ──────────────── */
function FloatCard({
  value, label, icon, color, delay, xPos, yPos,
}: {
  value: string; label: string; icon: string; color: string;
  delay: number; xPos: string; yPos: string;
}) {
  return (
    <motion.div
      className="absolute flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl"
      style={{
        left: xPos, top: yPos,
        background: "rgba(255,255,255,0.88)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: "1px solid rgba(255,255,255,0.7)",
        boxShadow: `0 8px 32px rgba(0,0,0,0.1), 0 1px 0 rgba(255,255,255,0.9) inset`,
        zIndex: 10,
        whiteSpace: "nowrap",
      }}
      animate={{ y: [-5, 5, -5] }}
      transition={{ duration: 4 + delay, repeat: Infinity, ease: "easeInOut", delay }}
    >
      <div
        className="w-8 h-8 rounded-xl flex items-center justify-center text-base flex-shrink-0"
        style={{ background: `${color}14`, border: `1px solid ${color}22` }}
      >
        {icon}
      </div>
      <div>
        <p style={{ fontSize: 13, fontWeight: 800, color: "#0D0E15", lineHeight: 1 }}>{value}</p>
        <p style={{ fontSize: 10, color: "rgba(13,14,21,0.48)", marginTop: 2 }}>{label}</p>
      </div>
    </motion.div>
  );
}

/* ─── Exported hero dashboard ────────────────── */
export function HeroDashboard() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.93, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.85, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full"
    >
      {/* Outer glow halo */}
      <div
        className="absolute -inset-6 rounded-3xl opacity-40 pointer-events-none"
        style={{
          background: "linear-gradient(135deg, #00D4FF, #2563EB, #7C3AED, #EC4899)",
          filter: "blur(28px)",
        }}
      />

      {/* Floating stat cards */}
      <FloatCard value="₹2.4Cr"   label="Revenue this year" icon="📈" color="#00D4FF" delay={0}   xPos="-10%" yPos="8%"  />
      <FloatCard value="98.7%"    label="System uptime"      icon="⚡" color="#22C55E" delay={1.2} xPos="65%" yPos="-5%" />
      <FloatCard value="1,240+"   label="Active users today"  icon="👥" color="#7C3AED" delay={0.6} xPos="-8%" yPos="72%" />
      <FloatCard value="< 0.3s"   label="Avg. response time"  icon="🚀" color="#EC4899" delay={1.8} xPos="60%" yPos="88%" />

      {/* Dashboard window */}
      <div className="relative z-[5] ml-[8%] mr-[2%]">
        <DashboardWindow />
      </div>
    </motion.div>
  );
}
