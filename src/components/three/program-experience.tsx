"use client";

import { lazy, Suspense, type ReactNode } from "react";
import { Box } from "lucide-react";
import { useWebGLScene } from "@/components/three/use-webgl-scene";
import { SceneBoundary } from "./scene-boundary";
import { ProgramIllustration } from "@/components/three/program-illustration";
import type { ProgramPreview } from "@/types/programs";

const ProgramScene = lazy(() => import("@/components/three/program-scene"));

const visualNames = {
  ai: "Neural network",
  robotics: "Mechanical robot",
  programming: "Code symbols",
  electronics: "Microcontroller",
} as const;

export function ProgramExperience({ program, preview, total }: { program: ProgramPreview; preview: ReactNode; total: number }) {
  const { frame, enabled, ready, lifecycle, failed } = useWebGLScene({
    minWidth: 1024, staticWhenReduced: true,
  });

  return (
    <figure
      className="program-visual"
      data-program-experience
      data-renderer={ready ? "webgl" : "svg"}
      data-active-visual={program.id}
    >
      <div className="program-visual__topline">
        <span><Box aria-hidden="true" />{visualNames[program.id]}</span>
        <span>{program.number} / {String(total).padStart(2, "0")}</span>
      </div>
      <div ref={frame} className="program-visual__scene">
        <svg className="model-orbit" viewBox="0 0 500 500" aria-hidden="true" fill="none">
          <circle cx="250" cy="250" r="235" stroke="currentColor" opacity=".24" />
          <circle cx="250" cy="250" r="215" stroke="currentColor" opacity=".5" strokeWidth="4" strokeDasharray="1 10.257" />
          <circle cx="250" cy="250" r="180" stroke="currentColor" opacity=".14" />
          <path d="M58 115A235 235 0 0 1 151 37M349 463A235 235 0 0 0 442 385" stroke="currentColor" strokeWidth="2" />
          <circle cx="151" cy="37" r="5" fill="var(--sunrise)" />
          <circle cx="349" cy="463" r="5" fill="var(--sunrise)" />
        </svg>
        <div className="program-visual__fallback" data-visible={!ready} aria-hidden={ready}>
          <ProgramIllustration program={program.id} preview />
        </div>
        {enabled ? (
          <div className="program-visual__canvas" data-ready={ready}>
            <SceneBoundary onFailure={failed}>
              <Suspense fallback={null}>
                <ProgramScene
                  program={program.id}
                  preview
                  description={program.visualDescription}
                  lifecycle={lifecycle}
                />
              </Suspense>
            </SceneBoundary>
          </div>
        ) : null}
      </div>
      <figcaption>{preview}</figcaption>
    </figure>
  );
}
