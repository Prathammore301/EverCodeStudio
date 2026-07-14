/** Premium product-focused mockups — one unique visual per service. Light theme only. */

import { DeviceFrame } from "./mockups/DeviceFrame";
import { Bar, KpiCard, LightSidebar, Pill } from "./mockups/primitives";

interface MockupProps {
  accent: string;
  accent2: string;
}

/* ── 1. Enterprise ERP ── */
export function ERPMockup({ accent, accent2 }: MockupProps) {
  const nav = ["Dashboard", "Employees", "Inventory", "Finance", "Reports"];
  return (
    <DeviceFrame url="erp.evercodestudio.com" accent={accent}>
      <div className="flex" style={{ minHeight: 118 }}>
        <LightSidebar accent={accent} items={nav} active={0} />
        <div className="flex flex-1 flex-col gap-1.5 p-2">
          <div className="flex items-center justify-between">
            <p style={{ fontSize: 8, fontWeight: 700, color: "#0D0E15" }}>Operations Dashboard</p>
            <Pill text="Live" color="#22C55E" />
          </div>
          <div className="grid grid-cols-4 gap-1">
            <KpiCard label="Revenue" value="₹84.2L" change="+12%" color={accent} />
            <KpiCard label="Employees" value="142" color={accent2} />
            <KpiCard label="Stock SKUs" value="3,891" color="#F97316" />
            <KpiCard label="Invoices" value="1,248" color="#EC4899" />
          </div>
          <div className="flex gap-1.5">
            <div
              className="flex-1 rounded-lg p-1.5"
              style={{ background: "#fff", border: "1px solid rgba(13,14,21,0.06)" }}
            >
              <p style={{ fontSize: 6.5, fontWeight: 600, color: "#0D0E15", marginBottom: 3 }}>Monthly Revenue</p>
              <div className="flex h-5 items-end gap-0.5">
                {[40, 55, 48, 72, 65, 88, 70, 92, 58, 95, 78, 85].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-sm"
                    style={{ height: `${h}%`, background: i === 11 ? accent : `${accent}45` }}
                  />
                ))}
              </div>
            </div>
            <div
              className="rounded-lg p-1.5"
              style={{ width: 68, background: "#fff", border: "1px solid rgba(13,14,21,0.06)" }}
            >
              <p style={{ fontSize: 6.5, fontWeight: 600, color: "#0D0E15", marginBottom: 2 }}>Activity</p>
              {["PO approved · 2m", "Invoice #1842", "Stock alert · WH2"].map((l, i) => (
                <div key={l} className="flex items-center gap-1 py-0.5">
                  <div
                    className="h-1 w-1 rounded-full"
                    style={{ background: i === 0 ? "#22C55E" : accent }}
                  />
                  <span style={{ fontSize: 5.5, color: "rgba(13,14,21,0.45)" }}>{l}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DeviceFrame>
  );
}

/* ── 2. Custom Software ── */
export function SoftwareMockup({ accent, accent2 }: MockupProps) {
  const tasks = [
    { t: "Vendor onboarding review", s: "In Progress", c: accent },
    { t: "Q3 report sign-off", s: "Pending", c: "#F97316" },
    { t: "Client portal update", s: "Done", c: "#22C55E" },
  ];
  return (
    <DeviceFrame url="workflow.evercodestudio.com" accent={accent}>
      <div className="flex" style={{ minHeight: 118 }}>
        <LightSidebar accent={accent} items={["Tasks", "Workflows", "Reports", "Alerts"]} active={0} />
        <div className="flex flex-1 flex-col gap-1.5 p-2">
          <div className="flex items-center justify-between">
            <p style={{ fontSize: 8, fontWeight: 700, color: "#0D0E15" }}>Workflow Manager</p>
            <Pill text="3 notifications" color={accent2} />
          </div>
          <div className="grid grid-cols-3 gap-1">
            <KpiCard label="Open Tasks" value="24" color={accent} />
            <KpiCard label="Completed" value="186" color="#22C55E" />
            <KpiCard label="Overdue" value="2" color="#F97316" />
          </div>
          <div
            className="rounded-lg p-1.5"
            style={{ background: "#fff", border: "1px solid rgba(13,14,21,0.06)" }}
          >
            <p style={{ fontSize: 6.5, fontWeight: 600, color: "#0D0E15", marginBottom: 3 }}>Active Workflows</p>
            {tasks.map((task) => (
              <div
                key={task.t}
                className="mb-1 flex items-center justify-between rounded-md px-1.5 py-1 last:mb-0"
                style={{ background: "rgba(13,14,21,0.02)" }}
              >
                <span style={{ fontSize: 6.5, color: "#0D0E15" }}>{task.t}</span>
                <Pill text={task.s} color={task.c} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </DeviceFrame>
  );
}

/* ── 3. SaaS Product ── */
export function SaaSMockup({ accent, accent2 }: MockupProps) {
  return (
    <DeviceFrame url="admin.evercodestudio.com" accent={accent}>
      <div className="flex" style={{ minHeight: 118 }}>
        <LightSidebar accent={accent} items={["Overview", "Users", "Billing", "Analytics"]} active={0} />
        <div className="flex flex-1 flex-col gap-1.5 p-2">
          <div className="flex items-center justify-between">
            <p style={{ fontSize: 8, fontWeight: 700, color: "#0D0E15" }}>Tenant Dashboard</p>
            <Pill text="Pro Plan" color={accent2} />
          </div>
          <div className="grid grid-cols-4 gap-1">
            <KpiCard label="MRR" value="₹4.8L" change="+8%" color={accent} />
            <KpiCard label="Subscribers" value="312" color={accent2} />
            <KpiCard label="Churn" value="1.2%" color="#22C55E" />
            <KpiCard label="Active Users" value="1,840" color="#EC4899" />
          </div>
          <div className="flex gap-1.5">
            <div
              className="flex-1 rounded-lg p-1.5"
              style={{ background: "#fff", border: "1px solid rgba(13,14,21,0.06)" }}
            >
              <p style={{ fontSize: 6.5, fontWeight: 600, color: "#0D0E15", marginBottom: 2 }}>Subscriptions</p>
              {[
                ["Enterprise", "Enterprise", accent],
                ["Professional", "Pro", accent2],
                ["Starter", "Starter", "#7C3AED"],
              ].map(([name, plan, c]) => (
                <div key={name as string} className="flex items-center justify-between py-0.5">
                  <span style={{ fontSize: 6, color: "#0D0E15" }}>{name}</span>
                  <Pill text={plan as string} color={c as string} />
                </div>
              ))}
            </div>
            <div
              className="rounded-lg p-1.5"
              style={{ width: 56, background: "#fff", border: "1px solid rgba(13,14,21,0.06)" }}
            >
              <p style={{ fontSize: 6.5, fontWeight: 600, color: "#0D0E15", marginBottom: 2 }}>Usage</p>
              {[78, 54, 91].map((v, i) => (
                <div key={i} className="mb-1">
                  <Bar pct={v} color={[accent, accent2, "#22C55E"][i]} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DeviceFrame>
  );
}

/* ── 4. Restaurant POS (EverPOS) ── */
export function POSMockup({ accent, accent2 }: MockupProps) {
  const tables = ["T1", "T2", "T3", "T4", "T5", "T6"];
  return (
    <DeviceFrame url="pos.evercodestudio.com" accent={accent}>
      <div className="p-2" style={{ minHeight: 118 }}>
        <div className="mb-1.5 flex items-center justify-between">
          <p style={{ fontSize: 8, fontWeight: 700, color: "#0D0E15" }}>EverPOS · Main Floor</p>
          <div className="flex gap-1">
            <Pill text="Billing" color={accent} />
            <Pill text="Kitchen" color={accent2} />
          </div>
        </div>
        <div className="mb-1.5 grid grid-cols-6 gap-0.5">
          {tables.map((t, i) => (
            <div
              key={t}
              className="flex flex-col items-center rounded-md py-1"
              style={{
                background: i < 3 ? `${accent}12` : "#fff",
                border: `1px solid ${i < 3 ? accent : "rgba(13,14,21,0.08)"}30`,
              }}
            >
              <span style={{ fontSize: 6, fontWeight: 700, color: i < 3 ? accent : "rgba(13,14,21,0.5)" }}>
                {t}
              </span>
              <span style={{ fontSize: 5, color: "rgba(13,14,21,0.35)" }}>
                {i < 3 ? "Occupied" : "Free"}
              </span>
            </div>
          ))}
        </div>
        <div className="flex gap-1.5">
          <div
            className="flex-1 rounded-lg p-1.5"
            style={{ background: "#fff", border: "1px solid rgba(13,14,21,0.06)" }}
          >
            <p style={{ fontSize: 6.5, fontWeight: 600, color: "#0D0E15", marginBottom: 2 }}>Order · Table 2</p>
            {[
              ["Paneer Tikka", "₹320"],
              ["Butter Naan ×2", "₹120"],
              ["Masala Dosa", "₹180"],
            ].map(([item, price]) => (
              <div key={item as string} className="flex justify-between py-0.5">
                <span style={{ fontSize: 6, color: "#0D0E15" }}>{item}</span>
                <span style={{ fontSize: 6, fontWeight: 600, color: accent }}>{price}</span>
              </div>
            ))}
            <div
              className="mt-1 flex justify-between border-t pt-1"
              style={{ borderColor: "rgba(13,14,21,0.06)" }}
            >
              <span style={{ fontSize: 6.5, fontWeight: 700, color: "#0D0E15" }}>Total (incl. GST)</span>
              <span style={{ fontSize: 7, fontWeight: 800, color: accent }}>₹728</span>
            </div>
          </div>
          <div
            className="rounded-lg p-1.5"
            style={{ width: 52, background: `${accent2}08`, border: `1px solid ${accent2}18` }}
          >
            <p style={{ fontSize: 6, fontWeight: 600, color: accent2, marginBottom: 2 }}>Kitchen</p>
            {["KOT #142", "KOT #143"].map((k) => (
              <div key={k} className="mb-1 rounded px-1 py-0.5" style={{ background: "#fff", fontSize: 5.5 }}>
                {k}
              </div>
            ))}
            <Pill text="2 pending" color="#F97316" />
          </div>
        </div>
      </div>
    </DeviceFrame>
  );
}

/* ── 5. Web Application ── */
export function WebAppMockup({ accent, accent2 }: MockupProps) {
  return (
    <DeviceFrame url="portal.businessapp.com" accent={accent}>
      <div className="flex" style={{ minHeight: 118 }}>
        <LightSidebar accent={accent} items={["Admin", "Users", "Reports", "Settings"]} active={0} />
        <div className="flex flex-1 flex-col gap-1.5 p-2">
          <div className="flex items-center justify-between">
            <p style={{ fontSize: 8, fontWeight: 700, color: "#0D0E15" }}>Admin Console</p>
            <Pill text="142 users online" color="#22C55E" />
          </div>
          <div className="grid grid-cols-2 gap-1">
            <div
              className="rounded-lg p-1.5"
              style={{ background: "#fff", border: "1px solid rgba(13,14,21,0.06)" }}
            >
              <p style={{ fontSize: 6.5, fontWeight: 600, color: accent, marginBottom: 2 }}>User Portal</p>
              {["Dashboard", "Documents", "Support"].map((m) => (
                <div key={m} className="mb-0.5 rounded px-1 py-0.5" style={{ background: `${accent}08`, fontSize: 6 }}>
                  {m}
                </div>
              ))}
            </div>
            <div
              className="rounded-lg p-1.5"
              style={{ background: "#fff", border: "1px solid rgba(13,14,21,0.06)" }}
            >
              <p style={{ fontSize: 6.5, fontWeight: 600, color: accent2, marginBottom: 2 }}>Reports</p>
              <div className="flex h-6 items-end gap-0.5">
                {[50, 70, 45, 85, 60].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-sm"
                    style={{ height: `${h}%`, background: i % 2 === 0 ? accent : accent2, opacity: 0.7 }}
                  />
                ))}
              </div>
            </div>
          </div>
          <div
            className="rounded-lg px-1.5 py-1"
            style={{ background: `${accent}06`, border: `1px solid ${accent}15` }}
          >
            <span style={{ fontSize: 6, color: "rgba(13,14,21,0.5)" }}>
              Role-based access · Audit logs · Export to PDF
            </span>
          </div>
        </div>
      </div>
    </DeviceFrame>
  );
}

/* ── 6. Business Website (multi-device) ── */
export function WebsiteMockup({ accent, accent2 }: MockupProps) {
  return (
    <div className="flex items-end justify-center gap-2 p-2" style={{ minHeight: 118, background: "#f8fafc" }}>
      {/* Desktop */}
      <div
        className="flex-1 overflow-hidden rounded-lg"
        style={{ border: "1px solid rgba(13,14,21,0.08)", boxShadow: "0 4px 16px rgba(13,14,21,0.06)" }}
      >
        <div className="flex gap-1 px-1.5 py-1" style={{ background: "#e8ecf0" }}>
          {["#ff5f57", "#ffbd2e", "#28c840"].map((c) => (
            <div key={c} className="h-1.5 w-1.5 rounded-full" style={{ background: c }} />
          ))}
        </div>
        <div className="bg-white p-2">
          <div className="mb-1 flex items-center justify-between">
            <div className="h-1.5 w-8 rounded" style={{ background: accent }} />
            <div className="flex gap-1">
              {[6, 6, 6].map((w, i) => (
                <div key={i} className="h-1 rounded" style={{ width: w, background: "rgba(13,14,21,0.12)" }} />
              ))}
            </div>
          </div>
          <div
            className="mb-1 rounded p-2"
            style={{ background: `linear-gradient(135deg,${accent}12,${accent2}08)` }}
          >
            <div className="mb-1 h-2 w-3/4 rounded" style={{ background: "rgba(13,14,21,0.15)" }} />
            <div className="h-1.5 w-1/2 rounded" style={{ background: "rgba(13,14,21,0.08)" }} />
          </div>
          <div className="grid grid-cols-3 gap-1">
            {[accent, accent2, "#F97316"].map((c, i) => (
              <div key={i} className="rounded p-1" style={{ background: `${c}10` }}>
                <div className="mb-0.5 h-3 rounded" style={{ background: `${c}25` }} />
                <div className="h-1 w-2/3 rounded" style={{ background: "rgba(13,14,21,0.08)" }} />
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Tablet */}
      <div
        className="w-12 overflow-hidden rounded-md"
        style={{ border: "1px solid rgba(13,14,21,0.08)", boxShadow: "0 2px 8px rgba(13,14,21,0.05)" }}
      >
        <div className="bg-white p-1">
          <div className="mb-1 h-1 w-6 rounded" style={{ background: accent }} />
          <div className="mb-1 h-4 rounded" style={{ background: `${accent}15` }} />
          <div className="grid grid-cols-2 gap-0.5">
            <div className="h-2 rounded" style={{ background: `${accent2}20` }} />
            <div className="h-2 rounded" style={{ background: `${accent}20` }} />
          </div>
        </div>
      </div>
      {/* Mobile */}
      <div
        className="w-7 overflow-hidden rounded-md"
        style={{ border: "1px solid rgba(13,14,21,0.08)", boxShadow: "0 2px 8px rgba(13,14,21,0.05)" }}
      >
        <div className="bg-white p-0.5">
          <div className="mb-0.5 h-0.5 w-4 rounded" style={{ background: accent }} />
          <div className="mb-0.5 h-3 rounded" style={{ background: `${accent}12` }} />
          <div className="h-1.5 rounded" style={{ background: `${accent2}15` }} />
        </div>
      </div>
    </div>
  );
}

/* ── 7. Shopify Fashion Store ── */
export function ShopifyMockup({ accent, accent2 }: MockupProps) {
  return (
    <DeviceFrame url="store.evercodestudio.com" accent={accent}>
      <div className="bg-white" style={{ minHeight: 118 }}>
        <div
          className="flex items-center justify-between px-2 py-1"
          style={{ borderBottom: "1px solid rgba(13,14,21,0.05)" }}
        >
          <div className="h-1.5 w-10 rounded" style={{ background: accent }} />
          <div className="flex gap-1.5">
            {["Shop", "New In", "Sale"].map((l) => (
              <span key={l} style={{ fontSize: 6, color: "rgba(13,14,21,0.4)" }}>
                {l}
              </span>
            ))}
          </div>
          <Pill text="Cart (2)" color={accent2} />
        </div>
        <div className="grid grid-cols-3 gap-1 p-1.5">
          {[
            { name: "Silk Midi Dress", price: "₹4,299", badge: "New" },
            { name: "Linen Blazer", price: "₹3,899", badge: "−20%" },
            { name: "Cotton Trousers", price: "₹1,899", badge: "" },
          ].map((p) => (
            <div
              key={p.name}
              className="overflow-hidden rounded-lg"
              style={{ border: "1px solid rgba(13,14,21,0.06)" }}
            >
              <div
                className="relative flex h-8 items-center justify-center"
                style={{ background: `${accent}10` }}
              >
                <div className="h-5 w-4 rounded" style={{ background: `${accent}30` }} />
                {p.badge && (
                  <span
                    className="absolute top-0.5 right-0.5 rounded px-0.5"
                    style={{ fontSize: 5, fontWeight: 700, background: accent, color: "#fff" }}
                  >
                    {p.badge}
                  </span>
                )}
              </div>
              <div className="p-1">
                <p style={{ fontSize: 6, fontWeight: 600, color: "#0D0E15" }}>{p.name}</p>
                <p style={{ fontSize: 6, fontWeight: 700, color: accent }}>{p.price}</p>
              </div>
            </div>
          ))}
        </div>
        <div
          className="mx-1.5 mb-1.5 flex items-center justify-between rounded-lg px-2 py-1"
          style={{ background: `${accent}08`, border: `1px solid ${accent}15` }}
        >
          <span style={{ fontSize: 6, color: "rgba(13,14,21,0.5)" }}>Checkout</span>
          <span style={{ fontSize: 7, fontWeight: 700, color: accent }}>₹6,198 →</span>
        </div>
      </div>
    </DeviceFrame>
  );
}

/* ── 8. API Ecosystem (no code) ── */
export function APIMockup({ accent, accent2 }: MockupProps) {
  const nodes = [
    { label: "ERP", x: 50, y: 18, c: accent },
    { label: "Payments", x: 18, y: 50, c: "#22C55E" },
    { label: "CRM", x: 82, y: 50, c: accent2 },
    { label: "Cloud", x: 35, y: 82, c: "#7C3AED" },
    { label: "Warehouse", x: 65, y: 82, c: "#F97316" },
  ];
  return (
    <DeviceFrame url="integrations.evercodestudio.com" accent={accent}>
      <div className="relative p-2" style={{ minHeight: 118, background: "#fafbfc" }}>
        <p style={{ fontSize: 7, fontWeight: 700, color: "#0D0E15", marginBottom: 4 }}>Integration Hub</p>
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <linearGradient id="api-line" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={accent} stopOpacity="0.2" />
              <stop offset="100%" stopColor={accent2} stopOpacity="0.4" />
            </linearGradient>
          </defs>
          {[
            [50, 18, 18, 50],
            [50, 18, 82, 50],
            [50, 18, 35, 82],
            [50, 18, 65, 82],
            [18, 50, 35, 82],
            [82, 50, 65, 82],
          ].map(([x1, y1, x2, y2], i) => (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="url(#api-line)"
              strokeWidth="0.4"
              strokeDasharray="2 2"
            />
          ))}
        </svg>
        <div
          className="absolute rounded-xl px-2 py-1"
          style={{
            left: "50%",
            top: "18%",
            transform: "translate(-50%, -50%)",
            background: "rgba(255,255,255,0.95)",
            border: `1px solid ${accent}30`,
            boxShadow: `0 4px 12px ${accent}15`,
            fontSize: 7,
            fontWeight: 700,
            color: accent,
          }}
        >
          API Gateway
        </div>
        {nodes.map((n) => (
          <div
            key={n.label}
            className="absolute rounded-lg px-1.5 py-1 text-center"
            style={{
              left: `${n.x}%`,
              top: `${n.y}%`,
              transform: "translate(-50%, -50%)",
              background: "rgba(255,255,255,0.95)",
              border: `1px solid ${n.c}30`,
              boxShadow: "0 2px 8px rgba(13,14,21,0.06)",
              fontSize: 6,
              fontWeight: 600,
              color: "#0D0E15",
              minWidth: 36,
            }}
          >
            {n.label}
          </div>
        ))}
        <div className="absolute bottom-2 left-2 right-2 flex justify-center gap-2">
          <Pill text="REST" color={accent} />
          <Pill text="Webhooks" color={accent2} />
          <Pill text="Secure" color="#22C55E" />
        </div>
      </div>
    </DeviceFrame>
  );
}

/* ── 9. Maintenance & Support ── */
export function MaintenanceMockup({ accent, accent2 }: MockupProps) {
  return (
    <DeviceFrame url="monitor.evercodestudio.com" accent={accent}>
      <div className="p-2" style={{ minHeight: 118 }}>
        <div className="mb-1.5 flex items-center justify-between">
          <p style={{ fontSize: 8, fontWeight: 700, color: "#0D0E15" }}>System Health</p>
          <Pill text="All systems operational" color="#22C55E" />
        </div>
        <div className="mb-1.5 grid grid-cols-3 gap-1">
          <KpiCard label="Uptime" value="99.97%" color="#22C55E" />
          <KpiCard label="Response" value="142ms" color={accent} />
          <KpiCard label="Open Issues" value="1" color="#F97316" />
        </div>
        <div className="flex gap-1.5">
          <div
            className="flex-1 rounded-lg p-1.5"
            style={{ background: "#fff", border: "1px solid rgba(13,14,21,0.06)" }}
          >
            <p style={{ fontSize: 6.5, fontWeight: 600, color: "#0D0E15", marginBottom: 2 }}>Deployments</p>
            {[
              ["v2.4.1", "Production", "#22C55E"],
              ["v2.4.0", "Staging", accent],
            ].map(([v, env, c]) => (
              <div key={v as string} className="flex items-center justify-between py-0.5">
                <span style={{ fontSize: 6, color: "#0D0E15" }}>{v}</span>
                <Pill text={env as string} color={c as string} />
              </div>
            ))}
          </div>
          <div
            className="rounded-lg p-1.5"
            style={{ width: 64, background: "#fff", border: "1px solid rgba(13,14,21,0.06)" }}
          >
            <p style={{ fontSize: 6.5, fontWeight: 600, color: "#0D0E15", marginBottom: 2 }}>Issues</p>
            <div className="mb-1 rounded px-1 py-0.5" style={{ background: "#F9731608", fontSize: 5.5 }}>
              #184 · API timeout
            </div>
            <div className="rounded px-1 py-0.5" style={{ background: "#22C55E08", fontSize: 5.5 }}>
              #183 · Resolved
            </div>
          </div>
        </div>
      </div>
    </DeviceFrame>
  );
}

/* ── Dispatcher ── */
type IconType =
  | "erp"
  | "software"
  | "saas"
  | "pos"
  | "webapp"
  | "website"
  | "shopify"
  | "api"
  | "maintenance";

const MAP: Record<IconType, React.ComponentType<MockupProps>> = {
  erp: ERPMockup,
  software: SoftwareMockup,
  saas: SaaSMockup,
  pos: POSMockup,
  webapp: WebAppMockup,
  website: WebsiteMockup,
  shopify: ShopifyMockup,
  api: APIMockup,
  maintenance: MaintenanceMockup,
};

export function ServiceMockup({
  type,
  accent,
  accent2,
}: {
  type: IconType;
  accent: string;
  accent2: string;
}) {
  const Comp = MAP[type] ?? ERPMockup;
  return (
    <div className="group">
      <Comp accent={accent} accent2={accent2} />
    </div>
  );
}
