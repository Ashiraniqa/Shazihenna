"use client";

import Image from "next/image";
import { ArrowDown, ArrowRight, Leaf, MapPin, Sparkles, Star } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { LogoMark } from "@/components/brand-icons";
import { Mandala, OrnamentDivider } from "@/components/ui/ornaments";
import { Float, easeLuxe } from "@/components/ui/reveal";
import { siteConfig } from "@/lib/site-config";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: easeLuxe } },
};

export function Hero() {
  const shouldReduce = useReducedMotion();

  return (
    <section id="home" className="relative overflow-hidden bg-cream">
      <div className="pointer-events-none absolute inset-0 henna-texture opacity-60" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -left-40 top-24 h-[34rem] w-[34rem] rounded-full bg-beige/50 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-28 top-40 h-[26rem] w-[26rem] rounded-full bg-gold/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-28 sm:px-8 sm:pt-32 lg:pb-24 lg:pt-36">
        <div className="grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 xl:gap-16">
          <motion.div
            variants={container}
            initial={shouldReduce ? false : "hidden"}
            animate="show"
            className="relative z-10"
          >
            <motion.div variants={item} className="flex items-center gap-3">
              <span className="h-px w-10 bg-gold/70" />
              <p className="text-[10px] font-medium uppercase tracking-[0.38em] text-gold">
                {siteConfig.city} · Since 2018
              </p>
            </motion.div>

            <motion.h1
              variants={item}
              className="mt-6 text-[3.4rem] leading-[0.94] tracking-[-0.01em] text-parchment sm:text-[4.6rem] lg:text-[5.2rem] xl:text-[5.9rem]"
            >
              The art of
              <br />
              <em className="gold-text italic">henna</em>, written
              <br />
              on skin.
            </motion.h1>

            <motion.div variants={item} className="mt-7 max-w-lg">
              <p className="text-base leading-relaxed text-muted sm:text-lg">
                {siteConfig.intro}
              </p>
            </motion.div>

            <motion.div variants={item} className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="/pricing#booking"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-forest px-7 py-4 text-[11px] font-medium uppercase tracking-[0.22em] text-parchment transition-all hover:bg-forest-mid hover:shadow-luxe"
              >
                Book your session
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  strokeWidth={1.5}
                />
              </a>
              <a
                href="/about/gallery"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-gold/35 px-7 py-4 text-[11px] font-medium uppercase tracking-[0.22em] text-parchment transition-colors hover:border-gold hover:bg-gold/10 hover:text-gold-light"
              >
                Explore the gallery
                <ArrowDown
                  className="h-4 w-4 transition-transform group-hover:translate-y-0.5"
                  strokeWidth={1.5}
                />
              </a>
            </motion.div>

            <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
              {[
                { icon: Leaf, label: "100% natural paste" },
                { icon: Sparkles, label: "Bridal specialist" },
                { icon: MapPin, label: `${siteConfig.city} & beyond` },
              ].map(({ icon: Icon, label }) => (
                <span key={label} className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-parchment/75">
                  <Icon className="h-3.5 w-3.5 text-gold" strokeWidth={1.5} />
                  {label}
                </span>
              ))}
            </motion.div>

            <motion.div variants={item} className="mt-10 flex flex-wrap items-end gap-8 border-t border-gold/20 pt-7">
              {siteConfig.heroStats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-3xl text-parchment">{stat.value}</p>
                  <p className="mt-1 text-[9px] font-medium uppercase tracking-[0.28em] text-muted">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <Mandala
              className="absolute -inset-10 -z-0 text-gold/40 mandala-spin sm:-inset-16"
              opacity={0.45}
            />
            <div
              className="pointer-events-none absolute -inset-2 arch border border-gold/35 sm:-inset-4"
              aria-hidden="true"
            />

            <motion.div
              initial={shouldReduce ? false : { opacity: 0, scale: 1.06, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.2, ease: easeLuxe, delay: 0.2 }}
              className="relative"
            >
              <div className="relative arch overflow-hidden bg-forest shadow-luxe">
                <Image
                  src="/images/hero.jpg"
                  alt="Intricate henna designs on open hands of a woman in emerald green attire"
                  width={1100}
                  height={1650}
                  priority
                  sizes="(max-width: 1024px) 88vw, 44vw"
                  className="h-[30rem] w-full object-cover object-center sm:h-[38rem] lg:h-[40rem] xl:h-[44rem]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/60 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8">
                  <div>
                    <p className="text-[9px] font-medium uppercase tracking-[0.32em] text-gold-light">
                      Bridal · Editorial
                    </p>
                    <p className="mt-1 font-display text-2xl italic text-parchment">
                      The Emerald Bride
                    </p>
                  </div>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-parchment/30 text-gold-light">
                    <LogoMark className="h-6 w-6" />
                  </span>
                </div>
              </div>
            </motion.div>

            <Float
              className="absolute -left-3 top-14 hidden sm:block lg:-left-8"
              duration={7}
              distance={10}
            >
              <div className="rounded-2xl border border-gold/25 bg-ivory/95 px-4 py-3 shadow-card backdrop-blur">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-gold-deep" />
                  </span>
                  <p className="text-[9px] font-medium uppercase tracking-[0.24em] text-parchment">
                    Bridal bookings open
                  </p>
                </div>
                <p className="mt-1.5 text-[11px] text-muted">Spring & winter 2026</p>
              </div>
            </Float>

            <Float
              className="absolute -bottom-4 -right-2 hidden sm:block lg:-right-6"
              duration={9}
              distance={14}
            >
              <div className="flex items-center gap-3 rounded-2xl border border-gold/15 bg-ivory/95 px-4 py-3 shadow-card backdrop-blur">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-forest text-gold-light">
                  <Star className="h-4 w-4" strokeWidth={1.5} />
                </span>
                <div>
                  <p className="font-display text-xl leading-none text-parchment">600+</p>
                  <p className="mt-1 text-[8px] font-medium uppercase tracking-[0.22em] text-muted">
                    Happy hands
                  </p>
                </div>
              </div>
            </Float>

            <p className="absolute -bottom-8 right-4 font-script text-2xl text-gold/80 hidden sm:block">
              made by hand
            </p>
          </div>
        </div>

        <div className="mt-16 flex justify-center lg:mt-20">
          <OrnamentDivider />
        </div>
      </div>

      <div className="marquee relative overflow-hidden border-y border-gold/20 bg-forest-deep py-4">
        <div className="marquee-track flex w-max items-center gap-10">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center gap-10" aria-hidden={copy === 1}>
              {siteConfig.marquee.map((entry) => (
                <span key={`${copy}-${entry}`} className="flex items-center gap-10">
                  <span className="whitespace-nowrap font-display text-lg italic tracking-wide text-parchment/85">
                    {entry}
                  </span>
                  <span className="h-1.5 w-1.5 rotate-45 bg-gold/70" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
