import type { Metadata } from "next";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "@/components/ui/site-link";
import { EditorialMotion } from "@/components/layout/editorial-motion";
import { HomeFooter } from "@/components/sections/home-story";
import { verifiedProjects } from "@/data/exhibition";
import { Exhibition } from "./exhibition";
import styles from "./innovation.module.css";

export const metadata: Metadata = {
  title: "Innovation Exhibition | Intellion Tech",
  description: "Explore an autonomous robot car, a programmable arm and a traffic light system in 3D. Discover how sensors, code and mechanical parts work together.",
};

function Assembly() {
  return (
    <figure className={styles.assembly} data-depth>
      <svg viewBox="0 0 720 600" fill="none" aria-hidden="true">
        <g stroke="currentColor">
          <circle cx="360" cy="300" r="269" opacity=".3" />
          <circle cx="360" cy="300" r="255" strokeWidth="6" strokeDasharray="1 9" opacity=".5" />
          <path d="M91 300a269 269 0 0 1 135-233M629 300a269 269 0 0 1-135 233" strokeWidth="2" />
          {[1,-1].map(side => <g key={side} transform={`translate(360 300) scale(${side})`}>
            <path d="M0-243V-289M248 0H290M-18-269H18" />
            <path d="M112-148H223L286-211H345M129-128H234L292-186H323" opacity=".55" />
            <circle cx="345" cy="-211" r="5" fill="currentColor" />
            <circle cx="-134" cy="-233" r="7" stroke="none" fill="var(--sunrise)" />
          </g>)}
        </g>
      </svg>
      <picture>
        <source media="(prefers-reduced-motion: no-preference)" srcSet="/images/exhibition/assembly.webp" />
        <Image src="/images/exhibition/car.webp" width={800} height={660} alt="An autonomous robot car with an ultrasonic sensor, controller and four motorised wheels" unoptimized loading="eager" />
      </picture>
      <figcaption>01 / Autonomous Robot Car</figcaption>
    </figure>
  );
}

export default function InnovationPage() {
  return (
    <>
      <EditorialMotion>
        <section className={styles.hero} aria-labelledby="innovation-title">
          <div className="horizon-width">
            <div>
              <p className={styles.stamp} data-stamp>Innovation exhibition</p>
              <h1 id="innovation-title">
                <span><span data-line>Where Ideas</span></span>{" "}
                <span><span data-line>Become</span></span>{" "}
                <span><span data-line>Inventions<span>.</span></span></span>
              </h1>
              <p data-copy>Explore the practical possibilities of robotics, artificial intelligence and creative engineering.</p>
              <div data-copy><Link href="#exhibition" className="horizon-button warm">Explore the Exhibition <ArrowDown aria-hidden="true" /></Link></div>
            </div>
            <Assembly />
          </div>
        </section>
        <Exhibition projects={verifiedProjects} />
        <section className={styles.invite} aria-labelledby="invite-title">
          <div className="horizon-width" data-rise>
            <h2 id="invite-title">Imagine What Your Students <em>Could Build.</em></h2>
            <Link className="horizon-button warm" href="/contact">Bring Robotics to Your School <ArrowUpRight aria-hidden="true" /></Link>
          </div>
        </section>
      </EditorialMotion>
      <HomeFooter />
    </>
  );
}
