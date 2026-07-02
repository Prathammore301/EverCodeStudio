/** Realistic SaaS-style UI mockups for each service type. Pure CSS/SVG, no external assets. */

interface MockupProps { accent: string; accent2: string }

/* ── Shared primitives ── */
function Row({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="flex items-center justify-between py-1" style={{ borderBottom: "1px solid rgba(0,0,0,0.04)" }}>
      <span style={{ fontSize: 8, color: "rgba(13,14,21,0.45)" }}>{label}</span>
      <span style={{ fontSize: 8, fontWeight: 700, color }}>{value}</span>
    </div>
  );
}
function Pill({ text, color }: { text: string; color: string }) {
  return (
    <span className="px-1.5 py-0.5 rounded-full" style={{ fontSize: 7, fontWeight: 700, background: `${color}18`, color }}>
      {text}
    </span>
  );
}
function Bar({ pct, color }: { pct: number; color: string }) {
  return (
    <div className="rounded-full overflow-hidden" style={{ height: 4, background: "rgba(0,0,0,0.06)" }}>
      <div className="h-full rounded-full" style={{ width: `${pct}%`, background: color }} />
    </div>
  );
}
function MiniSidebar({ accent }: { accent: string }) {
  return (
    <div className="flex flex-col gap-1 p-1.5" style={{ width: 30, background: "#0f172a", borderRadius: "0 0 0 12px" }}>
      <div className="w-4 h-4 rounded mx-auto" style={{ background: `${accent}40` }} />
      {[1, 2, 3, 4, 5].map((i) => (
        <div key={i} className="w-4 h-2 rounded mx-auto" style={{ background: i === 1 ? `${accent}60` : "rgba(255,255,255,0.1)" }} />
      ))}
    </div>
  );
}

