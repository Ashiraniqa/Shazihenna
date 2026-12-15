"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Gift, RotateCcw, Sparkles } from "lucide-react";
import { WhatsAppIcon } from "@/components/brand-icons";
import { CornerFlourish, Mandala, OrnamentDivider } from "@/components/ui/ornaments";
import { Reveal } from "@/components/ui/reveal";
import { scratchOffer, siteConfig } from "@/lib/site-config";
import { offerMessage, whatsappUrl } from "@/lib/utils";

const REVEAL_THRESHOLD = 0.46;
const BRUSH_RADIUS = 26;

export function ScratchReveal() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const lastCheckRef = useRef(0);
  const revealedRef = useRef(false);
  const scratchCountRef = useRef(0);

  const [started, setStarted] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [progress, setProgress] = useState(0);
  const shouldReduce = useReducedMotion();

  useEffect(() => {
    revealedRef.current = revealed;
  }, [revealed]);

  const paintFoil = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);

    const context = canvas.getContext("2d");
    if (!context) return;
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    scratchCountRef.current = 0;

    const width = rect.width;
    const height = rect.height;
    const base = context.createLinearGradient(0, 0, width, height);
    base.addColorStop(0, "#8c6a2f");
    base.addColorStop(0.28, "#c3a05c");
    base.addColorStop(0.5, "#e7d3a8");
    base.addColorStop(0.72, "#b8944f");
    base.addColorStop(1, "#977235");
    context.fillStyle = base;
    context.fillRect(0, 0, width, height);

    const glow = context.createRadialGradient(
      width * 0.32,
      height * 0.18,
      0,
      width * 0.32,
      height * 0.18,
      Math.max(width, height) * 0.85,
    );
    glow.addColorStop(0, "rgba(255, 250, 235, 0.45)");
    glow.addColorStop(0.45, "rgba(255, 245, 215, 0.08)");
    glow.addColorStop(1, "rgba(60, 40, 10, 0.28)");
    context.fillStyle = glow;
    context.fillRect(0, 0, width, height);

    context.strokeStyle = "rgba(255, 255, 255, 0.11)";
    context.lineWidth = 0.7;
    for (let x = -height; x < width; x += 16) {
      context.beginPath();
      context.moveTo(x, 0);
      context.lineTo(x + height, height);
      context.stroke();
    }

    context.strokeStyle = "rgba(70, 48, 12, 0.08)";
    for (let x = -height; x < width; x += 16) {
      context.beginPath();
      context.moveTo(x + 4, 0);
      context.lineTo(x + height + 4, height);
      context.stroke();
    }

    for (let index = 0; index < 180; index += 1) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      const radius = Math.random() * 1.4 + 0.3;
      context.fillStyle =
        Math.random() > 0.5 ? "rgba(255, 255, 255, 0.22)" : "rgba(90, 62, 20, 0.18)";
      context.beginPath();
      context.arc(x, y, radius, 0, Math.PI * 2);
      context.fill();
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    paintFoil();

    const observer = new ResizeObserver(() => {
      if (!revealedRef.current && !drawingRef.current) {
        paintFoil();
      }
    });
    if (canvas.parentElement) observer.observe(canvas.parentElement);
    return () => observer.disconnect();
  }, [paintFoil]);

  const measureProgress = useCallback((force = false) => {
    const now = performance.now();
    if (!force && now - lastCheckRef.current < 160) return;
    lastCheckRef.current = now;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const data = context.getImageData(0, 0, canvas.width, canvas.height).data;
    let clear = 0;
    let total = 0;
    for (let index = 3; index < data.length; index += 4 * 24) {
      total += 1;
      if (data[index] < 40) clear += 1;
    }

    const ratio = total === 0 ? 0 : clear / total;
    setProgress(ratio);
    if (ratio >= REVEAL_THRESHOLD) {
      setRevealed(true);
      setProgress(1);
      drawingRef.current = false;
      lastPointRef.current = null;
    }
  }, []);

  const scratch = (x: number, y: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    context.globalCompositeOperation = "destination-out";
    context.lineWidth = BRUSH_RADIUS * 2;
    context.lineCap = "round";
    context.lineJoin = "round";

    const last = lastPointRef.current;
    if (last) {
      context.beginPath();
      context.moveTo(last.x, last.y);
      context.lineTo(x, y);
      context.stroke();
    }

    context.beginPath();
    context.arc(x, y, BRUSH_RADIUS, 0, Math.PI * 2);
    context.fill();
    context.globalCompositeOperation = "source-over";
    lastPointRef.current = { x, y };
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    if (revealed) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drawingRef.current = true;
    setStarted(true);
    const rect = event.currentTarget.getBoundingClientRect();
    const point = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    lastPointRef.current = null;
    scratch(point.x, point.y);
    scratchCountRef.current += 1;
    measureProgress(true);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current || revealed) return;
    const rect = event.currentTarget.getBoundingClientRect();
    scratch(event.clientX - rect.left, event.clientY - rect.top);
    scratchCountRef.current += 1;
    if (scratchCountRef.current % 4 === 0) measureProgress();
  };

  const endStroke = () => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    lastPointRef.current = null;
    measureProgress(true);
  };

  const handleReveal = () => {
    setStarted(true);
    setRevealed(true);
    setProgress(1);
  };

  const handleReset = () => {
    setRevealed(false);
    setStarted(false);
    setProgress(0);
    drawingRef.current = false;
    lastPointRef.current = null;
    lastCheckRef.current = 0;
    paintFoil();
  };

  return (
    <section id="surprise" className="relative overflow-hidden bg-forest-deep text-parchment">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.16]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 10%, rgba(231,211,168,0.35), transparent 38%), radial-gradient(circle at 85% 80%, rgba(195,160,92,0.28), transparent 42%)",
        }}
      />
      <Mandala className="pointer-events-none absolute -left-40 top-1/2 h-[34rem] w-[34rem] -translate-y-1/2 text-gold/10 mandala-spin" />
      <Mandala className="pointer-events-none absolute -right-48 top-10 h-[28rem] w-[28rem] text-gold/10 mandala-spin-reverse" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 py-24 sm:px-8 sm:py-28 lg:grid-cols-[1fr_0.92fr] lg:gap-20 lg:py-32">
        <Reveal>
          <div className="max-w-xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold/60" />
              <p className="text-[10px] font-medium uppercase tracking-[0.34em] text-gold-light">
                {scratchOffer.eyebrow}
              </p>
            </div>
            <h2 className="mt-5 text-4xl leading-[1.02] sm:text-5xl lg:text-[3.6rem]">
              Something gold
              <br />
              is <em className="gold-text italic">waiting.</em>
            </h2>
            <OrnamentDivider tone="light" className="mt-6" />
            <p className="mt-6 text-sm leading-relaxed text-parchment/78 sm:text-[15px]">
              {scratchOffer.description}
            </p>

            <ul className="mt-8 space-y-3.5">
              {[
                { icon: Sparkles, text: "One hidden reward, sealed under gold foil." },
                { icon: Gift, text: "Claim it on WhatsApp when you book your first session." },
                { icon: WhatsAppIcon, text: "No payment or sign-up needed to scratch." },
              ].map((item) => (
                <li key={item.text} className="flex items-start gap-3 text-[13px] text-parchment/85">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-gold/30 text-gold-light">
                    <item.icon className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </span>
                  {item.text}
                </li>
              ))}
            </ul>

            <p className="mt-8 border-l border-gold/30 pl-4 font-display text-lg italic leading-relaxed text-parchment/72">
              “The best gifts are the ones you uncover slowly.”
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.12} className="relative">
          <div className="relative mx-auto max-w-md">
            <CornerFlourish className="pointer-events-none absolute -left-6 -top-8 h-16 w-16 -scale-x-100 text-gold/40" />
            <CornerFlourish className="pointer-events-none absolute -bottom-8 -right-6 h-16 w-16 -scale-y-100 text-gold/40" />

            <div className="rounded-[1.4rem] border border-gold/25 bg-forest/60 p-2 shadow-luxe">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1rem] bg-forest">
                <Image
                  src={scratchOffer.image}
                  alt={scratchOffer.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 90vw, 34rem"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-b from-forest-deep/55 via-forest-deep/35 to-forest-deep/85"
                  aria-hidden="true"
                />

                <div className="absolute inset-0 flex flex-col items-center justify-between px-7 py-9 text-center">
                  <div>
                    <p className="text-[8px] font-medium uppercase tracking-[0.4em] text-gold-light/80">
                      {siteConfig.name}
                    </p>
                    <div className="mx-auto mt-3 h-px w-10 bg-gold/40" />
                  </div>

                  <motion.div
                    initial={false}
                    animate={
                      revealed && !shouldReduce ? { opacity: 1, y: 0, scale: 1 } : { opacity: 1 }
                    }
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="font-script text-2xl text-gold-light">A hidden gift</p>
                    <p className="mt-3 font-display text-4xl leading-none text-parchment sm:text-5xl">
                      {scratchOffer.reward}
                    </p>
                    <div className="mx-auto mt-4 h-px w-12 bg-gold/40" />
                    <p className="mx-auto mt-4 max-w-[15rem] text-[11px] leading-relaxed text-parchment/82">
                      {scratchOffer.rewardDetail}
                    </p>
                    <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-2">
                      <span className="text-[8px] uppercase tracking-[0.2em] text-parchment/50">Code</span>
                      <span className="text-[11px] font-medium tracking-[0.24em] text-gold-light">
                        {scratchOffer.code}
                      </span>
                    </div>
                  </motion.div>

                  <p className="text-[7px] font-medium uppercase tracking-[0.34em] text-parchment/55">
                    One gift per guest · Session value applies
                  </p>
                </div>

                <canvas
                  ref={canvasRef}
                  aria-hidden="true"
                  className={`scratch-canvas absolute inset-0 h-full w-full transition-opacity duration-700 ${
                    revealed ? "pointer-events-none opacity-0" : "opacity-100"
                  }`}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={endStroke}
                  onPointerCancel={endStroke}
                  onPointerLeave={endStroke}
                />

                {!revealed ? (
                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-8 text-center">
                    <motion.div
                      animate={started ? { opacity: 0.35, scale: 0.96 } : { opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4 }}
                    >
                      <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-[#5c4318]/30 bg-[#f7e8c4]/20 text-[#4a3510]">
                        <Sparkles className="h-6 w-6" strokeWidth={1.2} />
                      </span>
                      <p className="mt-5 font-display text-3xl text-[#3f2d0c] drop-shadow-sm">
                        Scratch the gold
                      </p>
                      <p className="mt-2 text-[10px] font-medium uppercase tracking-[0.22em] text-[#5a4114]/70">
                        Use your mouse or finger
                      </p>
                    </motion.div>
                  </div>
                ) : null}

                <AnimatePresence>
                  {revealed ? (
                    <motion.div
                      initial={shouldReduce ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="pointer-events-none absolute inset-0 rounded-[1rem] ring-1 ring-inset ring-gold/40"
                    />
                  ) : null}
                </AnimatePresence>
              </div>
            </div>

            <div className="mx-auto mt-5 h-1 w-full max-w-xs overflow-hidden rounded-full bg-parchment/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-gold-deep via-gold-light to-gold transition-[width] duration-200"
                style={{ width: `${Math.max(progress * 100, started ? 4 : 0)}%` }}
              />
            </div>
            <p className="mt-2 text-center text-[9px] uppercase tracking-[0.22em] text-parchment/55">
              {revealed ? "Reward revealed" : started ? "Keep scratching" : "Gold foil sealed"}
            </p>

            <div className="mt-6 flex flex-col items-center gap-3">
              <AnimatePresence mode="wait">
                {revealed ? (
                  <motion.div
                    key="claimed"
                    initial={shouldReduce ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex w-full flex-col items-center gap-4"
                  >
                    <a
                      href={whatsappUrl(offerMessage(`${scratchOffer.title} reward`, scratchOffer.code))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full max-w-xs items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-[10px] font-medium uppercase tracking-[0.22em] text-parchment transition-colors hover:bg-forest-mid"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      Claim on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-1.5 text-[9px] uppercase tracking-[0.18em] text-parchment/60 transition-colors hover:text-gold-light"
                    >
                      <RotateCcw className="h-3 w-3" strokeWidth={1.6} />
                      Seal it again
                    </button>
                  </motion.div>
                ) : (
                  <motion.button
                    key="fallback"
                    type="button"
                    onClick={handleReveal}
                    initial={false}
                    exit={{ opacity: 0 }}
                    className="inline-flex items-center gap-2 rounded-full border border-parchment/20 px-5 py-2.5 text-[9px] font-medium uppercase tracking-[0.2em] text-parchment/72 transition-colors hover:border-gold/60 hover:text-gold-light"
                  >
                    <Gift className="h-3.5 w-3.5" strokeWidth={1.5} />
                    Reveal without scratching
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
