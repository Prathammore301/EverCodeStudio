import { GlobalFooter } from "@/components/layout/GlobalFooter";
import { ContactPage } from "@/components/contact/ContactPage";
import { createPageMetadata } from "@/seo/metadata";

export const metadata = createPageMetadata({
  title: "Contact",
  description:
    "Contact Evercode Studio for ERP development, custom software, web projects, and creative services. Based in Vadodara, India — remote worldwide.",
  path: "/contact",
});

export default function ContactRoutePage() {
  return (
    <main>
      <ContactPage />
      <GlobalFooter />
    </main>
  );
}
