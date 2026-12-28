import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/ui/site-link";
import { ArrowDown, ArrowUpRight, Plus } from "lucide-react";
import { EditorialMotion } from "@/components/layout/editorial-motion";
import { HomeFooter } from "@/components/sections/home-story";
import { PartnershipDiagram } from "@/components/sections/institutional-partnership";
import { development, intellionProvides, schoolProvides, schoolQuestions } from "@/data/school-partnership";
import { Campus } from "./campus";
import { Benefits, Timeline } from "./explore";
import styles from "./schools.module.css";

export const metadata: Metadata = {
  title: "School Partnerships | Intellion Tech",
  description: "Bring practical AI and robotics training into your school’s existing computer laboratories. Explore the partnership model and request a school demonstration.",
};

const demonstration = "/contact?request=school-demonstration";

function SchoolHero() {
  return (
    <section className={styles.hero} aria-labelledby="school-title">
      <div className="horizon-width">
        <div>
          <p className={styles.stamp} data-stamp>School partnerships</p>
          <h1 id="school-title">
            <span><span data-line>Bring the Future</span></span>{" "}
            <span><span data-line>of Technology</span></span>{" "}
            <span><span data-line>Into Your School.</span></span>
          </h1>
          <p data-copy>Introduce practical AI and robotics education through your existing computer laboratories, supported by Intellion Tech’s trainers, curriculum and robotics equipment.</p>
          <div className={styles.actions} data-copy>
            <Link href={demonstration} className="horizon-button warm">Request a School Demonstration <ArrowUpRight aria-hidden="true" /></Link>
            <Link href="#partnership-model">Explore Partnership Model <ArrowDown aria-hidden="true" /></Link>
          </div>
        </div>
        <Campus />
      </div>
    </section>
  );
}

function StudentDevelopment() {
  return (
    <section className={styles.development} data-theme="light" aria-labelledby="development-title">
      <div className="horizon-width">
        <div data-rise>
          <p className={styles.label}>04 / Student development</p>
          <h2 id="development-title">One rover. <em>Six skills.</em></h2>
          <p>Consider a classroom challenge where students build a rover that can navigate a maze. Each test gives the team a chance to practise a different skill.</p>
          <figure data-photo>
            <Image src="/images/robotics-classroom-illustration.jpg" fill sizes="(max-width: 920px) 90vw, 42vw"
              alt="Students working together on a robotics project" />
            <figcaption>Illustrative classroom · <a href="https://www.pexels.com/photo/children-creating-machines-7869134/">Vanessa Loring / Pexels</a></figcaption>
          </figure>
        </div>
        <dl data-sequence>
          {development.map(([skill, example]) => (
            <div key={skill}><dt>{skill}</dt><dd>{example}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Questions() {
  return (
    <section id="questions" className={styles.questions} data-theme="light" aria-labelledby="questions-title">
      <div className="horizon-width">
        <div data-rise>
          <p className={styles.label}>05 / School FAQs</p>
          <h2 id="questions-title">Frequently asked <em>questions.</em></h2>
        </div>
        <div>
          {schoolQuestions.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}<Plus aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function SchoolPartnershipPage() {
  return (
    <>
      <EditorialMotion>
        <SchoolHero />
        <Benefits />
        <section className={styles.model} id="partnership-model" aria-labelledby="model-title">
          <div className="horizon-width">
            <div data-rise>
              <p className={styles.label}>02 / Partnership responsibilities</p>
              <h2 id="model-title">Who provides <em>what?</em></h2>
            </div>
            <PartnershipDiagram partner="School provides" provider="Intellion Tech provides"
              partnerItems={schoolProvides} trainingItems={intellionProvides} />
          </div>
        </section>
        <Timeline />
        <StudentDevelopment />
        <Questions />
        <section className={styles.invite} aria-labelledby="invite-title">
          <div className="horizon-width" data-rise>
            <h2 id="invite-title">Let’s Create More Opportunities <em>for Your Students.</em></h2>
            <div>
              <p>Tell us about your students, your computer lab and the timetable you have in mind.</p>
              <Link href="/contact" className="horizon-button warm">Schedule a Consultation <ArrowUpRight aria-hidden="true" /></Link>
            </div>
          </div>
        </section>
      </EditorialMotion>
      <HomeFooter />
    </>
  );
}
