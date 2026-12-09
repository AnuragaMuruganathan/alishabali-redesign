import { createElement } from "react";

type Props = {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  id?: string;
};

/**
 * Typewriter heading. Each character is rendered from the start (layout is reserved);
 * the Motion controller reveals them one by one when the heading scrolls into view.
 */
export default function Type({ text, as = "h2", className, id }: Props) {
  const words = text.split(" ");
  return createElement(
    as,
    { className, id, "aria-label": text, "data-type": "" },
    <>
      {words.map((w, wi) => (
        <span key={wi} aria-hidden="true">
          <span className="tw-word">
            {[...w].map((c, ci) => (
              <span key={ci} className="tw-char">
                {c}
              </span>
            ))}
            {wi === words.length - 1 ? <span className="tw-caret" /> : null}
          </span>
          {wi < words.length - 1 ? " " : null}
        </span>
      ))}
    </>,
  );
}
