import { GlobalFooter } from "@/components/layout/GlobalFooter";
import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/home/Marquee";
import { BentoGrid } from "@/components/home/BentoGrid";
import { Process } from "@/components/home/Process";
import { Stats } from "@/components/home/Stats";
import { CTASection } from "@/components/home/CTASection";
import { SectionDivider } from "@/components/common/SectionDivider";
import { createPageMetadata } from "@/seo/metadata";

export const metadata = createPageMetadata({
  title: "Premium Software Engineering & Digital Services",
  description:
    "Evercode Studio builds ERP systems, custom software, web applications, Shopify stores, WordPress sites, and premium brand experiences for growing businesses worldwide.",
  path: "/",
});

export default function HomePage() {
  return (
    <main>
      <Hero />
      <SectionDivider color1="#00D4FF" color2="#2563EB" />
      <Marquee />
      <SectionDivider color1="#7C3AED" color2="#EC4899" />
      <BentoGrid />
      <SectionDivider color1="#F97316" color2="#7C3AED" />
      <Process />
      <Stats />
      <CTASection />
      <GlobalFooter />
    </main>
  );
}
