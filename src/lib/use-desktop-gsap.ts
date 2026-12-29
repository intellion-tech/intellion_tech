"use client";

import { useEffect, useState } from "react";

export type AnimationEngine = typeof import("./gsap").gsap;

// Mobile entrances can run from the HTML and CSS without waiting for the desktop timeline.
export function useDesktopGsap() {
  const [engine, setEngine] = useState<AnimationEngine | null>(null);
  useEffect(() => {
    const media = matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    let active = true;
    const update = () => {
      if (!media.matches) {
        setEngine(null);
        return;
      }
      import("./gsap").then(({ gsap }) => {
        if (active && media.matches) setEngine(() => gsap);
      }).catch(() => {
        // Content stays visible without scroll effects. The hero also has a skip deadline.
      });
    };
    update();
    media.addEventListener("change", update);
    return () => {
      active = false;
      media.removeEventListener("change", update);
    };
  }, []);
  return engine;
}
