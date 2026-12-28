import type { Metadata } from "next";
import Link from "@/components/ui/site-link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { HomeFooter } from "@/components/sections/home-story";
import { AboutIntellion } from "@/components/sections/about-intellion";
import { Leadership } from "@/components/sections/leadership";
import { ProcessorIllustration } from "./processor";
import { EditorialMotion } from "@/components/layout/editorial-motion";
import { Philosophy, Principles, Values } from "./learning";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About Us | Intellion Tech",
  description: "Meet the people behind Intellion Tech and explore how our trainers help students build, test and improve AI and robotics projects at their institutions.",
};

export default function AboutPage() {
  return (
    <>
      <EditorialMotion>
        <section className={styles.hero} aria-labelledby="about-title">
          <div className="horizon-width">
            <div className={styles.intro}>
              <p data-stamp className={styles.stamp}>About Intellion Tech</p>
              <h1 id="about-title">
                <span><span data-line>We Are Building</span></span>{" "}
                <span><span data-line>Tomorrow’s</span></span>{" "}
                <span><span data-line>Innovators<b>.</b></span></span>
              </h1>
              <p data-copy>Intellion Tech is an educational technology company that partners with schools to bring artificial intelligence and robotics education directly into students’ everyday learning environments.</p>
              <Link data-copy href="#our-story" className={styles.down}><ArrowDown aria-hidden="true" /> Our story</Link>
            </div>
            <ProcessorIllustration />
          </div>
        </section>
        <AboutIntellion />
        <Principles />
        <Values />
        <Philosophy />
        <Leadership />
        <section className={styles.invite} aria-labelledby="about-cta-title">
          <div className="horizon-width" data-rise>
            <h2 id="about-cta-title">Let’s Shape the Future of <em>Education Together.</em></h2>
            <Link href="/contact" className="horizon-button warm">
              Partner With Intellion Tech <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </section>
      </EditorialMotion>
      <HomeFooter />
    </>
  );
}
