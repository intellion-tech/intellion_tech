import Image from "next/image";
import classroomImage from "../../../public/images/robotics-classroom-illustration.jpg";
import styles from "@/app/about/about.module.css";

export function AboutIntellion() {
  return (
    <section id="our-story" className={styles.story} data-theme="light" aria-labelledby="story-title">
      <div className="horizon-width">
        <figure data-rise>
          <div data-photo className={styles.photo}>
            <Image src={classroomImage} alt="Three students working together on a robotics project"
              fill placeholder="blur" sizes="(max-width: 800px) 88vw, 42vw" />
          </div>
          <figcaption>
            Illustrative classroom photo by <a href="https://www.pexels.com/photo/children-creating-machines-7869134/">Vanessa Loring / Pexels</a>
          </figcaption>
        </figure>
        <div data-rise>
          <p className="chapter">01 / Our story</p>
          <h2 id="story-title">Why We Started <em>Intellion Tech.</em></h2>
          <p>Reading about a sensor is one thing. Wiring it to a robot and figuring out why the robot missed a turn gives students a different kind of understanding.</p>
          <p>We started Intellion Tech to give students more chances to learn that way. Through partnerships with schools, colleges, universities and academies, we bring dedicated trainers, a structured curriculum and robotics equipment into existing learning spaces.</p>
        </div>
      </div>
    </section>
  );
}
