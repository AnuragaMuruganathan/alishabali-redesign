import Image from "next/image";
import images from "@/data/images.json";

export type ImageKey = keyof typeof images;
type Entry = { src: string; w: number; h: number; mobile?: string; bg?: string };

type Props = {
  name: ImageKey;
  alt: string;
  /** Fill the parent (object-fit: cover). Otherwise renders at intrinsic ratio. */
  fill?: boolean;
  priority?: boolean;
  position?: string;
  sizes?: string;
  className?: string;
  style?: React.CSSProperties;
};

/**
 * Pre-sized WebP from public/img (images.unoptimized is on, so Vercel's optimiser is never used).
 * Large photos ship an 800px copy that phones pick through <picture>.
 */
export default function Pic({ name, alt, fill = true, priority, position, sizes = "50vw", className, style }: Props) {
  const img = images[name] as Entry;
  // With a mobile copy, `priority` would preload the desktop file on phones too (double download).
  // Those images are preloaded per breakpoint in page.tsx and fetched eagerly at high priority here.
  const usePreload = priority && !img.mobile;
  const common = {
    priority: usePreload,
    fetchPriority: priority ? ("high" as const) : undefined,
    loading: priority ? ("eager" as const) : ("lazy" as const),
    decoding: "async" as const,
    sizes,
    className,
    style: { objectFit: "cover" as const, objectPosition: position, ...style },
  };
  const el = fill ? (
    <Image src={img.src} alt={alt} fill {...common} />
  ) : (
    <Image src={img.src} alt={alt} width={img.w} height={img.h} {...common} />
  );
  if (!img.mobile) return el;
  return (
    <picture>
      <source media="(max-width: 767px)" srcSet={img.mobile} />
      {el}
    </picture>
  );
}

export function edgeColour(name: ImageKey) {
  return (images[name] as Entry).bg ?? "#e4faf4";
}
