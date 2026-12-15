"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Camera } from "lucide-react";
import { useState } from "react";
import { InstagramIcon } from "@/components/brand-icons";
import { GalleryLightbox } from "@/components/gallery-lightbox";
import { Mandala } from "@/components/ui/ornaments";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { gallery, galleryCategories, siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function Gallery() {
  const [filter, setFilter] = useState<(typeof galleryCategories)[number]>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const shouldReduce = useReducedMotion();

  const filtered = filter === "All" ? gallery : gallery.filter((item) => item.category === filter);

  return (
    <section id="gallery" className="relative overflow-hidden bg-forest-deep">
      <div className="pointer-events-none absolute inset-0 henna-grid opacity-20" aria-hidden="true" />
      <Mandala
        className="absolute -right-40 -top-40 h-[34rem] w-[34rem] text-gold/25 mandala-spin-reverse"
        opacity={0.35}
      />
      <Mandala
        className="absolute -bottom-56 -left-52 h-[38rem] w-[38rem] text-gold/20 mandala-spin"
        opacity={0.25}
      />

      <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28 lg:py-32">
        <SectionHeading
          tone="light"
          eyebrow="The gallery"
          title="Designs, drawn"
          accent="by hand."
          description="From heirloom bridal work to fine-line modern cuffs. Filter by style, then open any design for a closer look."
        />

        <Reveal className="mt-10 flex flex-wrap items-center justify-center gap-2" delay={0.1}>
          {galleryCategories.map((category) => {
            const isActive = filter === category;
            const count =
              category === "All"
                ? gallery.length
                : gallery.filter((item) => item.category === category).length;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setFilter(category)}
                aria-pressed={isActive}
                className={cn(
                  "relative rounded-full border px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.2em] transition-colors sm:px-5",
                  isActive
                    ? "border-gold text-forest-deep"
                    : "border-cream/15 text-cream/60 hover:border-gold/50 hover:text-cream",
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="gallery-filter-pill"
                    className="absolute inset-0 rounded-full bg-gold"
                    transition={{ type: "spring", stiffness: 320, damping: 32 }}
                  />
                ) : null}
                <span className="relative z-10 flex items-center gap-1.5">
                  {category}
                  <span className={cn("text-[9px]", isActive ? "text-forest/60" : "text-cream/35")}>
                    {count}
                  </span>
                </span>
              </button>
            );
          })}
        </Reveal>

        <motion.div
          layout
          className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {filtered.map((item, index) => (
              <motion.button
                layout
                key={item.src}
                type="button"
                onClick={() => setActiveIndex(index)}
                initial={shouldReduce ? false : { opacity: 0, scale: 0.94, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={shouldReduce ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 12 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="group relative aspect-[4/5] overflow-hidden rounded-[1.1rem] border border-cream/10 bg-forest text-left focus-visible:border-gold"
                aria-label={`Open ${item.title}, ${item.category} henna design`}
              >
                <Image
                  src={item.src}
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes="(max-width: 640px) 46vw, (max-width: 1024px) 46vw, 32vw"
                  className="scale-110 object-cover opacity-45 blur-xl transition-transform duration-700 ease-out group-hover:scale-[1.15]"
                />
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 46vw, (max-width: 1024px) 46vw, 32vw"
                  className="object-contain p-1.5 transition-transform duration-700 ease-out group-hover:scale-[1.02] sm:p-2"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/10 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute inset-0 bg-gold/0 transition-colors duration-500 group-hover:bg-gold/10" />

                <span className="absolute bottom-4 right-4 grid h-9 w-9 translate-y-2 place-items-center rounded-full border border-cream/30 text-gold-light opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-7 sm:flex-row">
          <p className="flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-cream/45">
            <Camera className="h-3.5 w-3.5 text-gold-light" strokeWidth={1.5} />
            A selection from recent appointments
          </p>
          <a
            href={siteConfig.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.22em] text-gold-light transition-colors hover:text-cream"
          >
            <InstagramIcon className="h-4 w-4" />
            More on {siteConfig.instagramHandle}
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={1.5}
            />
          </a>
        </Reveal>
      </div>

      <GalleryLightbox
        items={filtered}
        index={activeIndex}
        onClose={() => setActiveIndex(null)}
        onIndexChange={setActiveIndex}
      />
    </section>
  );
}
