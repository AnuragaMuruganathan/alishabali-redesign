"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * One controller for all scroll motion on the page. Everything animates transform/opacity only,
 * plays once, and stays inside its own clipped section (no pins, no layout changes).
 */
export default function Motion() {
  useGSAP((_ctx, contextSafe) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Set up after first paint / when the main thread is idle, so hydration is not delayed.
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1));
    const cancel = window.cancelIdleCallback ?? window.clearTimeout;
    const id = idle(contextSafe!(() => init(reduce)), { timeout: 350 });
    return () => cancel(id);
  });

  return null;
}

function init(reduce: boolean) {
  const typeEls = gsap.utils.toArray<HTMLElement>("[data-type]");
  const revealEls = gsap.utils.toArray<HTMLElement>("[data-reveal]");
  const drawEls = gsap.utils.toArray<SVGSVGElement>("[data-draw]");

  if (reduce) {
    gsap.set([...typeEls.flatMap((el) => [...el.querySelectorAll(".tw-char")]), ...revealEls], { opacity: 1 });
    return;
  }

  // Typewriter headings
  typeEls.forEach((el) => {
    const chars = el.querySelectorAll(".tw-char");
    const caret = el.querySelector(".tw-caret");
    const each = Math.min(0.045, 0.85 / Math.max(chars.length, 1));
    const tl = gsap.timeline({ paused: true });
    tl.set(caret, { opacity: 1 })
      .to(chars, { opacity: 1, duration: 0.01, stagger: each, ease: "none" })
      .to(caret, { opacity: 0, duration: 0.12, repeat: 5, yoyo: true, ease: "steps(1)" })
      .to(caret, { opacity: 0, duration: 0.2 });
    ScrollTrigger.create({ trigger: el, start: "top 88%", once: true, onEnter: () => tl.play() });
  });

  // Tiles and blocks rise in once, staggered per section
  ScrollTrigger.batch(revealEls, {
    start: "top 92%",
    once: true,
    onEnter: (batch) =>
      gsap.fromTo(
        batch,
        { opacity: 0, y: 22 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power3.out", stagger: 0.07, overwrite: true },
      ),
  });

  // Hand-drawn hut lines
  drawEls.forEach((svg) => {
    const paths = svg.querySelectorAll("path");
    paths.forEach((p) => {
      const len = p.getTotalLength();
      gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
    });
    gsap.to(paths, {
      strokeDashoffset: 0,
      duration: 1.1,
      ease: "power2.inOut",
      stagger: 0.14,
      scrollTrigger: { trigger: svg, start: "top 92%", once: true },
    });
  });

  // Gentle parallax of photos inside their own tile (tile clips the overflow)
  gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
    const inner = el.querySelector(".parallax-inner");
    if (!inner) return;
    gsap.fromTo(
      inner,
      { yPercent: -4 },
      {
        yPercent: 4,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 },
      },
    );
  });

  const refresh = () => ScrollTrigger.refresh();
  if (document.readyState === "complete") refresh();
  else window.addEventListener("load", refresh, { once: true });
  document.fonts?.ready.then(refresh);
}
