import Link from "@/components/ui/site-link";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { EditorialMotion } from "@/components/layout/editorial-motion";
import { curriculum, type Subject } from "@/data/curriculum";
import { Hero } from "./hero";
import styles from "./programs.module.css";

function Objectives({ subject }: { subject: Subject }) {
  return (
    <div className={styles.objectives} data-rise>
      <p className={styles.kicker}>Learning objectives</p>
      <h2>What students <em>can learn.</em></h2>
      <ul>
        {curriculum[subject].objectives.map(goal => (
          <li key={goal}><ArrowRight aria-hidden="true" />{goal}</li>
        ))}
      </ul>
    </div>
  );
}

function Topics({ subject }: { subject: Subject }) {
  return (
    <div className={styles.topics} data-rise>
      <h2 className={styles.kicker}>Example curriculum and activities</h2>
      {curriculum[subject].topics.map(({ name, concept, activity }, index) => {
        const title = <><span aria-hidden="true">0{index + 1}</span>{name}</>;
        const body = <><p>{concept}</p><p><strong>Try it</strong> {activity}</p></>;
        return subject === "ai" ? (
          <details key={name} open={!index}>
            <summary>{title}<Plus aria-hidden="true" /></summary>
            {body}
          </details>
        ) : (
          <article key={name}><h3>{title}</h3>{body}</article>
        );
      })}
    </div>
  );
}

function Projects({ subject }: { subject: Subject }) {
  return (
    <section className={styles.projects} aria-labelledby="projects-heading">
      <div className="horizon-width" data-sequence>
        <h2 id="projects-heading">Example <em>projects.</em></h2>
        {curriculum[subject].projects.map(({ name, text }) => (
          <article key={name}><h3>{name}</h3><p>{text}</p></article>
        ))}
        <div className={styles.skills}>
          <h3 className={styles.kicker}>Skills students can develop</h3>
          <ul>{curriculum[subject].skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}

export function SubjectPage({ subject }: { subject: Subject }) {
  const next = { ai: "robotics", robotics: "stem", stem: "ai" } as const;
  const destination = next[subject];
  return (
    <EditorialMotion>
      <Hero subject={subject} />
      <div className={styles.guide} data-course={subject} data-theme="light">
        <section id="curriculum" className="horizon-width" aria-label="Curriculum">
          <Objectives subject={subject} />
          <Topics subject={subject} />
        </section>
        <Projects subject={subject} />
      </div>
      <section className={styles.invite} aria-labelledby="program-invite">
        <div className="horizon-width" data-rise>
          <h2 id="program-invite">Bring {subject === "ai" ? "AI" : curriculum[subject].title} to <em>your institution.</em></h2>
          <div>
            <Link href="/contact" className="horizon-button warm">Partner With Intellion Tech <ArrowUpRight aria-hidden="true" /></Link>
            <Link href={"/programs/" + destination} className={styles.next}>
              Next up · {curriculum[destination].title} <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </EditorialMotion>
  );
}
