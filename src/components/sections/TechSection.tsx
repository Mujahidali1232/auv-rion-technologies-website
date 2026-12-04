import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Tilt } from "@/components/motion/Tilt";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechLogo } from "@/components/ui/TechLogo";
import { techStack } from "@/lib/content";

/**
 * Bento layout per category (same order as `techStack`): how many of the
 * 3 large-screen columns the card spans, and the logo-tile grid inside it.
 */
const layout: { span: string; tiles: string }[] = [
  { span: "lg:col-span-2", tiles: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4" }, // Frontend
  { span: "", tiles: "grid-cols-2" }, // Backend
  { span: "lg:col-span-2", tiles: "grid-cols-2 lg:grid-cols-4" }, // Mobile
  { span: "", tiles: "grid-cols-1" }, // Database
  { span: "", tiles: "grid-cols-2 lg:grid-cols-1" }, // CMS & Platforms
  { span: "lg:col-span-2", tiles: "grid-cols-2 sm:grid-cols-3" }, // Development Tools
];

export function TechSection({ withLink = true }: { withLink?: boolean }) {
  return (
    <section id="technologies" className="section bg-white">
      <div className="container-x">
        <SectionHeading
          eyebrow="Technologies"
          title="A focused, proven technology stack."
          intro="We work with established, well-supported technologies, chosen for performance, maintainability and long-term reliability."
          align="split"
          action={
            withLink ? (
              <Button href="/technologies" variant="secondary">
                Our technology approach <ArrowRight size={16} />
              </Button>
            ) : null
          }
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {techStack.map((group, i) => {
            const l = layout[i] ?? { span: "", tiles: "grid-cols-2" };
            const span = `${i === 0 || i === 5 ? "md:col-span-2" : ""} ${l.span}`;
            return (
              <Reveal key={group.group} delay={i * 0.07} y={24} className={`flex ${span}`}>
                <Tilt max={3.5} glare="rgb(30 134 229 / 0.08)" className="flex w-full rounded-xl">
                  <article
                    aria-labelledby={`tech-${i}`}
                    className={`tech-card group/card relative flex w-full flex-col rounded-xl border border-line bg-white p-5 shadow-[0_1px_2px_rgba(11,30,51,0.04),0_8px_24px_-12px_rgba(11,30,51,0.10)] transition-[box-shadow,border-color] duration-300 hover:border-line-strong hover:shadow-[0_2px_4px_rgba(11,30,51,0.04),0_18px_40px_-16px_rgba(11,30,51,0.18)] sm:p-7`}
                  >
                    <span aria-hidden className="tech-light" />
                    <header className="relative flex items-start justify-between gap-4 border-b border-line pb-5">
                      <div>
                        <h3 id={`tech-${i}`} className="font-display text-lg font-semibold tracking-tight text-navy">
                          {group.group}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted">{group.description}</p>
                      </div>
                      <span className="shrink-0 font-display text-sm font-semibold tabular-nums text-brand">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </header>
    
                    <ul className={`tech-depth relative mt-5 grid gap-3 ${l.tiles}`}>
                      {group.items.map((item, j) => (
                        <li
                          key={item}
                          className="flex min-w-0 items-center gap-2.5 rounded-lg border border-line bg-canvas/60 p-2.5 transition duration-300 ease-out sm:gap-3 sm:p-3 hover:-translate-y-0.5 hover:border-brand/30 hover:bg-white hover:shadow-[0_10px_24px_-14px_rgba(11,30,51,0.25)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                        >
                          <span className="flex h-9 w-9 shrink-0 sm:h-10 sm:w-10 items-center justify-center rounded-md border border-line/70 bg-white shadow-[0_1px_2px_rgba(11,30,51,0.06)]">
                            {/* The first logo in each category floats gently (large screens with a mouse only). */}
                            <span
                              className={j === 0 ? "tech-float flex" : "flex"}
                              style={j === 0 ? { animationDelay: `${-i * 0.9}s` } : undefined}
                            >
                              <TechLogo name={item} />
                            </span>
                          </span>
                          <span className="min-w-0 text-[13px] font-medium leading-snug text-navy sm:text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </Tilt>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
