import { GlobalFooter } from "@/components/layout/GlobalFooter";
import { ServicesPage } from "@/components/services/ServicesPage";
import { createPageMetadata } from "@/seo/metadata";

export const metadata = createPageMetadata({
  title: "Services",
  description:
    "Software engineering services including enterprise ERP, custom software, SaaS development, restaurant POS, web applications, Shopify, API integration, and maintenance.",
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
