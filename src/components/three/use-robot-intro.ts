"use client";

import { gsap } from "@/lib/gsap";
import { useLayoutEffect, useRef, useState, type RefObject } from "react";

const restingPose = {
  chamber: 1,
  reveal: 1,
  assembly: 1,
  power: 1,
  smile: 1,
  gesture: 0,
  wave: 0,
  framing: 1,
  interactive: true,
};

export type RobotPose = RefObject<typeof restingPose & {
  guide: number;
  lookX: number;
  lookY: number;
}>;

function wave(timeline: gsap.core.Timeline, state: RobotPose["current"], at: number) {
  timeline
    .to(state, { gesture: 1, duration: .32, ease: "sine.inOut" }, at)
    .to(state, { wave: .3, duration: .16, ease: "sine.inOut" }, at + .25)
    .to(state, { wave: -.21, duration: .18, ease: "sine.inOut" }, at + .41)
    .to(state, { wave: 0, duration: .2 }, at + .59)
    .to(state, { gesture: 0, duration: .48, ease: "power2.inOut" }, at + .71);
}

export function finishIntro(container: HTMLElement | null) {
  container?.closest(".home-hero[data-intro]")?.dispatchEvent(new Event("intro:end"));
}

// ScrollTrigger writes to the same pose as the entrance, but owns only 'guide'.
// The origin and landing slot stay in normal flow. Only their child moves.
function useRobotGuide(container: RefObject<HTMLDivElement | null>, pose: RobotPose, paused: boolean) {
  useLayoutEffect(() => {
    const story = container.current?.closest<HTMLElement>(".opening-story");
    const origin = story?.querySelector<HTMLElement>(".home-hero__visual");
    const dock = story?.querySelector<HTMLElement>(".guide-dock");
    if (!story || !origin || !dock || paused) return;
    const media = gsap.matchMedia();
    media.add("(min-width: 60.0625rem) and (prefers-reduced-motion: no-preference)", () => {
      story.dataset.guided = "true";
      const center = (el: HTMLElement, axis: "x" | "y") => {
        const rect = el.getBoundingClientRect();
        return axis === "x" ? rect.left + rect.width/2 : rect.top + rect.height/2;
      };
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: story, start: "top top", endTrigger: dock, end: "center center",
          scrub: true, invalidateOnRefresh: true,
        },
        defaults: { ease: "none" },
      });
      tl.to(".home-hero__title", { yPercent: -45, opacity: 0, duration: .32 }, 0)
        .to(".home-hero__details, .hero-note, .home-hero__scroll, .robot-experience__motion", { autoAlpha: 0, y: -60, duration: .23 }, 0)
        .to(".hero-light, .hero-floor", { opacity: 0, duration: .74 }, 0)
        .fromTo(".home-about", { backgroundColor: "#071528" },
          { backgroundColor: "#0b2c59", duration: .65 }, .25)
        .to(".guide-flight", {
          x: () => center(dock,"x") - center(origin,"x"),
          duration: .53, ease: "power2.inOut",
        }, .12)
        .to(".guide-flight", {
          y: () => center(dock,"y") - center(origin,"y"),
          scale: () => Math.min(dock.clientWidth/origin.clientWidth, dock.clientHeight/origin.clientHeight),
          duration: 1,
        }, 0)
        .to(pose.current, { guide: 1, duration: .77, ease: "sine.inOut" }, .08)
        .from(".about-brief > *", { opacity: 0, y: 32, stagger: .05, duration: .31 }, .26);
      return () => { delete story.dataset.guided; pose.current.guide = 0; };
    }, story);
    return () => media.revert();
  }, [container, pose, paused]);
}

