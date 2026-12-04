import { CheckCircle2 } from "lucide-react";
import { strengths } from "@/lib/content";

export function WhySection() {
  return (
    <section id="why-auvrion" className="section bg-canvas">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow">Why Auvrion</p>
            <h2 className="mt-4 font-display text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-navy sm:text-4xl lg:text-[2.75rem]">
              Built for the way businesses actually work.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-body sm:text-lg">
              Good software comes from understanding the business behind it, choosing technology
              carefully and staying involved after launch.
            </p>
          </div>
        </div>

        <ul className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:col-span-8">
          {strengths.map((s, i) => (
            <li
              key={s.title}
              className={`bg-white p-7 ${i === strengths.length - 1 && strengths.length % 2 === 1 ? "sm:col-span-2" : ""}`}
            >
              <CheckCircle2 size={22} strokeWidth={1.75} className="text-brand" />
              <h3 className="mt-4 font-display text-lg font-semibold tracking-tight text-navy">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-body">{s.copy}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
