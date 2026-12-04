import { Check, Monitor, Smartphone, Tablet } from "lucide-react";
import { DepthStage } from "@/components/motion/DepthStage";

const layers = [
  { name: "Experience", detail: "What users see and touch", items: ["Web App", "Mobile App", "Admin Portal"] },
  { name: "Application", detail: "Business logic and services", items: ["REST API", "Automation", "Integrations"] },
  { name: "Data & Content", detail: "Where information lives", items: ["MySQL", "Sanity CMS", "WordPress"] },
];

const pipeline = ["Design", "Build", "Test", "Deploy"];

/**
 * Abstract solution-architecture diagram. Illustrative only — it shows how
 * we structure products, not a specific client system.
 */
export function HeroVisual() {
  return (
    <DepthStage className="mx-auto max-w-xl lg:ml-auto lg:mr-0">
    <div className="relative" aria-hidden style={{ transformStyle: "preserve-3d" }}>
      <div className="relative rounded-xl border border-white/10 bg-white/[0.03] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.7),0_0_0_1px_rgba(124,186,242,0.04)] backdrop-blur-[3px]">
        <span aria-hidden className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#7cbaf2]/60 to-transparent" />
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          </div>
          <span className="font-mono text-[0.7rem] tracking-wide text-white/45">solution-architecture</span>
          <span className="w-[42px]" />
        </div>

        <div className="p-5 sm:p-6">
          {layers.map((layer, i) => (
            <div key={layer.name}>
              <div className="rounded-lg border border-white/10 bg-navy-deep/45 p-4">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="font-display text-sm font-semibold text-white">{layer.name}</p>
                  <p className="text-[0.7rem] text-white/40">{layer.detail}</p>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {layer.items.map((item) => (
                    <span
                      key={item}
                      className="truncate rounded-md border border-white/10 bg-white/[0.04] px-2 py-2 text-center text-[0.72rem] font-medium text-white/80"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              {i < layers.length - 1 ? (
                <div className="relative mx-auto h-7 w-px bg-gradient-to-b from-brand/70 to-brand/20">
                  <span className="hero-pulse absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-brand" />
                </div>
              ) : null}
            </div>
          ))}

          <div className="mt-5 flex items-center justify-between gap-2 rounded-lg border border-white/10 px-4 py-3">
            {pipeline.map((stage, i) => (
              <div key={stage} className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand/20 text-brand">
                  <Check size={12} strokeWidth={3} />
                </span>
                <span className="text-xs font-medium text-white/70">{stage}</span>
                {i < pipeline.length - 1 ? (
                  <span className="ml-1 hidden h-px w-5 bg-white/15 sm:block" />
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        className="absolute -bottom-6 -left-4 hidden sm:block lg:-left-10"
        style={{ transform: "translateZ(70px)" }}
      >
      <div className="float-y flex items-center gap-3 rounded-lg border border-line bg-white px-4 py-3 text-navy shadow-[0_24px_50px_-20px_rgba(0,0,0,0.6)]">
        <div className="flex items-center gap-1.5 text-brand">
          <Monitor size={16} />
          <Tablet size={15} />
          <Smartphone size={14} />
        </div>
        <div className="leading-tight">
          <p className="text-xs font-semibold">Responsive by design</p>
          <p className="text-[0.7rem] text-muted">Desktop · Tablet · Mobile</p>
        </div>
      </div>
      </div>
    </div>
    </DepthStage>
  );
}
