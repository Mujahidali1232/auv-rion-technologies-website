import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden bg-navy-deep text-white">
      <div aria-hidden className="grid-lines absolute inset-0" />
      <div className="container-x relative py-24">
        <p className="eyebrow eyebrow-light">Error 404</p>
        <h1 className="mt-5 font-display text-4xl font-bold tracking-[-0.03em] sm:text-5xl">
          This page could not be found.
        </h1>
        <p className="mt-5 max-w-lg text-white/70">
          The page may have moved, or the address may be incorrect.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button href="/" size="lg" variant="light">
            Back to home
          </Button>
          <Button href="/contact" size="lg">
            Contact us <ArrowRight size={17} />
          </Button>
        </div>
      </div>
    </section>
  );
}
