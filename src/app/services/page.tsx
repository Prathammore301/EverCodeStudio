import { GlobalFooter } from "@/components/layout/GlobalFooter";
import { ServicesPage } from "@/components/services/ServicesPage";
import { createPageMetadata } from "@/seo/metadata";

export const metadata = createPageMetadata({
  title: "Services",
  description:
    "Explore Evercode Studio services including ERP development, custom software, web development, Shopify, WordPress, UI/UX design, branding, and video production.",
  path: "/services",
});

export default function ServicesRoutePage() {
  return (
    <main>
      <ServicesPage />
      <GlobalFooter />
    </main>
  );
}
