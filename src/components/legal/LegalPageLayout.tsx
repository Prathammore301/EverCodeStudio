import { BRAND_COLORS } from "@/constants/brand";
import { BackToHomeLink } from "@/components/common/BackToHomeLink";
import { siteConfig } from "@/config/site.config";

interface LegalPageLayoutProps {
  title: string;
  lastUpdated: string;
  children: React.ReactNode;
}

export function LegalPageLayout({ title, lastUpdated, children }: LegalPageLayoutProps) {
  return (
    <main className="min-h-screen pt-28 pb-20">
      <div className="container mx-auto max-w-3xl px-6">
        <BackToHomeLink className="group mb-10 inline-flex items-center gap-2 text-sm text-[#0D0E15]/50 transition-colors duration-200 hover:text-[#0D0E15]" />

        <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-[#0D0E15]/38 uppercase">
          Legal
        </p>
        <h1 className="mb-3 text-4xl tracking-tight text-[#0D0E15]" style={{ fontWeight: 800 }}>
          {title}
        </h1>
        <p className="mb-10 text-sm text-[#0D0E15]/45">Last updated: {lastUpdated}</p>

        <div
          className="prose-legal space-y-6 text-sm leading-relaxed text-[#0D0E15]/70"
          style={{ color: "rgba(13,14,21,0.7)" }}
        >
          {children}
        </div>

        <div
          className="mt-12 rounded-2xl border px-6 py-5 text-sm text-[#0D0E15]/55"
          style={{
            borderColor: "rgba(13,14,21,0.08)",
            background: "rgba(124,58,237,0.03)",
          }}
        >
          Questions about this policy? Contact us at{" "}
          <a
            href={`mailto:${siteConfig.email}`}
            className="font-medium text-[#2563EB] hover:underline"
          >
            {siteConfig.email}
          </a>
          .
        </div>
      </div>
    </main>
  );
}

export function LegalSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2
        className="mb-3 text-lg text-[#0D0E15]"
        style={{ fontWeight: 700, color: BRAND_COLORS.text }}
      >
        {title}
      </h2>
      <div className="space-y-3">{children}</div>
    </section>
  );
}
