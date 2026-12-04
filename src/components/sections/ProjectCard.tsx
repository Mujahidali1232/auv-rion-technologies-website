import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/content";
import { Tilt } from "@/components/motion/Tilt";

type Props = {
  project: Project;
  layout?: "stacked" | "wide";
  theme?: "dark" | "light";
  priority?: boolean;
};

export function ProjectCard({ project, layout = "stacked", theme = "dark", priority = false }: Props) {
  const dark = theme === "dark";
  const wide = layout === "wide";

  return (
    <article
      id={project.slug}
      className={`group flex flex-col overflow-hidden rounded-xl border ${
        dark ? "border-white/10 bg-white/[0.03]" : "border-line bg-white"
      } ${wide ? "lg:flex-row" : ""}`}
    >
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Visit ${project.name} website (opens in a new tab)`}
        className={`block shrink-0 p-3 sm:p-4 ${wide ? "lg:w-[58%] lg:p-5" : ""}`}
      >
        <Tilt max={7} className="rounded-lg">
        <div
          className={`overflow-hidden rounded-lg border ${dark ? "border-white/10" : "border-line"} bg-navy-deep`}
        >
          <div className="flex items-center gap-3 border-b border-white/10 bg-navy px-3 py-2">
            <div className="flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
            </div>
            <span className="truncate rounded bg-white/5 px-2.5 py-0.5 font-mono text-[0.68rem] text-white/50">
              {project.domain}
            </span>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              priority={priority}
              sizes={wide ? "(min-width: 1024px) 680px, 100vw" : "(min-width: 1024px) 560px, 100vw"}
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]"
            />
          </div>
        </div>
        </Tilt>
      </a>

      <div className={`flex flex-1 flex-col px-6 pb-6 pt-3 sm:px-7 sm:pb-7 ${wide ? "lg:justify-center lg:py-8 lg:pl-4 lg:pr-10" : ""}`}>
        <p className={`text-xs font-semibold uppercase tracking-[0.14em] ${dark ? "text-[#7cbaf2]" : "text-brand-deep"}`}>
          {project.sector} · {project.type}
        </p>
        <h3
          className={`mt-3 font-display font-bold tracking-tight ${wide ? "text-3xl" : "text-2xl"} ${
            dark ? "text-white" : "text-navy"
          }`}
        >
          {project.name}
        </h3>
        <p className={`mt-3 text-sm leading-relaxed sm:text-[0.9375rem] ${dark ? "text-white/65" : "text-body"}`}>
          {project.description}
        </p>

        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Project scope">
          {project.scope.map((s) => (
            <li
              key={s}
              className={`rounded-md border px-2.5 py-1 text-xs font-medium ${
                dark ? "border-white/12 text-white/75" : "border-line text-body"
              }`}
            >
              {s}
            </li>
          ))}
        </ul>

        {project.stack.length ? (
          <p className={`mt-4 text-xs ${dark ? "text-white/45" : "text-muted"}`}>
            Built with{" "}
            <span className={dark ? "text-white/75" : "text-navy"}>{project.stack.join(" · ")}</span>
          </p>
        ) : null}

        <div className={wide ? "mt-auto pt-6 lg:mt-0 lg:pt-8" : "mt-auto pt-6"}>
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-colors ${
              dark ? "text-white hover:text-[#7cbaf2]" : "text-brand-deep hover:text-brand"
            }`}
          >
            Visit Website
            <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>
    </article>
  );
}
