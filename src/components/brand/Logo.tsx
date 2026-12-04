import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  theme?: "light" | "dark";
  href?: string | null;
  priority?: boolean;
  className?: string;
};

/** Horizontal lockup: official chevron mark + wordmark. */
export function Logo({ theme = "light", href = "/", priority = false, className = "" }: LogoProps) {
  const dark = theme === "dark";

  const inner = (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <Image
        src={dark ? "/brand/auvrion-mark-white.png" : "/brand/auvrion-mark.png"}
        alt=""
        width={80}
        height={80}
        priority={priority}
        className="h-9 w-9 object-contain"
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.05rem] font-extrabold tracking-[0.06em] ${
            dark ? "text-white" : "text-navy"
          }`}
        >
          AUVRION
        </span>
        <span
          className={`mt-1 font-display text-[0.56rem] font-semibold tracking-[0.34em] ${
            dark ? "text-white/60" : "text-brand-deep"
          }`}
        >
          TECHNOLOGIES
        </span>
      </span>
    </span>
  );

  if (!href) return inner;

  return (
    <Link href={href} aria-label="Auvrion Technologies — home" className="inline-flex rounded-md">
      {inner}
    </Link>
  );
}
