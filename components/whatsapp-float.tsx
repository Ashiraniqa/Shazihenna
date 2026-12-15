"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { WhatsAppIcon } from "@/components/brand-icons";
import { generalWhatsAppMessage, whatsappUrl } from "@/lib/utils";
import { siteConfig } from "@/lib/site-config";

export function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);
  const shouldReduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          initial={shouldReduce ? false : { opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={shouldReduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.9 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-5 right-5 z-40 sm:bottom-7 sm:right-7"
        >
          <a
            href={whatsappUrl(generalWhatsAppMessage())}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Chat with ${siteConfig.name} on WhatsApp`}
            className="group relative flex items-center gap-0 rounded-full bg-forest p-3.5 text-parchment shadow-[0_18px_40px_-18px_rgba(0,0,0,0.45)] transition-all duration-300 hover:bg-forest-mid sm:hover:gap-2.5 sm:hover:pr-5"
          >
            <span
              className="absolute inset-0 rounded-full bg-forest-mid/35 animate-ping motion-reduce:animate-none"
              aria-hidden="true"
            />
            <span className="relative grid h-6 w-6 place-items-center">
              <WhatsAppIcon className="h-6 w-6" />
            </span>
            <span className="relative hidden max-w-0 overflow-hidden whitespace-nowrap text-[9px] font-medium uppercase tracking-[0.16em] transition-[max-width] duration-300 group-hover:max-w-[9rem] sm:block">
              Chat with {siteConfig.artist.split(" ")[0]}
            </span>
          </a>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
