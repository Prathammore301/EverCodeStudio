import type { Project } from "@/data/portfolio";

interface ScreenProps {
  project: Project;
}

function Chrome({ children, url }: { children: React.ReactNode; url?: string }) {
  return (
    <div className="flex h-full flex-col" style={{ background: "#f8fafc" }}>
      <div
        className="flex flex-shrink-0 items-center gap-1.5 px-2 py-1.5"
        style={{ background: "#e8ecf0", borderBottom: "1px solid rgba(13,14,21,0.06)" }}
      >
        {["#ff5f57", "#ffbd2e", "#28c840"].map((c) => (
          <div key={c} className="h-2 w-2 rounded-full" style={{ background: c }} />
        ))}
        {url && (
          <div
            className="mx-1 flex flex-1 items-center rounded px-2 py-0.5"
            style={{ background: "rgba(255,255,255,0.7)", fontSize: 7, color: "rgba(13,14,21,0.4)" }}
          >
            {url}
          </div>
        )}
      </div>
      <div className="relative flex-1 overflow-hidden">{children}</div>
    </div>
  );
}

function Kpi({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="rounded-lg p-1.5" style={{ background: `${color}08`, border: `1px solid ${color}18` }}>
      <p style={{ fontSize: 6, color: "rgba(13,14,21,0.4)" }}>{label}</p>
      <p style={{ fontSize: 10, fontWeight: 800, color }}>{value}</p>
    </div>
  );
}

function Sidebar({ accent, items, active = 0 }: { accent: string; items: string[]; active?: number }) {
  return (
    <div
      className="flex flex-shrink-0 flex-col gap-0.5 p-1.5"
      style={{ width: 44, background: "#fff", borderRight: "1px solid rgba(13,14,21,0.06)" }}
    >
      {items.map((item, i) => (
        <div
          key={item}
          className="rounded px-1 py-0.5"
          style={{
            fontSize: 5.5,
            fontWeight: i === active ? 700 : 500,
            color: i === active ? accent : "rgba(13,14,21,0.4)",
            background: i === active ? `${accent}10` : "transparent",
          }}
        >
          {item}
        </div>
      ))}
    </div>
  );
}

