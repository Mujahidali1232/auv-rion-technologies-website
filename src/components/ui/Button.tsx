import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "outline-light" | "light";
type Size = "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "btn-sheen bg-brand text-white shadow-[0_8px_20px_-12px_rgba(30,134,229,0.8)] hover:bg-brand-deep hover:shadow-[0_14px_30px_-12px_rgba(30,134,229,0.75)]",
  secondary:
    "border border-line-strong bg-white text-navy hover:border-navy/40 hover:shadow-[0_12px_24px_-16px_rgba(7,20,34,0.45)]",
  "outline-light": "border border-white/25 text-white hover:border-white/60 hover:bg-white/5",
  light: "btn-sheen bg-white text-navy hover:bg-brand-soft hover:shadow-[0_14px_30px_-14px_rgba(255,255,255,0.45)]",
};

const sizes: Record<Size, string> = {
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-6 text-[0.9375rem]",
};

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  external?: boolean;
  type?: "button" | "submit";
  onClick?: () => void;
};

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className = "",
  external = false,
  type = "button",
  onClick,
}: ButtonProps) {
  const cn = `group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-semibold tracking-tight transition-[color,background-color,border-color,box-shadow,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] motion-reduce:transform-none ${variants[variant]} ${sizes[size]} ${className}`;

  if (href?.startsWith("mailto:")) {
    return (
      <a href={href} className={cn} onClick={onClick}>
        {children}
      </a>
    );
  }
  if (href && external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cn} onClick={onClick}>
        {children}
      </a>
    );
  }
  if (href) {
    return (
      <Link href={href} className={cn} onClick={onClick}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} className={cn} onClick={onClick}>
      {children}
    </button>
  );
}
