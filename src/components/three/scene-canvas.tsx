"use client";

import { Canvas, useFrame, useThree, type CanvasProps } from "@react-three/fiber";
import { Fragment, useLayoutEffect, useRef } from "react";
import type { SceneLifecycle } from "./use-webgl-scene";

// Allow Chrome to choose the GPU. Fiber otherwise requests high performance
// for every scene, including static, on-demand viewers.
const rendererOptions = { antialias: true, alpha: true, powerPreference: "default" } as const;

function FrameStatus({ visible, onReady }: SceneLifecycle) {
  const invalidate = useThree(state => state.invalidate);
  const started = useRef(false);

  useLayoutEffect(() => {
    if (visible) invalidate();
  }, [visible, invalidate]);

  useFrame(({ gl }) => {
    if (!visible || started.current || gl.getContext().isContextLost()) return;
    started.current = true;
    onReady();
  });
  return null;
}

export function SceneCanvas({
  lifecycle, frameloop = "demand", children, ...props
}: CanvasProps & { lifecycle: SceneLifecycle }) {
  return (
    <Canvas gl={rendererOptions} dpr={[1, 1.25]} {...props} frameloop={lifecycle.visible ? frameloop : "never"}>
      {/* Release old GPU handles before Three reinitializes the context. */}
      {!lifecycle.lost && (
        <Fragment key={lifecycle.revision}>
          <FrameStatus {...lifecycle} />
          {children}
        </Fragment>
      )}
    </Canvas>
  );
}
