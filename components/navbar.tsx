"use client";

import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LogoMark } from "@/components/brand-icons";
import { navLinks, siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const shouldReduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 130, damping: 30, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled || open
          ? "border-b border-gold/15 bg-ivory/95 shadow-[0_10px_40px_-30px_rgba(0,0,0,0.45)] backdrop-blur-xl"
          : "bg-gradient-to-b from-cream/90 to-transparent",
      )}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-forest focus:px-5 focus:py-2 focus:text-sm focus:text-parchment"
      >
        Skip to content
      </a>

      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/home" className="group flex items-center gap-3" aria-label={`${siteConfig.name} home`}>
          <span className="relative grid h-11 w-11 place-items-center rounded-full border border-gold/40 text-gold transition-colors group-hover:border-gold group-hover:bg-forest group-hover:text-gold-light">
            <LogoMark className="h-7 w-7" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-2xl tracking-wide text-parchment">
              {siteConfig.shortName}
            </span>
            <span className="mt-1 text-[8px] font-medium uppercase tracking-[0.42em] text-gold">
              Henna Atelier
            </span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative rounded-full px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors",
                  isActive ? "text-parchment" : "text-parchment/72 hover:text-parchment",
                )}
              >
                {link.label}
                {isActive ? (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-x-3 -bottom-0.5 h-px bg-gold"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${siteConfig.phoneHref}`}
            aria-label={`Call ${siteConfig.name}`}
            className="hidden h-10 w-10 place-items-center rounded-full border border-gold/20 text-parchment transition-colors hover:border-gold hover:text-gold-light sm:grid"
          >
            <Phone className="h-4 w-4" strokeWidth={1.6} />
          </a>
          <Link
            href="/pricing#booking"
            className="group hidden items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-parchment transition-colors hover:bg-forest-mid sm:inline-flex"
          >
            Book a session
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={1.6}
            />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="grid h-10 w-10 place-items-center rounded-full border border-gold/20 text-parchment transition-colors hover:border-gold lg:hidden"
          >
            {open ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      <motion.div
        aria-hidden="true"
        className="h-px origin-left bg-gold/70"
        style={{ scaleX: progress }}
      />

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={shouldReduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-20 bottom-0 z-40 overflow-y-auto border-t border-gold/15 bg-cream lg:hidden"
          >
            <div className="relative mx-auto flex min-h-full max-w-xl flex-col px-6 pb-10 pt-8">
              <nav aria-label="Mobile navigation" className="flex flex-col">
                {navLinks.map((link, index) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="group flex items-center justify-between border-b border-gold/15 py-4 transition-colors hover:text-gold-light"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="text-[10px] tracking-[0.25em] text-gold">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-3xl text-parchment group-hover:text-gold-light">
                        {link.label}
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-gold" strokeWidth={1.5} />
                  </Link>
                ))}
              </nav>

              <div className="mt-8 flex flex-col gap-3">
                <Link
                  href="/pricing#booking"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-4 text-[11px] font-medium uppercase tracking-[0.25em] text-parchment"
                >
                  Book a session
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </Link>
                <a
                  href={`tel:${siteConfig.phoneHref}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/25 px-6 py-4 text-[11px] font-medium uppercase tracking-[0.25em] text-parchment"
                >
                  <Phone className="h-4 w-4" strokeWidth={1.5} />
                  {siteConfig.phoneDisplay}
                </a>
              </div>

              <p className="mt-auto pt-10 text-center text-[11px] uppercase tracking-[0.25em] text-muted">
                {siteConfig.address}
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
