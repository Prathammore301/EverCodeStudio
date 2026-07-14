import { GlobalFooter } from "@/components/layout/GlobalFooter";

import { Hero } from "@/components/home/Hero";

import { WhatWeBuild } from "@/components/home/WhatWeBuild";

import { Marquee } from "@/components/home/Marquee";

import { BentoGrid } from "@/components/home/BentoGrid";

import { Process } from "@/components/home/Process";

import { Stats } from "@/components/home/Stats";

import { CTASection } from "@/components/home/CTASection";

import { SectionDivider } from "@/components/common/SectionDivider";

import { createPageMetadata } from "@/seo/metadata";



export const metadata = createPageMetadata({

  title: "Enterprise Software Engineering",

  description:

    "Evercode Studio designs and builds custom ERP systems, SaaS platforms, restaurant POS solutions, business applications and high-performance websites for growing companies.",

  path: "/",

});



export default function HomePage() {

  return (

    <main>

      <Hero />

      <WhatWeBuild />

      <div id="home-content">

        <SectionDivider color1="#00D4FF" color2="#2563EB" />

        <Marquee />

        <SectionDivider color1="#7C3AED" color2="#EC4899" />

        <BentoGrid />

        <SectionDivider color1="#F97316" color2="#7C3AED" />

        <Process />

        <Stats />

        <CTASection />

        <GlobalFooter />

      </div>

    </main>

  );

}


