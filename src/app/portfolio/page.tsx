import { GlobalFooter } from "@/components/layout/GlobalFooter";
import { PortfolioPage } from "@/components/portfolio/PortfolioPage";
import { createPageMetadata } from "@/seo/metadata";

export const metadata = createPageMetadata({
  title: "Portfolio",
  description:
    "View Evercode Studio portfolio work across ERP systems, web and e-commerce platforms, branding, and video production.",
  path: "/portfolio",
});

export default function PortfolioRoutePage() {
  return (
    <main>
      <PortfolioPage />
      <GlobalFooter />
    </main>
  );
}
