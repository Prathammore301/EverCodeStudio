import { GlobalFooter } from "@/components/layout/GlobalFooter";
import { LegalPageLayout, LegalSection } from "@/components/legal/LegalPageLayout";
import { siteConfig } from "@/config/site.config";
import { createPageMetadata } from "@/seo/metadata";

export const metadata = createPageMetadata({
  title: "Terms and Conditions",
  description: `Terms and Conditions for using ${siteConfig.name} website and services.`,
  path: "/terms-and-conditions",
});

export default function TermsAndConditionsPage() {
  return (
    <>
      <LegalPageLayout title="Terms & Conditions" lastUpdated="July 2, 2026">
        <LegalSection title="Agreement">
          <p>
            By accessing {siteConfig.url} or engaging {siteConfig.name} for services, you agree to
            these Terms & Conditions. If you do not agree, please do not use our website or
            services.
          </p>
        </LegalSection>

        <LegalSection title="Services">
          <p>
            Evercode Studio provides software engineering, design, and related digital services.
            Specific deliverables, timelines, fees, and scope will be defined in a separate proposal,
            statement of work, or service agreement.
          </p>
        </LegalSection>

        <LegalSection title="Client Responsibilities">
          <p>
            Clients agree to provide timely feedback, necessary assets, access credentials, and
            accurate project information required for successful delivery. Delays caused by missing
            inputs may affect timelines.
          </p>
        </LegalSection>

        <LegalSection title="Intellectual Property">
          <p>
            Unless otherwise agreed in writing, ownership of final deliverables transfers to the
            client upon full payment. Evercode Studio retains the right to showcase non-confidential
            work in its portfolio unless restricted by contract.
          </p>
        </LegalSection>

        <LegalSection title="Payment Terms">
          <p>
            Payment schedules, milestones, and accepted methods will be outlined in project
            agreements. Late payments may pause work until accounts are settled.
          </p>
        </LegalSection>

        <LegalSection title="Limitation of Liability">
          <p>
            To the maximum extent permitted by law, {siteConfig.name} shall not be liable for
            indirect, incidental, special, or consequential damages arising from use of the website
            or services.
          </p>
        </LegalSection>

        <LegalSection title="Governing Law">
          <p>
            These terms are governed by the laws of India. Any disputes shall be subject to the
            jurisdiction of courts in Gujarat, India, unless otherwise agreed in writing.
          </p>
        </LegalSection>
      </LegalPageLayout>
      <GlobalFooter />
    </>
  );
}
