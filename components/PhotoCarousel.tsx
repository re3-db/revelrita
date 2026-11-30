"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";

export type CarouselPhoto = { src: StaticImageData; alt: string; position?: string };

/**
 * A swipeable strip of photos with arrows: one (and a peek of the next) per view on phones, two on
 * tablets, three on computers. The arrows only show when there are more photos than fit.
 */
export default function PhotoCarousel({ photos }: { photos: CarouselPhoto[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [scrollable, setScrollable] = useState(false);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const check = () => setScrollable(el.scrollWidth > el.clientWidth + 1);
    const observer = new ResizeObserver(check);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const step = (dir: number) => {
    const el = track.current;
    if (!el) return;
    const end = el.scrollWidth - el.clientWidth;
    // Wrap around at either end, like the reviews
    const left =
      dir > 0 && el.scrollLeft >= end - 2 ? 0 : dir < 0 && el.scrollLeft <= 2 ? end : el.scrollLeft + dir * el.clientWidth;
    el.scrollTo({ left, behavior: "smooth" });
  };

  return (
    <>
      <div
        ref={track}
        className="flex gap-[20px] overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {photos.map((p) => (
          <Image
            key={p.alt}
            src={p.src}
            alt={p.alt}
            className="block min-w-0 flex-[0_0_85%] min-[641px]:flex-[0_0_calc((100%-20px)/2)] min-[1001px]:flex-[0_0_calc((100%-40px)/3)] aspect-[4/5] h-auto object-cover rounded-[20px] snap-start"
            style={p.position ? { objectPosition: p.position } : undefined}
            sizes="(max-width: 640px) 85vw, (max-width: 1000px) 50vw, 33vw"
          />
        ))}
      </div>
      {scrollable && (
        <div className="arrows justify-end mt-[22px]">
          <button className="arrow" aria-label="Previous photo" onClick={() => step(-1)}>
            <svg viewBox="0 0 24 24">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button className="arrow" aria-label="Next photo" onClick={() => step(1)}>
            <svg viewBox="0 0 24 24">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      )}
    </>
  );
}
