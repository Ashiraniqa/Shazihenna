"use client";

import { ArrowRight, Check, Crown, Sparkles } from "lucide-react";
import { WhatsAppIcon } from "@/components/brand-icons";
import { useBooking } from "@/components/booking-context";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { addOns, packages, siteConfig } from "@/lib/site-config";
import { cn, whatsappUrl } from "@/lib/utils";

export function Pricing() {
  const { selectPackage } = useBooking();

  return (
    <section id="pricing" className="relative overflow-hidden bg-cream">
      <div className="pointer-events-none absolute inset-0 henna-texture opacity-50" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-32 top-24 h-80 w-80 rounded-full bg-gold/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28 lg:py-32">
        <SectionHeading
          eyebrow="Pricing"
          title="An experience for"
          accent="every occasion"
          description="Thoughtful packages, clear prices and no hidden extras. Every session includes natural henna paste, aftercare guidance and a patch test on request."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3 xl:gap-4">
          {packages.map((pkg, index) => (
            <Reveal key={pkg.id} delay={index * 0.07} className="h-full">
              <article
                className={cn(
                  "relative flex h-full flex-col rounded-[1.5rem] border p-6 transition-all duration-500 hover:-translate-y-1.5 sm:p-7",
                  pkg.popular
                    ? "border-gold/50 bg-forest text-parchment shadow-luxe xl:-translate-y-3 xl:hover:-translate-y-4"
                    : "border-gold/15 bg-ivory/80 text-parchment hover:border-gold/45 hover:shadow-card",
                )}
              >
                {pkg.popular ? (
                  <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-gold px-3.5 py-1.5 text-[8px] font-semibold uppercase tracking-[0.22em] text-[#171B19]">
                    <Crown className="h-3 w-3" strokeWidth={1.7} />
                    Most requested
                  </span>
                ) : null}

                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p
                      className={cn(
                        "text-[9px] font-medium uppercase tracking-[0.28em]",
                        pkg.popular ? "text-gold-light" : "text-gold",
                      )}
                    >
                      {pkg.duration}
                    </p>
                    <h3
                      className={cn(
                        "mt-3 font-display text-3xl leading-none",
                        pkg.popular ? "text-parchment" : "text-parchment",
                      )}
                    >
                      {pkg.name}
                    </h3>
                  </div>
                  <span
                    className={cn(
                      "font-display text-lg italic",
                      pkg.popular ? "text-parchment/45" : "text-gold/15",
                    )}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <p
                  className={cn(
                    "mt-2 text-sm leading-relaxed",
                    pkg.popular ? "text-parchment/78" : "text-muted",
                  )}
                >
                  {pkg.tagline}
                </p>

                <p
                  className={cn(
                    "mt-2 text-[13px] leading-relaxed",
                    pkg.popular ? "text-parchment/50" : "text-muted/90",
                  )}
                >
                  {pkg.description}
                </p>

                <div
                  className={cn(
                    "mt-6 flex flex-wrap items-baseline gap-2 border-y py-5",
                    pkg.popular ? "border-parchment/15" : "border-gold/15",
                  )}
                >
                  <span
                    className={cn(
                      "text-[9px] font-medium uppercase tracking-[0.22em]",
                      pkg.popular ? "text-parchment/45" : "text-muted",
                    )}
                  >
                    Pricing
                  </span>
                  <span
                    className={cn(
                      "font-display text-[1.7rem] leading-tight tracking-tight",
                      pkg.popular ? "text-gold-light" : "text-parchment",
                    )}
                  >
                    {pkg.priceLabel}
                  </span>
                </div>

                <ul className="mt-5 flex-1 space-y-3">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <span
                        className={cn(
                          "mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full",
                          pkg.popular ? "bg-gold/20 text-gold-light" : "bg-forest/60 text-gold",
                        )}
                      >
                        <Check className="h-2.5 w-2.5" strokeWidth={2.2} />
                      </span>
                      <span
                        className={cn(
                          "text-[13px] leading-snug",
                          pkg.popular ? "text-parchment/72" : "text-muted",
                        )}
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => selectPackage(pkg.id)}
                  className={cn(
                    "group mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-[10px] font-medium uppercase tracking-[0.22em] transition-colors",
                    pkg.popular
                      ? "bg-forest text-parchment hover:bg-forest-mid"
                      : "border border-gold/25 text-parchment hover:border-gold hover:bg-forest/30 hover:text-parchment",
                  )}
                >
                  Choose this package
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                    strokeWidth={1.6}
                  />
                </button>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 overflow-hidden rounded-[1.5rem] border border-gold/15 bg-beige/55">
          <div className="flex flex-col gap-6 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="flex items-center gap-2 text-[9px] font-medium uppercase tracking-[0.28em] text-gold">
                <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} />
                Little extras
              </p>
              <h3 className="mt-2 font-display text-2xl text-parchment">Add to your appointment</h3>
              <ul className="mt-4 flex flex-col gap-2 text-sm text-muted sm:flex-row sm:flex-wrap sm:gap-x-6">
                {addOns.map((addOn) => (
                  <li key={addOn} className="flex items-start gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rotate-45 bg-gold" />
                    {addOn}
                  </li>
                ))}
              </ul>
            </div>
            <a
              href={whatsappUrl(
                `Hello ${siteConfig.name}, I would like help choosing the right henna package. Could you advise me?`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-gold/25 bg-ivory px-6 py-3.5 text-[10px] font-medium uppercase tracking-[0.22em] text-parchment transition-colors hover:border-gold hover:text-gold-light"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Ask for a custom quote
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
