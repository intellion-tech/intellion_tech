import { pageMetadata } from "@/lib/seo";
import { SearchStructuredData } from "@/components/layout/search-structured-data";
import { LearningJourney } from "@/components/sections/learning-journey";
import { TrainingPrograms } from "@/components/sections/training-programs";
import { EditorialMotion } from "@/components/layout/editorial-motion";
import { levels } from "@/data/curriculum";
import { Hero } from "./hero";
import styles from "./programs.module.css";

export const metadata = pageMetadata("/programs");

export default function ProgramsPage() {
  return (
    <EditorialMotion>
      <SearchStructuredData path="/programs" />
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
