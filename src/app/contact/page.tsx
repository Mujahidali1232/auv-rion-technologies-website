import { ContactSection } from "@/components/sections/ContactSection";
import { company, faqs } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Contact",
  description: `Start a project with AUVRION TECHNOLOGIES. Send us your project details or email ${company.email}.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <ContactSection as="h1" />

      <section className="section border-t border-line bg-canvas">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="eyebrow">FAQ</p>
            <h2 className="mt-4 font-display text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-navy sm:text-4xl">
              Common questions
            </h2>
            <p className="mt-4 leading-relaxed text-body">
              Anything else? Email{" "}
              <a href={`mailto:${company.email}`} className="break-all font-semibold text-brand-deep hover:underline">
                {company.email}
              </a>
              .
            </p>
          </div>
          <div className="divide-y divide-line border-y border-line lg:col-span-8">
            {faqs.map((f) => (
              <details key={f.question} className="group py-6 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-display text-lg font-semibold tracking-tight text-navy">
                  {f.question}
                  <span
                    aria-hidden
                    className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-line text-brand-deep transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl leading-relaxed text-body">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
