import { GlobalFooter } from "@/components/layout/GlobalFooter";
import { WhoWeArePage } from "@/components/who-we-are/WhoWeArePage";
import { createPageMetadata } from "@/seo/metadata";

export const metadata = createPageMetadata({
  title: "Who We Are",
  description:
    "Meet Evercode Studio — a premium software engineering and creative studio based in Vadodara, India, serving clients worldwide.",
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
