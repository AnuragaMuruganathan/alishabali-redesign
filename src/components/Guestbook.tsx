"use client";

import { useEffect, useRef, useState } from "react";
import { LazyMotion, domAnimation, m, AnimatePresence, useReducedMotion } from "motion/react";
import Type from "./Type";
import { REVIEWS } from "@/data/content";

/** Guest reviews that turn like guestbook pages. Arrows only; no counters or play/pause. */
export default function Guestbook() {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const hold = useRef(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const t = window.setInterval(() => {
      if (hold.current) return;
      setDir(1);
      setI((n) => (n + 1) % REVIEWS.length);
    }, 8000);
    return () => window.clearInterval(t);
  }, [reduce]);

  const go = (d: number) => {
    setDir(d);
    setI((n) => (n + d + REVIEWS.length) % REVIEWS.length);
  };
  const r = REVIEWS[i];

  return (
    <LazyMotion features={domAnimation}>
    <div
      className="tile tile--text bg-mint reviews__book"
      onMouseEnter={() => (hold.current = true)}
      onMouseLeave={() => (hold.current = false)}
      onFocusCapture={() => (hold.current = true)}
      onBlurCapture={() => (hold.current = false)}
      data-reveal
    >
      <div className="guestbook__head">
        <Type text="What guests say" className="h2" />
        <div className="review-nav">
          <button type="button" className="icon-btn" aria-label="Previous review" onClick={() => go(-1)}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M12 4 L6 10 L12 16" /></svg>
          </button>
          <button type="button" className="icon-btn" aria-label="Next review" onClick={() => go(1)}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M8 4 L14 10 L8 16" /></svg>
          </button>
        </div>
      </div>
      <div style={{ position: "relative", display: "grid" }} aria-live="polite">
        {/* Invisible copies of every review reserve the tallest height, so nothing below jumps. */}
        {REVIEWS.map((rv) => (
          <div key={rv.name} aria-hidden="true" className="sizer" style={{ gridArea: "1 / 1", visibility: "hidden", display: "grid", gap: "clamp(10px, 1.8vh, 18px)" }}>
            <p className="h3">{rv.title}</p>
            <p className="quote" style={{ maxWidth: "40ch" }}>“{rv.text}”</p>
            <p className="small">{rv.name}</p>
          </div>
        ))}
        <AnimatePresence initial={false} custom={dir}>
          <m.figure
            key={i}
            custom={dir}
            initial={{ opacity: 0, x: 28 * dir }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -28 * dir }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            style={{ display: "grid", gap: "clamp(10px, 1.8vh, 18px)", gridArea: "1 / 1", alignContent: "start" }}
          >
            <p className="h3 text-coral">{r.title}</p>
            <blockquote className="quote" style={{ maxWidth: "40ch" }}>
              “{r.text}”
            </blockquote>
            <figcaption className="small" style={{ fontWeight: 700 }}>
              {r.name}
            </figcaption>
          </m.figure>
        </AnimatePresence>
      </div>
    </div>
    </LazyMotion>
  );
}
