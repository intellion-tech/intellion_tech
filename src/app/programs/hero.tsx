import { ArrowDown, ArrowLeft } from "lucide-react";
import { Fragment } from "react";
import Link from "@/components/ui/site-link";
import { curriculum, type Subject } from "@/data/curriculum";
import { Studio } from "./studio";
import styles from "./programs.module.css";

export function Hero({ subject }: { subject?: Subject }) {
  const course = subject && curriculum[subject];
  const lines = course?.lines ?? ["Learn.", "Experiment.", "Build.", "Innovate."];
  return (
    <section className={styles.hero} data-course={subject} aria-labelledby="program-title">
      <div className="horizon-width">
        <div className={styles.intro}>
          {course && <Link href="/programs" className={styles.back}><ArrowLeft aria-hidden="true" /> All programs</Link>}
          <p data-stamp className={styles.stamp}>{course?.label ?? "Training programs"}</p>
          <h1 id="program-title">
            {lines.map((line, index) => (
              <Fragment key={line}>
                {index > 0 && " "}<span><span data-line>{line}</span></span>
              </Fragment>
            ))}
          </h1>
          <p data-copy>{course?.intro ?? "Practical AI and robotics programs for educational institutions in Pakistan, with coding and electronics activities that help students build and test their ideas."}</p>
          <div data-copy className={styles.actions}>
            <Link className="horizon-button warm" href={course ? "#curriculum" : "#training-programs"}>
              {course ? "Explore curriculum" : "Explore programs"} <ArrowDown aria-hidden="true" />
            </Link>
            {!course && <Link href="#learning-journey">Learning journey</Link>}
          </div>
        </div>
        <Studio subject={subject} />
      </div>
    </section>
  );
}
