import { ArrowUp, MapPin, Phone } from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  LogoMark,
  WhatsAppIcon,
} from "@/components/brand-icons";
import { Mandala, OrnamentDivider } from "@/components/ui/ornaments";
import { navLinks, siteConfig } from "@/lib/site-config";
import { generalWhatsAppMessage, whatsappUrl } from "@/lib/utils";

const serviceLinks = [
  { label: "Bridal henna", href: "#pricing" },
  { label: "Mughal & traditional", href: "#gallery" },
  { label: "Arabic & modern", href: "#gallery" },
  { label: "Party & events", href: "#pricing" },
  { label: "Practice books", href: "#books" },
];

export function Footer() {
  const year = siteConfig.copyrightYear;

  return (
    <footer className="relative overflow-hidden bg-forest-deep text-parchment">
      <Mandala className="pointer-events-none absolute -bottom-52 -right-40 h-[36rem] w-[36rem] text-gold/10 mandala-spin" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
      <div className="pointer-events-none absolute inset-0 henna-texture opacity-10" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-5 pb-8 pt-16 sm:px-8 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_0.8fr_0.8fr_1fr] lg:gap-8">
          <div>
            <a href="/home" className="group inline-flex items-center gap-3">
              <LogoMark className="h-11 w-11 text-gold-light transition-transform duration-500 group-hover:rotate-45" />
              <span>
                <span className="block font-display text-2xl leading-none text-parchment">
                  {siteConfig.name}
                </span>
                <span className="mt-1 block text-[8px] uppercase tracking-[0.28em] text-gold-light/70">
                  {siteConfig.tagline}
                </span>
              </span>
            </a>
            <p className="mt-5 max-w-sm text-[13px] leading-relaxed text-parchment/50">
              Hand-drawn bridal and celebration henna, made slowly with natural paste in{" "}
              {siteConfig.city}. Every design is drawn for the hands it will live on.
            </p>

            <div className="mt-6 flex items-center gap-2">
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${siteConfig.name} on Instagram`}
                className="grid h-9 w-9 place-items-center rounded-full border border-parchment/15 text-parchment/78 transition-colors hover:border-gold hover:text-gold-light"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${siteConfig.name} on Facebook`}
                className="grid h-9 w-9 place-items-center rounded-full border border-parchment/15 text-parchment/78 transition-colors hover:border-gold hover:text-gold-light"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
              <a
                href={whatsappUrl(generalWhatsAppMessage())}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Message ${siteConfig.name} on WhatsApp`}
                className="grid h-9 w-9 place-items-center rounded-full border border-parchment/15 text-parchment/78 transition-colors hover:border-gold hover:text-gold-light"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <p className="text-[8px] font-medium uppercase tracking-[0.26em] text-gold-light/70">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[12px] text-parchment/72 transition-colors hover:text-gold-light"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[8px] font-medium uppercase tracking-[0.26em] text-gold-light/70">
              Services
            </p>
            <ul className="mt-4 space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[12px] text-parchment/72 transition-colors hover:text-gold-light"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[8px] font-medium uppercase tracking-[0.26em] text-gold-light/70">
              Visit
            </p>
            <address className="mt-4 space-y-3 not-italic">
              <p className="flex items-start gap-2.5 text-[12px] leading-relaxed text-parchment/72">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold/70" strokeWidth={1.5} />
                {siteConfig.address}
              </p>
              <a
                href={`tel:${siteConfig.phoneHref}`}
                className="flex items-start gap-2.5 text-[12px] text-parchment/72 transition-colors hover:text-gold-light"
              >
                <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold/70" strokeWidth={1.5} />
                {siteConfig.phoneDisplay}
              </a>
            </address>

            <div className="mt-5 rounded-xl border border-parchment/10 bg-forest/40 p-3.5">
              {siteConfig.hours.map((entry) => (
                <div key={entry.days} className="text-[10px] leading-relaxed text-parchment/45">
                  <span className="text-parchment/85">{entry.days}</span>
                  <br />
                  {entry.time}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12">
          <OrnamentDivider tone="light" className="justify-center" />
        </div>

        <div className="mt-7 flex flex-col items-center justify-between gap-4 border-t border-parchment/10 pt-6 sm:flex-row">
          <p className="text-center text-[9px] uppercase tracking-[0.18em] text-parchment/50 sm:text-left">
            © {year} {siteConfig.name} · Natural henna, patch test on request
          </p>
          <div className="flex items-center gap-5">
            <p className="hidden text-[9px] uppercase tracking-[0.18em] text-parchment/45 sm:block">
              Made in {siteConfig.city}
            </p>
            <a
              href="#main-content"
              className="group inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-parchment/60 transition-colors hover:text-gold-light"
            >
              Back to top
              <span className="grid h-7 w-7 place-items-center rounded-full border border-parchment/15 transition-colors group-hover:border-gold/50">
                <ArrowUp className="h-3 w-3" strokeWidth={1.6} />
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
