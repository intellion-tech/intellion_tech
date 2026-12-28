"use client";

import { lazy, Suspense } from "react";
import { useWebGLScene } from "@/components/three/use-webgl-scene";
import { SceneBoundary } from "./scene-boundary";
import { stops } from "@/data/learning-journey";

const JourneyScene = lazy(() => import("./journey-scene"));

export type JourneyState = { active: number; explored: number | null };

export function JourneyExperience({ active, explored }: JourneyState) {
  const { frame, enabled, ready, lifecycle, failed } = useWebGLScene({
    staticWhenReduced: true, margin: 400,
  });

  return (
    <div ref={frame} style={{position: "absolute", inset: 0}} data-journey-renderer={ready ? "webgl" : "poster"}>
      {!ready && stops.map((y, i) => (
        <div key={i} style={{
          position: "absolute", width: "20%", height: "20cqw", left: `${20*i}%`, top: `${(y-12)/10}cqw`,
          background: `url(/images/journey/${i}${explored === i ? "-active" : ""}.webp) center/contain no-repeat`,
          transform: i === active ? "none" : "scale(.86)",
        }} />
      ))}
      {enabled && (
        <SceneBoundary onFailure={failed}>
          <Suspense fallback={null}>
            <JourneyScene active={active} explored={explored} lifecycle={lifecycle} />
          </Suspense>
        </SceneBoundary>
      )}
    </div>
  );
}
