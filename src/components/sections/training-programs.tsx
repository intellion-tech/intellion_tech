import Link from "@/components/ui/site-link";
import { ArrowUpRight, CircuitBoard, CodeXml } from "lucide-react";
import { curriculum, supportingAreas } from "@/data/curriculum";
import { Classifier, Rover } from "@/app/programs/experiments";
import styles from "@/app/programs/programs.module.css";

export function TrainingPrograms() {
  return (
    <>
      <section id="training-programs" className={styles.core} data-theme="light" aria-label="Core training programs">
        <div className="horizon-width">
          {(["ai", "robotics"] as const).map(id => (
            <article data-rise key={id}>
              <div>
                <p className={styles.kicker}>{curriculum[id].label}</p>
                <h2>{curriculum[id].title}<em>.</em></h2>
                <p>{curriculum[id].summary}</p>
                <Link className="horizon-button" href={"/programs/" + id}>
                  Explore {id === "ai" ? "AI" : "Robotics"} <ArrowUpRight aria-hidden="true" />
                </Link>
              </div>
              {id === "ai" ? <Classifier /> : <Rover />}
            </article>
          ))}
        </div>
      </section>
      <section className={styles.support} aria-labelledby="support-title">
        <div className="horizon-width" data-rise>
          <div>
            <p className={styles.kicker}>03 / Supporting learning areas</p>
            <h2 id="support-title">What makes <em>it work?</em></h2>
            <Link className="horizon-button warm" href="/programs/stem">
              Explore Coding and STEM <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
          <div>
            {supportingAreas.map(({ name, text }, index) => (
              <article key={name}>
                {index ? <CircuitBoard aria-hidden="true" /> : <CodeXml aria-hidden="true" />}
                <h3>{name}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
