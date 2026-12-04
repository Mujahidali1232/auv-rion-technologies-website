"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { useCapabilities } from "@/lib/capabilities";

/**
 * 3D stage that gently rotates its content toward the cursor (anywhere in the
 * window). Children can be pushed toward the viewer with translateZ.
 */
export function DepthStage({ children, className = "", max = 7 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const caps = useCapabilities();
  const enabled = caps.ready && caps.finePointer && !caps.reducedMotion;

  useEffect(() => {
    const el = ref.current;
    if (!enabled || !el) return;
    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    let raf = 0;
    let running = false;

    const tick = () => {
      cur.x += (target.x - cur.x) * 0.08;
      cur.y += (target.y - cur.y) * 0.08;
      el.style.transform = `rotateX(${(-cur.y * max).toFixed(2)}deg) rotateY(${(cur.x * max).toFixed(2)}deg)`;
      if (Math.abs(target.x - cur.x) > 0.001 || Math.abs(target.y - cur.y) > 0.001) {
        raf = requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };
    const kick = () => {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };
    const onMove = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.y = (e.clientY / window.innerHeight) * 2 - 1;
      kick();
    };
    const onLeave = () => {
      target.x = 0;
      target.y = 0;
      kick();
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      el.style.transform = "";
    };
  }, [enabled, max]);

  return (
    <div className={className} style={{ perspective: "1400px" }}>
      <div ref={ref} style={{ transformStyle: "preserve-3d", willChange: enabled ? "transform" : undefined }}>
        {children}
      </div>
    </div>
  );
}
