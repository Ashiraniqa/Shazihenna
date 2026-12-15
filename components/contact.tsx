import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  WhatsAppIcon,
} from "@/components/brand-icons";
import { CornerFlourish, FloralSprig, OrnamentDivider } from "@/components/ui/ornaments";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/lib/site-config";
import { generalWhatsAppMessage, whatsappUrl } from "@/lib/utils";

export function Contact() {
  const mapEmbed = `https://www.google.com/maps?q=${encodeURIComponent(
    siteConfig.mapsQuery,
  )}&output=embed`;
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    siteConfig.mapsQuery,
  )}`;

  return (
    <section id="contact" className="relative overflow-hidden bg-cream">
      <div className="pointer-events-none absolute inset-0 henna-texture opacity-40" aria-hidden="true" />
      <FloralSprig className="pointer-events-none absolute -left-10 bottom-10 h-40 w-40 text-gold/20" />
      <div
        className="pointer-events-none absolute -right-24 top-20 h-72 w-72 rounded-full bg-beige/80 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28 lg:py-32">
        <SectionHeading
          eyebrow="Contact"
          title="Come say"
          accent="hello."
          description="Questions, dates, ideas or a design you have been saving — my inbox and WhatsApp are both open."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
          <Reveal>
            <div className="relative h-full overflow-hidden rounded-[1.6rem] bg-forest p-7 text-parchment shadow-luxe sm:p-9">
              <CornerFlourish className="pointer-events-none absolute -right-5 -top-5 h-20 w-20 text-gold/30" />

              <p className="text-[9px] font-medium uppercase tracking-[0.3em] text-gold-light">
                The atelier
              </p>
              <h3 className="mt-3 font-display text-3xl leading-tight text-parchment sm:text-4xl">
                {siteConfig.area}
                <br />
                <span className="text-parchment/75">
                  {siteConfig.city}, {siteConfig.country}
                </span>
              </h3>
              <p className="mt-3 text-[11px] uppercase tracking-[0.18em] text-parchment/60">
                Private appointments only
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {siteConfig.serviceAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-full border border-gold/25 px-3 py-1.5 text-[8px] uppercase tracking-[0.16em] text-parchment/78"
                  >
                    {area}
                  </span>
                ))}
              </div>

              <OrnamentDivider tone="light" className="mt-7" />

              <div className="mt-7 space-y-1">
                <a
                  href={whatsappUrl(generalWhatsAppMessage())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-xl px-2 py-3 transition-colors hover:bg-forest-mid/40"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold/30 text-gold-light">
                    <WhatsAppIcon className="h-4 w-4" />
                  </span>
                  <span className="flex-1">
                    <span className="block text-[8px] uppercase tracking-[0.22em] text-parchment/60">
                      WhatsApp — fastest
                    </span>
                    <span className="mt-0.5 block text-sm text-parchment">{siteConfig.phoneDisplay}</span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-parchment/50 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-light"
                    strokeWidth={1.5}
                  />
                </a>

                <a
                  href={`tel:${siteConfig.phoneHref}`}
                  className="group flex items-center gap-4 rounded-xl px-2 py-3 transition-colors hover:bg-forest-mid/40"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold/30 text-gold-light">
                    <Phone className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                  <span className="flex-1">
                    <span className="block text-[8px] uppercase tracking-[0.22em] text-parchment/60">
                      Call
                    </span>
                    <span className="mt-0.5 block text-sm text-parchment">{siteConfig.phoneDisplay}</span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-parchment/50 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-light"
                    strokeWidth={1.5}
                  />
                </a>

                <a
                  href={`mailto:${siteConfig.email}`}
                  className="group flex items-center gap-4 rounded-xl px-2 py-3 transition-colors hover:bg-forest-mid/40"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold/30 text-gold-light">
                    <Mail className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                  <span className="flex-1">
                    <span className="block text-[8px] uppercase tracking-[0.22em] text-parchment/60">
                      Email
                    </span>
                    <span className="mt-0.5 block break-all text-sm text-parchment">
                      {siteConfig.email}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-parchment/50 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-light"
                    strokeWidth={1.5}
                  />
                </a>
              </div>

              <div className="mt-6 rounded-xl border border-parchment/10 bg-forest-deep/30 p-4">
                <p className="flex items-center gap-2 text-[8px] uppercase tracking-[0.22em] text-gold-light">
                  <Clock className="h-3.5 w-3.5" strokeWidth={1.5} />
                  Studio hours
                </p>
                <div className="mt-3 space-y-2">
                  {siteConfig.hours.map((entry) => (
                    <div
                      key={entry.days}
                      className="flex items-center justify-between gap-4 text-[11px] text-parchment/82"
                    >
                      <span>{entry.days}</span>
                      <span className="text-parchment/85">{entry.time}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex items-center justify-between gap-4 border-t border-parchment/10 pt-5">
                <p className="text-[9px] uppercase tracking-[0.2em] text-parchment/55">Follow the work</p>
                <div className="flex items-center gap-2">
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
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex h-full flex-col gap-6">
              <div className="relative min-h-[18rem] flex-1 overflow-hidden rounded-[1.6rem] border border-gold/15 bg-beige shadow-card">
                <iframe
                  title={`Map showing ${siteConfig.address}`}
                  src={mapEmbed}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full grayscale-[0.35] contrast-[0.95]"
                />
                <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-4 bg-gradient-to-b from-forest-deep/55 to-transparent p-5">
                  <p className="text-[9px] font-medium uppercase tracking-[0.22em] text-parchment/85">
                    Find the studio
                  </p>
                </div>
                <a
                  href={mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-ivory px-4 py-2.5 text-[9px] font-medium uppercase tracking-[0.18em] text-parchment shadow-card transition-colors hover:bg-forest-mid hover:text-parchment"
                >
                  <MapPin className="h-3.5 w-3.5 text-gold" strokeWidth={1.6} />
                  Open in Google Maps
                  <ArrowUpRight className="h-3 w-3" strokeWidth={1.6} />
                </a>
                <p className="absolute bottom-4 right-4 hidden text-[8px] uppercase tracking-[0.16em] text-parchment/50 sm:block">
                  {siteConfig.address}
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="relative overflow-hidden rounded-[1.3rem] border border-gold/15 bg-ivory p-5">
                  <p className="font-script text-xl text-gold">Prefer to write?</p>
                  <p className="mt-1 text-[12px] leading-relaxed text-muted">
                    Send an email with your date, venue and a little about the occasion.
                  </p>
                  <a
                    href={`mailto:${siteConfig.email}?subject=Henna%20booking%20enquiry`}
                    className="mt-4 inline-flex items-center gap-1.5 text-[9px] font-medium uppercase tracking-[0.18em] text-parchment transition-colors hover:text-gold-light"
                  >
                    Email the atelier
                    <ArrowUpRight className="h-3 w-3" strokeWidth={1.6} />
                  </a>
                </div>

                <div className="relative overflow-hidden rounded-[1.3rem] border border-gold/25 bg-gold/10 p-5">
                  <p className="font-script text-xl text-gold">Ready for your date?</p>
                  <p className="mt-1 text-[12px] leading-relaxed text-parchment/85">
                    Prepare a booking request and send it straight to WhatsApp.
                  </p>
                  <a
                    href="/pricing#booking"
                    className="mt-4 inline-flex items-center gap-1.5 text-[9px] font-medium uppercase tracking-[0.18em] text-parchment transition-colors hover:text-gold-light"
                  >
                    Start a booking
                    <ArrowUpRight className="h-3 w-3" strokeWidth={1.6} />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
