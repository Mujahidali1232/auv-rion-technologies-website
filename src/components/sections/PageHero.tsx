import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Spotlight } from "@/components/motion/Spotlight";
import type { ReactNode } from "react";
import { FloatingShapes } from "@/components/motion/FloatingShapes";

type Props = {
  eyebrow: string;
  title: ReactNode;
  intro: ReactNode;
  crumb: string;
  children?: ReactNode;
};

/** Dark header band used at the top of every inner page. */
export function PageHero({ eyebrow, title, intro, crumb, children }: Props) {
  return (
    <section className="relative overflow-hidden bg-navy-deep text-white">
      <div aria-hidden className="grid-lines absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" />
      <div aria-hidden className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand/15 blur-[110px]" />
      <Spotlight />
      <FloatingShapes
        shapes={[
          { position: { top: "24%", right: "9%" }, size: 120, depth: 40, duration: 36, desktopOnly: true },
          { position: { bottom: "16%", right: "27%" }, size: 46, depth: -30, duration: 24, delay: 8, desktopOnly: true, opacity: 0.8 },
        ]}
      />
      <div className="container-x relative pb-16 pt-12 sm:pb-20 sm:pt-14 lg:pb-24">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-1.5 text-xs text-white/50">
            <li>
              <Link href="/" className="hover:text-white">
                Home
              </Link>
            </li>
            <li aria-hidden>
              <ChevronRight size={13} />
            </li>
            <li aria-current="page" className="text-white/80">
              {crumb}
            </li>
          </ol>
        </nav>
        <div className="mt-10 max-w-4xl">
          <p className="eyebrow eyebrow-light">{eyebrow}</p>
          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] sm:text-5xl lg:text-[3.5rem]">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">{intro}</p>
          {children}
        </div>
      </div>
    </section>
  );
}
