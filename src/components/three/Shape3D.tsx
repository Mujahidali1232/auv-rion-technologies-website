import type { CSSProperties } from "react";

type Props = {
  size?: number;
  tone?: "dark" | "light";
  spin?: boolean;
  /** Seconds per full rotation. */
  duration?: number;
  /** Start angle offset so neighbouring shapes don't move in sync. */
  delay?: number;
  inner?: boolean;
};

const FACES = ["front", "back", "right", "left", "top", "bottom"] as const;

/**
 * Pure-CSS 3D wireframe cube (with an optional inner cube). No JavaScript,
 * GPU-composited transforms only. Used for floating depth accents and as the
 * hero fallback on devices that skip WebGL.
 */
export function Shape3D({ size = 80, tone = "dark", spin = true, duration = 28, delay = 0, inner = true }: Props) {
  const style = {
    "--s": `${size}px`,
    "--spin-duration": `${duration}s`,
    "--spin-delay": `${-delay}s`,
  } as CSSProperties;

  return (
    <div aria-hidden className={`shape3d shape3d-${tone}`} style={style}>
      <div className={`shape3d-body ${spin ? "shape3d-spin" : ""}`}>
        {FACES.map((f) => (
          <span key={f} className={`shape3d-face shape3d-${f}`} />
        ))}
        {inner ? (
          <div className="shape3d-inner">
            {FACES.map((f) => (
              <span key={f} className={`shape3d-face shape3d-${f}`} />
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
