"use client";

import { type ReactNode, useRef } from "react";
import { useCapabilities } from "@/lib/capabilities";

type Props = {
  children: ReactNode;
  className?: string;
  /** Maximum rotation in degrees. */
  max?: number;
  /** Colour of the moving light reflection. */
  glare?: string;
  /** Add the lifted shadow while tilting. */
  shadow?: boolean;
};

/**
 * Pointer-driven 3D tilt with a light reflection that follows the cursor.
 * Writes CSS variables directly (no React re-renders). Only active on
 * devices with a fine pointer and when reduced motion is not requested.
 */
export function Tilt({ children, className = "", max = 6, glare, shadow = true }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const caps = useCapabilities();
  const enabled = caps.ready && caps.finePointer && !caps.reducedMotion;

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!enabled || e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const { clientX, clientY } = e;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      const px = (clientX - r.left) / r.width;
      const py = (clientY - r.top) / r.height;
      el.style.setProperty("--ry", `${(px - 0.5) * 2 * max}deg`);
      el.style.setProperty("--rx", `${(0.5 - py) * 2 * max}deg`);
      el.style.setProperty("--gx", `${px * 100}%`);
      el.style.setProperty("--gy", `${py * 100}%`);
      el.dataset.tilting = "true";
    });
  }

  function onLeave() {
    const el = ref.current;
    if (!el) return;
    cancelAnimationFrame(frame.current);
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.dataset.tilting = "false";
  }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`relative ${enabled ? `tilt ${shadow ? "tilt-shadow" : ""}` : ""} ${className}`}
      style={glare ? ({ "--glare": glare } as React.CSSProperties) : undefined}
    >
      {children}
      {enabled ? <span aria-hidden className="tilt-glare" /> : null}
    </div>
  );
}
