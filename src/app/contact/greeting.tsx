"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./contact.module.css";

export function Greeting() {
  const [greeting, setGreeting] = useState<"wave" | "still" | null>(null);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  function greet() {
    if (greeting) return;
    setGreeting(matchMedia("(prefers-reduced-motion: reduce)").matches ? "still" : "wave");
    timer.current = window.setTimeout(() => setGreeting(null), 1250);
  }

  return (
    <div className={styles.scene}>
      <svg className={styles.flight} viewBox="0 0 220 145" fill="none" aria-hidden="true">
        <path d="M4 135C58 142 118 71 80 68C42 65 81 158 165 45" stroke="currentColor" strokeWidth="2" strokeDasharray="6 7" strokeLinecap="round" />
        <path d="M120 34 212 4 169 83 158 49Z" fill="white" />
        <path d="M158 49 212 4 148 42 146 71Z" fill="currentColor" />
        <path d="M146 71 158 49 162 61Z" fill="var(--royal)" />
      </svg>
      <button type="button" aria-label="Wave to the robot" onClick={greet}
        onPointerEnter={event => { if (event.pointerType === "mouse") greet(); }}>
        <Image alt="" fill unoptimized={greeting === "wave"} sizes="(max-width: 740px) 24vw, 300px" className="object-contain"
          src={greeting === "wave" ? "/images/intellion-greeting.webp" : "/images/intellion-robot.webp"} />
        {greeting && <span aria-hidden="true">Hi!</span>}
      </button>
    </div>
  );
}
