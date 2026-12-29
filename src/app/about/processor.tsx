"use client";

import { Layers, Layers2 } from "lucide-react";
import Image from "next/image";
import { lazy, Suspense, useState } from "react";
import { useWebGLScene } from "@/components/three/use-webgl-scene";
import { SceneBoundary } from "@/components/three/scene-boundary";
import styles from "./about.module.css";

const ChipScene = lazy(() => import("./chip-scene"));

export function ProcessorIllustration() {
  const { frame, enabled, ready, reduced, lifecycle, failed } = useWebGLScene();
  const [exploded, setExploded] = useState(true);

  return (
    <div className={styles.processor} data-depth>
      <svg className={styles.circuits} viewBox="0 0 700 560" aria-hidden="true" fill="none">
        {[1,-1].map(side => (
          <g key={side} transform={`translate(350 280) scale(${side} ${side})`}>
            {["M106 -90H186L270 -174H354", "M105 -46H212L260 -94H318","M134 0H268L321 -53H400",
              "M120 48H240L294 102H374","M112 80H180L260 160H341","M76 140V180L132 236H255"].map((d,i) => (
              <g key={d}>
                <path d={d} stroke="#5a9dff" strokeOpacity=".42" />
                <path d={d} pathLength="100" stroke={i%3 === 0 ? "var(--sunrise)" : "var(--sky)"} strokeWidth="2"
                  strokeDasharray="8 92" style={{ animationDelay: `-${i * .58}s` }} />
              </g>
            ))}
            <circle cx="318" cy="-94" r="4" fill="var(--sky)" />
            <circle cx="255" cy="236" r="4" fill="var(--sunrise)" />
            <circle cx="270" cy="-174" r="6" fill="var(--ocean)" stroke="var(--sky)" />
          </g>
        ))}
      </svg>
      <div ref={frame} className={styles.canvas} role="img" aria-label={exploded ? "An AI processor separated into its three circuit layers" : "The assembled AI processor"}>
        {!ready && (
          <Image src={exploded ? "/images/processor-open.webp" : "/images/processor-closed.webp"} alt="" fill sizes="(max-width: 768px) min(84vw, 36svh), 560px" quality={65} loading="eager" fetchPriority="high" decoding="sync" />
        )}
        {enabled && (
          <SceneBoundary onFailure={failed}>
            <Suspense fallback={null}>
              <ChipScene exploded={exploded} reduced={reduced} lifecycle={lifecycle} />
            </Suspense>
          </SceneBoundary>
        )}
      </div>
      <button className={styles.chipButton} type="button" onClick={() => setExploded(!exploded)}>
        {exploded ? <Layers2 aria-hidden="true" /> : <Layers aria-hidden="true" />}
        {exploded ? "Assemble chip" : "Separate layers"}
      </button>
    </div>
  );
}
