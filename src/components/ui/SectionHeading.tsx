import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  theme?: "light" | "dark";
  align?: "left" | "split";
  as?: "h1" | "h2";
  action?: ReactNode;
};

/**
 * Shared section header. "split" puts the title left and the intro right on
 * large screens, which keeps long sections compact.
 */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  theme = "light",
  align = "left",
  as: Tag = "h2",
  action,
}: SectionHeadingProps) {
  const dark = theme === "dark";
  const titleCn = `font-display text-3xl font-bold leading-[1.12] tracking-[-0.025em] sm:text-4xl lg:text-[2.75rem] ${
    dark ? "text-white" : "text-navy"
  }`;
  const introCn = `text-base leading-relaxed sm:text-lg ${dark ? "text-white/65" : "text-body"}`;

  if (align === "split") {
    return (
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
        <div className="lg:col-span-7">
          <p className={`eyebrow ${dark ? "eyebrow-light" : ""}`}>{eyebrow}</p>
          <Tag className={`${titleCn} mt-4`}>{title}</Tag>
        </div>
        <div className="lg:col-span-5">
          {intro ? <p className={introCn}>{intro}</p> : null}
          {action ? <div className="mt-6">{action}</div> : null}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl">
      <p className={`eyebrow ${dark ? "eyebrow-light" : ""}`}>{eyebrow}</p>
      <Tag className={`${titleCn} mt-4`}>{title}</Tag>
      {intro ? <p className={`${introCn} mt-5`}>{intro}</p> : null}
      {action ? <div className="mt-7">{action}</div> : null}
    </div>
  );
}
