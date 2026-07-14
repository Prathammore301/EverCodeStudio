import { GlobalFooter } from "@/components/layout/GlobalFooter";
import { WhoWeArePage } from "@/components/who-we-are/WhoWeArePage";
import { createPageMetadata } from "@/seo/metadata";

export const metadata = createPageMetadata({
  title: "Who We Are",
  description:
    "Meet Evercode Studio — a software engineering company based in Vadodara, India, building ERP, SaaS, POS, and web applications for clients worldwide.",
  path: "/who-we-are",
});

export default function WhoWeAreRoutePage() {
  return (
    <main>
      <WhoWeArePage />
      <GlobalFooter />
    </main>
  );
}
