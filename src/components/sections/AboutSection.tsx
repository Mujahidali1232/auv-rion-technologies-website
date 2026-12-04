import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { approach } from "@/lib/content";
import { FloatingShapes } from "@/components/motion/FloatingShapes";

export function AboutSection({ showLink = true }: { showLink?: boolean }) {
  return (
    <section id="about" className="section relative overflow-hidden bg-white">
      <FloatingShapes
        tone="light"
        shapes={[{ position: { top: "2.75rem", right: "7%" }, size: 58, depth: 50, duration: 34, desktopOnly: true }]}
      />
      <div className="container-x relative grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow">About Auvrion</p>
            <h2 className="mt-4 font-display text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-navy sm:text-4xl lg:text-[2.75rem]">
              A technology partner focused on what your business needs to achieve.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-body sm:text-lg">
              AUVRION TECHNOLOGIES is a software development company. We plan, design and build
              websites, applications and business software for startups, growing companies and
              established organizations.
            </p>
            <p className="mt-4 text-base leading-relaxed text-body">
              Our work starts with the problem, not the technology. We take time to understand how
              your business operates, then deliver software that is dependable, maintainable and
              ready to grow with you.
            </p>
            {showLink ? (
              <Button href="/about" variant="secondary" className="mt-8">
                More about us <ArrowRight size={16} />
              </Button>
            ) : null}
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">Our approach</p>
          <ol className="mt-6 border-t border-line">
            {approach.map((item, i) => (
              <Reveal
                as="li"
                key={item.title}
                delay={i * 0.04}
                className="grid grid-cols-[3rem_1fr] gap-4 border-b border-line py-7 sm:grid-cols-[4rem_1fr] sm:py-8"
              >
                <span className="font-display text-sm font-semibold text-brand">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold tracking-tight text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-body">{item.copy}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
