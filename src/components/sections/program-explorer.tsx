"use client";

import { ArrowLeft, ArrowRight, Bot, BrainCircuit, CodeXml, Cpu } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { ProgramExperience } from "@/components/three/program-experience";
import type { ProgramId, ProgramPreview } from "@/types/programs";

const icons = { ai: BrainCircuit, robotics: Bot, programming: CodeXml, electronics: Cpu };

const introductions = {
  ai: "Train a model to spot patterns, then change the data to see how its predictions shift.",
  robotics: "Connect sensors and motors to build a robot that steers around obstacles.",
  programming: "Write a loop to navigate a maze, then debug the turns that go wrong.",
  electronics: "Wire a sensor to a microcontroller and use its readings to switch on a light.",
};

export function ProgramExplorer({ programs: trainingPrograms }: { programs: ProgramPreview[] }) {
  const [activeId, setActiveId] = useState<ProgramId>("ai");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeIndex = trainingPrograms.findIndex((program) => program.id === activeId);
  const activeProgram = trainingPrograms[activeIndex];
  const tabPrefix = "home-program-tab";

  const selectProgram = (index: number, moveFocus = false) => {
    const normalizedIndex = (index + trainingPrograms.length) % trainingPrograms.length;
    setActiveId(trainingPrograms[normalizedIndex].id);
    if (moveFocus) tabRefs.current[normalizedIndex]?.focus({ preventScroll: true });
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const keyTargets: Record<string, number> = {
      ArrowDown: activeIndex + 1,
      ArrowRight: activeIndex + 1,
      ArrowUp: activeIndex - 1,
      ArrowLeft: activeIndex - 1,
      Home: 0,
      End: trainingPrograms.length - 1,
    };
    const nextIndex = keyTargets[event.key];
    if (nextIndex === undefined) return;
    event.preventDefault();
    selectProgram(nextIndex, true);
  };

  return (
    <div className="program-explorer" data-program-explorer data-active-program={activeId}>
      <div className="program-copy">
        <div
          className="program-tabs"
          role="tablist"
          aria-label="Training programs"
          aria-orientation="vertical"
          onKeyDown={handleKeyDown}
        >
          {trainingPrograms.map((program, index) => {
            const Icon = icons[program.id];
            return (
              <button
                key={program.id}
                ref={(element) => { tabRefs.current[index] = element; }}
                type="button"
                role="tab"
                id={`${tabPrefix}-${program.id}`}
                aria-selected={activeId === program.id}
                aria-controls="program-preview"
                tabIndex={activeId === program.id ? 0 : -1}
                className="program-tab"
                onClick={() => selectProgram(index)}
              >
                <span className="program-tab__icon"><Icon aria-hidden="true" /></span>
                <span className="program-tab__text">
                  <span className="program-tab__title">{program.title}</span>
                  <span className="sr-only">{program.category}</span>
                </span>
                <ArrowRight className="program-tab__arrow" aria-hidden="true" />
              </button>
            );
          })}
        </div>
      </div>
      <ProgramExperience program={activeProgram} total={trainingPrograms.length} preview={(
        <>
          <div id="program-preview" role="tabpanel" aria-labelledby={`${tabPrefix}-${activeId}`}
            aria-live="polite" aria-atomic="true">
            <div className="short-description" key={activeId}>
              <span className="sr-only">{activeProgram.title}. </span>
              <p>{introductions[activeId]}</p>
            </div>
          </div>
          <div className="program-controls">
            <button type="button" aria-label="Previous program" onClick={() => selectProgram(activeIndex - 1)}>
              <ArrowLeft aria-hidden="true" />
            </button>
            <button type="button" aria-label="Next program" onClick={() => selectProgram(activeIndex + 1)}>
              <ArrowRight aria-hidden="true" />
            </button>
          </div>
        </>
      )} />
    </div>
  );
}
