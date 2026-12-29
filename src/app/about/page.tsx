import { pageMetadata } from "@/lib/seo";
import { SearchStructuredData } from "@/components/layout/search-structured-data";
import Link from "@/components/ui/site-link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { HomeFooter } from "@/components/sections/home-story";
import { AboutIntellion } from "@/components/sections/about-intellion";
import { Leadership } from "@/components/sections/leadership";
import { ProcessorIllustration } from "./processor";
import { EditorialMotion } from "@/components/layout/editorial-motion";
import { Philosophy, Principles, Values } from "./learning";
import styles from "./about.module.css";

export const metadata = pageMetadata("/about");

export default function AboutPage() {
  return (
    <>
      <SearchStructuredData path="/about" />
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
              <p data-copy>We partner with schools and other educational institutions in Pakistan. Our trainers help students learn AI and robotics through hands-on projects in their existing classrooms and labs.</p>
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
