import { LegalPage } from "@/components/sections/LegalPage";
import { company } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Terms of Use",
  description: "Terms for using the AUVRION TECHNOLOGIES website.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      intro="The terms that apply when you use this website."
      updated="December 2026"
      sections={[
        {
          heading: "Use of this website",
          body: (
            <p>
              This website provides general information about {company.legalName} and its services.
              By using it, you agree to these terms. Information on the site may change without
              notice and does not form an offer or contract.
            </p>
          ),
        },
        {
          heading: "Brand and content",
          body: (
            <p>
              The {company.legalName} name, logo and website content belong to{" "}
              {company.legalName} and may not be copied or reused without permission.
            </p>
          ),
        },
        {
          heading: "Projects and third-party websites",
          body: (
            <p>
              Projects shown in Our Work are examples of development work. The names, brands and
              websites of those projects belong to their respective owners. Links to external
              websites open in a new tab; we are not responsible for their content.
            </p>
          ),
        },
        {
          heading: "Project agreements",
          body: (
            <p>
              Any project we undertake is governed by a separate written agreement that sets out
              scope, deliverables, timelines, ownership and payment terms.
            </p>
          ),
        },
        {
          heading: "Contact",
          body: (
            <p>
              Questions about these terms can be sent to{" "}
              <a href={`mailto:${company.email}`} className="font-semibold text-brand-deep hover:underline">
                {company.email}
              </a>
              .
            </p>
          ),
        },
      ]}
    />
  );
}
