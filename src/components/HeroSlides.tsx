"use client";

import { useEffect, useRef, useState } from "react";
import { LazyMotion, domAnimation, m, AnimatePresence, useReducedMotion } from "motion/react";
import Pic from "./Pic";
import { HERO_SLIDES } from "@/data/content";

/** Auto crossfading courtyard photos. No counters, dots or play/pause controls by design. */
export default function HeroSlides() {
  const [i, setI] = useState(0);
  const hold = useRef(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const t = window.setInterval(() => {
      if (!hold.current && !document.hidden) setI((n) => (n + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(t);
  }, [reduce]);

  const s = HERO_SLIDES[i];
  return (
    <LazyMotion features={domAnimation}>
    <div
      className="tile hero__show"
      aria-roledescription="slideshow"
      aria-label="Photos of Al-Isha Bali"
      onMouseEnter={() => (hold.current = true)}
      onMouseLeave={() => (hold.current = false)}
    >
      <AnimatePresence initial={false}>
        <m.div
          key={s.name}
          className="ph"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.4, ease: [0.4, 0, 0.2, 1] }}
        >
          <m.div
            className="ph"
            initial={{ scale: 1.08 }}
            animate={{ scale: 1 }}
            transition={{ duration: 7.5, ease: "linear" }}
          >
            <Pic name={s.name} alt={s.alt} position={s.position} priority={i === 0} sizes="(max-width: 1023px) 100vw, 60vw" />
          </m.div>
        </m.div>
      </AnimatePresence>
    </div>
    </LazyMotion>
  );
}
