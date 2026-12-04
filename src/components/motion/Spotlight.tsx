"use client";

import { useEffect, useRef } from "react";
import { useCapabilities } from "@/lib/capabilities";

/**
 * Soft brand-blue light that follows the cursor across its parent section.
 * Place inside a `relative` container. Desktop pointers only.
 */
export function Spotlight() {
  const ref = useRef<HTMLDivElement>(null);
  const caps = useCapabilities();
  const enabled = caps.ready && caps.finePointer && !caps.reducedMotion;

  useEffect(() => {
    const el = ref.current;
    const parent = el?.parentElement;
    if (!enabled || !el || !parent) return;
    let raf = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = parent.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
        el.dataset.active = "true";
      });
    };
    const leave = () => {
      cancelAnimationFrame(raf);
      el.dataset.active = "false";
    };
    parent.addEventListener("pointermove", move, { passive: true });
    parent.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      parent.removeEventListener("pointermove", move);
      parent.removeEventListener("pointerleave", leave);
    };
  }, [enabled]);

  return <div ref={ref} aria-hidden className="spotlight" />;
}
