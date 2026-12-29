"use client";

import { lazy, Suspense, useState } from "react";
import { RotateCcw, RotateCw } from "lucide-react";
import type { Subject } from "@/data/curriculum";
import { useWebGLScene } from "@/components/three/use-webgl-scene";
import { SceneBoundary } from "@/components/three/scene-boundary";
import { ProgramIllustration } from "@/components/three/program-illustration";
import styles from "./programs.module.css";

const Scene = lazy(() => import("./studio-scene"));
const views = [
  { id: undefined, label: "All", description: "Robot with a neural network and microcontroller" },
  { id: "ai", label: "AI", description: "Neural network with three connected layers" },
  { id: "robotics", label: "Robotics", description: "Mechanical robot on an illuminated base" },
  { id: "electronics", label: "Electronics", description: "Microcontroller board with a central processor" },
] as const;

export function Studio({ subject }: { subject?: Subject }) {
  const [focus, setFocus] = useState(subject);
  const [angle, setAngle] = useState(0);
  const { frame, enabled, ready, reduced, lifecycle, failed } = useWebGLScene();

  return (
    <div className={styles.studio} data-depth>
      <div ref={frame} className={styles.stage} role="img" aria-label={views.find(view => view.id === focus)?.description}>
        <svg className={styles.orbits} viewBox="0 0 700 550" aria-hidden="true" fill="none" stroke="currentColor">
          <circle cx="350" cy="275" r="245" opacity=".38" />
          <circle cx="350" cy="275" r="231" strokeDasharray="1 9" strokeWidth="5" opacity=".55" />
          <circle cx="350" cy="275" r="183" opacity=".21" />
          <g transform="rotate(-26 350 275)">
            <ellipse cx="350" cy="275" rx="362" ry="114" strokeDasharray="6 6" opacity=".7" />
            <circle cx="712" cy="275" r="7" fill="var(--sunrise)" stroke="none" />
            <circle cx="-12" cy="275" r="5" fill="var(--sky)" stroke="none" />
          </g>
          <path d="M350 30a245 245 0 0 1 211 120M350 520a245 245 0 0 1-211-120" strokeWidth="3" />
          <circle cx="561" cy="150" r="7" fill="var(--sunrise)" stroke="none" />
          <circle cx="139" cy="400" r="7" fill="var(--sunrise)" stroke="none" />
        </svg>
        {!ready && (
          <div className={styles.poster} data-focus={focus} aria-hidden="true">
            {(!focus || focus === "ai") && <ProgramIllustration program="ai" preview />}
            {(!focus || focus === "robotics") && <ProgramIllustration program="robotics" />}
            {(!focus || focus === "electronics") && <ProgramIllustration program="electronics" />}
          </div>
        )}
        {enabled && <SceneBoundary onFailure={failed}>
          <Suspense fallback={null}>
            <Scene subject={subject} focus={focus} angle={angle} reduced={reduced} lifecycle={lifecycle} />
          </Suspense>
        </SceneBoundary>}
      </div>
      {!subject ? (
        <div className={styles.controls} role="group" aria-label="Focus on a model">
          {views.map(({ id, label }) => (
            <button key={label} type="button" aria-pressed={focus === id} onClick={() => setFocus(id)}>{label}</button>
          ))}
        </div>
      ) : (
        <div className={styles.controls} hidden={!ready}>
          <button type="button" aria-label="Rotate model left" onClick={() => setAngle(a => a - Math.PI / 4)}><RotateCcw /></button>
          <span>Rotate</span>
          <button type="button" aria-label="Rotate model right" onClick={() => setAngle(a => a + Math.PI / 4)}><RotateCw /></button>
        </div>
      )}
    </div>
  );
}
