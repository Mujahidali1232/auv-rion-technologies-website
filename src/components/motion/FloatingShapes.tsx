"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Shape3D } from "@/components/three/Shape3D";

export type FloatingShape = {
  /** Position inside the section, e.g. { top: "12%", right: "6%" } */
  position: React.CSSProperties;
  size: number;
  /** Parallax strength in px over the section's scroll range (negative = moves up). */
  depth: number;
  duration?: number;
  delay?: number;
  /** Hide on small screens to keep mobile layouts clean. */
  desktopOnly?: boolean;
  opacity?: number;
};

function ParallaxShape({
  shape,
  tone,
  progress,
}: {
  shape: FloatingShape;
  tone: "dark" | "light";
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  // Reduced motion is handled in CSS (.motion-layer) so markup is identical
  // on server and client.
  const y = useTransform(progress, [0, 1], [shape.depth, -shape.depth]);
  return (
    <motion.div
      className={`motion-layer absolute ${shape.desktopOnly ? "hidden lg:block" : ""}`}
      style={{ ...shape.position, y, opacity: shape.opacity ?? 1 }}
    >
      <div className="float-y" style={{ animationDelay: `${-(shape.delay ?? 0)}s` }}>
        <Shape3D
          size={shape.size}
          tone={tone}
          duration={shape.duration}
          delay={shape.delay}
          spin
        />
      </div>
    </motion.div>
  );
}

/**
 * Decorative floating 3D cubes with scroll parallax. Place as the first child
 * of a `relative overflow-hidden` section; content should sit above it with
 * `relative`.
 */
export function FloatingShapes({ shapes, tone = "dark" }: { shapes: FloatingShape[]; tone?: "dark" | "light" }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0">
      {shapes.map((s, i) => (
        <ParallaxShape key={i} shape={s} tone={tone} progress={scrollYProgress} />
      ))}
    </div>
  );
}
