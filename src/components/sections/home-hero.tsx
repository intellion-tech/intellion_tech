import Link from "@/components/ui/site-link";
import { ArrowDown, ArrowUpRight, ChevronsRight } from "lucide-react";
import { HeroIntroScript, RobotExperience } from "@/components/three/robot-experience";

// Run before the first paint. Without JavaScript the server markup stays visible.
// The skip path also works before React hydrates or if a scene chunk stalls.
const prepareIntro = `
(() => {
  const hero = document.currentScript.parentElement;
  if (location.hash || scrollY || !matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
  try {
    const key = "intellion:hero-intro";
    if (sessionStorage.getItem(key) === "horizon-10") return;
    sessionStorage.setItem(key, "horizon-10");
  } catch { return; }

  const controller = new AbortController();
  const options = { signal: controller.signal };
  const finish = () => hero.dispatchEvent(new Event("intro:end"));
  let deadline = setTimeout(finish, 6700);
  if (!matchMedia("(min-width: 768px)").matches) {
    hero.addEventListener("load", event => {
      if (!event.target.closest?.(".robot-experience__fallback")) return;
      hero.dataset.intro = "mobile";
      clearTimeout(deadline);
      deadline = setTimeout(finish, 1350);
    }, { ...options, capture: true });
    hero.addEventListener("error", event => {
      if (event.target.closest?.(".robot-experience__fallback")) finish();
    }, { ...options, capture: true });
    window.addEventListener("resize", finish, options);
  }
  const loading = setTimeout(() => {
    if (hero.dataset.intro === "pending") finish();
  }, 2500);
  hero.addEventListener("intro:end", () => {
    clearTimeout(loading);
    clearTimeout(deadline);
    controller.abort();
    delete hero.dataset.intro;
    delete hero.dataset.introStart;
  }, options);
  hero.addEventListener("click", event => {
    if (event.target.closest(".home-hero__skip")) finish();
  }, options);
  window.addEventListener("keydown", finish, options);
  window.addEventListener("scroll", () => { if (scrollY > 0) finish(); }, options);
  window.addEventListener("pagehide", finish, options);
  hero.dataset.introStart = performance.now();
  hero.dataset.intro = "pending";
})();
`;

export function HomeHero() {
  return (
    <section className="home-hero" aria-labelledby="home-hero-title" suppressHydrationWarning>
      <HeroIntroScript source={prepareIntro} />
      <button type="button" className="home-hero__skip">
        Skip Intro <ChevronsRight aria-hidden="true" size={16} />
      </button>
      <div className="hero-light" aria-hidden="true" />
      <div className="hero-floor" aria-hidden="true" />
      <div className="home-hero__inner">
        <h1 id="home-hero-title" className="home-hero__title">
          <span className="hero-label">
            <span>The Future Is Built</span>
            <svg viewBox="0 0 50 50" fill="none" aria-hidden="true">
              <path d="M5 31 27 36M13 10 33 25M36 4 41 17" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            </svg>
          </span>{" "}
          <span className="hero-outline">in <span>Class</span>rooms<b>.</b></span>
        </h1>
        <RobotExperience />
        <div className="hero-note" aria-hidden="true">
          <svg viewBox="0 0 247 146" fill="none">
            <path d="M2 139C51 140 110 96 87 75C65 57 46 103 87 108C128 113 145 75 174 50" stroke="currentColor" strokeWidth="2" strokeDasharray="5 7" strokeLinecap="round"/>
            <g strokeLinejoin="round" strokeWidth="2.1">
              <path d="M148 32 237 6 197 83 185 47Z" fill="var(--cloud)" stroke="var(--cloud)"/>
              <path d="M168 70 171 41 236 7 185 48Z" fill="var(--sky)" stroke="var(--sky)"/>
              <path d="m168 70 21-11-4-11Z" fill="var(--royal)" stroke="var(--royal)"/>
            </g>
          </svg>
          <p>Engineering the<br />next generation</p>
        </div>
        <div className="home-hero__details">
          <p className="home-hero__description">
            We bring hands-on AI and robotics training to educational institutions in Pakistan, using their existing learning spaces.
          </p>
          <div className="home-hero__actions">
            <Link href="/contact" className="horizon-button">Partner With Us <ArrowUpRight /></Link>
            <Link href="/programs" className="horizon-button outline-action">Explore Programs <ArrowUpRight /></Link>
          </div>
        </div>
        <Link href="#future-classroom" className="home-hero__scroll">
          <span><ArrowDown aria-hidden="true" /></span> Scroll to explore
        </Link>
      </div>
    </section>
  );
}
