import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Tilt } from "@/components/motion/Tilt";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { industryIcons } from "@/components/ui/icons";
import { getProject, industries } from "@/lib/content";

type Props = { detailed?: boolean; withHeading?: boolean };

export function IndustriesSection({ detailed = false, withHeading = true }: Props) {
  return (
    <section id="industries" className="section bg-white">
      <div className="container-x">
        {withHeading ? (
          <SectionHeading
            eyebrow="Industries"
            title="Software for the sectors that keep the economy moving."
            intro="We adapt our process to each industry's users, regulations and ways of working — and we have delivered live projects in several of them."
            align="split"
            action={
              detailed ? null : (
                <Button href="/industries" variant="secondary">
                  Industries we serve <ArrowRight size={16} />
                </Button>
              )
            }
          />
        ) : null}

        <div className={`grid gap-5 sm:grid-cols-2 lg:grid-cols-4 ${withHeading ? "mt-14" : ""}`}>
          {industries.map((ind) => {
            const Icon = industryIcons[ind.icon];
            const project = ind.relatedProject ? getProject(ind.relatedProject) : undefined;
            return (
              <Tilt key={ind.slug} max={6} glare="rgb(30 134 229 / 0.10)" className="flex rounded-xl">
              <article
                id={ind.slug}
                className="group relative flex w-full flex-col overflow-hidden rounded-xl border border-line bg-white p-6 transition-colors hover:border-brand/40"
              >
                <div
                  aria-hidden
                  className="grid-lines-light pointer-events-none absolute inset-x-0 top-0 h-28 [mask-image:linear-gradient(to_bottom,black,transparent)]"
                />
                <span className="relative flex h-12 w-12 items-center justify-center rounded-lg border border-line bg-white text-brand-deep shadow-sm">
                  <Icon size={22} strokeWidth={1.6} />
                </span>
                <h3 className="relative mt-6 font-display text-lg font-semibold tracking-tight text-navy">
                  {ind.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-body">{ind.copy}</p>

                {detailed ? (
                  <ul className="mt-5 space-y-1.5 border-t border-line pt-5 text-sm text-muted">
                    {ind.focus.map((f) => (
                      <li key={f} className="flex gap-2">
                        <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand" />
                        {f}
                      </li>
                    ))}
                  </ul>
                ) : null}

                <div className="mt-auto pt-6">
                  {project ? (
                    <Link
                      href={`/work#${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-deep hover:text-brand"
                    >
                      Delivered: {project.name} <ArrowUpRight size={14} />
                    </Link>
                  ) : (
                    <span className="text-xs font-medium text-muted">Ready to discuss your project</span>
                  )}
                </div>
              </article>
              </Tilt>
            );
          })}

          <Link
            href="/contact"
            className="group flex flex-col justify-between rounded-xl bg-navy p-6 text-white transition-colors hover:bg-navy-soft"
          >
            <div>
              <p className="font-display text-lg font-semibold tracking-tight">Working in another sector?</p>
              <p className="mt-2 text-sm leading-relaxed text-white/65">
                The fundamentals of good software apply everywhere. Tell us about your industry.
              </p>
            </div>
            <span className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold">
              Start a conversation
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
