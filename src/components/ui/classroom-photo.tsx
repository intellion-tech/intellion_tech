"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import classroom from "../../../public/images/robotics-classroom-illustration.jpg";

// Chrome can fetch lazy images several screens ahead on a slow connection.
// Both classroom frames have a fixed aspect ratio, so the photo can wait.
export function ClassroomPhoto() {
  const frame = useRef<HTMLSpanElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      setNear(true);
    }, { rootMargin: "360px" });
    observer.observe(frame.current!);
    return () => observer.disconnect();
  }, []);

  const photo = (
    <Image src={classroom} fill sizes="(max-width: 800px) 88vw, 42vw"
      alt="Illustrative photo of three students assembling a robot with red components at a workbench"
      loading="eager" />
  );
  return (
    <span ref={frame} className="absolute inset-0">
      {near ? photo : <noscript>{photo}</noscript>}
    </span>
  );
}
