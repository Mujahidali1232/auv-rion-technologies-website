import { Suspense } from "react";
import { Mail, MapPin } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { company } from "@/lib/content";
import { FloatingShapes } from "@/components/motion/FloatingShapes";

const nextSteps = [
  "We review your inquiry and reply by email.",
  "A short call to understand your goals and requirements.",
  "A proposal with scope, timeline and cost.",
];

export function ContactSection({ as: Heading = "h2" }: { as?: "h1" | "h2" }) {
  return (
    <section id="contact" className="section relative overflow-hidden bg-white">
      <div aria-hidden className="grid-lines-light absolute inset-x-0 top-0 h-96 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <FloatingShapes
        tone="light"
        shapes={[{ position: { top: "2.5rem", right: "7%" }, size: 52, depth: 40, duration: 30, desktopOnly: true }]}
      />
      <div className="container-x relative grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="eyebrow">Contact</p>
          <Heading className="mt-4 font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-navy sm:text-5xl">
            Have a project in mind?
          </Heading>
          <p className="mt-5 text-lg leading-relaxed text-body">
            Let&apos;s discuss how technology can help your business move forward.
          </p>

          <div className="mt-10 space-y-5">
            <a
              href={`mailto:${company.email}`}
              className="group flex items-start gap-4 rounded-lg border border-line p-5 transition-colors hover:border-brand/50"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-navy text-white">
                <Mail size={18} />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-muted">Email us</span>
                <span className="mt-1 block break-all font-semibold text-navy group-hover:text-brand-deep">
                  {company.email}
                </span>
              </span>
            </a>
            <div className="flex items-start gap-4 rounded-lg border border-line p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-navy text-white">
                <MapPin size={18} />
              </span>
              <span>
                <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-muted">Based in</span>
                <span className="mt-1 block font-semibold text-navy">
                  {company.location} · Working with clients worldwide
                </span>
              </span>
            </div>
          </div>

          <div className="mt-10">
            <p className="text-sm font-semibold text-navy">What happens next</p>
            <ol className="mt-4 space-y-3">
              {nextSteps.map((s, i) => (
                <li key={s} className="flex gap-3 text-sm text-body">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-line font-display text-xs font-semibold text-brand-deep">
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{s}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="lg:col-span-7">
          <Suspense fallback={<div className="h-[640px] rounded-xl border border-line bg-white" />}>
            <ContactForm />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
