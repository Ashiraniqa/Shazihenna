import { ArrowUpRight, Crown, Sparkles, Users } from "lucide-react";
import { WhatsAppIcon } from "@/components/brand-icons";
import { Mandala, OrnamentDivider } from "@/components/ui/ornaments";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { offers, type OfferConfig } from "@/lib/site-config";
import { cn, offerMessage, whatsappUrl } from "@/lib/utils";

const iconMap = {
  crown: Crown,
  users: Users,
  sparkles: Sparkles,
} as const;

function OfferCard({ offer, index }: { offer: OfferConfig; index: number }) {
  const Icon = iconMap[offer.icon];
  const featured = index === 0;

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border p-7 transition-all duration-500 hover:-translate-y-1 sm:p-8",
        featured
          ? "border-gold/30 bg-forest text-parchment shadow-luxe"
          : "border-gold/15 bg-ivory text-parchment shadow-card hover:border-gold/40",
      )}
    >
      <Mandala
        className={cn(
          "pointer-events-none absolute -bottom-14 -right-12 h-48 w-48 transition-transform duration-700 group-hover:rotate-12",
          featured ? "text-gold/15" : "text-gold/10",
        )}
      />

      <div className="relative flex items-start justify-between gap-4">
        <span
          className={cn(
            "grid h-12 w-12 place-items-center rounded-full border",
            featured
              ? "border-gold/35 bg-forest/60 text-gold-light"
              : "border-gold/30 bg-forest/60 text-gold",
          )}
        >
          <Icon className="h-5 w-5" strokeWidth={1.4} />
        </span>
        <span
          className={cn(
            "rounded-full border px-3 py-1.5 text-[8px] font-medium uppercase tracking-[0.18em]",
            featured
              ? "border-gold/30 text-gold-light"
              : "border-gold/20 text-parchment/82",
          )}
        >
          {offer.tag}
        </span>
      </div>

      <div className="relative mt-7 flex flex-1 flex-col">
        <p
          className={cn(
            "text-[9px] font-medium uppercase tracking-[0.3em]",
            featured ? "text-gold/60" : "text-gold/85",
          )}
        >
          Offer {String(index + 1).padStart(2, "0")}
        </p>
        <h3
          className={cn(
            "mt-2 font-display text-3xl leading-tight",
            featured ? "text-parchment" : "text-parchment",
          )}
        >
          {offer.title}
        </h3>
        <p
          className={cn(
            "mt-3 text-[13px] leading-relaxed",
            featured ? "text-parchment/78" : "text-muted",
          )}
        >
          {offer.description}
        </p>

        <div
          className={cn(
            "mt-6 flex items-center justify-between gap-3 rounded-xl border border-dashed px-4 py-3",
            featured ? "border-gold/30 bg-forest-deep/30" : "border-gold/25 bg-beige/40",
          )}
        >
          <span
            className={cn(
              "text-[8px] uppercase tracking-[0.22em]",
              featured ? "text-parchment/45" : "text-muted",
            )}
          >
            Mention code
          </span>
          <span
            className={cn(
              "text-[11px] font-medium tracking-[0.22em]",
              featured ? "text-gold-light" : "text-parchment",
            )}
          >
            {offer.code}
          </span>
        </div>

        <a
          href={whatsappUrl(offerMessage(offer.title, offer.code))}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "mt-5 inline-flex items-center justify-between gap-3 border-t pt-4 text-[9px] font-medium uppercase tracking-[0.2em] transition-colors",
            featured
              ? "border-parchment/10 text-parchment/85 hover:text-gold-light"
              : "border-gold/15 text-parchment hover:text-gold-light",
          )}
        >
          <span className="inline-flex items-center gap-2">
            <WhatsAppIcon className="h-3.5 w-3.5" />
            Claim this offer
          </span>
          <span
            className={cn(
              "grid h-8 w-8 place-items-center rounded-full border transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
              featured ? "border-parchment/20" : "border-gold/20",
            )}
          >
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </span>
        </a>
      </div>
    </article>
  );
}

export function Offers() {
  return (
    <section id="offers" className="relative overflow-hidden bg-ivory">
      <div className="pointer-events-none absolute inset-0 henna-grid opacity-40" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -left-20 top-1/3 h-64 w-64 rounded-full bg-gold/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28 lg:py-32">
        <SectionHeading
          eyebrow="Atelier offers"
          title="Small luxuries,"
          accent="offered."
          description="A few seasonal gestures for brides, best friends and celebration weeks. Mention the code on WhatsApp so I can apply it to your quote."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {offers.map((offer, index) => (
            <Reveal key={offer.id} delay={index * 0.08}>
              <OfferCard offer={offer} index={index} />
            </Reveal>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-4">
          <OrnamentDivider />
          <p className="max-w-2xl text-center text-[11px] leading-relaxed text-muted">
            One offer per booking, applied at the artist’s discretion. Offers are confirmed directly
            on WhatsApp and cannot be combined with other promotions.
          </p>
          <a
            href="/offers#surprise"
            className="group inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.2em] text-gold transition-colors hover:text-parchment"
          >
            <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} />
            There is also a hidden gift waiting
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={1.5}
            />
          </a>
        </div>
      </div>
    </section>
  );
}
