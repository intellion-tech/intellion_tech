import Link from "@/components/ui/site-link";
import { ArrowUpRight, CircuitBoard, CodeXml, Cpu, ScanLine } from "lucide-react";
import { curriculum, otherTrainings } from "@/data/curriculum";
import { Classifier, Rover } from "@/app/programs/experiments";
import styles from "@/app/programs/programs.module.css";

const trainingIcons = {
  programming: CodeXml,
  electronics: CircuitBoard,
  fpga: Cpu,
  vision: ScanLine,
};

export function TrainingPrograms() {
  return (
    <>
      <section id="training-programs" className={styles.core} data-theme="light" aria-label="Core training programs">
        <div className="horizon-width">
          {(["ai", "robotics"] as const).map(id => (
            <article data-rise key={id}>
              <div>
                <p className="chapter">{curriculum[id].label}</p>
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
      <section id="other-trainings" className={styles.support} aria-labelledby="other-trainings-title">
        <div className="horizon-width" data-rise>
          <div>
            <h2 id="other-trainings-title">Other <em>Trainings</em></h2>
            <Link className="horizon-button warm" href="/programs/electronics">
              Explore Coding and Electronics <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link className={styles.next} href="/programs/other-trainings">
              Explore FPGA and Computer Vision <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
          <ul className={styles.supportTopics} role="list">
            {otherTrainings.map(({ id, name, text, illustrative }) => {
              const Icon = trainingIcons[id];
              return (
                <li key={id}>
                  <Icon aria-hidden="true" />
                  <h3>{name}</h3>
                  {illustrative && <p className={styles.topicStatus}>Illustrative topic</p>}
                  <p>{text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
