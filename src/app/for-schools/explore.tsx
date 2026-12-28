"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import {
  ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, ClipboardCheck,
  FileSignature, Laptop, MessagesSquare, UserRoundCheck,
} from "lucide-react";
import { benefits, schoolSteps } from "@/data/school-partnership";
import styles from "./schools.module.css";

const icons = [MessagesSquare, Laptop, FileSignature, CalendarDays, UserRoundCheck, ClipboardCheck];

export function Benefits() {
  const [index, setIndex] = useState(0);
  const current = benefits[index];

  return (
    <section data-theme="light" className={styles.benefits} aria-labelledby="benefits-title">
      <div className="horizon-width" data-rise>
        <div>
          <p className={styles.label}>01 / Why partner with us</p>
          <h2 id="benefits-title">A practical fit for <em>your school.</em></h2>
          <div className={styles.pitch} aria-live="polite" aria-atomic="true">
            <div key={current.title}>
              <h3>{current.headline}</h3>
              <p>{current.text}</p>
            </div>
          </div>
        </div>
        <div className={styles.choices} role="group" aria-label="Explore partnership benefits">
          {benefits.map(({ title }, i) => (
            <button key={title} type="button" aria-pressed={i === index} onClick={() => setIndex(i)}>
              <span aria-hidden="true">0{i + 1}</span>
              {title}
              <ArrowUpRight aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Timeline() {
  const [step, setStep] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const last = schoolSteps.length - 1;
  const current = schoolSteps[step];
  const Icon = icons[step];

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const targets: Record<string, number> = {
      ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: last,
    };
    if (!(event.key in targets)) return;
    event.preventDefault();
    const next = Math.max(0, Math.min(last, targets[event.key]));
    setStep(next);
    buttons.current[next]?.focus();
  }

  return (
    <section className={styles.timeline} data-theme="light" aria-labelledby="timeline-title">
      <div className="horizon-width" data-rise>
        <p className={styles.label}>03 / How it works</p>
        <h2 id="timeline-title">From first call to <em>first class.</em></h2>
        <ol className={styles.steps}>
          {schoolSteps.map(({ title, text }, index) => (
            <li key={title} data-reached={index <= step}>
              <button type="button" ref={node => { buttons.current[index] = node; }}
                aria-current={step === index ? "step" : undefined}
                onKeyDown={event => navigate(event, index)} onClick={() => setStep(index)}>
                <span>0{index + 1}</span>{title}
              </button>
              <p className={styles.inlineStep} hidden={step !== index}>{text}</p>
            </li>
          ))}
        </ol>
        <div className={styles.detail}>
          <div className={styles.explanation} aria-live="polite" aria-atomic="true">
            <Icon aria-hidden="true" />
            <div key={current.title}>
              <h3>{current.title}</h3>
              <p>{current.text}</p>
            </div>
          </div>
          <div className={styles.controls}>
            <button type="button" aria-label="Previous step" disabled={step === 0} onClick={() => setStep(step - 1)}><ArrowLeft /></button>
            <button type="button" aria-label="Next step" disabled={step === last} onClick={() => setStep(step + 1)}><ArrowRight /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
