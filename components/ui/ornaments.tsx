import { cn } from "@/lib/utils";

export function OrnamentDivider({
  className,
  tone = "dark",
}: {
  className?: string;
  tone?: "dark" | "light";
}) {
  const line = tone === "light" ? "bg-parchment/30" : "bg-gold/45";
  const dot = tone === "light" ? "bg-gold-light" : "bg-gold";

  return (
    <div className={cn("flex items-center gap-3", className)} aria-hidden="true">
      <span className={cn("h-px w-12 sm:w-16", line)} />
      <span className={cn("h-1 w-1 rotate-45", dot)} />
      <span className={cn("h-1.5 w-1.5 rotate-45", dot)} />
      <span className={cn("h-1 w-1 rotate-45", dot)} />
      <span className={cn("h-px w-12 sm:w-16", line)} />
    </div>
  );
}

export function Mandala({
  className,
  opacity = 0.5,
}: {
  className?: string;
  opacity?: number;
}) {
  const petals = Array.from({ length: 16 }, (_, index) => index * 22.5);

  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none", className)}
      style={{ opacity }}
    >
      <circle cx="200" cy="200" r="196" stroke="currentColor" strokeWidth="0.7" />
      <circle cx="200" cy="200" r="170" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 6" />
      <circle cx="200" cy="200" r="132" stroke="currentColor" strokeWidth="0.5" />
      <circle cx="200" cy="200" r="72" stroke="currentColor" strokeWidth="0.5" strokeDasharray="1 5" />
      <circle cx="200" cy="200" r="34" stroke="currentColor" strokeWidth="0.5" />
      {petals.map((angle) => (
        <g key={angle} transform={`rotate(${angle} 200 200)`}>
          <path
            d="M200 28c20 28 20 52 0 84-20-32-20-56 0-84Z"
            stroke="currentColor"
            strokeWidth="0.7"
          />
          <path
            d="M200 68c9 16 9 30 0 48-9-18-9-32 0-48Z"
            stroke="currentColor"
            strokeWidth="0.45"
          />
          <circle cx="200" cy="22" r="1.6" fill="currentColor" />
        </g>
      ))}
      {petals.map((angle) => (
        <g key={`inner-${angle}`} transform={`rotate(${angle + 11.25} 200 200)`}>
          <path d="M200 132c10 12 10 24 0 38-10-14-10-26 0-38Z" stroke="currentColor" strokeWidth="0.5" />
        </g>
      ))}
    </svg>
  );
}

export function FloralSprig({
  className,
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none", className)}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <path
        d="M14 206C48 152 76 102 118 68c24-19 47-34 84-46"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <path d="M56 153c-18-8-30-1-35 16 18 7 30 1 35-16Z" stroke="currentColor" strokeWidth="0.8" />
      <path d="M83 121c-3-19 7-29 24-30 2 18-8 28-24 30Z" stroke="currentColor" strokeWidth="0.8" />
      <path d="M112 88c-1-18 9-27 25-26 0 17-9 26-25 26Z" stroke="currentColor" strokeWidth="0.8" />
      <path d="M146 58c1-16 11-24 26-21-1 15-11 23-26 21Z" stroke="currentColor" strokeWidth="0.8" />
      <path d="M100 118c13-13 26-12 36 2-14 12-27 12-36-2Z" stroke="currentColor" strokeWidth="0.8" />
      <path d="M137 89c14-11 26-8 34 7-15 10-27 7-34-7Z" stroke="currentColor" strokeWidth="0.8" />
      <circle cx="179" cy="36" r="2" fill="currentColor" opacity="0.7" />
      <circle cx="58" cy="141" r="1.5" fill="currentColor" opacity="0.6" />
      <circle cx="122" cy="62" r="1.5" fill="currentColor" opacity="0.6" />
    </svg>
  );
}

export function CornerFlourish({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none", className)}
    >
      <path d="M2 118V52C2 25 25 2 52 2h66" stroke="currentColor" strokeWidth="0.9" />
      <path d="M12 118V52C12 30 30 12 52 12h66" stroke="currentColor" strokeWidth="0.5" opacity="0.6" />
      <path d="M12 56c18 0 30 12 30 30" stroke="currentColor" strokeWidth="0.6" />
      <path d="M56 12c0 18 12 30 30 30" stroke="currentColor" strokeWidth="0.6" />
      <circle cx="51" cy="51" r="2" fill="currentColor" />
    </svg>
  );
}
