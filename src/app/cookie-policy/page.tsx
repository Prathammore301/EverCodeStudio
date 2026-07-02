import { GlobalFooter } from "@/components/layout/GlobalFooter";
import { LegalPageLayout, LegalSection } from "@/components/legal/LegalPageLayout";
import { siteConfig } from "@/config/site.config";
import { createPageMetadata } from "@/seo/metadata";

export const metadata = createPageMetadata({
  title: "Cookie Policy",
  description: `Cookie Policy for ${siteConfig.name}. Learn how cookies and similar technologies are used on our website.`,
  path: "/cookie-policy",
});

export default function CookiePolicyPage() {
  return (
    <>
      <LegalPageLayout title="Cookie Policy" lastUpdated="July 2, 2026">
        <LegalSection title="What Are Cookies">
          <p>
            Cookies are small text files stored on your device when you visit a website. They help
            websites function properly, remember preferences, and understand how visitors interact
            with content.
          </p>
        </LegalSection>

        <LegalSection title="How We Use Cookies">
          <p>Evercode Studio may use cookies and similar technologies to:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>Ensure core website functionality and security</li>
            <li>Remember basic preferences where applicable</li>
            <li>Measure website performance and usage through analytics tools</li>
          </ul>
        </LegalSection>

        <LegalSection title="Types of Cookies">
          <p>
            We may use strictly necessary cookies required for site operation, analytics cookies
            that help us improve user experience, and functional cookies that remember selections
            you make on the site.
          </p>
        </LegalSection>

        <LegalSection title="Managing Cookies">
          <p>
            You can control or delete cookies through your browser settings. Disabling certain
            cookies may affect website functionality or personalization features.
          </p>
        </LegalSection>

        <LegalSection title="Third-Party Services">
          <p>
            Some cookies may be set by third-party providers such as analytics platforms, embedded
            content providers, or font delivery services. Their use is governed by their respective
            privacy policies.
          </p>
        </LegalSection>

        <LegalSection title="Updates">
          <p>
            We may update this Cookie Policy periodically. Continued use of the website after updates
            constitutes acceptance of the revised policy.
          </p>
        </LegalSection>
      </LegalPageLayout>
      <GlobalFooter />
    </>
  );
}
