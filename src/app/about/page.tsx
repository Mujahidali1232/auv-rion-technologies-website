import { AboutSection } from "@/components/sections/AboutSection";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { WhySection } from "@/components/sections/WhySection";
import { company } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About",
  description:
    "AUVRION TECHNOLOGIES is a software development company delivering websites, applications and business software for organizations worldwide.",
  path: "/about",
});

const facts = [
  { label: "Company", value: company.legalName },
  { label: "Focus", value: company.positioning },
  { label: "Based in", value: `${company.location} · Working with clients worldwide` },
  { label: "Contact", value: company.email },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About"
        eyebrow="About Auvrion"
        title="A software development company built around business outcomes."
        intro="We help startups, businesses and organizations turn ideas and processes into dependable digital products — designed with care, engineered properly and supported after launch."
      />

      <section className="border-b border-line bg-white">
        <dl className="container-x grid gap-px py-0 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label} className="py-8 lg:border-r lg:border-line lg:px-6 lg:first:pl-0 lg:last:border-r-0">
              <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{f.label}</dt>
              <dd className="mt-2 break-words font-display font-semibold text-navy">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <AboutSection showLink={false} />

      <section className="section bg-canvas">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow">Our mission</p>
            <h2 className="mt-4 font-display text-3xl font-bold leading-[1.15] tracking-[-0.025em] text-navy sm:text-4xl">
              Make modern technology accessible and useful for every business we work with.
            </h2>
          </div>
          <div className="space-y-5 text-base leading-relaxed text-body sm:text-lg">
            <p>
              Many organizations know technology could improve how they work but struggle to find a
              partner who listens, explains clearly and delivers what was agreed. That is the gap we
              set out to close.
            </p>
            <p>
              We keep our technology stack focused, our communication direct and our process
              transparent — so every client understands what is being built, why, and when it
              will be ready.
            </p>
          </div>
        </div>
      </section>

      <WhySection />
      <ProcessSection />
      <CtaBand />
    </>
  );
}
