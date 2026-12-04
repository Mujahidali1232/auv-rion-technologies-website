"use client";

import { useEffect, useRef, useState } from "react";
import { useCapabilities } from "@/lib/capabilities";
import { Shape3D } from "@/components/three/Shape3D";

/**
 * Decorative 3D layer for the hero. Loads three.js only on capable devices;
 * everything else gets a lightweight CSS 3D fallback. Purely visual —
 * hidden from assistive technology and does not capture pointer events.
 */
export function HeroCanvas() {
  const caps = useCapabilities();
  const ref = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  const useWebGL = caps.ready && !caps.lowPower && !failed;

  useEffect(() => {
    if (!useWebGL || !ref.current) return;
    const el = ref.current;
    let handle: { setVisible: (v: boolean) => void; dispose: () => void } | null = null;
    let cancelled = false;
    let io: IntersectionObserver | null = null;

    import("@/components/three/heroScene")
      .then(({ createHeroScene }) => {
        if (cancelled) return;
        handle = createHeroScene(
          el,
          {
            animate: !caps.reducedMotion,
            interactive: caps.finePointer && !caps.reducedMotion,
            mobile: window.innerWidth < 768,
          },
          () => setLoaded(true),
        );
        io = new IntersectionObserver(([entry]) => handle?.setVisible(entry.isIntersecting), {
          rootMargin: "100px",
        });
        io.observe(el);
      })
      .catch(() => setFailed(true));

    return () => {
      cancelled = true;
      io?.disconnect();
      handle?.dispose();
    };
  }, [useWebGL, caps.reducedMotion, caps.finePointer]);

  if (!caps.ready) return null;

  if (!useWebGL) {
    // CSS 3D fallback: two wireframe solids behind the panel.
    return (
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute right-[6%] top-[18%] hidden lg:block">
          <Shape3D size={180} tone="dark" spin={!caps.reducedMotion} duration={36} />
        </div>
        <div className="absolute bottom-[14%] right-[38%] hidden lg:block">
          <Shape3D size={56} tone="dark" spin={!caps.reducedMotion} duration={22} />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      aria-hidden
      className={`pointer-events-none absolute inset-0 transition-opacity duration-[1400ms] ease-out ${
        loaded ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}
