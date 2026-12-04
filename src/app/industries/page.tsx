import { CtaBand } from "@/components/sections/CtaBand";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { PageHero } from "@/components/sections/PageHero";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Industries",
  description:
    "Software development for manufacturing, energy and power, e-commerce and retail, education, healthcare, startups and professional services.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        crumb="Industries"
        eyebrow="Industries"
        title="Digital solutions shaped around your sector."
        intro="Every industry has its own users, workflows and expectations. We bring the same engineering discipline to each, and adapt the product to the way your sector works."
      />
      <IndustriesSection detailed withHeading={false} />
      <CtaBand
        title="Let's talk about your industry."
        copy="Share the challenges your business faces and we will suggest a practical way forward."
      />
    </>
  );
}
