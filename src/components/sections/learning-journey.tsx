"use client";

import { ArrowLeft, ArrowRight, Box, CircuitBoard, Radar, Waypoints, Wrench } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import Image from "next/image";
import { ContentContainer } from "@/components/ui/content-container";
import { JourneyExperience } from "@/components/three/journey-experience";
import { stages, stops } from "@/data/learning-journey";
import styles from "./learning-journey.module.css";

const tools = [Box, Waypoints, CircuitBoard, Wrench, Radar];
const path = stops.reduce((d, y, i) => {
  const x = i * 200 + 100;
  return i ? `${d} C${x - 110} ${stops[i-1]} ${x - 90} ${y} ${x} ${y}` : `M${x} ${y}`;
}, "");

export function LearningJourney() {
  const [active, setActive] = useState(0);
  const [explored, setExplored] = useState<number | null>(null);
  const [desktop, setDesktop] = useState(false);
  const [enhanced, setEnhanced] = useState(false);
  const list = useRef<HTMLOListElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 60rem)");
    function update() {
      setDesktop(wide.matches);
      setEnhanced(true);
    }
    update();
    wide.addEventListener("change", update);
    return () => wide.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (desktop || !enhanced || !list.current) return;
    // Follow normal document scrolling. The final stop is also reachable on
    // tall screens where the last item cannot reach the middle of the window.
    let frame = 0;
    const root = list.current;
    const sync = () => {
      frame = 0;
      const { top, height } = root.getBoundingClientRect();
      if (top > innerHeight) return;
      // Distribute the five stops over the visible scroll range. On tablets
      // several stages can be on screen at once.
      const start = Math.min(innerHeight * .43, height * .35);
      const range = Math.max(1, height - innerHeight + start);
      const progress = Math.min(1, Math.max(0, (start - top) / range));
      setActive(Math.min(stages.length - 1, Math.floor(progress * stages.length)));
    };
    function schedule() {
      if (!frame) frame = requestAnimationFrame(sync);
    }
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, [desktop, enhanced]);

  function select(index: number) {
    setActive(index);
    if (index !== active) setExplored(null);
  }

  function navigate(event: KeyboardEvent, index: number) {
    let target: number;
    switch (event.key) {
      case "Home": target = 0; break;
      case "End": target = stages.length - 1; break;
      case "ArrowUp":
        if (desktop) return;
        target = Math.max(0, index - 1); break;
      case "ArrowDown":
        if (desktop) return;
        target = Math.min(stages.length - 1, index + 1); break;
      case "ArrowLeft": target = Math.max(0, index - 1); break;
      case "ArrowRight": target = Math.min(stages.length - 1, index + 1); break;
      default: return;
    }
    event.preventDefault();
    buttons.current[target]?.focus();
    select(target);
  }

  return (
    <section id="learning-journey" data-theme="light" aria-labelledby="journey-title"
      className={styles.section} data-horizontal={desktop} data-enhanced={enhanced}>
      <ContentContainer width="wide">
        <header className={styles.intro}>
          <div>
            <p className="chapter">Learning journey</p>
            <h2 id="journey-title">From Curious Minds <br />to <span>Confident Creators</span><i>.</i></h2>
          </div>
          <p>Every innovation begins with curiosity. Our practical learning approach helps students turn their ideas into working technology.</p>
        </header>
        <div className={styles.story}>
          {desktop && (
            <div className={styles.landscape} aria-hidden="true">
              <svg viewBox="0 0 1000 100" preserveAspectRatio="none" fill="none">
                <path d={path} />
                <path d={path} style={{ clipPath: `inset(0 ${100 - active * 25}% 0 0)` }} />
              </svg>
              <JourneyExperience active={active} explored={explored} />
            </div>
          )}
          <ol ref={list} role="list" className={styles.stops}>
            {stages.map((stage, index) => {
              const selected = index === active;
              const changed = explored === index;
              const Tool = tools[index];
              const number = String(index + 1).padStart(2, "0");
              return (
                <li key={stage.name} data-current={selected} data-past={index < active}
                  style={{ "--y": stops[index] } as CSSProperties}>
                  <h3>
                    <button type="button" ref={el => { buttons.current[index] = el; }}
                      aria-current={enhanced && selected ? "step" : undefined} aria-controls={`journey-detail-${index}`}
                      onKeyDown={event => navigate(event, index)}
                      disabled={!enhanced}
                      onClick={() => select(index)}>
                      <span className={styles.pin} aria-hidden="true" />
                      <span className={styles.mobileNumber}>{number}</span>
                      {stage.name}
                    </button>
                  </h3>
                  <div className={styles.detail} id={`journey-detail-${index}`} hidden={desktop && !selected}>
                    <span className={styles.number} aria-hidden="true">{number}</span>
                    <div className={styles.words}>
                      <h4>{stage.question}</h4>
                      <p>{stage.description}</p>
                    </div>
                    {!desktop && (
                      <div className={styles.poster}>
                        <Image fill unoptimized className="object-contain" alt={stage.visual}
                          src={`/images/journey/${index}${changed ? "-active" : ""}.webp`} />
                      </div>
                    )}
                    {enhanced && (
                      <div className={styles.try}>
                        <button type="button" onClick={() => {
                          setActive(index);
                          setExplored(changed ? null : index);
                        }}>
                          <Tool aria-hidden="true" size={19} />
                          {changed ? stage.undo : stage.action}
                        </button>
                        <p role="status">{changed && stage.result}</p>
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
          {desktop && (
            <div className={styles.controls}>
              <button aria-label="Previous stage" type="button" aria-disabled={active === 0}
                onClick={() => select(Math.max(0, active - 1))}><ArrowLeft /></button>
              <button aria-label="Next stage" type="button" aria-disabled={active === stages.length - 1}
                onClick={() => select(Math.min(stages.length - 1, active + 1))}><ArrowRight /></button>
              <span className="sr-only" role="status">{`${active+1} of 5. ${stages[active].name}. ${stages[active].question} ${stages[active].description}`}</span>
            </div>
          )}
        </div>
      </ContentContainer>
    </section>
  );
}
