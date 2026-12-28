"use client";

import { useLayoutEffect, useRef, ViewTransition, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";

export function EditorialMotion({ children, className }: { children: ReactNode; className?: string }) {
  const main = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const scope = main.current!;
    const media = gsap.matchMedia();
    media.add({
      motion: "(prefers-reduced-motion: no-preference)",
      desktop: "(min-width: 60.0625rem)",
    }, ({ conditions }) => {
      if (!conditions?.motion) return;
      const desktop = conditions.desktop;
      const select = gsap.utils.selector(scope);
      const lines = select("[data-line]");
      if (lines.length && !location.hash && window.scrollY < 2) {
        const intro = gsap.timeline({ defaults: { ease: "power3.out", clearProps: "transform,opacity" } });
        const stamp = select("[data-stamp]");
        if (stamp.length) intro.from(stamp, { rotation: -11, x: -12, opacity: 0, duration: .55 });
        intro.from(lines, { yPercent: 60, opacity: 0, duration: .65, stagger: .075 }, .08)
          .from(select("[data-copy]"), { opacity: 0, y: 14, stagger: .07, duration: .46 }, .35);
      }

      // Keep anchor targets and content restored by browser history visible.
      for (const block of select("[data-rise], [data-sequence]")) {
        if (block.getBoundingClientRect().top < window.innerHeight * .92) continue;
        const items = block.hasAttribute("data-sequence") ? block.children : block;
        gsap.from(items, {
          y: desktop ? 24 : 12, opacity: 0, duration: .58, stagger: .065,
          ease: "power3.out", clearProps: "transform,opacity",
          scrollTrigger: { trigger: block, start: "top 94%", once: true },
        });
      }
      if (!desktop) return;
      for (const image of select("[data-photo] img")) {
        gsap.fromTo(image, { scale: 1.1, yPercent: -3 }, {
          scale: 1.06, yPercent: 2, ease: "none",
          scrollTrigger: { trigger: image.parentElement, start: "top bottom", end: "bottom top", scrub: true },
        });
        gsap.from(image.parentElement, {
          clipPath: "inset(0 0 18% 0 round 1.6rem)", ease: "power2.out", duration: .85,
          clearProps: "clipPath", scrollTrigger: { trigger: image.parentElement, start: "top 88%", once: true },
        });
      }
      for (const art of select("[data-depth]")) {
        gsap.to(art, {
          y: 44, ease: "none",
          scrollTrigger: { trigger: art.closest("section"), start: "top top", end: "bottom top", scrub: true },
        });
      }
    }, scope);
    return () => media.revert();
  }, []);
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <main ref={main} id="main-content" className={className}>{children}</main>
    </ViewTransition>
  );
}
