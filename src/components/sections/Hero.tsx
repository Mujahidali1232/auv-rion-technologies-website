import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { HeroVisual } from "@/components/sections/HeroVisual";
import { HeroCanvas } from "@/components/three/HeroCanvas";
import { ScrollParallax } from "@/components/motion/ScrollParallax";
import { Spotlight } from "@/components/motion/Spotlight";

const capabilities = ["Web Platforms", "Mobile Apps", "Custom Software", "AI & Automation"];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-deep text-white">
      <div aria-hidden className="grid-lines absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      <div
        aria-hidden
        className="absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-brand/15 blur-[120px]"
      />
      <HeroCanvas />
      <Spotlight />

      <div className="container-x relative grid items-center gap-14 pb-20 pt-16 sm:pt-20 lg:grid-cols-12 lg:gap-10 lg:pb-28 lg:pt-24">
        <ScrollParallax className="lg:col-span-6 xl:col-span-6" distance={-30}>
          <p className="eyebrow eyebrow-light">Software Development Company</p>
          <h1 className="mt-6 font-display text-[2.5rem] font-bold leading-[1.06] tracking-[-0.035em] sm:text-5xl lg:text-[3.6rem]">
            Engineering digital solutions that move businesses forward.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
            We design and develop intelligent digital experiences, scalable software and modern
            technology solutions that help businesses innovate, grow and compete.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="/work" size="lg" variant="light">
              Explore Our Work
            </Button>
            <Button href="/contact" size="lg">
              Start a Project
              <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
            </Button>
          </div>

          <ul className="mt-12 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-sm text-white/55">
            {capabilities.map((c) => (
              <li key={c} className="flex items-center gap-2">
                <span aria-hidden className="h-1 w-1 rounded-full bg-brand" />
                {c}
              </li>
            ))}
          </ul>
        </ScrollParallax>

        <ScrollParallax className="lg:col-span-6 xl:col-span-6" distance={-70}>
          <HeroVisual />
        </ScrollParallax>
      </div>
    </section>
  );
}
