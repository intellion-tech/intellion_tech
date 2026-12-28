"use client";

import { lazy, Suspense, type ReactNode } from "react";
import { Box } from "lucide-react";
import { trainingPrograms } from "@/data/programs";
import { useWebGLScene } from "@/components/three/use-webgl-scene";
import { SceneBoundary } from "./scene-boundary";
import { ProgramIllustration } from "@/components/three/program-illustration";
import type { TrainingProgram } from "@/types/programs";

const ProgramScene = lazy(() => import("@/components/three/program-scene"));

const visualNames = {
  ai: "Neural network",
  robotics: "Mechanical robot",
  programming: "Code symbols",
  electronics: "Microcontroller",
} as const;

export function ProgramExperience({ program, preview }: { program: TrainingProgram; preview?: ReactNode }) {
  const { frame, enabled, ready, lifecycle, failed } = useWebGLScene({
    minWidth: 1024, staticWhenReduced: true, margin: 200,
  });

  return (
    <figure
      className="program-visual"
      data-program-experience
      data-renderer={ready ? "webgl" : "svg"}
      data-active-visual={program.id}
    >
      <div className="program-visual__topline">
        {preview ? (
          <>
            <span><Box aria-hidden="true" />{visualNames[program.id]}</span>
            <span>{program.number} / {String(trainingPrograms.length).padStart(2, "0")}</span>
          </>
        ) : (
          <>
            <span>Learning object / {program.number}</span>
            <span>{visualNames[program.id]}</span>
          </>
        )}
      </div>
      <div ref={frame} className="program-visual__scene">
        {preview && (
          <svg className="model-orbit" viewBox="0 0 500 500" aria-hidden="true" fill="none">
            <circle cx="250" cy="250" r="235" stroke="currentColor" opacity=".24" />
            <circle cx="250" cy="250" r="215" stroke="currentColor" opacity=".5" strokeWidth="4" strokeDasharray="1 10.257" />
            <circle cx="250" cy="250" r="180" stroke="currentColor" opacity=".14" />
            <path d="M58 115A235 235 0 0 1 151 37M349 463A235 235 0 0 0 442 385" stroke="currentColor" strokeWidth="2" />
            <circle cx="151" cy="37" r="5" fill="var(--sunrise)" />
            <circle cx="349" cy="463" r="5" fill="var(--sunrise)" />
          </svg>
        )}
        <div className="program-visual__fallback" data-visible={!ready} aria-hidden={ready}>
          <ProgramIllustration program={program.id} preview={Boolean(preview)} />
        </div>
        {enabled ? (
          <div className="program-visual__canvas" data-ready={ready}>
            <SceneBoundary onFailure={failed}>
              <Suspense fallback={null}>
                <ProgramScene
                  program={program.id}
                  preview={Boolean(preview)}
                  description={program.visualDescription}
                  lifecycle={lifecycle}
                />
              </Suspense>
            </SceneBoundary>
          </div>
        ) : null}
      </div>
      <figcaption>
        {preview || (
          <>
            <span>{program.category}</span>
            <span>{ready ? "Select a program to transform the model" : "Program learning illustration"}</span>
          </>
        )}
      </figcaption>
    </figure>
  );
}
