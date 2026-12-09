"use client";

import { useState } from "react";
import { LazyMotion, domAnimation, m, AnimatePresence, motion } from "motion/react";
import Pic, { edgeColour } from "./Pic";
import Type from "./Type";
import { TREATMENTS } from "@/data/content";

/** Coral intro tile with a treatment list that swaps the large photo beside it. */
export default function Treatments() {
  const [i, setI] = useState(0);
  const t = TREATMENTS[i];
  return (
    <LazyMotion features={domAnimation}>
      <div className="tile tile--text tile--split bg-coral wellness__intro" data-reveal>
        <div className="stack">
          <Type text="L'Ayurveda wellness centre" className="h2" />
          <p className="lead">
            Massage, energy therapy, meditation, yoga and Ayurvedic consultation, right next to your room.
          </p>
          <p className="discount">20% off every therapy for Al-Isha guests</p>
        </div>
        <div
          className="treatments"
          role="tablist"
          aria-label="Treatments"
          aria-orientation="vertical"
          onKeyDown={(e) => {
            if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
            e.preventDefault();
            const next = (i + (e.key === "ArrowDown" ? 1 : TREATMENTS.length - 1)) % TREATMENTS.length;
            setI(next);
            document.getElementById(`tr-tab-${next}`)?.focus();
          }}
        >
          {TREATMENTS.map((tr, n) => (
            <button
              key={tr.name}
              type="button"
              role="tab"
              id={`tr-tab-${n}`}
              aria-selected={n === i}
              aria-controls="tr-panel"
              tabIndex={n === i ? 0 : -1}
              className="treatment"
              onClick={() => setI(n)}
              onMouseEnter={() => setI(n)}
              onFocus={() => setI(n)}
            >
              <span className="treatment__text">
                <span className="treatment__name" translate="no">{tr.name}</span>
                <span className="treatment__note">{tr.note}</span>
              </span>
              <span className="dot" aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
      <div
        className="tile wellness__big"
        id="tr-panel"
        role="tabpanel"
        aria-labelledby={`tr-tab-${i}`}
        data-reveal
      >
        <AnimatePresence initial={false}>
          <m.div
            key={t.img}
            className="ph"
            style={{ background: t.whole ? edgeColour(t.img) : undefined }}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            {t.whole ? (
              <>
                <div className="ph">
                  <Pic name={t.img} alt={t.name} sizes="(max-width: 1023px) 100vw, 50vw" style={{ objectFit: "contain" }} />
                </div>
              </>
            ) : (
              <Pic name={t.img} alt={t.name} position={t.position} sizes="(max-width: 1023px) 100vw, 66vw" />
            )}
          </m.div>
        </AnimatePresence>
      </div>
    </LazyMotion>
  );
}
