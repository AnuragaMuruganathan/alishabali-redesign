/** Line drawing of the hut from the Al-Isha logo. Strokes draw themselves via [data-draw]. */
export default function Hut({ className, size = 64 }: { className?: string; size?: number }) {
  return (
    <svg
      className={className}
      width={size}
      height={(size * 92) / 120}
      viewBox="0 0 120 92"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      data-draw
    >
      <path d="M6 41 C 14 22, 34 6, 60 4 C 86 6, 106 22, 115 42" />
      <path d="M10 37 C 22 24, 40 12, 60 10" />
      <path d="M2 41 L 118 40" />
      <path d="M22 36 L 23 89" />
      <path d="M98 35 L 97 90" />
      <path d="M10 87 L 112 86" />
      <path d="M48 52 L 72 52 L 72 70 L 48 70 Z" />
      <path d="M60 52 L 60 70 M48 61 L 72 61" />
    </svg>
  );
}
