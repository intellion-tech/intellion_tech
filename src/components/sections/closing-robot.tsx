"use client";

import Image from "next/image";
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
      if (motion.matches && !paused) setWave(true);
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
      <Image alt="" fill unoptimized className="object-contain"
        src={wave ? "/images/intellion-greeting.webp" : "/images/intellion-robot.webp"} />
    </div>
  );
}
