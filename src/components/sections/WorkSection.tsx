import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { projects } from "@/lib/content";
import { FloatingShapes } from "@/components/motion/FloatingShapes";

/** Homepage portfolio: one wide feature followed by a two-column grid. */
export function WorkSection() {
  const [featured, ...rest] = projects;

  return (
    <section id="work" className="section relative overflow-hidden bg-night text-white">
      <div aria-hidden className="grid-lines absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_40%)]" />
      <FloatingShapes
        shapes={[
          { position: { top: "2.5rem", right: "9%" }, size: 64, depth: 60, duration: 30 },
          { position: { bottom: "2.5rem", left: "6%" }, size: 42, depth: -40, duration: 24, delay: 6, desktopOnly: true },
        ]}
      />
      <div className="container-x relative">
        <SectionHeading
          eyebrow="Our Work"
          theme="dark"
          title="Selected projects, live and in use."
          intro="A selection of websites and applications we have developed for clients across mobility, healthcare, education, energy and professional services."
          align="split"
          action={
            <Button href="/work" variant="outline-light">
              View all projects <ArrowRight size={16} />
            </Button>
          }
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <div className="lg:col-span-2">
            <ProjectCard project={featured} layout="wide" />
          </div>
          {rest.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
