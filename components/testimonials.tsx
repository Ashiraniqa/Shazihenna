"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play, Quote, Star } from "lucide-react";
import { WhatsAppIcon } from "@/components/brand-icons";
import { Mandala, OrnamentDivider } from "@/components/ui/ornaments";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig, testimonials } from "@/lib/site-config";
import { cn, whatsappUrl } from "@/lib/utils";

function initials(name: string) {
  return name
    .split(/[\s&]+/)
    .filter(Boolean)
    .map((part) => part.replace(/[^A-Za-z]/g, "")[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function Testimonials() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const [hovered, setHovered] = useState(false);
  const [paused, setPaused] = useState(false);
  const shouldReduce = useReducedMotion();

  const testimonial = testimonials[active];
  const count = testimonials.length;

  const goNext = useCallback(() => {
    setDirection(1);
    setActive((current) => (current + 1) % testimonials.length);
  }, []);

  const goPrev = useCallback(() => {
    setDirection(-1);
    setActive((current) => (current - 1 + testimonials.length) % testimonials.length);
  }, []);

  const goTo = (index: number) => {
    setDirection(index > active ? 1 : -1);
    setActive(index);
  };

  useEffect(() => {
    if (shouldReduce || paused || hovered) return;
    const interval = window.setInterval(goNext, 7000);
    return () => window.clearInterval(interval);
  }, [shouldReduce, paused, hovered, goNext]);

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-forest text-parchment"
      aria-labelledby="testimonials-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "radial-gradient(circle at 10% 20%, rgba(231,211,168,0.4), transparent 40%), radial-gradient(circle at 90% 90%, rgba(195,160,92,0.35), transparent 45%)",
        }}
      />
      <Mandala className="pointer-events-none absolute -bottom-48 -left-40 h-[36rem] w-[36rem] text-gold/10 mandala-spin" />
      <div className="pointer-events-none absolute inset-0 henna-texture opacity-20" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28 lg:py-32">
        <div className="grid items-center gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <div className="max-w-md">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-gold/60" />
                <p className="text-[10px] font-medium uppercase tracking-[0.34em] text-gold-light">
                  Kind words
                </p>
              </div>
              <h2
                id="testimonials-heading"
                className="mt-5 text-4xl leading-[1.02] sm:text-5xl"
              >
                Love notes from
                <br />
                the <em className="gold-text italic">mehndi chair.</em>
              </h2>
              <OrnamentDivider tone="light" className="mt-6" />
              <p className="mt-6 text-sm leading-relaxed text-parchment/78">
                Brides, sisters, mothers and friends — a few of the hands I have had the joy of
                decorating over the years.
              </p>

              <div className="mt-8 flex items-center gap-5 border-t border-parchment/10 pt-6">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-3.5 w-3.5 fill-gold text-gold" strokeWidth={0} />
                  ))}
                </div>
                <div>
                  <p className="font-display text-xl leading-none text-parchment">5.0 average</p>
                  <p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-parchment/60">
                    From 600+ happy hands
                  </p>
                </div>
              </div>

              <a
                href={whatsappUrl(
                  `Hello ${siteConfig.name}, I have booked with you before and would love to share a few kind words about my experience.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-7 inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.2em] text-gold-light/80 transition-colors hover:text-gold-light"
              >
                <WhatsAppIcon className="h-3.5 w-3.5" />
                Share your own experience
                <ChevronRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  strokeWidth={1.5}
                />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div
              role="group"
              aria-roledescription="carousel"
              aria-label="Client testimonials"
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              onFocusCapture={() => setHovered(true)}
              onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node)) {
                  setHovered(false);
                }
              }}
              className="relative"
            >
              <div className="testimonial-shadow relative overflow-hidden rounded-[1.5rem] border border-gold/25 bg-ivory p-7 text-parchment sm:p-10">
                <Quote
                  className="absolute right-7 top-7 h-12 w-12 text-gold/20"
                  strokeWidth={1}
                  aria-hidden="true"
                />
                <div className="min-h-[17rem] sm:min-h-[15rem]">
                  <AnimatePresence mode="wait" initial={false} custom={direction}>
                    <motion.figure
                      key={testimonial.id}
                      initial={{ opacity: 0, x: shouldReduce ? 0 : direction * 36 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: shouldReduce ? 0 : direction * -36 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="flex h-full flex-col"
                    >
                      <div className="flex items-center gap-1">
                        {Array.from({ length: testimonial.rating }).map((_, index) => (
                          <Star
                            key={index}
                            className="h-3 w-3 fill-gold-deep text-gold"
                            strokeWidth={0}
                          />
                        ))}
                      </div>
                      <blockquote className="mt-4 font-display text-2xl leading-[1.32] text-parchment sm:text-[1.75rem]">
                        “{testimonial.quote}”
                      </blockquote>
                      <figcaption className="mt-auto flex items-center gap-3 border-t border-gold/15 pt-5">
                        <span className="grid h-10 w-10 place-items-center rounded-full border border-gold/30 bg-gold/10 font-display text-sm text-gold">
                          {initials(testimonial.name)}
                        </span>
                        <div>
                          <p className="text-[12px] font-medium text-parchment">{testimonial.name}</p>
                          <p className="mt-0.5 text-[8px] uppercase tracking-[0.18em] text-muted">
                            {testimonial.event}
                          </p>
                        </div>
                      </figcaption>
                    </motion.figure>
                  </AnimatePresence>
                </div>

                <div className="mt-7 flex items-center justify-between gap-4 border-t border-gold/15 pt-5">
                  <div className="flex items-center gap-3">
                    <span className="font-display text-lg text-parchment">
                      {String(active + 1).padStart(2, "0")}
                    </span>
                    <span className="h-px w-6 bg-forest/20" />
                    <span className="text-[10px] tracking-[0.18em] text-muted">
                      {String(count).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {!shouldReduce ? (
                      <button
                        type="button"
                        onClick={() => setPaused((value) => !value)}
                        aria-label={paused ? "Play testimonial slideshow" : "Pause testimonial slideshow"}
                        className="grid h-9 w-9 place-items-center rounded-full border border-gold/20 text-parchment/82 transition-colors hover:border-gold hover:text-gold-light"
                      >
                        {paused ? (
                          <Play className="h-3.5 w-3.5" strokeWidth={1.6} />
                        ) : (
                          <Pause className="h-3.5 w-3.5" strokeWidth={1.6} />
                        )}
                      </button>
                    ) : null}
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous testimonial"
                      className="grid h-9 w-9 place-items-center rounded-full border border-gold/20 text-parchment/82 transition-colors hover:border-gold hover:text-gold-light"
                    >
                      <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next testimonial"
                      className="grid h-9 w-9 place-items-center rounded-full border border-gold/20 text-parchment/82 transition-colors hover:border-gold hover:text-gold-light"
                    >
                      <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-center gap-2" role="tablist" aria-label="Choose testimonial">
                {testimonials.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={index === active}
                    aria-label={`Testimonial ${index + 1}: ${item.name}`}
                    onClick={() => goTo(index)}
                    className={cn(
                      "h-1 rounded-full transition-all duration-300",
                      index === active ? "w-8 bg-gold" : "w-3 bg-parchment/20 hover:bg-parchment/40",
                    )}
                  />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
