"use client";

import { RobotPoster } from "@/components/three/robot-poster";
import { useEffect, useRef, useState } from "react";

// A one-shot render of the original wave avoids a second live robot scene.
export function ClosingRobot() {
  const frame = useRef<HTMLDivElement>(null);
  const [wave, setWave] = useState(false);

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      const paused = document.querySelector('[data-motion-paused="true"]');
      const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
      if (motion.matches && !paused && !connection?.saveData) setWave(true);
      observer.disconnect();
    }, { threshold: 0.5 });
    observer.observe(frame.current!);
    const stop = () => setWave(false);
    motion.addEventListener("change", stop);
    return () => {
      motion.removeEventListener("change", stop);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="closing-robot" ref={frame}>
      <RobotPoster alt="" clip={wave ? "greeting" : null} />
    </div>
  );
}
