import type { Metadata } from "next";
import { LearningJourney } from "@/components/sections/learning-journey";
import { TrainingPrograms } from "@/components/sections/training-programs";
import { EditorialMotion } from "@/components/layout/editorial-motion";
import { levels } from "@/data/curriculum";
import { Hero } from "./hero";
import styles from "./programs.module.css";

export const metadata: Metadata = {
  title: "Programs | Intellion Tech",
  description: "Explore practical AI and robotics programs for educational institutions, with supporting activities in programming, electronics and STEM.",
};

export default function ProgramsPage() {
  return (
    <EditorialMotion>
      <Hero />
      <TrainingPrograms />
      <LearningJourney />
      <section className={styles.levels} data-theme="light" aria-labelledby="levels-title">
        <div className="horizon-width">
          <div data-rise>
            <p className={styles.kicker}>05 / Suggested learning levels</p>
            <h2 id="levels-title">One idea.<br /><em>Three levels.</em></h2>
            <p>Follow a classroom sorting project from a first observation to a working machine. These examples can be adapted to students’ experience.</p>
          </div>
          <ol>
            {levels.map(({ name, focus, example }, i) => (
              <li key={name} data-rise>
                <span aria-hidden="true">0{i + 1}</span>
                <div><h3>{name}</h3><p><strong>{focus}.</strong> {example}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </EditorialMotion>
  );
}
