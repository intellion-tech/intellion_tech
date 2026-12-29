"use client";

import { useState } from "react";
import { ArrowRight, Plus } from "lucide-react";
import styles from "./about.module.css";

function Blueprint({ vision }: { vision: boolean }) {
  return (
    <svg viewBox="0 0 200 160" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
      {vision ? (
        <g transform="translate(100 80)">
          <circle r="51" strokeDasharray="2 6" />
          <circle r="39" fill="var(--ocean)" />
          <path d="M-39 0H39M-33 -20H33M-33 20H33" />
          <ellipse rx="19" ry="39" />
          <g className={styles.orbit}>
            <ellipse rx="92" ry="23" transform="rotate(-27)" />
            <circle cx="75" cy="-21" r="7" fill="var(--sunrise)" stroke="none" />
            <path d="M-68 -44v-20m-10 10h20M61 56v14m-7 -7h14" />
          </g>
        </g>
      ) : (
        <>
          <circle cx="86" cy="88" r="61" strokeDasharray="2 6" />
          <circle cx="86" cy="88" r="48" />
          <circle cx="86" cy="88" r="30" />
          <circle cx="86" cy="88" r="13" fill="var(--sunrise)" stroke="none" />
          <path d="M13 87h23M86 137v19M86 13v25M136 88h24" />
          <g className={styles.dart} strokeLinejoin="round" strokeLinecap="round">
            <path d="M86 88 156 26" strokeWidth="5" />
            <path d="m135 44 3-19 26-20-2 16 19 1-26 21Z" fill="var(--royal)" />
          </g>
        </>
      )}
    </svg>
  );
}

const principles = [
  {
    heading: "Our Mission",
    description: "To make practical AI and robotics education accessible to students across schools, colleges, universities and academies through hands-on learning and experimentation.",
    example: "A student can change a line of code, run the robot again and see the effect of that decision immediately.",
  },
  {
    heading: "Our Vision",
    description: "To develop a generation of confident innovators equipped to understand, create and shape the technologies of tomorrow.",
    example: "We want students to be able to identify a problem in their community and design a working solution of their own.",
  },
];

export function Principles() {
  return (
    <section className={styles.split} aria-label="Mission and vision">
      {principles.map(({ heading, description, example }, i) => (
        <article key={heading}>
          <div data-rise>
            <Blueprint vision={i === 1} />
            <p className={styles.index}>02 / {i === 0 ? "Purpose" : "Ambition"}</p>
            <h2>{heading}.</h2>
            <p>{description}</p>
            <details>
              <summary aria-label={`In practice — ${heading}`}>In practice <Plus aria-hidden="true" /></summary>
              <p>{example}</p>
            </details>
          </div>
        </article>
      ))}
    </section>
  );
}

const values = [
  ["Innovation", "Students design new uses for familiar tools. A distance sensor, for example, can guide a rover or signal when a container is full."],
  ["Practical learning", "Students connect components, write code and test their ideas with real equipment."],
  ["Curiosity", "We encourage students to ask what might happen if they change one part of a design, then find out for themselves."],
  ["Collaboration", "Teammates share the work of designing, building and testing. Each student gets to explain a decision and hear another perspective."],
  ["Continuous improvement", "Students use each test to choose one improvement, try it and compare the new result with the last one."],
];

function ValueMark({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      {[
        <path key="spark" d="M23 4Q24 22 43 23Q24 25 23 44Q21 25 3 23Q21 22 23 4ZM38 5v9M33 10h10" />,
        <path key="build" d="M5 15 24 5 43 15 24 25Z M5 15v18l19 10 19-10V15M24 25v18M14 10l20 10v7"/>,
        <g key="search"><circle cx="20" cy="20" r="15"/><path d="m31 31 12 12M14 19q2-5 6-6"/></g>,
        <g key="team"><circle cx="16" cy="24" r="13"/><circle cx="32" cy="24" r="13"/><path d="M24 6v6M24 36v6"/></g>,
        <path key="improve" d="M7 22a17 17 0 0 1 32-6M39 6v10H29M41 26A17 17 0 0 1 9 32m0 10V32h10M18 24h12m-6-6v12"/>,
      ][index]}
    </svg>
  );
}

export function Values() {
  const [selected, setSelected] = useState(0);
  return (
    <section className={styles.values} data-theme="light" aria-labelledby="values-title">
      <div className="horizon-width">
        <div data-rise>
          <p className="chapter">03 / Our core values</p>
          <h2 id="values-title">What Guides <br /><em>Our Work.</em></h2>
        </div>
        <div className={styles.valueList} data-rise>
          {values.map(([title, detail], i) => (
            <div key={title}>
              <h3>
                <button type="button" onClick={() => setSelected(selected === i ? -1 : i)}
                  aria-expanded={selected === i} aria-controls={`value-${i}`}>
                  <ValueMark index={i} />{title}<Plus aria-hidden="true" />
                </button>
              </h3>
              <p id={`value-${i}`} hidden={selected !== i}>{detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const cycle = [
  ["Knowledge", "How does a robot sense a wall?", "Students learn how a distance sensor measures the space ahead of a rover. They predict when the motors should stop."],
  ["Experimentation", "How close is too close?", "Teams change the stopping distance in the code and compare test runs. They look for a pattern when the rover stops too early or hits the wall."],
  ["Creation", "Can the rover find a way around?", "Students combine their sensor readings with steering commands, build an obstacle course and show how their rover navigates it."],
];

export function Philosophy() {
  const [step, setStep] = useState(0);
  return (
    <section className={styles.philosophy} aria-labelledby="philosophy-title">
      <div className="horizon-width">
        <div data-rise>
          <p className="chapter">04 / Educational philosophy</p>
          <h2 id="philosophy-title">Students Learn Better <em>When They Build.</em></h2>
          <p>Building something together gives students a reason to question their assumptions. They compare evidence, explain their thinking and work as a team to solve practical problems.</p>
        </div>
        <div className={styles.experiment} data-rise>
          <div className={styles.steps} role="group" aria-label="Explore the stages of a rover project">
            {cycle.map(([title], i) => (
              <button key={title} type="button" aria-pressed={step === i} onClick={() => setStep(i)}>
                <svg viewBox="0 0 72 72" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {i === 0 && <path d="M36 55Q23 47 10 51V19Q24 15 36 24Q49 15 62 19V51Q49 47 36 55V24M17 28l11 2M17 36l11 2M44 31l11-3M44 39l11-3" />}
                  {i === 1 && <path d="M21 13H51M28 13v16L13 53Q10 60 18 60H54Q62 60 59 53L44 29V13M22 41h28M35 50h1M41 35h1M31 44h1" />}
                  {i === 2 && <g><path d="M12 45V35H60V45ZM26 35V20H46V35M33 20v-8h6M32 27h1M39 27h1"/><circle cx="23" cy="52" r="7"/><circle cx="49" cy="52" r="7"/></g>}
                </svg>
                {title}
              </button>
            ))}
          </div>
          <div aria-live="polite" aria-atomic="true">
            <div key={step} className={styles.lesson}>
              <h3>{cycle[step][1]}</h3>
              <p>{cycle[step][2]}</p>
              <button type="button" onClick={() => setStep((step + 1) % cycle.length)}>
                {step === 2 ? "Start again" : "Next step"} <ArrowRight size={17} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
