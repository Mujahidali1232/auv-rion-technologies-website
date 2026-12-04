import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { serviceIcons } from "@/components/ui/icons";
import { services } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Services",
  description:
    "Web development, mobile applications, custom software, AI and automation, UI/UX design, e-commerce and API integration from AUVRION TECHNOLOGIES.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumb="Services"
        eyebrow="Services"
        title="Software development services for growing businesses."
        intro="Seven focused capabilities covering strategy, design, engineering and integration — delivered as a single project or combined into one complete solution."
      >
        <nav aria-label="Services" className="mt-10 flex flex-wrap gap-2">
          {services.map((s) => (
            <a
              key={s.slug}
              href={`#${s.slug}`}
              className="rounded-md border border-white/15 px-3 py-1.5 text-xs font-medium text-white/75 transition-colors hover:border-white/40 hover:text-white"
            >
              {s.title}
            </a>
          ))}
        </nav>
      </PageHero>

      <section className="bg-white">
        <div className="container-x divide-y divide-line">
          {services.map((s) => {
            const Icon = serviceIcons[s.icon];
            return (
              <article
                key={s.slug}
                id={s.slug}
                className="grid scroll-mt-24 gap-8 py-16 lg:grid-cols-12 lg:gap-12 lg:py-20"
              >
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-navy text-white">
                      <Icon size={22} strokeWidth={1.75} />
                    </span>
                    <span className="font-display text-sm font-semibold text-muted">{s.number} / 07</span>
                  </div>
                  <h2 className="mt-6 font-display text-3xl font-bold tracking-[-0.025em] text-navy sm:text-4xl">
                    {s.title}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-body sm:text-lg">{s.summary}</p>
                  <Link
                    href={`/contact?service=${s.slug}#contact`}
                    className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-deep hover:text-brand"
                  >
                    Discuss your project <ArrowRight size={16} />
                  </Link>
                </div>

                <div className="lg:col-span-7">
                  <div className="rounded-xl border border-line bg-canvas p-6 sm:p-8">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">What we deliver</p>
                    <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                      {s.offerings.map((o) => (
                        <li key={o} className="flex items-start gap-3 rounded-lg bg-white p-4 text-sm font-medium text-navy shadow-[0_1px_0_rgba(11,30,51,0.05)]">
                          <Check size={16} strokeWidth={2.5} className="mt-0.5 shrink-0 text-brand" />
                          {o}
                        </li>
                      ))}
                    </ul>
                    {s.stack.length ? (
                      <div className="mt-7 border-t border-line pt-6">
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Typical technologies</p>
                        <ul className="mt-3 flex flex-wrap gap-2">
                          {s.stack.map((t) => (
                            <li key={t} className="rounded-md border border-line bg-white px-3 py-1.5 text-xs font-medium text-body">
                              {t}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <ProcessSection />
      <CtaBand
        title="Need more than one service?"
        copy="Most projects combine design, development and integration. Tell us what you need and we will plan it as one solution."
      />
    </>
  );
}