export function useRobotIntro(container: RefObject<HTMLDivElement | null>, ready: boolean, paused: boolean) {
  const pose = useRef({ ...restingPose, guide: 0, lookX: 0, lookY: 0 });

  // Track the whole hero so the robot can look towards either CTA. Keep
  // pointer samples out of React and interpolate them in the render loop.
  useLayoutEffect(() => {
    const hero = container.current?.closest<HTMLElement>(".home-hero");
    if (!hero || !ready || paused) return;
    const state = pose.current;
    const reset = () => { state.lookX = state.lookY = 0; };
    const track = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      state.lookX = Math.tanh(3 * (event.clientX / window.innerWidth - .5));
      state.lookY = Math.tanh(3 * (.55 - event.clientY / window.innerHeight));
    };
    const listeners = new AbortController();
    const options = { signal: listeners.signal };
    hero.addEventListener("pointermove", track, options);
    hero.addEventListener("pointerleave", reset, options);
    window.addEventListener("blur", reset, options);
    return () => { listeners.abort(); reset(); };
  }, [container, ready, paused]);
  const [replaying, setReplaying] = useState(false);
  const greetOnReturn = useRef<boolean | null>(null);
  useRobotGuide(container, pose, paused);

  useLayoutEffect(() => {
    // Decide before the renderer loads so skipping an intro doesn't start another wave.
    greetOnReturn.current ??= !container.current?.closest(".home-hero[data-intro]") && !location.hash;
    if (!ready || !greetOnReturn.current || replaying || paused || window.scrollY > 0) return;
    greetOnReturn.current = false;
    const state = pose.current;
    const greeting = gsap.timeline({ defaults: { ease: "power2.out" } });
    wave(greeting, state, .25);
    return () => {
      greeting.kill();
      state.gesture = state.wave = 0;
    };
  }, [container, ready, paused, replaying]);

  // Reuse the live scene and the same timeline without resetting session storage.
  useLayoutEffect(() => {
    const hero = container.current?.closest<HTMLElement>(".home-hero");
    if (!hero || !replaying) return;
    const controller = new AbortController();
    const options = { signal: controller.signal };
    const finish = () => finishIntro(container.current);
    hero.dataset.intro = "pending";
    hero.dataset.introStart = String(performance.now());
    const deadline = window.setTimeout(finish, 6700);
    const cleanup = () => {
      clearTimeout(deadline);
      controller.abort();
      delete hero.dataset.intro;
      delete hero.dataset.introStart;
    };
    hero.addEventListener("intro:end", () => {
      cleanup();
      setReplaying(false);
    }, options);
    hero.querySelector(".home-hero__skip")?.addEventListener("click", finish, options);
    window.addEventListener("keydown", finish, options);
    window.addEventListener("scroll", finish, options);
    window.addEventListener("pagehide", finish, options);
    return cleanup;
  }, [container, replaying]);

  useLayoutEffect(() => {
    const element = container.current;
    const hero = element?.closest<HTMLElement>(".home-hero[data-intro]");
    if (!element || !hero) return;

    const mobile = !matchMedia("(min-width: 768px)").matches;
    const state = pose.current;
    Object.assign(state, { chamber: 0, reveal: 0, assembly: 0, power: 0, smile: 0, framing: 0, interactive: false });
    const finish = () => finishIntro(element);
    const context = gsap.context(() => {
      if (!mobile && !ready) return;
      hero.dataset.intro = "playing";
      const rect = element.getBoundingClientRect();
      const y = (hero.clientHeight + 78) / 2 - rect.y - rect.height / 2;
      const timeline = gsap.timeline({ onComplete: finish, defaults: { ease: "power2.out" } });
      if (!mobile) {
        timeline
          .to(state, { chamber: 1, duration: .8, ease: "none" }, .4)
          .to(state, { reveal: 1, duration: .18 }, 1.2)
          .to(state, { assembly: 1, duration: .56, ease: "none" }, 1.2)
          .to(state, { power: 1, duration: .2 }, 1.6)
          .to(state, { smile: 1, duration: .19 }, 1.8)
          .to(state, { framing: 1, duration: .82, ease: "sine.inOut" }, 2.18);
        wave(timeline, state, 1.8);
      }
      timeline
        .fromTo(element, { y, scale: mobile ? 1.03 : 1.13 },
          { y: 0, scale: 1, duration: .82, ease: "power2.inOut" }, 2.18)
        .fromTo(".hero-label", { autoAlpha: 0, rotation: -15, x: -30, y: 15 },
          { autoAlpha: 1, rotation: -6, x: 0, y: 0, duration: .6 }, 2.4)
        .fromTo(".hero-outline", { autoAlpha: 0, clipPath: "inset(0 100% 0 0)", yPercent: 14 },
          { autoAlpha: 1, clipPath: "inset(0 -5% -10% -5%)", yPercent: 0, duration: .7 }, 2.7)
        .fromTo(".hero-note, .home-hero__description, .home-hero__actions, .home-hero__scroll",
          { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, stagger: .06, duration: .42 }, 3.1);
      if (mobile) {
        timeline.duration(1.35);
      } else {
        // Include the time spent preparing WebGL, up to the first assembly cue.
        const elapsed = (performance.now() - Number(hero.dataset.introStart)) / 1000;
        timeline.time(Math.min(1.2, elapsed));
      }
    }, hero);

    const cleanup = () => {
      hero.removeEventListener("intro:end", cleanup);
      window.removeEventListener("resize", finish);
      context.revert();
      Object.assign(state, restingPose);
      if (hero.dataset.intro) hero.dataset.intro = "pending";
    };
    hero.addEventListener("intro:end", cleanup);
    window.addEventListener("resize", finish);
    return cleanup;
  }, [container, ready, replaying]);

  return { pose, replay: () => setReplaying(true) };
}
