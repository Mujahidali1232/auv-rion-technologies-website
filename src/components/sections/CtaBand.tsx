import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { company } from "@/lib/content";
import { FloatingShapes } from "@/components/motion/FloatingShapes";

type Props = {
  title?: string;
  copy?: string;
};

export function CtaBand({
  title = "Have a project in mind?",
  copy = "Let's discuss how technology can help your business move forward.",
}: Props) {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-2xl bg-navy px-7 py-12 text-white sm:px-12 lg:flex lg:items-center lg:justify-between lg:gap-12 lg:px-16 lg:py-16">
          <div aria-hidden className="grid-lines absolute inset-0 [mask-image:linear-gradient(to_left,black,transparent_70%)]" />
          <FloatingShapes
            shapes={[{ position: { top: "0.75rem", right: "4%" }, size: 48, depth: 20, duration: 26, desktopOnly: true }]}
          />
          <div className="relative max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-[-0.025em] sm:text-4xl">{title}</h2>
            <p className="mt-4 text-base leading-relaxed text-white/70 sm:text-lg">{copy}</p>
          </div>
          <div className="relative mt-8 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
            <Button href="/contact" size="lg">
              Start a Project <ArrowRight size={17} />
            </Button>
            <Button href={`mailto:${company.email}`} size="lg" variant="outline-light">
              Email Us
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
