"use client";

import { RobotPoster } from "@/components/three/robot-poster";
import { Pause, Play, RotateCcw, Square } from "lucide-react";
import { lazy, Suspense, useEffect, useState, useSyncExternalStore } from "react";
import { finishIntro, useRobotIntro } from "./use-robot-intro";
import { useWebGLScene } from "@/components/three/use-webgl-scene";
import { SceneBoundary } from "./scene-boundary";

const RobotScene = lazy(() => import("@/components/three/robot-scene"));
const RobotIllustration = lazy(() =>
  import("./robot-illustration").then(({ RobotIllustration }) => ({ default: RobotIllustration })),
);

const subscribe = () => () => {};

// The browser runs this script only when parsing the initial HTML. React
// ignores dynamically rendered script tags on client-side navigation.
export function HeroIntroScript({ source }: { source: string }) {
  const initialHTML = useSyncExternalStore(subscribe, () => false, () => true);
  return initialHTML ? <script dangerouslySetInnerHTML={{ __html: source }} /> : null;
}

export function RobotExperience() {
  const { frame: containerRef, enabled, ready, fallback, reduced, lowPower, lifecycle, failed, retry } = useWebGLScene({
    minWidth: 768, staticWhenReduced: true,
  });
  const [paused, setPaused] = useState(false);
  const [clip, setClip] = useState<"greeting" | "activation" | null>(null);
  const [filmReady, setFilmReady] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const idle = fallback && !lowPower && !clip && !paused && !reduced && lifecycle.visible && !imageFailed;

  const { pose, replay } = useRobotIntro(containerRef, ready, paused);
  useEffect(() => {
    const element = containerRef.current;
    const hero = element?.closest(".home-hero");
    const stopGreeting = () => setClip(null);
    const startFallback = () => {
      stopGreeting();
      if (!fallback) return;
      const desktop = matchMedia("(min-width: 768px)").matches;
      const firstVisit = hero?.hasAttribute("data-intro");
      if (desktop || reduced) finishIntro(element);
      if (!lowPower && !reduced && !window.scrollY && !location.hash && desktop) {
        setClip(desktop && firstVisit ? "activation" : "greeting");
      }
    };
    startFallback();
    hero?.addEventListener("intro:end", stopGreeting);
    return () => hero?.removeEventListener("intro:end", stopGreeting);
  }, [containerRef, fallback, reduced, lowPower]);

  useEffect(() => {
    if (!clip || !filmReady) return;
    const timer = window.setTimeout(() => setClip(null), clip === "activation" ? 3000 : 1100);
    return () => window.clearTimeout(timer);
  }, [clip, filmReady]);

  // The local clips play once. Keep the fallback alive between greetings
  // without a second animation loop or a WebGL context.
  useEffect(() => {
    if (!idle) return;
    const timer = window.setTimeout(() => {
      setFilmReady(false);
      setClip("greeting");
    }, 11000);
    return () => window.clearTimeout(timer);
  }, [idle]);

  return (
    <>
      <div className="home-hero__visual">
        <div className="guide-flight">
          <div
            ref={containerRef}
            className="robot-experience"
            data-robot-scene
            data-state={ready ? "interactive" : fallback ? "fallback" : "loading"}
            data-motion-paused={paused}
          >
            <div
              className="robot-experience__fallback"
              aria-hidden={ready}
              data-visible={!ready}
            >
              {imageFailed ? (
                <SceneBoundary onFailure={() => finishIntro(containerRef.current)}>
                  <Suspense fallback={null}>
                    <RobotIllustration />
                  </Suspense>
                </SceneBoundary>
              ) : (
                <RobotPoster
                  hero
                  clip={clip}
                  alt="Intellion’s smiling educational robot with open arms."
                  onLoad={() => setFilmReady(Boolean(clip))}
                  onError={() => {
                    setClip(null);
                    setImageFailed(true);
                  }}
                />
              )}
              {idle && <span className="robot-idle-light" aria-hidden="true" />}
            </div>
            {enabled ? (
              <div className="robot-experience__canvas" data-ready={ready}>
                <SceneBoundary onFailure={failed}>
                  <Suspense fallback={null}>
                    <RobotScene
                      paused={paused}
                      pose={pose}
                      lifecycle={lifecycle}
                    />
                  </Suspense>
                </SceneBoundary>
              </div>
            ) : null}
            <span className="sr-only" aria-live="polite">
              {ready
                ? "Interactive 3D educational robot loaded. Move your cursor to guide its head movement."
                : "Illustration of the Intellion educational robot."}
            </span>
          </div>
        </div>
      </div>
      <div className="robot-experience__motion">
        {ready && (
          <>
            <button type="button" onClick={() => { setPaused(false); replay(); }}>
              <RotateCcw aria-hidden="true" /> Replay intro
            </button>
            <button type="button" onClick={() => setPaused((current) => !current)}>
              {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
              {paused ? "Resume motion" : "Pause motion"}
            </button>
          </>
        )}
        {retry && (
          <button type="button" onClick={() => setUnavailable(!retry())}
            title="Retry the live WebGL 2 robot" aria-live="polite">
            <RotateCcw aria-hidden="true" /> {unavailable ? "WebGL unavailable" : "Retry 3D"}
          </button>
        )}
        {fallback && !imageFailed && (
          <button type="button" onClick={() => {
            setFilmReady(false);
            setPaused(Boolean(clip || idle));
            setClip(clip || idle ? null : matchMedia("(min-width: 768px)").matches ? "activation" : "greeting");
          }}>
            {clip || idle ? <Square aria-hidden="true" /> : <Play aria-hidden="true" />}
            {clip || idle ? "Stop animation" : "Play animation"}
          </button>
        )}
      </div>
    </>
  );
}
