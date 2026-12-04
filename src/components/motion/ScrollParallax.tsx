"use client";

import type { ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/**
 * Moves content at a slightly different speed while the page scrolls past
 * the top of the viewport (used in the hero). `distance` is the offset in px
 * after the first 600px of scroll. Reduced motion is handled in CSS
 * (.motion-layer) so server and client markup always match.
 */
export function ScrollParallax({ children, className, distance = -50 }: { children: ReactNode; className?: string; distance?: number }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, distance]);
  return (
    <motion.div className={`motion-layer ${className ?? ""}`} style={{ y }}>
      {children}
    </motion.div>
  );
}
