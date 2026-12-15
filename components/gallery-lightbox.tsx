"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import type { GalleryItemConfig } from "@/lib/site-config";
import { easeLuxe } from "@/components/ui/reveal";

type GalleryLightboxProps = {
  items: GalleryItemConfig[];
  index: number | null;
  onClose: () => void;
  onIndexChange: (index: number) => void;
};

export function GalleryLightbox({ items, index, onClose, onIndexChange }: GalleryLightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const shouldReduce = useReducedMotion();
  const open = index !== null;
  const item = open ? items[index] : null;

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight" && index !== null) {
        onIndexChange((index + 1) % items.length);
      }
      if (event.key === "ArrowLeft" && index !== null) {
        onIndexChange((index - 1 + items.length) % items.length);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, index, items.length, onClose, onIndexChange]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && item ? (
        <motion.div
          key="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${item.title}, ${item.category} henna design`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-forest-deep/95 p-4 backdrop-blur-sm sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduce ? 0 : 0.25 }}
          onClick={onClose}
        >
          <div
            className="relative flex w-full max-w-6xl flex-col overflow-hidden rounded-[1.5rem] border border-gold/25 bg-forest shadow-luxe lg:flex-row"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close gallery"
              ref={closeRef}
              className="absolute right-4 top-4 z-20 grid h-10 w-10 place-items-center rounded-full border border-parchment/25 bg-forest-deep/80 text-parchment backdrop-blur transition-colors hover:border-gold hover:text-gold-light"
            >
              <X className="h-4 w-4" strokeWidth={1.6} />
            </button>

            <div className="relative h-[48svh] w-full bg-forest-deep sm:h-[56svh] lg:h-[78vh] lg:flex-1">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={item.src}
                  className="absolute inset-0"
                  initial={shouldReduce ? false : { opacity: 0, scale: 1.015 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={shouldReduce ? { opacity: 0 } : { opacity: 0, scale: 0.995 }}
                  transition={{ duration: 0.4, ease: easeLuxe }}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 1024px) 92vw, 65vw"
                    className="object-contain p-2 sm:p-4"
                  />
                </motion.div>
              </AnimatePresence>

            </div>

            <aside className="flex w-full flex-col justify-between border-t border-gold/15 p-6 lg:w-72 lg:border-l lg:border-t-0 lg:p-8">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.32em] text-gold-light">
                  {item.category}
                </p>
                <h3 className="mt-3 font-display text-3xl text-parchment">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-parchment/78">{item.alt}</p>
              </div>

              <div className="mt-8">
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onIndexChange((index - 1 + items.length) % items.length)}
                    aria-label="Previous design"
                    className="grid h-11 w-11 place-items-center rounded-full border border-parchment/20 text-parchment transition-colors hover:border-gold hover:text-gold-light"
                  >
                    <ChevronLeft className="h-5 w-5" strokeWidth={1.4} />
                  </button>

                  <p className="font-display text-lg text-parchment/85">
                    {String(index + 1).padStart(2, "0")}
                    <span className="mx-1 text-gold/60">/</span>
                    {String(items.length).padStart(2, "0")}
                  </p>

                  <button
                    type="button"
                    onClick={() => onIndexChange((index + 1) % items.length)}
                    aria-label="Next design"
                    className="grid h-11 w-11 place-items-center rounded-full border border-parchment/20 text-parchment transition-colors hover:border-gold hover:text-gold-light"
                  >
                    <ChevronRight className="h-5 w-5" strokeWidth={1.4} />
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