/* ── ERP Dashboard ── */
export function ERPMockup({ accent, accent2 }: MockupProps) {
  const kpis = [
    { label: "Revenue",   value: "₹84.2L",  color: accent  },
    { label: "Invoices",  value: "1,248",    color: accent2 },
    { label: "Employees", value: "142",      color: "#EC4899" },
    { label: "Stock SKUs",value: "3,891",    color: "#F97316" },
  ];
  return (
    <div className="rounded-xl overflow-hidden" style={{ border: "1px solid rgba(0,0,0,0.08)", background: "#f8fafc" }}>
      <div className="flex items-center gap-1.5 px-2 py-1.5" style={{ background: "#e8ecf0", borderBottom: "1px solid rgba(0,0,0,0.07)" }}>
        {["#ff5f57","#ffbd2e","#28c840"].map(c => <div key={c} className="w-1.5 h-1.5 rounded-full" style={{ background: c }} />)}
        <div className="flex-1 mx-1 rounded" style={{ height: 6, background: "rgba(0,0,0,0.1)" }} />
      </div>
      <div className="flex" style={{ minHeight: 90 }}>
        <MiniSidebar accent={accent} />
        <div className="flex-1 p-2 flex flex-col gap-2">
          <p style={{ fontSize: 8, fontWeight: 700, color: "#0D0E15" }}>Business Dashboard</p>
          <div className="grid grid-cols-4 gap-1">
            {kpis.map(k => (
              <div key={k.label} className="rounded-lg p-1.5" style={{ background: `${k.color}0d`, border: `1px solid ${k.color}22` }}>
                <p style={{ fontSize: 7, color: "rgba(13,14,21,0.4)" }}>{k.label}</p>
                <p style={{ fontSize: 11, fontWeight: 800, color: k.color, lineHeight: 1.2 }}>{k.value}</p>
              </div>
            ))}
          </div>
          <div className="flex gap-1.5">
            <div className="flex-1 rounded-lg p-1.5" style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.06)" }}>
              <p style={{ fontSize: 7, fontWeight: 600, color: "#0D0E15", marginBottom: 4 }}>Monthly Revenue</p>
              <div className="flex items-end gap-0.5" style={{ height: 22 }}>
                {[40,60,45,80,65,90,72,88,55,95,70,85].map((h,i) => (
                  <div key={i} className="flex-1 rounded-sm" style={{ height: `${h}%`, background: i === 11 ? accent : `${accent}55` }} />
                ))}
              </div>
            </div>
            <div className="rounded-lg p-1.5" style={{ width: 72, background: "#fff", border: "1px solid rgba(0,0,0,0.06)" }}>
              <p style={{ fontSize: 7, fontWeight: 600, color: "#0D0E15", marginBottom: 3 }}>Dept. Budget</p>
              {[["Sales","78%",accent],["HR","54%",accent2],["IT","91%","#22C55E"]].map(([l,v,c]) => (
                <div key={l as string} className="flex flex-col gap-0.5 mb-1">
                  <div className="flex justify-between">
                    <span style={{ fontSize: 6, color: "rgba(13,14,21,0.4)" }}>{l}</span>
                    <span style={{ fontSize: 6, fontWeight: 700, color: c as string }}>{v}</span>
                  </div>
                  <Bar pct={parseInt(v as string)} color={c as string} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Custom Software / App Dashboard ── */
export function SoftwareMockup({ accent, accent2 }: MockupProps) {
  return (
    <div className="rounded-xl overflow-hidden" style={{ border: "1px solid rgba(0,0,0,0.08)", background: "#0f172a" }}>
      <div className="flex items-center gap-1.5 px-2 py-1.5" style={{ background: "#1e293b", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        {["#ff5f57","#ffbd2e","#28c840"].map(c => <div key={c} className="w-1.5 h-1.5 rounded-full" style={{ background: c }} />)}
        <div className="flex-1 mx-1 rounded" style={{ height: 6, background: "rgba(255,255,255,0.1)" }} />
        <Pill text="v2.4.1" color={accent} />
      </div>
      <div className="p-3 flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <p style={{ fontSize: 8, fontWeight: 700, color: "#ffffff" }}>App Analytics</p>
          <Pill text="Live ●" color="#22C55E" />
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {[
            { l: "DAU",    v: "12,840", c: accent  },
            { l: "Events", v: "284K",   c: accent2 },
            { l: "Uptime", v: "99.9%",  c: "#22C55E" },
          ].map(k => (
            <div key={k.l} className="rounded-lg p-1.5" style={{ background: `${k.c}18`, border: `1px solid ${k.c}30` }}>
              <p style={{ fontSize: 7, color: "rgba(255,255,255,0.4)" }}>{k.l}</p>
              <p style={{ fontSize: 12, fontWeight: 800, color: k.c }}>{k.v}</p>
            </div>
          ))}
        </div>
        {/* Activity log */}
        <div className="rounded-lg p-1.5" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
          <p style={{ fontSize: 7, fontWeight: 600, color: "rgba(255,255,255,0.5)", marginBottom: 4 }}>Activity Log</p>
          {["User login · 2s ago","API call /orders · 5s","DB backup complete · 1m","Deploy v2.4.1 · 3m"].map((l, i) => (
            <div key={i} className="flex items-center gap-1.5 py-0.5">
              <div className="w-1 h-1 rounded-full" style={{ background: i === 0 ? "#22C55E" : i === 1 ? accent : "rgba(255,255,255,0.2)" }} />
              <span style={{ fontSize: 7, color: "rgba(255,255,255,0.4)" }}>{l}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Web / Responsive Website ── */
export function WebMockup({ accent, accent2 }: MockupProps) {
  return (
    <div className="rounded-xl overflow-hidden" style={{ border: "1px solid rgba(0,0,0,0.08)", background: "#f8fafc" }}>
      <div className="flex items-center gap-1.5 px-2 py-1.5" style={{ background: "#e8ecf0", borderBottom: "1px solid rgba(0,0,0,0.07)" }}>
        {["#ff5f57","#ffbd2e","#28c840"].map(c => <div key={c} className="w-1.5 h-1.5 rounded-full" style={{ background: c }} />)}
        <div className="flex-1 mx-1 h-4 rounded flex items-center px-1.5 gap-1" style={{ background: "rgba(0,0,0,0.08)" }}>
          <div className="w-2 h-2 rounded-full" style={{ background: "rgba(0,0,0,0.2)" }} />
          <div className="rounded" style={{ width: 60, height: 4, background: "rgba(0,0,0,0.15)" }} />
        </div>
      </div>
      {/* Website preview */}
      <div style={{ background: "#ffffff" }}>
        {/* Nav */}
        <div className="flex items-center justify-between px-3 py-1.5" style={{ borderBottom: "1px solid rgba(0,0,0,0.05)" }}>
          <div className="rounded" style={{ width: 40, height: 6, background: `${accent}80` }} />
          <div className="flex gap-2">
            {[24,20,20,18].map((w,i) => <div key={i} className="rounded" style={{ width: w, height: 5, background: "rgba(0,0,0,0.1)" }} />)}
          </div>
          <div className="rounded-lg px-2 py-1" style={{ background: `linear-gradient(135deg,${accent},${accent2})`, fontSize: 7, color: "#fff", fontWeight: 700 }}>Contact</div>
        </div>
        {/* Hero */}
        <div className="px-3 py-3 flex gap-3 items-center">
          <div className="flex-1">
            <div className="rounded mb-1.5" style={{ width: "85%", height: 8, background: "rgba(0,0,0,0.15)" }} />
            <div className="rounded mb-1.5" style={{ width: "65%", height: 6, background: "rgba(0,0,0,0.09)" }} />
            <div className="rounded mb-3" style={{ width: "50%", height: 5, background: "rgba(0,0,0,0.06)" }} />
            <div className="flex gap-1.5">
              <div className="rounded-lg px-2 py-1" style={{ background: `linear-gradient(135deg,${accent},${accent2})`, fontSize: 7, color: "#fff", fontWeight: 700 }}>Get Started</div>
              <div className="rounded-lg px-2 py-1" style={{ border: `1px solid rgba(0,0,0,0.12)`, fontSize: 7, color: "rgba(0,0,0,0.5)" }}>Learn More</div>
            </div>
          </div>
          <div className="rounded-xl" style={{ width: 60, height: 50, background: `linear-gradient(135deg,${accent}20,${accent2}15)`, border: `1px solid ${accent}25` }} />
        </div>
        {/* Cards row */}
        <div className="px-3 pb-2 grid grid-cols-3 gap-1.5">
          {[accent,accent2,"#F97316"].map((c,i) => (
            <div key={i} className="rounded-lg p-2" style={{ background: `${c}08`, border: `1px solid ${c}18` }}>
              <div className="w-4 h-4 rounded-lg mb-1" style={{ background: `${c}30` }} />
              <div className="rounded mb-1" style={{ width: "80%", height: 4, background: `${c}50` }} />
              <div className="rounded" style={{ width: "60%", height: 3, background: "rgba(0,0,0,0.08)" }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Shopify Store ── */
export function ShopifyMockup({ accent, accent2 }: MockupProps) {
  return (
    <div className="rounded-xl overflow-hidden" style={{ border: "1px solid rgba(0,0,0,0.08)", background: "#f8fafc" }}>
      <div className="flex items-center gap-1.5 px-2 py-1.5" style={{ background: "#e8ecf0", borderBottom: "1px solid rgba(0,0,0,0.07)" }}>
        {["#ff5f57","#ffbd2e","#28c840"].map(c => <div key={c} className="w-1.5 h-1.5 rounded-full" style={{ background: c }} />)}
        <div className="flex-1 mx-1 rounded" style={{ height: 6, background: "rgba(0,0,0,0.1)" }} />
      </div>
      <div style={{ background: "#ffffff" }}>
        {/* Store nav */}
        <div className="flex items-center justify-between px-2 py-1.5" style={{ borderBottom: "1px solid rgba(0,0,0,0.05)" }}>
          <div className="rounded" style={{ width: 48, height: 7, background: `${accent}80` }} />
          <div className="flex gap-1.5">
            {["Shop","Collections","About","Sale"].map(l => <span key={l} style={{ fontSize: 7, color: "rgba(0,0,0,0.4)" }}>{l}</span>)}
          </div>
          <div className="flex gap-1.5">
            <div className="w-5 h-5 rounded flex items-center justify-center" style={{ background: "rgba(0,0,0,0.06)" }}>🔍</div>
            <div className="w-5 h-5 rounded flex items-center justify-center" style={{ background: "rgba(0,0,0,0.06)" }}>🛒</div>
          </div>
        </div>
        {/* Product grid */}
        <div className="p-2 grid grid-cols-3 gap-1.5">
          {[
            { name: "Silk Dress", price: "₹4,299", badge: "New", color: accent  },
            { name: "Linen Top",  price: "₹1,899", badge: "−20%",color: accent2 },
            { name: "Denim Jkt",  price: "₹3,599", badge: "",    color: "#7C3AED" },
          ].map((p) => (
            <div key={p.name} className="rounded-xl overflow-hidden" style={{ border: "1px solid rgba(0,0,0,0.06)" }}>
              <div className="relative flex items-center justify-center" style={{ height: 36, background: `${p.color}12` }}>
                <div className="rounded-lg" style={{ width: 20, height: 24, background: `${p.color}35` }} />
                {p.badge && (
                  <span className="absolute top-1 right-1 px-1 rounded" style={{ fontSize: 6, fontWeight: 700, background: p.color, color: "#fff" }}>
                    {p.badge}
                  </span>
                )}
              </div>
              <div className="p-1">
                <p style={{ fontSize: 7, color: "#0D0E15", fontWeight: 600 }}>{p.name}</p>
                <p style={{ fontSize: 7, color: p.color, fontWeight: 700 }}>{p.price}</p>
              </div>
            </div>
          ))}
        </div>
        {/* Cart preview */}
        <div className="mx-2 mb-2 rounded-lg p-1.5" style={{ background: `${accent}08`, border: `1px solid ${accent}18` }}>
          <div className="flex items-center justify-between">
            <span style={{ fontSize: 7, color: "rgba(13,14,21,0.5)" }}>Cart (2 items)</span>
            <div className="rounded-lg px-2" style={{ background: `linear-gradient(135deg,${accent},${accent2})`, fontSize: 7, fontWeight: 700, color: "#fff", padding: "2px 8px" }}>
              Checkout ₹6,198
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── WordPress CMS ── */
export function WordPressMockup({ accent, accent2 }: MockupProps) {
  return (
    <div className="rounded-xl overflow-hidden" style={{ border: "1px solid rgba(0,0,0,0.08)", background: "#23282d" }}>
      <div className="flex items-center gap-1.5 px-2 py-1.5" style={{ background: "#1d2327", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        {["#ff5f57","#ffbd2e","#28c840"].map(c => <div key={c} className="w-1.5 h-1.5 rounded-full" style={{ background: c }} />)}
        <div className="flex-1 mx-1 rounded" style={{ height: 6, background: "rgba(255,255,255,0.1)" }} />
      </div>
      <div className="flex" style={{ minHeight: 90 }}>
        <div className="flex flex-col py-2 px-1.5 gap-1" style={{ width: 64, background: "#1d2327", borderRight: "1px solid rgba(255,255,255,0.06)" }}>
          <div className="rounded px-1.5 py-1" style={{ background: `${accent}25`, fontSize: 6, color: accent, fontWeight: 700 }}>Dashboard</div>
          {["Posts","Pages","Media","Comments","Appearance","Plugins","Settings"].map(l => (
            <div key={l} className="rounded px-1.5 py-0.5" style={{ fontSize: 6, color: "rgba(255,255,255,0.45)" }}>{l}</div>
          ))}
        </div>
        <div className="flex-1 p-2 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <p style={{ fontSize: 8, fontWeight: 700, color: "#ffffff" }}>WordPress Dashboard</p>
            <div className="rounded px-1.5 py-0.5" style={{ background: `linear-gradient(135deg,${accent},${accent2})`, fontSize: 7, color: "#fff", fontWeight: 700 }}>
              + New Post
            </div>
          </div>
          <div className="grid grid-cols-4 gap-1">
            {[
              { l: "Posts",    v: "148", c: accent  },
              { l: "Pages",    v: "32",  c: accent2 },
              { l: "Comments", v: "84",  c: "#22C55E" },
              { l: "Users",    v: "12",  c: "#F97316" },
            ].map(k => (
              <div key={k.l} className="rounded-lg p-1.5" style={{ background: `${k.c}18`, border: `1px solid ${k.c}28` }}>
                <p style={{ fontSize: 6, color: "rgba(255,255,255,0.4)" }}>{k.l}</p>
                <p style={{ fontSize: 13, fontWeight: 800, color: k.c }}>{k.v}</p>
              </div>
            ))}
          </div>
          <div className="rounded-lg p-1.5" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
            <p style={{ fontSize: 7, color: "rgba(255,255,255,0.45)", marginBottom: 3 }}>Recent Posts</p>
            {["Product Launch 2025","Summer Collection Live","Team Expansion Update"].map((t, i) => (
              <div key={i} className="flex items-center gap-1.5 py-0.5">
                <div className="w-1 h-1 rounded-full" style={{ background: i === 0 ? accent : "rgba(255,255,255,0.2)" }} />
                <span style={{ fontSize: 7, color: "rgba(255,255,255,0.55)" }}>{t}</span>
                <Pill text={i === 0 ? "Published" : i === 1 ? "Draft" : "Scheduled"} color={i === 0 ? "#22C55E" : i === 1 ? accent2 : "#F97316"} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── API Integration ── */
export function APIMockup({ accent, accent2 }: MockupProps) {
  const endpoints = [
    { method: "GET",    path: "/api/v1/orders",    status: "200", color: "#22C55E" },
    { method: "POST",   path: "/api/v1/customers", status: "201", color: accent    },
    { method: "PUT",    path: "/api/v1/products",  status: "200", color: accent2   },
    { method: "DELETE", path: "/api/v1/cache",     status: "204", color: "#F97316" },
  ];
  return (
    <div className="rounded-xl overflow-hidden" style={{ border: "1px solid rgba(0,0,0,0.08)", background: "#0f172a" }}>
      <div className="flex items-center gap-1.5 px-2 py-1.5" style={{ background: "#1e293b", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        {["#ff5f57","#ffbd2e","#28c840"].map(c => <div key={c} className="w-1.5 h-1.5 rounded-full" style={{ background: c }} />)}
        <span style={{ fontSize: 8, color: "rgba(255,255,255,0.35)", marginLeft: 4 }}>API Documentation</span>
      </div>
      <div className="p-3 flex flex-col gap-2">
        <div className="flex items-center justify-between mb-1">
          <p style={{ fontSize: 9, fontWeight: 700, color: accent }}>Evercode API v1.0</p>
          <Pill text="REST · JSON" color={accent2} />
        </div>
        {endpoints.map((e) => (
          <div key={e.path} className="flex items-center gap-2 rounded-lg px-2 py-1.5" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
            <span className="rounded px-1.5 py-0.5" style={{ fontSize: 7, fontWeight: 800, background: `${e.color}22`, color: e.color, minWidth: 36, textAlign: "center" }}>
              {e.method}
            </span>
            <span style={{ fontSize: 8, color: "rgba(255,255,255,0.6)", flex: 1, fontFamily: "monospace" }}>{e.path}</span>
            <span className="rounded" style={{ fontSize: 7, fontWeight: 700, color: e.color }}>{e.status}</span>
          </div>
        ))}
        <div className="rounded-lg p-2 mt-1" style={{ background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.06)" }}>
          <span style={{ fontSize: 7, color: "#22C55E", fontFamily: "monospace" }}>{"{"} </span>
          <span style={{ fontSize: 7, color: accent, fontFamily: "monospace" }}>"status"</span>
          <span style={{ fontSize: 7, color: "rgba(255,255,255,0.5)", fontFamily: "monospace" }}>: </span>
          <span style={{ fontSize: 7, color: "#22C55E", fontFamily: "monospace" }}>"success"</span>
          <span style={{ fontSize: 7, color: "#22C55E", fontFamily: "monospace" }}>, "data"</span>
          <span style={{ fontSize: 7, color: "rgba(255,255,255,0.3)", fontFamily: "monospace" }}>: [{"{"}...{"}"}] {"}"}</span>
        </div>
      </div>
    </div>
  );
}

/* ── Brand Identity ── */
export function BrandMockup({ accent, accent2 }: MockupProps) {
  return (
    <div className="rounded-xl overflow-hidden" style={{ border: "1px solid rgba(0,0,0,0.08)", background: "#f8fafc", padding: 12 }}>
      <p style={{ fontSize: 8, fontWeight: 600, color: "rgba(13,14,21,0.4)", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.1em" }}>Brand Identity System</p>
      <div className="flex gap-2 mb-3">
        {/* Logo mark */}
        <div className="rounded-xl flex items-center justify-center flex-shrink-0" style={{ width: 50, height: 50, background: `linear-gradient(135deg, ${accent}, ${accent2})`, boxShadow: `0 8px 24px ${accent}40` }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <rect x="4" y="4" width="16" height="4" rx="2" fill="white" fillOpacity="0.9" />
            <rect x="4" y="10" width="11" height="4" rx="2" fill="white" fillOpacity="0.7" />
            <rect x="4" y="16" width="7" height="4" rx="2" fill="white" fillOpacity="0.5" />
          </svg>
        </div>
        <div className="flex flex-col gap-1">
          <div className="rounded" style={{ width: 80, height: 8, background: `${accent}70` }} />
          <div className="rounded" style={{ width: 55, height: 5, background: "rgba(13,14,21,0.15)" }} />
        </div>
      </div>
      {/* Color palette */}
      <div className="flex gap-1 mb-2">
        {[accent, accent2, "#0D0E15", "#F8F9FA", "#EC4899", "#F97316"].map((c, i) => (
          <div key={i} className="rounded-lg flex-1" style={{ height: 20, background: c, border: "1px solid rgba(0,0,0,0.07)" }} />
        ))}
      </div>
      {/* Typography */}
      <div className="rounded-lg p-2" style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.06)" }}>
        <p style={{ fontSize: 12, fontWeight: 800, color: "#0D0E15", lineHeight: 1 }}>Aa</p>
        <p style={{ fontSize: 7, color: "rgba(13,14,21,0.4)", marginTop: 2 }}>Inter · Bold · Headings</p>
        <div className="flex gap-1 mt-1.5">
          {[8, 6, 5, 4].map((s) => <div key={s} className="rounded" style={{ flex: 1, height: s, background: "rgba(0,0,0,0.08)" }} />)}
        </div>
      </div>
    </div>
  );
}

/* ── UI/UX Design ── */
export function UIUXMockup({ accent, accent2 }: MockupProps) {
  return (
    <div className="rounded-xl overflow-hidden" style={{ border: "1px solid rgba(0,0,0,0.08)", background: "#f8fafc" }}>
      <div className="flex items-center gap-1.5 px-2 py-1.5" style={{ background: "#e8ecf0", borderBottom: "1px solid rgba(0,0,0,0.07)" }}>
        {["#ff5f57","#ffbd2e","#28c840"].map(c => <div key={c} className="w-1.5 h-1.5 rounded-full" style={{ background: c }} />)}
        <span style={{ fontSize: 7, color: "rgba(0,0,0,0.4)", marginLeft: 4 }}>Figma — Mobile App Design</span>
      </div>
      <div className="flex gap-2 p-2">
        {/* Layers panel */}
        <div className="flex flex-col gap-1" style={{ width: 56 }}>
          <p style={{ fontSize: 6, color: "rgba(0,0,0,0.35)", fontWeight: 600 }}>LAYERS</p>
          {["Frame 1","Header","Nav Bar","Hero Card","CTA Button","Footer"].map((l, i) => (
            <div key={l} className="flex items-center gap-1 rounded px-1 py-0.5" style={{ background: i === 0 ? `${accent}12` : "transparent" }}>
              <div className="w-1.5 h-1.5 rounded-sm" style={{ background: i === 0 ? accent : "rgba(0,0,0,0.15)" }} />
              <span style={{ fontSize: 6, color: i === 0 ? accent : "rgba(0,0,0,0.45)" }}>{l}</span>
            </div>
          ))}
        </div>
        {/* Canvas */}
        <div className="flex-1 rounded-xl overflow-hidden" style={{ background: "#ffffff", border: "1px solid rgba(0,0,0,0.08)", minHeight: 90 }}>
          <div className="h-full p-2 flex flex-col gap-1">
            <div className="rounded-lg" style={{ height: 16, background: `linear-gradient(135deg,${accent}20,${accent2}15)`, border: `1px solid ${accent}22` }} />
            <div className="grid grid-cols-2 gap-1 flex-1">
              <div className="rounded-lg" style={{ background: `${accent}12`, border: `1px solid ${accent}18` }} />
              <div className="rounded-lg" style={{ background: `${accent2}10`, border: `1px solid ${accent2}15` }} />
            </div>
            <div className="rounded-lg" style={{ height: 12, background: `linear-gradient(135deg,${accent},${accent2})` }} />
          </div>
        </div>
        {/* Properties */}
        <div className="flex flex-col gap-1" style={{ width: 56 }}>
          <p style={{ fontSize: 6, color: "rgba(0,0,0,0.35)", fontWeight: 600 }}>DESIGN</p>
          {[["W","375 px"],["H","812 px"],["R","20"],["Opacity","100%"]].map(([l, v]) => (
            <div key={l as string} className="flex flex-col gap-0.5">
              <span style={{ fontSize: 5, color: "rgba(0,0,0,0.3)" }}>{l}</span>
              <div className="rounded px-1 py-0.5" style={{ background: "#f1f5f9", fontSize: 6, color: "#0D0E15", fontWeight: 600 }}>{v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Logo Design ── */
export function LogoMockup({ accent, accent2 }: MockupProps) {
  return (
    <div className="rounded-xl overflow-hidden p-3" style={{ border: "1px solid rgba(0,0,0,0.08)", background: "#f8fafc" }}>
      <p style={{ fontSize: 8, fontWeight: 600, color: "rgba(13,14,21,0.4)", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.1em" }}>Logo Variants</p>
      <div className="grid grid-cols-2 gap-2">
        {[
          { bg: "#ffffff", border: true,  label: "Light"    },
          { bg: "#0D0E15", border: false, label: "Dark"     },
          { bg: `linear-gradient(135deg,${accent},${accent2})`, border: false, label: "Gradient" },
          { bg: "#f1f5f9", border: true,  label: "Minimal"  },
        ].map((v) => (
          <div
            key={v.label}
            className="rounded-xl flex items-center justify-center flex-col gap-1"
            style={{ height: 40, background: v.bg, border: v.border ? "1px solid rgba(0,0,0,0.08)" : "none" }}
          >
            <div className="rounded flex items-center gap-1">
              <div className="rounded-sm" style={{ width: 12, height: 10, background: v.label === "Dark" ? accent : v.label === "Gradient" ? "rgba(255,255,255,0.8)" : accent }} />
              <div className="rounded" style={{ width: 24, height: 5, background: v.label === "Dark" ? "rgba(255,255,255,0.7)" : v.label === "Gradient" ? "rgba(255,255,255,0.85)" : "rgba(13,14,21,0.4)" }} />
            </div>
            <p style={{ fontSize: 6, color: v.label === "Dark" || v.label === "Gradient" ? "rgba(255,255,255,0.5)" : "rgba(13,14,21,0.35)" }}>{v.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Social Media Design ── */
export function SocialMockup({ accent, accent2 }: MockupProps) {
  return (
    <div className="rounded-xl overflow-hidden p-2.5" style={{ border: "1px solid rgba(0,0,0,0.08)", background: "#f8fafc" }}>
      <div className="flex items-center justify-between mb-2">
        <p style={{ fontSize: 8, fontWeight: 700, color: "#0D0E15" }}>Content Calendar</p>
        <Pill text="July 2025" color={accent} />
      </div>
      <div className="grid grid-cols-3 gap-1.5">
        {[
          { type: "Reel",     color: accent,   emoji: "🎬", likes: "2.4K" },
          { type: "Carousel", color: accent2,  emoji: "📸", likes: "1.8K" },
          { type: "Story",    color: "#EC4899",emoji: "⭐", likes: "3.1K" },
          { type: "Post",     color: "#F97316",emoji: "💡", likes: "945"  },
          { type: "Reel",     color: accent,   emoji: "🚀", likes: "5.2K" },
          { type: "Collab",   color: accent2,  emoji: "🤝", likes: "2.7K" },
        ].map((p, i) => (
          <div key={i} className="rounded-xl flex flex-col items-center justify-center gap-0.5 py-2" style={{ background: `${p.color}12`, border: `1px solid ${p.color}22` }}>
            <span style={{ fontSize: 14 }}>{p.emoji}</span>
            <p style={{ fontSize: 6, color: p.color, fontWeight: 700 }}>{p.type}</p>
            <p style={{ fontSize: 6, color: "rgba(13,14,21,0.4)" }}>♥ {p.likes}</p>
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center gap-1.5 rounded-lg px-2 py-1.5" style={{ background: `${accent}08`, border: `1px solid ${accent}18` }}>
        <span style={{ fontSize: 8 }}>📊</span>
        <span style={{ fontSize: 7, color: "rgba(13,14,21,0.55)" }}>Avg reach</span>
        <span style={{ fontSize: 8, fontWeight: 700, color: accent, marginLeft: "auto" }}>48.2K / post</span>
      </div>
    </div>
  );
}

/* ── Video Editing ── */
export function VideoMockup({ accent, accent2 }: MockupProps) {
  return (
    <div className="rounded-xl overflow-hidden" style={{ border: "1px solid rgba(0,0,0,0.08)", background: "#0f172a" }}>
      <div className="flex items-center gap-1.5 px-2 py-1.5" style={{ background: "#1e293b", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        {["#ff5f57","#ffbd2e","#28c840"].map(c => <div key={c} className="w-1.5 h-1.5 rounded-full" style={{ background: c }} />)}
        <span style={{ fontSize: 7, color: "rgba(255,255,255,0.35)", marginLeft: 4 }}>DaVinci Resolve — Brand Film</span>
      </div>
      {/* Preview */}
      <div className="mx-3 mt-3 rounded-xl flex items-center justify-center" style={{ height: 48, background: `linear-gradient(135deg,${accent}20,${accent2}15)`, border: `1px solid ${accent}25` }}>
        <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: `linear-gradient(135deg,${accent},${accent2})`, boxShadow: `0 0 16px ${accent}60` }}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="white"><path d="M4 2l7 4-7 4z"/></svg>
        </div>
      </div>
      {/* Timeline */}
      <div className="px-3 py-2">
        <div className="flex items-center justify-between mb-2">
          <span style={{ fontSize: 7, color: "rgba(255,255,255,0.4)" }}>00:00:00:00</span>
          <span style={{ fontSize: 7, color: "rgba(255,255,255,0.4)" }}>02:34:00:00</span>
        </div>
        {[
          { label: "V1 · Main Video", color: accent,  segments: [5,15,10,18,8,12] },
          { label: "V2 · B-Roll",     color: accent2, segments: [8,5,12,6,14,9]  },
          { label: "A1 · Music",      color: "#22C55E",segments: [40] },
          { label: "T1 · Captions",   color: "#F97316",segments: [5,8,6,7,5,6,7] },
        ].map((track) => (
          <div key={track.label} className="flex items-center gap-1.5 mb-1">
            <span style={{ fontSize: 6, color: "rgba(255,255,255,0.35)", width: 52, flexShrink: 0 }}>{track.label}</span>
            <div className="flex gap-0.5 flex-1">
              {track.segments.map((w, i) => (
                <div key={i} className="rounded-sm" style={{ flex: w, height: 10, background: `${track.color}${i % 2 === 0 ? "99" : "55"}` }} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Motion Graphics ── */
export function MotionMockup({ accent, accent2 }: MockupProps) {
  return (
    <div className="rounded-xl overflow-hidden p-3" style={{ border: "1px solid rgba(0,0,0,0.08)", background: "#0f172a" }}>
      <div className="flex items-center justify-between mb-3">
        <p style={{ fontSize: 8, fontWeight: 700, color: "#ffffff" }}>Motion Library</p>
        <Pill text="After Effects" color={accent} />
      </div>
      <div className="grid grid-cols-2 gap-2">
        {[
          { label: "Logo Reveal",  dur: "2.4s", color: accent,   frames: [0.3,0.6,0.9,0.7,0.4,0.8,1.0,0.5] },
          { label: "Text Kinetic", dur: "5.0s", color: accent2,  frames: [0.5,0.8,0.4,1.0,0.7,0.3,0.9,0.6] },
          { label: "Brand Intro",  dur: "3.2s", color: "#EC4899",frames: [0.2,0.5,1.0,0.8,0.6,0.4,0.7,0.9] },
          { label: "Social Reel",  dur: "0.9s", color: "#F97316",frames: [0.8,1.0,0.6,0.9,0.3,0.7,0.5,0.4] },
        ].map((item) => (
          <div key={item.label} className="rounded-xl p-2" style={{ background: `${item.color}14`, border: `1px solid ${item.color}22` }}>
            <div className="flex items-end gap-0.5 mb-1.5" style={{ height: 18 }}>
              {item.frames.map((h, i) => (
                <div key={i} className="flex-1 rounded-sm" style={{ height: `${h * 100}%`, background: item.color, opacity: 0.7 + h * 0.3 }} />
              ))}
            </div>
            <p style={{ fontSize: 7, color: item.color, fontWeight: 700 }}>{item.label}</p>
            <p style={{ fontSize: 6, color: "rgba(255,255,255,0.3)" }}>{item.dur}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Poster ── */
export function PosterMockup({ accent, accent2 }: MockupProps) {
  return (
    <div className="rounded-xl overflow-hidden p-3" style={{ border: "1px solid rgba(0,0,0,0.08)", background: "#f8fafc" }}>
      <p style={{ fontSize: 8, fontWeight: 600, color: "rgba(13,14,21,0.4)", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.1em" }}>Print Design</p>
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: "Event Poster",  bg: `linear-gradient(145deg,${accent}20,${accent2}15)`, border: accent  },
          { label: "Brochure",      bg: `linear-gradient(145deg,#f5f3ff,#ede8ff)`,            border: "#7C3AED" },
          { label: "Business Card", bg: `linear-gradient(145deg,#0f172a,#1e1b4b)`,             border: "#EC4899" },
        ].map((p) => (
          <div key={p.label} className="rounded-xl flex flex-col items-center justify-center gap-1" style={{ height: 60, background: p.bg, border: `1px solid ${p.border}25` }}>
            <div className="rounded" style={{ width: 28, height: 4, background: p.border, opacity: 0.7 }} />
            <div className="rounded" style={{ width: 20, height: 3, background: p.border, opacity: 0.45 }} />
            <div className="rounded" style={{ width: 16, height: 2, background: p.border, opacity: 0.3 }} />
            <p style={{ fontSize: 6, color: "rgba(13,14,21,0.45)", marginTop: 2 }}>{p.label}</p>
          </div>
        ))}
      </div>
      <div className="mt-2 rounded-lg px-2 py-1.5" style={{ background: `${accent}08`, border: `1px solid ${accent}18` }}>
        <div className="flex items-center justify-between">
          <span style={{ fontSize: 7, color: "rgba(13,14,21,0.5)" }}>Print Ready · CMYK · 300 DPI</span>
          <Pill text="PDF + SVG" color={accent} />
        </div>
      </div>
    </div>
  );
}

/* ── Master map ── */
type IconType = "erp"|"software"|"web"|"shopify"|"wordpress"|"api"|
               "brand"|"uiux"|"logo"|"social"|"poster"|"video"|"motion";

const MAP: Record<IconType, React.ComponentType<MockupProps>> = {
  erp:       ERPMockup,
  software:  SoftwareMockup,
  web:       WebMockup,
  shopify:   ShopifyMockup,
  wordpress: WordPressMockup,
  api:       APIMockup,
  brand:     BrandMockup,
  uiux:      UIUXMockup,
  logo:      LogoMockup,
  social:    SocialMockup,
  poster:    PosterMockup,
  video:     VideoMockup,
  motion:    MotionMockup,
};

export function ServiceMockup({
  type, accent, accent2,
}: {
  type: IconType;
  accent: string;
  accent2: string;
}) {
  const Comp = MAP[type] ?? ERPMockup;
  return <Comp accent={accent} accent2={accent2} />;
}
