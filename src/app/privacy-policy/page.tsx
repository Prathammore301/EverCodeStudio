import { GlobalFooter } from "@/components/layout/GlobalFooter";
import { LegalPageLayout, LegalSection } from "@/components/legal/LegalPageLayout";
import { siteConfig } from "@/config/site.config";
import { createPageMetadata } from "@/seo/metadata";

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.name}. Learn how we collect, use, and protect your information.`,
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <LegalPageLayout title="Privacy Policy" lastUpdated="July 2, 2026">
        <LegalSection title="Introduction">
          <p>
            {siteConfig.name} (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) respects your privacy
            and is committed to protecting your personal information. This Privacy Policy explains
            how we collect, use, disclose, and safeguard information when you visit{" "}
            {siteConfig.url} or engage our services.
          </p>
        </LegalSection>

        <LegalSection title="Information We Collect">
          <p>
            We may collect information you provide directly, such as your name, email address,
            phone number, company name, project details, and any files or messages submitted
            through our contact forms.
          </p>
          <p>
            We may also collect technical information automatically, including IP address, browser
            type, device information, pages visited, and referral sources through standard analytics
            and server logs.
          </p>
        </LegalSection>

        <LegalSection title="How We Use Information">
          <p>We use collected information to:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>Respond to inquiries and provide requested services</li>
            <li>Improve our website, communications, and client experience</li>
            <li>Send service-related updates, where permitted</li>
            <li>Maintain security, prevent fraud, and comply with legal obligations</li>
          </ul>
        </LegalSection>

        <LegalSection title="Sharing of Information">
          <p>
            We do not sell your personal information. We may share information with trusted service
            providers who assist us in operating our website and business, subject to appropriate
            confidentiality obligations, or when required by law.
          </p>
        </LegalSection>

        <LegalSection title="Data Retention">
          <p>
            We retain personal information only for as long as necessary to fulfill the purposes
            described in this policy, unless a longer retention period is required or permitted by
            law.
          </p>
        </LegalSection>

        <LegalSection title="Your Rights">
          <p>
            Depending on your location, you may have rights to access, correct, delete, or restrict
            processing of your personal information. To exercise these rights, contact us at{" "}
            {siteConfig.email}.
          </p>
        </LegalSection>

        <LegalSection title="Updates">
          <p>
            We may update this Privacy Policy from time to time. Changes will be posted on this page
            with an updated effective date.
          </p>
        </LegalSection>
      </LegalPageLayout>
      <GlobalFooter />
    </>
  );
}
