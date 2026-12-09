"use client";

import { useState } from "react";
import { LazyMotion, domAnimation, m, AnimatePresence, motion } from "motion/react";
import Pic from "./Pic";
import { RETREATS } from "@/data/content";

/** Tab list of the three retreats; the photo and details tiles swap together. */
export default function RetreatTabs() {
  const [i, setI] = useState(0);
  const r = RETREATS[i];

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const next = (i + (e.key === "ArrowDown" ? 1 : RETREATS.length - 1)) % RETREATS.length;
    setI(next);
    document.getElementById(`rt-tab-${next}`)?.focus();
  };

  return (
    <LazyMotion features={domAnimation}>
      <div className="tile tile--text bg-white retreats__tabs" data-reveal>
        <div role="tablist" aria-label="Retreats" aria-orientation="vertical" onKeyDown={onKey}>
          {RETREATS.map((rt, n) => (
            <button
              key={rt.id}
              id={`rt-tab-${n}`}
              type="button"
              role="tab"
              aria-selected={n === i}
              aria-controls="rt-panel"
              tabIndex={n === i ? 0 : -1}
              className="rtab"
              onClick={() => setI(n)}
            >
              <span className="rtab__name">{rt.name}</span>
              <span className="rtab__price">{rt.price}</span>
              <span className="rtab__sub">{rt.sub}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="tile retreats__photo" data-reveal>
        <AnimatePresence initial={false}>
          <m.div
            key={r.img}
            className="ph"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <Pic name={r.img} alt="" position={r.position} sizes="(max-width: 1023px) 100vw, 58vw" />
          </m.div>
        </AnimatePresence>
        <p className="label">3 days, 2 nights per person</p>
      </div>
      <div
        className="tile tile--text bg-mint retreats__detail"
        id="rt-panel"
        role="tabpanel"
        aria-labelledby={`rt-tab-${i}`}
        data-reveal
        style={{ display: "grid", alignContent: "center", gridTemplateColumns: "minmax(0, 1fr)" }}
      >
        <AnimatePresence initial={false}>
          <m.div
            key={r.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{ display: "grid", gap: "clamp(10px, 1.6vh, 16px)", gridArea: "1 / 1", minWidth: 0 }}
          >
            <h3 className="h3">
              {r.name} <span className="text-coral">from {r.price}</span>
            </h3>
            <ul className="incl">
              {r.includes.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <p className="small muted">
              {r.note} Book 7 days ahead with a 50% non-refundable deposit.
            </p>
            <div>
              <a href="#contact" className="btn btn--coral btn--sm">
                Enquire about {r.name.toLowerCase()} <span className="arrow" aria-hidden="true">→</span>
              </a>
            </div>
          </m.div>
        </AnimatePresence>
      </div>
    </LazyMotion>
  );
}
