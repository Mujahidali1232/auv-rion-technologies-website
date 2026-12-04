import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { projects } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Our Work",
  description:
    "Selected websites and applications developed by AUVRION TECHNOLOGIES, including YEYO Rental, QHMC Pro, KAPL, INGENEV and MProG.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <PageHero
        crumb="Our Work"
        eyebrow="Our Work"
        title="Selected projects."
        intro="Websites and applications we have developed for clients in mobility, healthcare, education, energy and professional services. Every project below is live — visit each one to see it in use."
      />

      <section className="section bg-canvas">
        <div className="container-x grid gap-8">
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} layout="wide" theme="light" priority={i === 0} />
          ))}
          <p className="text-xs text-muted">
            Project names, brands and websites belong to their respective owners and are shown as
            examples of development work.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
