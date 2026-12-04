import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Tilt } from "@/components/motion/Tilt";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { serviceIcons } from "@/components/ui/icons";
import { services } from "@/lib/content";

/** Homepage overview: compact grid linking to each service on /services. */
export function ServicesSection() {
  return (
    <section id="services" className="section bg-canvas">
      <div className="container-x">
        <SectionHeading
          eyebrow="Services"
          title="End-to-end software development, from first idea to long-term support."
          intro="Focused capabilities that cover the full lifecycle of a digital product — strategy, design, engineering and integration."
          align="split"
          action={
            <Button href="/services" variant="secondary">
              All services <ArrowRight size={16} />
            </Button>
          }
        />

        <div className="mt-14 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => {
            const Icon = serviceIcons[s.icon];
            return (
              <Tilt key={s.slug} max={5} shadow={false} glare="rgb(30 134 229 / 0.10)" className="flex bg-white hover:z-10">
              <Link
                href={`/services#${s.slug}`}
                className="group flex w-full flex-col bg-white p-7 transition-colors [transform-style:preserve-3d] hover:bg-brand-soft/40"
              >
                <div className="flex items-start justify-between">
                  <span className="tilt-pop flex h-11 w-11 items-center justify-center rounded-lg bg-navy text-white shadow-[0_10px_20px_-10px_rgba(7,20,34,0.6)] transition-colors group-hover:bg-brand">
                    <Icon size={20} strokeWidth={1.75} />
                  </span>
                  <span className="font-display text-xs font-semibold text-muted">{s.number}</span>
                </div>
                <h3 className="mt-6 font-display text-lg font-semibold tracking-tight text-navy">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-body">{s.summary}</p>
                <ul className="mt-5 space-y-1.5 text-sm text-muted">
                  {s.offerings.map((o) => (
                    <li key={o} className="flex gap-2">
                      <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand" />
                      {o}
                    </li>
                  ))}
                </ul>
                <span className="mt-auto flex items-center gap-1 pt-6 text-sm font-semibold text-brand-deep opacity-80 transition-opacity group-hover:opacity-100">
                  Learn more <ArrowUpRight size={15} />
                </span>
              </Link>
              </Tilt>
            );
          })}

          <div className="flex flex-col justify-between bg-navy p-7 text-white">
            <div>
              <p className="font-display text-lg font-semibold tracking-tight">
                Not sure which service fits?
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white/65">
                Describe what you want to achieve and we will recommend the right approach.
              </p>
            </div>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-brand"
            >
              Talk to us <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
