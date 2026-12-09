import Pic from "./Pic";
import { DISH_ROWS } from "@/data/content";

/** Three rows of cafe photos drifting in opposite directions (CSS only, pauses on hover, no counters). */
export default function Marquee() {
  return (
    <div className="tile cafe__wall" data-reveal>
      {DISH_ROWS.map((row, r) => (
        <div
          key={r}
          className={`marquee${row.reverse ? " marquee--rev" : ""}`}
          style={{ ["--dur" as string]: `${row.dur}s` }}
        >
          <div className="marquee__track">
            {[0, 1].map((g) => (
              <div key={g} className="marquee__group" aria-hidden={g === 1 ? true : undefined}>
                {row.items.map((it) => (
                  <div key={it.name} className="marquee__item">
                    <Pic name={it.name} alt={g === 1 ? "" : it.alt} fill={false} sizes="380px" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
