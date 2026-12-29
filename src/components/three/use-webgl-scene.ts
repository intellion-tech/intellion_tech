"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";

type Phase = "waiting" | "loading" | "ready" | "lost" | "static" | "fallback";

let supported = false;

function supportsWebGL() {
  // Share a successful check across routes. A transient failure can be retried
  // on a subsequent visit without creating a probe for every mounted scene.
  if (supported) return true;
  try {
    const probe = document.createElement("canvas");
    const gl = probe.getContext("webgl2");
    if (!gl) return false;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    supported = true;
    return true;
  } catch {
    return false;
  }
}

export type SceneLifecycle = {
  visible: boolean;
  revision: number;
  lost: boolean;
  onReady: () => void;
};

export function useWebGLScene({ minWidth = 0, staticWhenReduced = false } = {}) {
  const frame = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>("waiting");
  const [visible, setVisible] = useState(false);
  const [lowPower, setLowPower] = useState(true);
  const [reduced, setReduced] = useState(true);
  const [revision, setRevision] = useState(0);
  const onReady = useCallback(() => setPhase(p => p === "loading" ? "ready" : p), []);
  const failed = useCallback(() => setPhase("fallback"), []);

  useLayoutEffect(() => {
    const host = frame.current!;
    const width = matchMedia(`(min-width: ${minWidth}px)`);
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const device = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
    const lightweight = device.connection?.saveData || (device.deviceMemory ?? Infinity) <= 2;
    let near = false;
    let active = true;

    function update() {
      if (!active) return;
      const show = near && !document.hidden;
      setVisible(show);
      setReduced(motion.matches);
      setLowPower(lightweight);
      if (lightweight || !width.matches || (staticWhenReduced && motion.matches)) {
        setPhase("static");
      } else if (show) {
        const available = supportsWebGL();
        setPhase(p => p === "waiting" ? (available ? "loading" : "fallback") : p);
      }
    }
    function preferenceChanged() {
      setPhase("waiting");
      update();
    }
    // These events don't bubble. Capture on the stable host, including while
    // the lazy scene is mounting, and ignore canvases detached by Fiber.
    function lost(event: Event) {
      event.preventDefault();
      setPhase("lost");
    }
    function restored() {
      // Three reinitializes the renderer. Rebuild one-shot environment maps
      // and shadow passes inside that renderer, keeping the user's controls.
      setRevision(n => n + 1);
      setPhase("loading");
    }
    const observer = new IntersectionObserver(entries => {
      near = entries[entries.length - 1].isIntersecting;
      update();
    });
    observer.observe(host);
    const controller = new AbortController();
    const options = { signal: controller.signal };
    host.addEventListener("webglcontextlost", lost, { ...options, capture: true });
    host.addEventListener("webglcontextrestored", restored, { ...options, capture: true });
    document.addEventListener("visibilitychange", update, options);
    window.addEventListener("pageshow", update, options);
    width.addEventListener("change", preferenceChanged, options);
    motion.addEventListener("change", staticWhenReduced ? preferenceChanged : update, options);
    update();
    return () => {
      active = false;
      observer.disconnect();
      controller.abort();
      // Next keeps hidden page DOM in Activity. Remove the Canvas so Fiber
      // releases the renderer and GPU resources even on a cached route.
      setPhase("waiting");
    };
  }, [minWidth, staticWhenReduced]);

  return {
    frame, reduced, failed, lowPower,
    enabled: phase === "loading" || phase === "ready" || phase === "lost",
    retry: phase === "fallback" ? () => {
      if (!supportsWebGL()) return false;
      setPhase("loading");
      return true;
    } : null,
    ready: phase === "ready",
    fallback: phase === "static" || phase === "fallback" || phase === "lost",
    lifecycle: { visible: visible && phase !== "lost", lost: phase === "lost", revision, onReady },
  };
}