/* ── Construction ERP ── */
function ConstructionERPScreen({ project }: ScreenProps) {
  const [bg, , accent, accent2] = project.mockupPalette;
  return (
    <Chrome url="construction.evercodestudio.com">
      <div className="flex h-full" style={{ background: bg }}>
        <Sidebar accent={accent} items={["Dashboard", "Projects", "Billing", "Labour", "Reports"]} />
        <div className="flex flex-1 flex-col gap-1 p-2">
          <p style={{ fontSize: 7, fontWeight: 700, color: "#0D0E15" }}>Project Cost Overview</p>
          <div className="grid grid-cols-3 gap-1">
            <Kpi label="Active Projects" value="12" color={accent} />
            <Kpi label="Budget Used" value="68%" color={accent2} />
            <Kpi label="Pending Bills" value="₹14.2L" color="#F97316" />
          </div>
          <div className="flex flex-1 gap-1">
            <div className="flex-1 rounded-lg p-1.5" style={{ background: "#fff", border: "1px solid rgba(13,14,21,0.06)" }}>
              <p style={{ fontSize: 6, fontWeight: 600, marginBottom: 2 }}>Site Progress</p>
              <div className="flex h-8 items-end gap-0.5">
                {[55, 72, 48, 85, 60, 78].map((h, i) => (
                  <div key={i} className="flex-1 rounded-sm" style={{ height: `${h}%`, background: i === 3 ? accent : `${accent}40` }} />
                ))}
              </div>
            </div>
            <div className="w-16 rounded-lg p-1" style={{ background: "#fff", border: "1px solid rgba(13,14,21,0.06)" }}>
              <p style={{ fontSize: 5.5, fontWeight: 600, marginBottom: 1 }}>Activity</p>
              {["PO #2841", "Bill approved", "Labour log"].map((l) => (
                <p key={l} style={{ fontSize: 5, color: "rgba(13,14,21,0.45)", marginBottom: 1 }}>{l}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Chrome>
  );
}

/* ── Manufacturing ERP ── */
function ManufacturingERPScreen({ project }: ScreenProps) {
  const [bg, , accent, accent2] = project.mockupPalette;
  return (
    <Chrome url="manufacturing.evercodestudio.com">
      <div className="flex h-full" style={{ background: bg }}>
        <Sidebar accent={accent} items={["Production", "Inventory", "Quality", "Suppliers"]} active={0} />
        <div className="flex flex-1 flex-col gap-1 p-2">
          <p style={{ fontSize: 7, fontWeight: 700, color: "#0D0E15" }}>Production Planning</p>
          <div className="grid grid-cols-3 gap-1">
            <Kpi label="Units Today" value="840" color={accent} />
            <Kpi label="Stock Alerts" value="3" color="#F97316" />
            <Kpi label="Quality Pass" value="98.2%" color="#22C55E" />
          </div>
          <div className="rounded-lg p-1.5" style={{ background: "#fff", border: "1px solid rgba(13,14,21,0.06)" }}>
            <p style={{ fontSize: 6, fontWeight: 600, marginBottom: 2 }}>Weekly Schedule</p>
            {["Line A · Batch #142", "Line B · Batch #143", "QC · Batch #141"].map((r, i) => (
              <div key={r} className="mb-0.5 flex justify-between rounded px-1 py-0.5" style={{ background: "rgba(13,14,21,0.02)", fontSize: 5.5 }}>
                <span>{r}</span>
                <span style={{ color: [accent, accent2, "#22C55E"][i], fontWeight: 600 }}>{["Running", "Queued", "Passed"][i]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Chrome>
  );
}

/* ── Business ERP ── */
function BusinessERPScreen({ project }: ScreenProps) {
  const [bg, , accent, accent2] = project.mockupPalette;
  return (
    <Chrome url="erp.evercodestudio.com">
      <div className="flex h-full" style={{ background: bg }}>
        <Sidebar accent={accent} items={["CRM", "Sales", "Inventory", "Finance", "HR"]} active={0} />
        <div className="flex flex-1 flex-col gap-1 p-2">
          <p style={{ fontSize: 7, fontWeight: 700, color: "#0D0E15" }}>Business Overview</p>
          <div className="grid grid-cols-4 gap-1">
            <Kpi label="Leads" value="48" color={accent} />
            <Kpi label="Orders" value="156" color={accent2} />
            <Kpi label="Stock Value" value="₹32L" color="#7C3AED" />
            <Kpi label="Receivables" value="₹8.4L" color="#22C55E" />
          </div>
          <div className="grid grid-cols-2 gap-1 flex-1">
            <div className="rounded-lg p-1.5" style={{ background: "#fff", border: "1px solid rgba(13,14,21,0.06)" }}>
              <p style={{ fontSize: 6, fontWeight: 600, color: accent }}>CRM Pipeline</p>
              {["Proposal sent", "Negotiation", "Won · ₹2.4L"].map((s) => (
                <div key={s} className="mt-0.5 rounded px-1 py-0.5" style={{ background: `${accent}08`, fontSize: 5.5 }}>{s}</div>
              ))}
            </div>
            <div className="rounded-lg p-1.5" style={{ background: "#fff", border: "1px solid rgba(13,14,21,0.06)" }}>
              <p style={{ fontSize: 6, fontWeight: 600, color: accent2 }}>Branch Sales</p>
              <div className="flex h-6 items-end gap-0.5 mt-1">
                {[60, 80, 45, 70].map((h, i) => (
                  <div key={i} className="flex-1 rounded-sm" style={{ height: `${h}%`, background: accent2, opacity: 0.6 }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Chrome>
  );
}

/* ── EverPOS ── */
function EverPOSScreen({ project }: ScreenProps) {
  const [, , accent, accent2] = project.mockupPalette;
  return (
    <Chrome url="pos.evercodestudio.com">
      <div className="flex h-full gap-1 p-2" style={{ background: "#fafbfc" }}>
        <div className="flex-1 rounded-lg p-1.5" style={{ background: "#fff", border: "1px solid rgba(13,14,21,0.06)" }}>
          <p style={{ fontSize: 7, fontWeight: 700, color: accent, marginBottom: 2 }}>EverPOS · Billing</p>
          <div className="mb-1 grid grid-cols-4 gap-0.5">
            {["T1", "T2", "T3", "T4"].map((t, i) => (
              <div key={t} className="rounded py-0.5 text-center" style={{ background: i < 2 ? `${accent}12` : "#f8fafc", fontSize: 5.5, fontWeight: 600, color: i < 2 ? accent : "rgba(13,14,21,0.4)" }}>{t}</div>
            ))}
          </div>
          {[["Paneer Tikka", "₹320"], ["Naan ×2", "₹120"], ["Lassi", "₹80"]].map(([item, price]) => (
            <div key={item as string} className="flex justify-between py-0.5" style={{ fontSize: 6 }}>
              <span>{item}</span><span style={{ fontWeight: 600, color: accent }}>{price}</span>
            </div>
          ))}
          <div className="mt-1 border-t pt-1 flex justify-between" style={{ borderColor: "rgba(13,14,21,0.06)", fontSize: 6.5, fontWeight: 700 }}>
            <span>GST incl.</span><span style={{ color: accent }}>₹624</span>
          </div>
        </div>
        <div className="w-14 rounded-lg p-1" style={{ background: `${accent2}08`, border: `1px solid ${accent2}18` }}>
          <p style={{ fontSize: 5.5, fontWeight: 700, color: accent2, marginBottom: 2 }}>Kitchen</p>
          {["KOT #89", "KOT #90"].map((k) => (
            <div key={k} className="mb-0.5 rounded bg-white px-1 py-0.5" style={{ fontSize: 5 }}>{k}</div>
          ))}
          <p style={{ fontSize: 5, color: "#F97316", fontWeight: 600, marginTop: 2 }}>2 cooking</p>
        </div>
      </div>
    </Chrome>
  );
}

/* ── Shopify Fashion ── */
function ShopifyFashionScreen({ project }: ScreenProps) {
  const [bg, , accent, accent2] = project.mockupPalette;
  return (
    <Chrome url="brand.evercodestudio.com">
      <div className="flex h-full" style={{ background: bg }}>
        <div className="flex w-1/2 flex-col p-2" style={{ borderRight: `1px solid ${accent}15` }}>
          <div className="mb-1 h-1.5 w-10 rounded" style={{ background: accent }} />
          <div className="flex-1 rounded-lg" style={{ background: `linear-gradient(135deg,${accent}15,${accent2}10)` }} />
          <p style={{ fontSize: 6, fontWeight: 700, color: accent, marginTop: 2 }}>Summer Collection</p>
        </div>
        <div className="flex w-1/2 flex-col gap-1 p-2">
          <p style={{ fontSize: 7, fontWeight: 700, color: "#0D0E15" }}>Silk Midi Dress</p>
          <p style={{ fontSize: 8, fontWeight: 800, color: accent }}>₹4,299</p>
          <div className="flex gap-0.5">
            {["XS", "S", "M", "L"].map((s, i) => (
              <div key={s} className="rounded px-1 py-0.5" style={{ fontSize: 5, background: i === 2 ? accent : "#fff", color: i === 2 ? "#fff" : "rgba(13,14,21,0.5)", border: "1px solid rgba(13,14,21,0.1)" }}>{s}</div>
            ))}
          </div>
          <div className="mt-auto rounded-lg py-1 text-center" style={{ background: `linear-gradient(135deg,${accent},${accent2})`, fontSize: 6, fontWeight: 700, color: "#fff" }}>Add to Cart</div>
        </div>
      </div>
    </Chrome>
  );
}

/* ── Corporate CMS ── */
function CorporateCMSScreen({ project }: ScreenProps) {
  const [bg, , accent, accent2] = project.mockupPalette;
  return (
    <div className="flex h-full">
      <div className="flex w-1/2 flex-col" style={{ borderRight: "1px solid rgba(13,14,21,0.06)" }}>
        <Chrome url="corporate.evercodestudio.com">
          <div className="p-2" style={{ background: bg }}>
            <div className="mb-1 h-1.5 w-8 rounded" style={{ background: accent }} />
            <div className="mb-1 rounded-lg p-2" style={{ background: `linear-gradient(135deg,${accent}12,${accent2}08)` }}>
              <div className="mb-1 h-2 w-3/4 rounded" style={{ background: "rgba(13,14,21,0.12)" }} />
              <div className="h-1.5 w-1/2 rounded" style={{ background: "rgba(13,14,21,0.06)" }} />
            </div>
            <div className="grid grid-cols-2 gap-1">
              {[accent, accent2].map((c, i) => (
                <div key={i} className="rounded p-1" style={{ background: `${c}10`, height: 20 }} />
              ))}
            </div>
          </div>
        </Chrome>
      </div>
      <div className="flex w-1/2 flex-col" style={{ background: "#f1f5f9" }}>
        <div className="px-2 py-1" style={{ background: "#e8ecf0", fontSize: 6, fontWeight: 600, color: "rgba(13,14,21,0.5)" }}>CMS Dashboard</div>
        <div className="flex flex-1 flex-col gap-1 p-2">
          {["Pages", "Blog Posts", "Careers", "Media"].map((m, i) => (
            <div key={m} className="flex items-center justify-between rounded px-1.5 py-1" style={{ background: i === 0 ? `${accent}10` : "#fff", fontSize: 6 }}>
              <span>{m}</span>
              <span style={{ color: accent, fontWeight: 600 }}>{[12, 8, 3, 24][i]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Professional Services Website ── */
function ProfessionalServicesScreen({ project }: ScreenProps) {
  const [bg, , accent, accent2] = project.mockupPalette;
  return (
    <Chrome url="consulting.evercodestudio.com">
      <div className="p-2" style={{ background: bg }}>
        <div className="mb-1 flex items-center justify-between">
          <div className="h-1.5 w-10 rounded" style={{ background: accent }} />
          <div className="flex gap-1">{["Services", "About", "Contact"].map((l) => <span key={l} style={{ fontSize: 5.5, color: "rgba(13,14,21,0.4)" }}>{l}</span>)}</div>
        </div>
        <div className="mb-1 rounded-lg p-2" style={{ background: `linear-gradient(135deg,${accent}12,${accent2}08)` }}>
          <div className="mb-1 h-2 w-4/5 rounded" style={{ background: "rgba(13,14,21,0.12)" }} />
          <div className="h-1.5 w-3/5 rounded" style={{ background: "rgba(13,14,21,0.06)" }} />
        </div>
        <div className="grid grid-cols-3 gap-1">
          {["Advisory", "Audit", "Compliance"].map((s, i) => (
            <div key={s} className="rounded p-1.5" style={{ background: "#fff", border: `1px solid ${[accent, accent2, "#F97316"][i]}18` }}>
              <p style={{ fontSize: 5.5, fontWeight: 600, color: [accent, accent2, "#F97316"][i] }}>{s}</p>
            </div>
          ))}
        </div>
      </div>
    </Chrome>
  );
}

/* ── Logistics Website ── */
function LogisticsScreen({ project }: ScreenProps) {
  const [bg, , accent, accent2] = project.mockupPalette;
  return (
    <Chrome url="logistics.evercodestudio.com">
      <div className="p-2" style={{ background: bg }}>
        <div className="mb-1 h-1.5 w-12 rounded" style={{ background: accent }} />
        <div className="mb-1 flex gap-1">
          {["Fleet", "Coverage", "Quote"].map((t, i) => (
            <div key={t} className="flex-1 rounded py-1 text-center" style={{ background: i === 0 ? `${accent}12` : "#fff", fontSize: 5.5, fontWeight: 600, color: i === 0 ? accent : "rgba(13,14,21,0.5)", border: "1px solid rgba(13,14,21,0.06)" }}>{t}</div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-1">
          <div className="rounded-lg p-1.5" style={{ background: "#fff", border: "1px solid rgba(13,14,21,0.06)" }}>
            <p style={{ fontSize: 5.5, fontWeight: 600, color: accent }}>Fleet Overview</p>
            <div className="mt-1 flex gap-0.5">{[accent, accent2, "#22C55E"].map((c, i) => <div key={i} className="flex-1 rounded" style={{ height: 12, background: `${c}20` }} />)}</div>
          </div>
          <div className="rounded-lg p-1.5" style={{ background: `${accent2}08`, border: `1px solid ${accent2}15` }}>
            <p style={{ fontSize: 5.5, fontWeight: 600, color: accent2 }}>Request Quote</p>
            <div className="mt-1 h-2 rounded" style={{ background: "rgba(13,14,21,0.06)" }} />
            <div className="mt-0.5 rounded py-0.5 text-center" style={{ background: accent2, fontSize: 5, color: "#fff", fontWeight: 600 }}>Submit</div>
          </div>
        </div>
      </div>
    </Chrome>
  );
}

/* ── Healthcare Website ── */
function HealthcareScreen({ project }: ScreenProps) {
  const [bg, , accent, accent2] = project.mockupPalette;
  return (
    <Chrome url="healthcare.evercodestudio.com">
      <div className="p-2" style={{ background: bg }}>
        <div className="mb-1 flex items-center justify-between">
          <div className="h-1.5 w-10 rounded" style={{ background: accent }} />
          <div className="rounded px-1.5 py-0.5" style={{ background: `${accent}12`, fontSize: 5, color: accent, fontWeight: 600 }}>Book Appointment</div>
        </div>
        <div className="mb-1 rounded-lg p-2" style={{ background: `linear-gradient(135deg,${accent}10,${accent2}08)` }}>
          <div className="mb-1 h-1.5 w-2/3 rounded" style={{ background: "rgba(13,14,21,0.1)" }} />
          <div className="h-1 w-1/2 rounded" style={{ background: "rgba(13,14,21,0.05)" }} />
        </div>
        <div className="grid grid-cols-2 gap-1">
          {["Cardiology", "Orthopedics", "Pediatrics", "General"].map((d, i) => (
            <div key={d} className="rounded p-1" style={{ background: "#fff", border: `1px solid ${[accent, accent2, "#22C55E", "#7C3AED"][i]}15`, fontSize: 5.5, fontWeight: 500 }}>{d}</div>
          ))}
        </div>
      </div>
    </Chrome>
  );
}

const SCREEN_MAP: Record<string, React.ComponentType<ScreenProps>> = {
  "construction-erp": ConstructionERPScreen,
  "manufacturing-erp": ManufacturingERPScreen,
  "business-erp": BusinessERPScreen,
  everpos: EverPOSScreen,
  "shopify-fashion": ShopifyFashionScreen,
  "corporate-cms": CorporateCMSScreen,
  "static-website-01": ProfessionalServicesScreen,
  "static-website-02": LogisticsScreen,
  "static-website-03": HealthcareScreen,
};

export function ProjectMockupScreen({ project }: ScreenProps) {
  const Screen = SCREEN_MAP[project.id];
  if (Screen) return <Screen project={project} />;
  return <ConstructionERPScreen project={project} />;
}
