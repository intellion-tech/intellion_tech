import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { EditorialMotion } from "@/components/layout/editorial-motion";
import { SearchStructuredData } from "@/components/layout/search-structured-data";
import Link from "@/components/ui/site-link";
import { additionalTrainingTopics } from "@/data/curriculum";
import { pageMetadata } from "@/lib/seo";
import programStyles from "../programs.module.css";
import styles from "./other-trainings.module.css";

const path = "/programs/other-trainings";

export const metadata = pageMetadata(path);

function LogicExample() {
  return (
    <figure className={programStyles.lab}>
      <div className={styles.logic} aria-hidden="true">
        <div className={styles.inputs}>
          <span>A <b>1</b></span>
          <span>B <b>0</b></span>
        </div>
        <strong className={styles.gate}>AND</strong>
        <span className={styles.output}>Out <b>0</b></span>
      </div>
      <figcaption className={styles.caption}>
        When input A is on (1) and B is off (0), the AND gate’s output stays off (0).
      </figcaption>
    </figure>
  );
}

function VisionExample() {
  return (
    <figure className={programStyles.lab}>
      <div className={styles.frame} aria-hidden="true">
        <Image src="/images/exhibition/car.webp" width={800} height={660}
          alt="" sizes="(max-width: 912px) 75vw, 470px" />
        <span className={styles.detection}><span>Robot car</span></span>
      </div>
      <figcaption className={styles.caption}>
        An example detection box shows where the robot car appears in one frame.
      </figcaption>
    </figure>
  );
}

export default function OtherTrainingsPage() {
  return (
    <EditorialMotion>
      <SearchStructuredData path={path} />
      <header className={styles.header}>
        <div className="horizon-width">
          <Link className={programStyles.back} href="/programs">
            <ArrowLeft aria-hidden="true" /> All programs
          </Link>
          <h1 data-line>Other <em>Trainings</em></h1>
          <p data-copy>See how logic circuits make decisions and how computers find patterns in images and video. Both topics use illustrative classroom examples.</p>
        </div>
      </header>
      <section className={programStyles.core} aria-label="Additional training topics" data-theme="light">
        <div className="horizon-width">
          {additionalTrainingTopics.map(({ id, name, text, activity, illustrative }) => (
            <article id={id} key={id} aria-labelledby={id + "-title"} data-rise>
              <div className={styles.topicCopy}>
                {illustrative && <p className="chapter">Illustrative topic</p>}
                <h2 id={id + "-title"}>{name}</h2>
                <p>{text}</p>
                <p><strong>Try it.</strong> {activity}</p>
              </div>
              {id === "fpga" ? <LogicExample /> : <VisionExample />}
            </article>
          ))}
        </div>
      </section>
    </EditorialMotion>
  );
}
