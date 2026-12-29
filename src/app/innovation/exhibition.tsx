"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowUpRight, Bot, CarFront, TrafficCone } from "lucide-react";
import { exhibits, type VerifiedProject } from "@/data/exhibition";
import { Viewer } from "./viewer";
import styles from "./innovation.module.css";

const icons = [CarFront, Bot, TrafficCone];

function ProjectGallery({ projects, inspect }: { projects: readonly VerifiedProject[]; inspect: (index: number) => void }) {
  return (
    <section className={styles.gallery} data-theme="light" aria-labelledby="gallery-heading">
      <div className="horizon-width">
        <p className={styles.label}>03 / Project gallery</p>
        <h2 id="gallery-heading">Inside the <em>builds.</em></h2>
        <p>These illustrative educational examples show how the parts fit together. Select a project to examine it in the viewer.</p>
        <div className={styles.shelf} data-sequence>
          {exhibits.map(({ id, title }, index) => (
            <button type="button" key={id} onClick={() => inspect(index)}>
              <Image src={"/images/exhibition/" + id + "-open.webp"} width={800} height={660} sizes="(max-width: 640px) 30vw, (max-width: 1100px) 26vw, 400px" alt="" />
              <span>{title}<ArrowUpRight aria-hidden="true" /></span>
            </button>
          ))}
        </div>
        {projects.length > 0 && (
          <div className={styles.verified}>
            <h3>Intellion Tech projects</h3>
            {projects.map(({ title, description, image, alt }) => (
              <figure key={title}>
                <Image src={image} alt={alt} width={800} height={660} />
                <figcaption><strong>{title}</strong> {description}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function Exhibition({ projects }: { projects: readonly VerifiedProject[] }) {
  const [current, setCurrent] = useState(0);
  const selector = useRef<HTMLDivElement>(null);

  function inspect(index: number) {
    setCurrent(index);
    const group = selector.current!;
    group.querySelectorAll("button")[index].focus({ preventScroll: true });
    group.scrollIntoView({ block: "start" });
  }

  return (
    <>
      <section id="exhibition" className={styles.exhibit} aria-labelledby="exhibit-title" data-theme="light">
        <div className="horizon-width">
          <div className={styles.heading}>
            <div>
              <p className={styles.label}>01 / Interactive exhibition</p>
              <h2 id="exhibit-title">How does <em>it work?</em></h2>
            </div>
            <p>Three illustrative educational projects. Select a numbered point to see what each component does.</p>
          </div>
          <div className={styles.switcher} ref={selector} role="group" aria-label="Choose a project">
            {exhibits.map(({id,short}, index) => {
              const Icon = icons[index];
              return <button type="button" key={id} aria-pressed={index === current} onClick={() => setCurrent(index)}>
                <Icon aria-hidden="true" /><span>0{index+1}</span>{short}
              </button>;
            })}
          </div>
          <Viewer project={exhibits[current]} />
        </div>
      </section>
      <section className={styles.lessons} aria-labelledby="lessons-title">
        <div className="horizon-width">
          <div data-rise>
            <p className={styles.label}>02 / What students learn</p>
            <h2 id="lessons-title">Put theory <em>to the test.</em></h2>
          </div>
          <div>
            {exhibits.map(({id,short,lesson,challenge},i) => (
              <article key={id} data-rise>
                <p>0{i+1} / {short}</p>
                <h3>{lesson}</h3>
                <p>{challenge}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <ProjectGallery projects={projects} inspect={inspect} />
    </>
  );
}
