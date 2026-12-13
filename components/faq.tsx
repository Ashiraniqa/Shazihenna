"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import { WhatsAppIcon } from "@/components/brand-icons";
import { CornerFlourish } from "@/components/ui/ornaments";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { faqs, siteConfig } from "@/lib/site-config";
import { cn, generalWhatsAppMessage, whatsappUrl } from "@/lib/utils";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const shouldReduce = useReducedMotion();

  return (
    <section id="faq" className="relative overflow-hidden bg-beige/35">
      <div className="pointer-events-none absolute inset-0 henna-texture opacity-30" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-28 top-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="Common questions"
              title="Before you"
              accent="book."
              description="A few details about timings, stains and how bookings work. If your question is not here, just ask — I am happy to help."
              align="left"
              className="max-w-md"
            />

            <Reveal delay={0.2}>
              <div className="relative mt-9 max-w-md overflow-hidden rounded-[1.4rem] border border-forest/10 bg-ivory p-6 shadow-card">
                <CornerFlourish className="pointer-events-none absolute -right-4 -top-4 h-16 w-16 text-gold/30" />
                <p className="font-script text-xl text-gold-deep">Still deciding?</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Send a message with your date and I will let you know what is possible.
                </p>
                <a
                  href={whatsappUrl(generalWhatsAppMessage())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-forest px-5 py-3 text-[9px] font-medium uppercase tracking-[0.2em] text-cream transition-colors hover:bg-forest-deep"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5" />
                  Ask {siteConfig.artist.split(" ")[0]} on WhatsApp
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.08}>
            <div className="border-t border-forest/15">
              {faqs.map((faq, index) => {
                const isOpen = openIndex === index;
                const panelId = `faq-panel-${index}`;
                const buttonId = `faq-button-${index}`;

                return (
                  <div key={faq.question} className="border-b border-forest/15">
                    <h3>
                      <button
                        type="button"
                        id={buttonId}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenIndex(isOpen ? null : index)}
                        className="group flex w-full items-center gap-4 py-5 text-left sm:gap-6 sm:py-6"
                      >
                        <span
                          className={cn(
                            "font-display text-sm transition-colors",
                            isOpen ? "text-gold-deep" : "text-gold-deep/45",
                          )}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={cn(
                            "flex-1 font-display text-xl leading-snug transition-colors sm:text-[1.4rem]",
                            isOpen ? "text-forest-deep" : "text-forest/85 group-hover:text-forest-deep",
                          )}
                        >
                          {faq.question}
                        </span>
                        <span
                          className={cn(
                            "grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-300",
                            isOpen
                              ? "rotate-45 border-gold bg-gold/15 text-gold-deep"
                              : "border-forest/20 text-forest/50 group-hover:border-gold/60 group-hover:text-gold-deep",
                          )}
                        >
                          <Plus className="h-3.5 w-3.5" strokeWidth={1.6} />
                        </span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={shouldReduce ? false : { height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={shouldReduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-2xl pb-6 pl-8 pr-10 text-sm leading-relaxed text-muted sm:pl-11">
                            {faq.answer}
                          </p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
