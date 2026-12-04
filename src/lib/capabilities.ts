"use client";

import { useSyncExternalStore } from "react";

/**
 * Device capability checks used to decide how much 3D/motion to render.
 *
 * - reducedMotion: user asked the OS for less motion → no animation at all.
 * - finePointer:   has a mouse/trackpad → pointer-driven tilt is meaningful.
 * - lowPower:      few cores / little memory / data saver / no WebGL →
 *                  skip the WebGL scene and use the static CSS fallback.
 */
export type Capabilities = {
  ready: boolean;
  reducedMotion: boolean;
  finePointer: boolean;
  lowPower: boolean;
  webgl: boolean;
};

const SERVER: Capabilities = {
  ready: false,
  reducedMotion: true,
  finePointer: false,
  lowPower: true,
  webgl: false,
};

let cached: Capabilities | null = null;

function hasWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

function compute(): Capabilities {
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const cores = nav.hardwareConcurrency ?? 8;
  const memory = nav.deviceMemory ?? 8;
  const webgl = hasWebGL();
  const lowPower = !webgl || cores <= 2 || memory <= 2 || !!nav.connection?.saveData;
  return { ready: true, reducedMotion, finePointer, lowPower, webgl };
}

function getSnapshot() {
  if (!cached) cached = compute();
  return cached;
}

function subscribe(onChange: () => void) {
  const queries = [
    window.matchMedia("(prefers-reduced-motion: reduce)"),
    window.matchMedia("(hover: hover) and (pointer: fine)"),
  ];
  const handler = () => {
    cached = compute();
    onChange();
  };
  queries.forEach((q) => q.addEventListener("change", handler));
  return () => queries.forEach((q) => q.removeEventListener("change", handler));
}

export function useCapabilities(): Capabilities {
  return useSyncExternalStore(subscribe, getSnapshot, () => SERVER);
}
