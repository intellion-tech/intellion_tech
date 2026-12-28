"use client";

import { ArrowLeft, ArrowRight, Bot, BrainCircuit, CodeXml, Cpu } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { ProgramExperience } from "@/components/three/program-experience";
import { TextLink } from "@/components/ui/text-link";
import { trainingPrograms } from "@/data/programs";
import type { ProgramId } from "@/types/programs";

const icons = { ai: BrainCircuit, robotics: Bot, programming: CodeXml, electronics: Cpu };

const introductions = {
  ai: "Train a model to spot patterns, then change the data to see how its predictions shift.",
  robotics: "Connect sensors and motors to build a robot that steers around obstacles.",
  programming: "Write a loop to navigate a maze, then debug the turns that go wrong.",
  electronics: "Wire a sensor to a microcontroller and use its readings to switch on a light.",
};

export function ProgramExplorer({ compact = false }: { compact?: boolean }) {
  const [activeId, setActiveId] = useState<ProgramId>("ai");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeIndex = trainingPrograms.findIndex((program) => program.id === activeId);
  const activeProgram = trainingPrograms[activeIndex];
  const tabPrefix = compact ? "home-program-tab" : "program-tab";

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
                aria-controls={compact ? "program-preview" : undefined}
                tabIndex={activeId === program.id ? 0 : -1}
                className="program-tab"
                onClick={() => selectProgram(index)}
              >
                {compact ? (
                  <span className="program-tab__icon"><Icon aria-hidden="true" /></span>
                ) : (
                  <span className="program-tab__number">{program.number}</span>
                )}
                <span className="program-tab__text">
                  <span className="program-tab__title">{program.title}</span>
                  <span className={compact ? "sr-only" : "program-tab__category"}>{program.category}</span>
                </span>
                <ArrowRight className="program-tab__arrow" aria-hidden="true" />
              </button>
            );
          })}
        </div>

        {!compact && (
          <div
            key={activeProgram.id}
            className="program-panel"
            role="tabpanel"
            id={`program-panel-${activeProgram.id}`}
            aria-labelledby={`program-tab-${activeProgram.id}`}
            data-program-panel={activeProgram.id}
          >
            <div className="program-panel__inner">
              <p className="program-panel__eyebrow">{activeProgram.number} / {activeProgram.category}</p>
              <h3>{activeProgram.title}</h3>
              <p className="program-panel__description">{activeProgram.description}</p>
              <div className="program-panel__learning">
                <h4>Learning areas</h4>
                <ul role="list">
                  {activeProgram.learningAreas.map((area, index) => (
                    <li key={area}>
                      <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                      {area}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="program-example">
                <h4>Curriculum example</h4>
                <p>{activeProgram.activity}</p>
                <span>Illustrative activity; final curriculum details are subject to company confirmation.</span>
              </div>
              <TextLink href={activeProgram.href} className="program-panel__link">
                {activeProgram.linkLabel}
              </TextLink>
            </div>
          </div>
        )}
      </div>
      <ProgramExperience program={activeProgram} preview={compact && (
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
