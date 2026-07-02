import { JsonLd } from "@/components/seo/JsonLd";
import { GlobalHeader } from "@/components/layout/GlobalHeader";
import { PageShell } from "@/components/layout/PageShell";
import {
  getLocalBusinessJsonLd,
  getOrganizationJsonLd,
  getWebsiteJsonLd,
} from "@/seo/structured-data";
import { baseMetadata } from "@/seo/metadata";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = baseMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <JsonLd data={[getOrganizationJsonLd(), getWebsiteJsonLd(), getLocalBusinessJsonLd()]} />
        <PageShell>
          <GlobalHeader />
          {children}
        </PageShell>
      </body>
    </html>
  );
}
