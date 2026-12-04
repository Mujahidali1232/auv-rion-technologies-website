import { LegalPage } from "@/components/sections/LegalPage";
import { company } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Privacy Notice",
  description: "How AUVRION TECHNOLOGIES handles information shared through this website.",
  path: "/privacy",
});

const email = (
  <a href={`mailto:${company.email}`} className="font-semibold text-brand-deep hover:underline">
    {company.email}
  </a>
);

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Notice"
      intro="How we handle the information you share with us through this website or by email."
      updated="December 2026"
      sections={[
        {
          heading: "Information we receive",
          body: (
            <p>
              This website has no user accounts and does not keep form submissions in a database.
              When you submit the project inquiry form, the details you enter — your name, email
              address, company, project type, budget range and project details — are delivered
              to our inbox by email through our email delivery provider, Resend. If you email us
              directly, we receive only what you choose to send.
            </p>
          ),
        },
        {
          heading: "How we use it",
          body: (
            <p>
              We use the information you send only to reply to your inquiry, prepare proposals and
              deliver any project we agree on. We do not sell or rent your information, and we do
              not share it with third parties for marketing.
            </p>
          ),
        },
        {
          heading: "Confidentiality",
          body: (
            <p>
              We treat project details shared with us as confidential and use them only for the
              purpose of discussing and delivering your project.
            </p>
          ),
        },
        {
          heading: "Your choices",
          body: <p>To ask us to delete correspondence or information you have sent us, email {email}.</p>,
        },
      ]}
    />
  );
}
