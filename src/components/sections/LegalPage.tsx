import type { ReactNode } from "react";
import { PageHero } from "@/components/sections/PageHero";

type Props = {
  title: string;
  intro: string;
  updated: string;
  sections: { heading: string; body: ReactNode }[];
};

export function LegalPage({ title, intro, updated, sections }: Props) {
  return (
    <>
      <PageHero crumb={title} eyebrow="Legal" title={title} intro={intro} />
      <section className="bg-white py-16 lg:py-20">
        <div className="container-x max-w-3xl">
          <p className="text-sm text-muted">Last updated: {updated}</p>
          <div className="mt-10 space-y-10">
            {sections.map((s, i) => (
              <div key={s.heading}>
                <h2 className="font-display text-xl font-semibold tracking-tight text-navy">
                  {i + 1}. {s.heading}
                </h2>
                <div className="mt-3 space-y-3 leading-relaxed text-body">{s.body}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
