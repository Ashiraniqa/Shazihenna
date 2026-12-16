import Image from "next/image";
import {
  ArrowUpRight,
  Crown,
  Flower2,
  Leaf,
  Palette,
  PartyPopper,
  Sparkles,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/brand-icons";
import { CornerFlourish, OrnamentDivider } from "@/components/ui/ornaments";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig, specialties } from "@/lib/site-config";
import { generalWhatsAppMessage, whatsappUrl } from "@/lib/utils";

const iconMap = {
  crown: Crown,
  flower: Flower2,
  party: PartyPopper,
  sparkles: Sparkles,
  leaf: Leaf,
  palette: Palette,
};

export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-ivory">
      <div className="pointer-events-none absolute inset-0 henna-texture opacity-40" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28 lg:py-32">
        <div className="grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          <Reveal className="relative mx-auto w-full max-w-lg lg:max-w-none">
            <div
              className="pointer-events-none absolute -inset-3 rounded-[2rem] border border-gold/30 sm:-inset-5"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-[1.5rem] bg-beige shadow-luxe">
              <Image
                src="/images/about.jpg"
                alt="Henna artist applying an intricate design on a client's hand outdoors"
                width={1600}
                height={1067}
                sizes="(max-width: 1024px) 88vw, 42vw"
                className="h-[22rem] w-full object-cover object-[center_30%] sm:h-[28rem] lg:h-[32rem]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/45 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                <div>
                  <p className="text-[9px] font-medium uppercase tracking-[0.3em] text-gold-light">
                    The hand behind the art
                  </p>
                  <p className="mt-1 font-display text-2xl text-cream">{siteConfig.artist}</p>
                </div>
                <CornerFlourish className="h-12 w-12 rotate-180 text-gold-light/70" />
              </div>
            </div>

            <div className="absolute -bottom-10 right-3 max-w-[15rem] rounded-2xl border border-gold/25 bg-cream px-5 py-4 shadow-card sm:-right-6">
              <p className="font-script text-xl leading-tight text-forest-deep">A hobby that grew wings</p>
              <p className="mt-2 text-[9px] font-medium uppercase tracking-[0.22em] text-muted">
                Est. 2018 · {siteConfig.city}
              </p>
            </div>
          </Reveal>

          <div className="pt-8 lg:pt-0">
            <SectionHeading
              eyebrow="The artist"
              title="Every line begins with a"
              accent="story."
              align="left"
              description={`I’m ${siteConfig.artist} — a henna artist, a hopeless collector of old Mughal motifs, and the hands behind ${siteConfig.name}.`}
            />

            <div className="mt-7 space-y-4 text-[15px] leading-relaxed text-muted sm:text-base">
              <Reveal delay={0.05}>
                <p>
                  I was twelve when I drew my first paisley on the back of a notebook — then on every
                  friend’s hand at every Eid. What started as a hobby at the kitchen table slowly became
                  a craft, then a calling. Today, every design is still drawn by hand and mixed with the
                  same care I gave those first little vines.
                </p>
              </Reveal>
              <Reveal delay={0.12}>
                <p>
                  The atelier is a quiet, private space for brides who want something deeply personal,
                  and for anyone who wants an hour of art, conversation and chai. I work with natural
                  henna, thoughtful composition and a firm belief that the best mehndi should feel like
                  you — not a template.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.18}>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <div>
                  <p className="font-script text-3xl text-forest-deep">{siteConfig.artist}</p>
                  <p className="mt-1 text-[9px] font-medium uppercase tracking-[0.28em] text-muted">
                    {siteConfig.role}
                  </p>
                </div>
                <span className="hidden h-10 w-px bg-gold/40 sm:block" />
                <a
                  href={whatsappUrl(generalWhatsAppMessage())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full border border-forest/20 px-5 py-3 text-[10px] font-medium uppercase tracking-[0.22em] text-forest transition-colors hover:border-gold hover:text-gold-deep"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Say hello on WhatsApp
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={1.5}
                  />
                </a>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-24 sm:mt-28">
          <SectionHeading
            eyebrow="In the studio"
            title="What I love to"
            accent="create"
            description="Six signatures, one pair of hands. Each style can be adapted to your outfit, occasion and the amount of time you have."
          />

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {specialties.map((specialty, index) => {
              const Icon = iconMap[specialty.icon];
              return (
                <Reveal key={specialty.title} delay={index * 0.06}>
                  <article className="group relative h-full overflow-hidden rounded-[1.35rem] border border-forest/10 bg-cream/70 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-gold/40 hover:bg-cream hover:shadow-card">
                    <span
                      className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full border border-gold/10 transition-transform duration-700 group-hover:scale-125"
                      aria-hidden="true"
                    />
                    <span className="grid h-11 w-11 place-items-center rounded-full border border-gold/30 bg-ivory text-gold-deep transition-colors duration-500 group-hover:bg-forest group-hover:text-gold-light">
                      <Icon className="h-5 w-5" strokeWidth={1.4} />
                    </span>
                    <h3 className="mt-5 font-display text-2xl text-forest-deep">{specialty.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{specialty.description}</p>
                    <div className="mt-5 flex items-center gap-2 text-[9px] font-medium uppercase tracking-[0.26em] text-gold-deep opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                      <span className="h-px w-6 bg-gold/60" />
                      Available by appointment
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-12 flex justify-center">
            <OrnamentDivider />
          </div>
        </div>
      </div>
    </section>
  );
}
