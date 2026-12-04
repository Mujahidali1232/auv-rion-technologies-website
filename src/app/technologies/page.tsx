import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { TechSection } from "@/components/sections/TechSection";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Technologies",
  description:
    "The technologies AUVRION TECHNOLOGIES works with: React, Next.js, TypeScript, Node.js, PHP, Laravel, MySQL, WordPress, Sanity CMS and more.",
  path: "/technologies",
});

const principles = [
  {
    title: "Fit before fashion",
    copy: "We choose technology for the problem — a content-heavy site, a data-driven platform and an internal tool each have different needs.",
  },
  {
    title: "Maintainable by design",
    copy: "Typed code, consistent structure and widely used frameworks make products easier to support and extend over time.",
  },
  {
    title: "Performance and accessibility",
    copy: "Fast loading, responsive layouts and accessible markup are part of the build, not an afterthought.",
  },
  {
    title: "Content you can manage",
    copy: "Where content changes often, we connect a CMS such as WordPress or Sanity so your team can update it without a developer.",
  },
];

export default function TechnologiesPage() {
  return (
    <>
      <PageHero
        crumb="Technologies"
        eyebrow="Technologies"
        title="Modern, dependable technology — chosen with purpose."
        intro="We keep our stack focused on technologies we know well. That depth lets us build faster, avoid surprises and hand over products that are straightforward to maintain."
      />

      <TechSection withLink={false} />

      <section className="section bg-canvas">
        <div className="container-x">
          <p className="eyebrow">How we choose</p>
          <h2 className="mt-4 max-w-2xl font-display text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-navy sm:text-4xl">
            Principles behind every technical decision.
          </h2>
          <ul className="mt-12 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
            {principles.map((p, i) => (
              <li key={p.title} className="bg-white p-7 sm:p-8">
                <span className="font-display text-sm font-semibold text-brand">0{i + 1}</span>
                <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-navy">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-body">{p.copy}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
