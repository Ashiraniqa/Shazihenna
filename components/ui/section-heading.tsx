import { OrnamentDivider } from "@/components/ui/ornaments";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  accent?: string;
  description?: string;
  align?: "center" | "left";
  tone?: "light" | "dark";
  className?: string;
  titleClassName?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  align = "center",
  tone = "dark",
  className,
  titleClassName,
}: SectionHeadingProps) {
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      <Reveal>
        <div
          className={cn(
            "flex items-center gap-3",
            align === "center" ? "justify-center" : "justify-start",
          )}
        >
          <span className={cn("h-px w-8", isDark ? "bg-gold/60" : "bg-gold-light/60")} />
          <p
            className={cn(
              "text-[10px] font-medium uppercase tracking-[0.38em]",
              isDark ? "text-gold-deep" : "text-gold-light",
            )}
          >
            {eyebrow}
          </p>
          <span className={cn("h-px w-8", isDark ? "bg-gold/60" : "bg-gold-light/60")} />
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        <h2
          className={cn(
            "mt-4 text-4xl leading-[1.02] sm:text-5xl lg:text-[3.4rem]",
            isDark ? "text-forest-deep" : "text-cream",
            titleClassName,
          )}
        >
          {title}
          {accent ? (
            <>
              {" "}
              <em className="font-display italic gold-text">{accent}</em>
            </>
          ) : null}
        </h2>
      </Reveal>

      <Reveal delay={0.14}>
        <OrnamentDivider
          tone={isDark ? "dark" : "light"}
          className={cn("mt-6", align === "center" ? "justify-center" : "justify-start")}
        />
      </Reveal>

      {description ? (
        <Reveal delay={0.2}>
          <p
            className={cn(
              "mt-6 text-base leading-relaxed sm:text-lg",
              isDark ? "text-muted" : "text-cream/70",
              align === "center" ? "mx-auto max-w-xl" : "max-w-xl",
            )}
          >
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
