export function Pill({ text, color }: { text: string; color: string }) {
  return (
    <span
      className="rounded-full px-1.5 py-0.5"
      style={{ fontSize: 7, fontWeight: 700, background: `${color}14`, color, border: `1px solid ${color}22` }}
    >
      {text}
    </span>
  );
}

export function Bar({ pct, color }: { pct: number; color: string }) {
  return (
    <div className="overflow-hidden rounded-full" style={{ height: 4, background: "rgba(13,14,21,0.06)" }}>
      <div className="h-full rounded-full" style={{ width: `${pct}%`, background: color }} />
    </div>
  );
}

export function LightSidebar({
  accent,
  items,
  active = 0,
}: {
  accent: string;
  items: string[];
  active?: number;
}) {
  return (
    <div
      className="flex flex-shrink-0 flex-col gap-0.5 p-1.5"
      style={{
        width: 52,
        background: "rgba(255,255,255,0.95)",
        borderRight: "1px solid rgba(13,14,21,0.06)",
      }}
    >
      <div
        className="mx-auto mb-1 flex h-5 w-5 items-center justify-center rounded-lg"
        style={{ background: `${accent}18`, border: `1px solid ${accent}25` }}
      />
      {items.map((item, i) => (
        <div
          key={item}
          className="rounded-md px-1 py-0.5 text-center"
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

export function KpiCard({
  label,
  value,
  change,
  color,
}: {
  label: string;
  value: string;
  change?: string;
  color: string;
}) {
  return (
    <div
      className="rounded-lg p-1.5"
      style={{ background: `${color}08`, border: `1px solid ${color}18` }}
    >
      <p style={{ fontSize: 6.5, color: "rgba(13,14,21,0.4)" }}>{label}</p>
      <p style={{ fontSize: 11, fontWeight: 800, color, lineHeight: 1.2 }}>{value}</p>
      {change && (
        <p style={{ fontSize: 6, color: "#22C55E", fontWeight: 600, marginTop: 1 }}>{change}</p>
      )}
    </div>
  );
}
