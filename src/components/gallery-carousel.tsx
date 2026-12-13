"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Lightbox } from "./lightbox";
import type { GalleryImage } from "@/lib/types";

const EASE = [0.22, 1, 0.36, 1] as const;

const AUTO_ADVANCE_MS = 4500;

export function GalleryCarousel({ images }: { images: GalleryImage[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const trackRef = useRef<HTMLUListElement>(null);

  const scrollBy = (direction: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const slide = el.querySelector<HTMLLIElement>("li");
    const step = slide ? slide.getBoundingClientRect().width + 16 : el.clientWidth * 0.85;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1;
    if (direction === 1 && atEnd) {
      el.scrollTo({ left: 0, behavior: "smooth" });
    } else {
      el.scrollBy({ left: step * direction, behavior: "smooth" });
    }
  };

  useEffect(() => {
    if (paused || openIndex !== null) return;
    const id = window.setInterval(() => scrollBy(1), AUTO_ADVANCE_MS);
    return () => window.clearInterval(id);
  }, [paused, openIndex]);

  return (
    <>
      <div
        className="relative"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
      >
        <ul
          ref={trackRef}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 -mx-4 px-4 scrollbar-none"
          style={{ scrollbarWidth: "none" }}
        >
          {images.map((img, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, y: 32, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, ease: EASE, delay: Math.min(i, 5) * 0.08 }}
              className="snap-start shrink-0 w-[85%] sm:w-[60%] md:w-[45%] lg:w-[32%]"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(i)}
                className="block w-full relative aspect-[4/3] overflow-hidden rounded-md bg-muted focus:outline-none focus:ring-2 focus:ring-ring"
                aria-label={`Open image: ${img.alt}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 45vw, 85vw"
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </button>
              {img.credit && (
                <p className="mt-2 text-xs uppercase tracking-wide text-muted-foreground">
                  Photo by {img.credit}
                </p>
              )}
            </motion.li>
          ))}
        </ul>

        <div className="hidden md:flex absolute inset-y-0 -left-4 items-center pointer-events-none">
          <Button
            variant="secondary"
            size="icon"
            onClick={() => scrollBy(-1)}
            aria-label="Previous slide"
            className="pointer-events-auto rounded-full shadow"
          >
            <ChevronLeftIcon className="h-5 w-5" />
          </Button>
        </div>
        <div className="hidden md:flex absolute inset-y-0 -right-4 items-center pointer-events-none">
          <Button
            variant="secondary"
            size="icon"
            onClick={() => scrollBy(1)}
            aria-label="Next slide"
            className="pointer-events-auto rounded-full shadow"
          >
            <ChevronRightIcon className="h-5 w-5" />
          </Button>
        </div>
      </div>

      <Lightbox
        images={images}
        index={openIndex ?? 0}
        open={openIndex !== null}
        onOpenChange={(o) => !o && setOpenIndex(null)}
        onNavigate={(i) => setOpenIndex(i)}
      />
    </>
  );
}
