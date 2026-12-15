import { ArrowUpRight, BookOpen } from "lucide-react";
import { WhatsAppIcon } from "@/components/brand-icons";
import { Mandala, OrnamentDivider } from "@/components/ui/ornaments";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { books, siteConfig, type BookConfig } from "@/lib/site-config";
import { bookOrderMessage, cn, formatPKR, whatsappUrl } from "@/lib/utils";

const coverStyles = {
  emerald: {
    background: "bg-gradient-to-br from-forest via-[#104b39] to-forest-deep",
    text: "text-cream",
    muted: "text-cream/55",
    accent: "text-gold-light",
    line: "border-gold-light/25",
    ornament: "text-gold-light/45",
  },
  gold: {
    background: "bg-gradient-to-br from-[#d8bd86] via-[#c3a05c] to-[#9d7a37]",
    text: "text-forest-deep",
    muted: "text-forest/55",
    accent: "text-forest-deep",
    line: "border-forest/20",
    ornament: "text-forest/25",
  },
  rose: {
    background: "bg-gradient-to-br from-[#e4d4cc] via-[#cbb0a6] to-[#a98b80]",
    text: "text-forest-deep",
    muted: "text-forest/55",
    accent: "text-forest-deep",
    line: "border-forest/20",
    ornament: "text-forest/25",
  },
} as const;

function BookCover({ book, index }: { book: BookConfig; index: number }) {
  const style = coverStyles[book.cover];

  return (
    <div className="relative mx-auto w-[76%] sm:w-[72%]">
      <div
        className="absolute -bottom-3 left-1 right-1 h-4 rounded-b-md bg-forest/20 blur-sm"
        aria-hidden="true"
      />
      <div
        className={cn(
          "book-paper relative aspect-[3/4.35] overflow-hidden rounded-r-[6px] rounded-l-[3px] shadow-luxe transition-all duration-500 group-hover:-translate-y-2 group-hover:rotate-[-1.2deg]",
          style.background,
        )}
      >
        <div className={cn("absolute inset-2.5 border", style.line)} aria-hidden="true" />
        <div className="absolute inset-y-0 left-0 w-2.5 book-spine" aria-hidden="true" />

        <div className="relative flex h-full flex-col px-6 py-7 text-center sm:px-7 sm:py-8">
          <p className={cn("text-[6px] font-medium uppercase tracking-[0.42em]", style.accent)}>
            {siteConfig.name}
          </p>
          <div className={cn("mx-auto mt-3 h-px w-8", style.line, "border-t")} />

          <div className="mt-auto mb-auto py-4">
            <Mandala className={cn("mx-auto h-24 w-24", style.ornament)} opacity={0.9} />
            <h3 className={cn("mt-3 font-display text-[1.55rem] leading-[1.02] sm:text-3xl", style.text)}>
              {book.title}
            </h3>
            <p className={cn("mt-2 font-script text-lg leading-none", style.accent)}>{book.subtitle}</p>
          </div>

          <div className="mt-auto">
            <div className={cn("mx-auto mb-3 h-px w-10 border-t", style.line)} />
            <p className={cn("text-[6px] font-medium uppercase tracking-[0.3em]", style.muted)}>
              Design Ledger · Vol. {String(index + 1).padStart(2, "0")}
            </p>
            <p className={cn("mt-1 text-[6px] font-medium uppercase tracking-[0.3em]", style.muted)}>
              {book.pages} pages · Printed edition
            </p>
          </div>
        </div>
      </div>
      <div className="absolute right-[1px] top-2 bottom-2 w-[3px] paper-edge" aria-hidden="true" />
    </div>
  );
}

export function Books() {
  return (
    <section id="books" className="relative overflow-hidden bg-beige/45">
      <div className="pointer-events-none absolute inset-0 henna-texture opacity-40" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-24 top-16 h-72 w-72 rounded-full bg-gold/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28 lg:py-32">
        <SectionHeading
          eyebrow="Henna practice books"
          title="Take the designs"
          accent="home."
          description="Two printed collections of hand-drawn motifs, made for practice, inspiration and building your own signature style."
        />

        <div className="mt-14 grid gap-12 sm:gap-8 md:grid-cols-2 lg:mx-auto lg:max-w-5xl">
          {books.map((book, index) => (
            <Reveal key={book.id} delay={index * 0.08}>
              <article className="group flex h-full flex-col text-center">
                <BookCover book={book} index={index} />

                <div className="mt-8 flex flex-1 flex-col">
                  <p className="text-[9px] font-medium uppercase tracking-[0.28em] text-gold-deep">
                    {book.subtitle}
                  </p>
                  <h3 className="mt-2 font-display text-3xl text-forest-deep">{book.title}</h3>
                  <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-muted">
                    {book.description}
                  </p>

                  <div className="mt-5 flex items-center justify-center gap-3 text-[10px] uppercase tracking-[0.16em] text-ink/50">
                    <span className="inline-flex items-center gap-1.5">
                      <BookOpen className="h-3.5 w-3.5 text-gold-deep" strokeWidth={1.5} />
                      {book.pages} pages
                    </span>
                    <span className="h-3 w-px bg-forest/15" />
                    <span>Printed edition</span>
                  </div>

                  <div className="mt-auto">
                    <div className="mt-5 flex items-center justify-center gap-3">
                      <span className="font-display text-2xl text-forest-deep">
                        {formatPKR(book.price)}
                      </span>
                      <span className="rounded-full border border-gold/30 px-2.5 py-1 text-[8px] uppercase tracking-[0.18em] text-gold-deep">
                        {index === 0 ? "Bestseller" : "New collection"}
                      </span>
                    </div>

                    <a
                      href={whatsappUrl(bookOrderMessage(book.title, book.price))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/btn mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-forest/20 bg-cream px-5 py-3.5 text-[10px] font-medium uppercase tracking-[0.22em] text-forest transition-colors hover:border-forest hover:bg-forest hover:text-cream"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      Order on WhatsApp
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
                        strokeWidth={1.5}
                      />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center gap-4 border-t border-forest/10 pt-8 text-center">
          <OrnamentDivider />
          <p className="max-w-xl text-[11px] leading-relaxed text-muted">
            Printed books are dispatched across Pakistan. Delivery, availability and payment are
            arranged directly with the artist on WhatsApp — every order is confirmed personally before
            dispatch.
          </p>
          <a
            href={whatsappUrl(
              `Hello ${siteConfig.name}, I have a question about your henna design books. Could you help me choose one?`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] font-medium uppercase tracking-[0.2em] text-gold-deep underline decoration-gold/40 underline-offset-4 transition-colors hover:text-forest"
          >
            Ask which book is right for you
          </a>
        </div>
      </div>
    </section>
  );
}
