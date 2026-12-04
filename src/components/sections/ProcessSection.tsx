import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps } from "@/lib/content";
import { FloatingShapes } from "@/components/motion/FloatingShapes";

export function ProcessSection() {
  return (
    <section id="process" className="section relative overflow-hidden bg-navy-deep text-white">
      <div aria-hidden className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <FloatingShapes
        shapes={[
          { position: { top: "2.75rem", right: "14%" }, size: 56, depth: 50, duration: 32, delay: 4 },
          { position: { bottom: "2.25rem", left: "42%" }, size: 34, depth: -30, duration: 22, delay: 10, desktopOnly: true },
        ]}
      />
      <div className="container-x relative">
        <SectionHeading
          eyebrow="Development Process"
          theme="dark"
          title="A clear process from first conversation to launch."
          intro="Six defined stages keep scope, quality and timelines visible — so you always know what is happening and what comes next."
          align="split"
        />

        <ol className="relative mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((step, i) => (
            <Reveal as="li" key={step.step} delay={(i % 3) * 0.06} className="relative">
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-brand/50 bg-navy font-display text-sm font-bold text-white">
                  {step.step}
                </span>
                <span aria-hidden className="h-px flex-1 bg-gradient-to-r from-white/25 to-transparent" />
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold tracking-tight">{step.title}</h3>
              <p className="mt-2.5 leading-relaxed text-white/60">{step.copy}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
