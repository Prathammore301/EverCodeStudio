import type { Project } from "@/data/portfolio";

function SoftwareScreen({ project }: { project: Project }) {
  const [bg, panel, accent, accent2] = project.mockupPalette;
  const isDark = bg.startsWith("#0") || bg.startsWith("#1");

  return (
    <div
      className="absolute inset-0 flex flex-col"
      style={{ background: bg }}
    >
      {/* Top sidebar + content split */}
      <div className="flex flex-1 overflow-hidden" style={{ paddingTop: "28px" }}>
        {/* Sidebar */}
        <div
          className="w-12 flex-shrink-0 flex flex-col items-center gap-2 pt-3 pb-3"
          style={{ background: panel, borderRight: `1px solid ${accent}20` }}
        >
          {[accent, accent2, "#ffffff40", "#ffffff30", "#ffffff25", "#ffffff20"].map((c, i) => (
            <div
              key={i}
              className="rounded"
              style={{
                width: i === 0 ? 22 : 18,
                height: i === 0 ? 22 : 18,
                background: c,
                opacity: i > 1 ? 0.5 : 1,
              }}
            />
          ))}
        </div>

        {/* Main area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Sub-header */}
          <div
            className="flex items-center gap-2 px-3 py-2 flex-shrink-0"
            style={{
              background: `${panel}88`,
              borderBottom: `1px solid ${isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.07)"}`,
            }}
          >
            {[accent, accent2].map((c, i) => (
              <div
                key={i}
                className="rounded-full"
                style={{ width: 40, height: 6, background: c, opacity: 0.7 }}
              />
            ))}
            <div
              className="ml-auto rounded-full"
              style={{ width: 24, height: 6, background: `${isDark ? "#fff" : "#000"}20` }}
            />
          </div>

          {/* Content grid */}
          <div className="flex-1 p-3 grid grid-cols-3 gap-2 content-start overflow-hidden">
            {/* Stat cards row */}
            {[accent, accent2, `${isDark ? "#ffffff" : "#000000"}15`].map((c, i) => (
              <div
                key={i}
                className="rounded-lg p-2 flex flex-col gap-1.5"
                style={{
                  background: i < 2 ? `${c}18` : c,
                  border: `1px solid ${i < 2 ? c : "transparent"}25`,
                }}
              >
                <div
                  className="rounded"
                  style={{ width: "60%", height: 4, background: i < 2 ? c : `${isDark ? "#fff" : "#000"}30`, opacity: 0.8 }}
                />
                <div
                  className="rounded"
                  style={{ width: "80%", height: 8, background: i < 2 ? c : `${isDark ? "#fff" : "#000"}20`, opacity: 0.6 }}
                />
                <div
                  className="rounded"
                  style={{ width: "40%", height: 4, background: `${isDark ? "#fff" : "#000"}20` }}
                />
              </div>
            ))}

            {/* Chart card */}
            <div
              className="col-span-2 rounded-lg p-2"
              style={{
                background: `${panel}99`,
                border: `1px solid ${isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.06)"}`,
              }}
            >
              <div
                className="rounded mb-1.5"
                style={{ width: "40%", height: 4, background: `${isDark ? "#fff" : "#000"}25` }}
              />
              {/* Bar chart */}
              <div className="flex items-end gap-1 h-10">
                {[60, 80, 45, 90, 70, 85, 55, 95].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-sm"
                    style={{
                      height: `${h}%`,
                      background: i % 2 === 0 ? accent : accent2,
                      opacity: 0.75,
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Table card */}
            <div
              className="col-span-3 rounded-lg overflow-hidden"
              style={{
                background: `${panel}99`,
                border: `1px solid ${isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.05)"}`,
              }}
            >
              {[accent, "#transparent", "#transparent", "#transparent"].map((_, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 px-2"
                  style={{
                    height: 14,
                    borderBottom: `1px solid ${isDark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.04)"}`,
                    background: i === 0 ? `${isDark ? "#fff" : "#000"}08` : "transparent",
                  }}
                >
                  {[30, 55, 45, 25].map((w, j) => (
                    <div
                      key={j}
                      className="rounded-sm"
                      style={{
                        width: `${w}%`,
                        height: 4,
                        background: i === 0
                          ? j === 0 ? accent : `${isDark ? "#fff" : "#000"}25`
                          : `${isDark ? "#fff" : "#000"}15`,
                      }}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function BrandScreen({ project }: { project: Project }) {
  const [bg, bg2, accent, accent2] = project.mockupPalette;

  return (
    <div
      className="absolute inset-0 flex items-center justify-center overflow-hidden"
      style={{
        background: `linear-gradient(135deg, ${bg} 0%, ${bg2} 100%)`,
      }}
    >
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 50% 40%, ${accent}25 0%, transparent 65%)`,
        }}
      />

      <div className="relative flex flex-col items-center gap-4 px-6">
        {/* Abstract logo mark */}
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center"
          style={{
            background: `linear-gradient(135deg, ${accent}, ${accent2})`,
            boxShadow: `0 12px 40px ${accent}50`,
          }}
        >
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <path d="M8 8h16v4H8zM8 14h12v4H8zM8 20h8v4H8z" fill="white" fillOpacity="0.9" />
          </svg>
        </div>

        {/* Wordmark bars */}
        <div className="flex flex-col gap-2 items-center">
          <div
            className="rounded-full"
            style={{ width: 80, height: 6, background: `${accent}90` }}
          />
          <div
            className="rounded-full"
            style={{ width: 56, height: 4, background: `${accent2}60` }}
          />
        </div>

        {/* Color swatches */}
        <div className="flex gap-2 mt-2">
          {[accent, accent2, bg2, "#ffffff"].map((c, i) => (
            <div
              key={i}
              className="w-7 h-7 rounded-lg"
              style={{ background: c, border: "2px solid rgba(255,255,255,0.2)" }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function VideoScreen({ project }: { project: Project }) {
  const [bg, bg2, accent, accent2] = project.mockupPalette;

  return (
    <div
      className="absolute inset-0 flex items-center justify-center overflow-hidden"
      style={{ background: `linear-gradient(135deg, ${bg} 0%, ${bg2} 100%)` }}
    >
      {/* Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 30% 60%, ${accent}30 0%, transparent 60%), radial-gradient(ellipse at 70% 30%, ${accent2}20 0%, transparent 55%)`,
        }}
      />

      {/* Film grain lines */}
      {[20, 40, 60, 80].map((y) => (
        <div
          key={y}
          className="absolute w-full"
          style={{ top: `${y}%`, height: 1, background: "rgba(255,255,255,0.04)" }}
        />
      ))}

      {/* Play button */}
      <div
        className="relative w-12 h-12 rounded-full flex items-center justify-center"
        style={{
          background: `linear-gradient(135deg, ${accent}, ${accent2})`,
          boxShadow: `0 0 30px ${accent}60, 0 0 60px ${accent2}30`,
        }}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="white">
          <path d="M5 3l9 5-9 5z" />
        </svg>
      </div>

      {/* Duration badge */}
      <div
        className="absolute bottom-3 right-3 px-2 py-1 rounded text-xs"
        style={{ background: "rgba(0,0,0,0.6)", color: "#fff" }}
      >
        2:34
      </div>
    </div>
  );
}

function MobileScreen({ project }: { project: Project }) {
  const [bg, panel, accent, accent2] = project.mockupPalette;

  return (
    <div
      className="absolute inset-0 flex items-center justify-center"
      style={{ background: `linear-gradient(160deg, ${bg}dd, ${panel}ff)` }}
    >
      <div
        className="relative rounded-2xl overflow-hidden shadow-2xl"
        style={{
          width: 80,
          height: 140,
          background: bg,
          border: `1.5px solid ${accent}40`,
          boxShadow: `0 20px 60px ${accent}30`,
        }}
      >
        {/* Status bar */}
        <div
          className="h-4 flex items-center justify-center gap-1"
          style={{ background: `${panel}cc` }}
        >
          <div className="w-8 h-1.5 rounded-full" style={{ background: `${accent}60` }} />
        </div>
        {/* Content */}
        <div className="p-2 flex flex-col gap-1.5">
          {[accent, `${accent}60`, accent2].map((c, i) => (
            <div
              key={i}
              className="rounded"
              style={{ width: i === 1 ? "70%" : "100%", height: i === 0 ? 18 : 10, background: `${c}50` }}
            />
          ))}
          <div className="grid grid-cols-2 gap-1 mt-1">
            {[accent, accent2].map((c, i) => (
              <div key={i} className="rounded p-1" style={{ background: `${c}25`, height: 24 }}>
                <div className="w-full h-2 rounded-sm" style={{ background: `${c}60` }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ShopScreen({ project }: { project: Project }) {
  const [bg, bg2, accent, accent2] = project.mockupPalette;

  return (
    <div
      className="absolute inset-0 flex"
      style={{ background: bg }}
    >
      {/* Nav */}
      <div
        className="absolute top-0 left-0 right-0 h-6 flex items-center px-3 gap-2"
        style={{
          borderBottom: `1px solid ${accent}20`,
          background: `${bg}ee`,
          paddingTop: "28px",
        }}
      />

      {/* Main content */}
      <div className="absolute inset-0 pt-8 grid grid-cols-2 gap-0 overflow-hidden">
        {/* Left: product image */}
        <div
          className="relative overflow-hidden"
          style={{ background: `linear-gradient(135deg, ${bg2} 0%, ${accent}15 100%)` }}
        >
          <div
            className="absolute inset-4 rounded-xl"
            style={{ background: `linear-gradient(135deg, ${accent}20, ${accent2}20)` }}
          />
          <div
            className="absolute inset-8 rounded-lg flex items-center justify-center"
            style={{ background: `linear-gradient(135deg, ${accent}30, ${accent2}30)` }}
          >
            <div
              className="w-8 h-8 rounded-full"
              style={{ background: `linear-gradient(135deg, ${accent}, ${accent2})`, opacity: 0.7 }}
            />
          </div>
        </div>

        {/* Right: info */}
        <div className="p-3 flex flex-col gap-2">
          <div className="rounded-sm" style={{ width: "90%", height: 4, background: `${accent}50` }} />
          <div className="rounded-sm" style={{ width: "60%", height: 3, background: `rgba(0,0,0,0.15)` }} />
          <div className="rounded-sm mt-1" style={{ width: "40%", height: 6, background: `${accent}70` }} />
          <div
            className="mt-2 rounded-lg flex items-center justify-center"
            style={{ height: 18, background: `linear-gradient(135deg, ${accent}, ${accent2})` }}
          >
            <div className="w-10 h-2 rounded-sm" style={{ background: "rgba(255,255,255,0.7)" }} />
          </div>
        </div>
      </div>
    </div>
  );
}

export function MockupDisplay({ project, size = "full" }: { project: Project; size?: "full" | "contained" }) {
  const renderScreen = () => {
    switch (project.mockupType) {
      case "browser":
        return <SoftwareScreen project={project} />;
      case "brand":
        return <BrandScreen project={project} />;
      case "video":
        return <VideoScreen project={project} />;
      case "mobile":
        return <MobileScreen project={project} />;
      case "split":
        return <ShopScreen project={project} />;
      default:
        return <SoftwareScreen project={project} />;
    }
  };

  return (
    <div className="relative w-full h-full">
      {/* Browser chrome */}
      <div
        className="absolute inset-0 rounded-xl overflow-hidden"
        style={{
          background: "#f1f5f9",
          border: "1px solid rgba(0,0,0,0.1)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
        }}
      >
        {/* Browser top bar */}
        <div
          className="relative h-7 flex items-center px-3 gap-2 flex-shrink-0"
          style={{
            background: "#e8ecf0",
            borderBottom: "1px solid rgba(0,0,0,0.08)",
          }}
        >
          <div className="flex gap-1.5">
            {["#ff5f57", "#ffbd2e", "#28c840"].map((c) => (
              <div key={c} className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />
            ))}
          </div>
          <div
            className="flex-1 mx-3 h-4 rounded-full flex items-center px-2"
            style={{ background: "rgba(0,0,0,0.08)" }}
          >
            <div className="w-16 h-2 rounded-full" style={{ background: "rgba(0,0,0,0.15)" }} />
          </div>
        </div>

        {/* Screen content */}
        <div className="relative" style={{ height: "calc(100% - 28px)" }}>
          {renderScreen()}
        </div>
      </div>
    </div>
  );
}
