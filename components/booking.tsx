"use client";

import type { ChangeEvent, FormEvent, ReactNode } from "react";
import { useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  Check,
  ChevronDown,
  CircleCheck,
  Clock,
  Copy,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
  User,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/brand-icons";
import { useBooking } from "@/components/booking-context";
import { OrnamentDivider } from "@/components/ui/ornaments";
import { Reveal } from "@/components/ui/reveal";
import {
  bookingConfig,
  packages,
  siteConfig,
} from "@/lib/site-config";
import {
  buildBookingMessage,
  cn,
  copyText,
  emptyBooking,
  formatPackagePrice,
  generalWhatsAppMessage,
  todayInputValue,
  validateBooking,
  whatsappUrl,
  type BookingErrors,
  type BookingFormValues,
} from "@/lib/utils";

const fieldBase =
  "w-full rounded-xl border bg-cream/80 px-4 py-3 text-sm text-ink placeholder:text-muted/55 transition-colors focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/15";

const subscribeNoop = () => () => {};

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-[11px] leading-snug text-[#9d2f2f]">
      {message}
    </p>
  );
}

function Label({ htmlFor, children }: { htmlFor: string; children: ReactNode }) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-1.5 flex items-center gap-1 text-[9px] font-medium uppercase tracking-[0.22em] text-ink/60"
    >
      {children}
      <span className="text-gold-deep">*</span>
    </label>
  );
}

const steps = [
  {
    title: "Share your details",
    copy: "Tell me about your occasion, preferred date and the style you have in mind.",
  },
  {
    title: "Receive availability",
    copy: "I reply on WhatsApp within 24 hours, Monday to Saturday, with availability and any questions.",
  },
  {
    title: "Confirm directly",
    copy: "Your date is reserved only after we confirm together on WhatsApp. No payment is taken here.",
  },
];

export function Booking() {
  const { selectedPackageId, clearSelection } = useBooking();
  const [values, setValues] = useState<BookingFormValues>(emptyBooking);
  const [errors, setErrors] = useState<BookingErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const shouldReduce = useReducedMotion();
  const minDate = useSyncExternalStore(subscribeNoop, todayInputValue, () => "");

  const effectivePackageId = selectedPackageId || values.packageId;
  const chosenPackage = packages.find((pkg) => pkg.id === effectivePackageId);
  const packageError = effectivePackageId ? undefined : errors.packageId;

  const update =
    (field: keyof BookingFormValues) =>
    (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const value = event.target.value;
      setValues((previous) => ({ ...previous, [field]: value }));
      if (errors[field]) {
        setErrors((previous) => ({ ...previous, [field]: undefined }));
      }
    };

  const handlePackageChange = (event: ChangeEvent<HTMLSelectElement>) => {
    clearSelection();
    setValues((previous) => ({ ...previous, packageId: event.target.value }));
    setErrors((previous) => ({ ...previous, packageId: undefined }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const resolvedValues = { ...values, packageId: effectivePackageId };
    const nextErrors = validateBooking(resolvedValues);
    setErrors(nextErrors);

    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      document.getElementById(`booking-${firstError}`)?.focus();
      return;
    }

    setSubmittedMessage(buildBookingMessage(resolvedValues));
    setCopied(false);
    setSubmitted(true);
  };

  const handleEdit = () => {
    setSubmitted(false);
    setCopied(false);
  };

  const handleStartOver = () => {
    setValues(emptyBooking);
    setErrors({});
    setSubmitted(false);
    setSubmittedMessage("");
    setCopied(false);
    clearSelection();
  };

  const handleCopy = async () => {
    try {
      await copyText(submittedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="booking" className="relative overflow-hidden bg-ivory">
      <div className="pointer-events-none absolute inset-0 henna-texture opacity-40" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -left-32 bottom-10 h-80 w-80 rounded-full bg-beige/70 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28 lg:py-32">
        <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-10">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <div className="relative overflow-hidden rounded-[1.75rem] bg-forest p-7 text-cream shadow-luxe sm:p-9">
              <div
                className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full border border-gold/20"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full border border-gold/15"
                aria-hidden="true"
              />

              <div className="relative">
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-gold/60" />
                  <p className="text-[10px] font-medium uppercase tracking-[0.34em] text-gold-light">
                    Booking
                  </p>
                </div>
                <h2 className="mt-4 text-4xl leading-[1.02] sm:text-5xl">
                  Let’s save
                  <br />
                  <em className="gold-text italic">your date.</em>
                </h2>
                <OrnamentDivider tone="light" className="mt-6" />
                <p className="mt-6 max-w-sm text-sm leading-relaxed text-cream/65">
                  Share a few details and I’ll prepare a WhatsApp message for you. It takes a minute —
                  and nothing is confirmed until we speak.
                </p>

                <div className="mt-8 space-y-5 border-t border-cream/10 pt-7">
                  {steps.map((step, index) => (
                    <div key={step.title} className="flex gap-3.5">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-gold/35 font-display text-xs text-gold-light">
                        {index + 1}
                      </span>
                      <div>
                        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-cream">
                          {step.title}
                        </p>
                        <p className="mt-1 text-[12px] leading-relaxed text-cream/55">{step.copy}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 rounded-xl border border-gold/20 bg-forest-deep/40 p-4">
                  <p className="flex items-start gap-2 text-[11px] leading-relaxed text-cream/60">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" strokeWidth={1.5} />
                    {siteConfig.bookingNote}
                  </p>
                </div>

                <div className="mt-6 flex flex-col gap-2 sm:flex-row">
                  <a
                    href={`tel:${siteConfig.phoneHref}`}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-cream/20 px-4 py-2.5 text-[9px] font-medium uppercase tracking-[0.18em] text-cream/80 transition-colors hover:border-gold hover:text-gold-light"
                  >
                    <Phone className="h-3.5 w-3.5" strokeWidth={1.5} />
                    Call
                  </a>
                  <a
                    href={whatsappUrl(generalWhatsAppMessage())}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-cream/20 px-4 py-2.5 text-[9px] font-medium uppercase tracking-[0.18em] text-cream/80 transition-colors hover:border-gold hover:text-gold-light"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-[1.75rem] border border-forest/10 bg-cream p-6 shadow-card sm:p-9">
              <AnimatePresence mode="wait" initial={false}>
                {submitted ? (
                  <motion.div
                    key="booking-success"
                    initial={shouldReduce ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
                    transition={{ duration: 0.35 }}
                    aria-live="polite"
                  >
                    <div className="flex items-start gap-4">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gold/15 text-gold-deep">
                        <CircleCheck className="h-6 w-6" strokeWidth={1.4} />
                      </span>
                      <div>
                        <p className="text-[9px] font-medium uppercase tracking-[0.28em] text-gold-deep">
                          Message prepared
                        </p>
                        <h3 className="mt-1 font-display text-3xl text-forest-deep">
                          One last step to send
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted">
                          This is a request, not a confirmed booking. Open WhatsApp to send your
                          details and I’ll reply with availability.
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 rounded-2xl border border-gold/20 bg-beige/40 p-4 sm:p-5">
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-[9px] font-medium uppercase tracking-[0.24em] text-ink/50">
                          Your message preview
                        </p>
                        <button
                          type="button"
                          onClick={handleCopy}
                          className="inline-flex items-center gap-1.5 rounded-full border border-forest/15 px-3 py-1.5 text-[9px] font-medium uppercase tracking-[0.16em] text-forest transition-colors hover:border-gold hover:text-gold-deep"
                        >
                          {copied ? (
                            <Check className="h-3 w-3" strokeWidth={2} />
                          ) : (
                            <Copy className="h-3 w-3" strokeWidth={1.6} />
                          )}
                          {copied ? "Copied" : "Copy"}
                        </button>
                      </div>
                      <pre className="mt-3 max-h-72 overflow-y-auto whitespace-pre-wrap font-body text-[12px] leading-relaxed text-ink/75">
                        {submittedMessage}
                      </pre>
                    </div>

                    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                      <a
                        href={whatsappUrl(submittedMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#1f7a52] px-6 py-3.5 text-[10px] font-medium uppercase tracking-[0.22em] text-white transition-colors hover:bg-[#176142]"
                      >
                        <WhatsAppIcon className="h-4 w-4" />
                        Open WhatsApp
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                          strokeWidth={1.6}
                        />
                      </a>
                      <button
                        type="button"
                        onClick={handleEdit}
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-forest/20 px-6 py-3.5 text-[10px] font-medium uppercase tracking-[0.22em] text-forest transition-colors hover:border-gold hover:text-gold-deep"
                      >
                        Edit details
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={handleStartOver}
                      className="mt-4 text-[10px] uppercase tracking-[0.18em] text-muted underline decoration-gold/40 underline-offset-4 transition-colors hover:text-forest"
                    >
                      Start a new request
                    </button>

                    {chosenPackage ? (
                      <div className="mt-6 flex items-center justify-between gap-3 rounded-xl border border-forest/10 px-4 py-3 text-[11px] text-muted">
                        <span>
                          Selected: <span className="text-forest">{chosenPackage.name}</span> ·{" "}
                          {chosenPackage.duration}
                        </span>
                        <span className="font-display text-base text-gold-deep">
                          {formatPackagePrice(chosenPackage)}
                        </span>
                      </div>
                    ) : null}
                  </motion.div>
                ) : (
                  <motion.form
                    key="booking-form"
                    noValidate
                    onSubmit={handleSubmit}
                    initial={shouldReduce ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
                    transition={{ duration: 0.35 }}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-[9px] font-medium uppercase tracking-[0.28em] text-gold-deep">
                          Booking request
                        </p>
                        <h3 className="mt-1 font-display text-3xl text-forest-deep sm:text-4xl">
                          Tell me about your day
                        </h3>
                      </div>
                      <span className="hidden text-right text-[9px] uppercase leading-relaxed tracking-[0.16em] text-muted sm:block">
                        Fields marked
                        <br />
                        <span className="text-gold-deep">* are required</span>
                      </span>
                    </div>

                    {selectedPackageId ? (
                      <div className="mt-5 flex items-center gap-2 rounded-xl border border-gold/25 bg-gold/10 px-4 py-2.5 text-[11px] text-forest">
                        <Check className="h-3.5 w-3.5 text-gold-deep" strokeWidth={2} />
                        Package pre-selected from pricing. You can change it below.
                      </div>
                    ) : null}

                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      <div>
                        <Label htmlFor="booking-name">Full name</Label>
                        <div className="relative">
                          <User
                            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-deep/70"
                            strokeWidth={1.5}
                          />
                          <input
                            id="booking-name"
                            name="name"
                            type="text"
                            autoComplete="name"
                            placeholder="Your full name"
                            value={values.name}
                            onChange={update("name")}
                            aria-invalid={Boolean(errors.name)}
                            aria-describedby={errors.name ? "booking-name-error" : undefined}
                            className={cn(
                              fieldBase,
                              "pl-10",
                              errors.name ? "border-[#b04545]/60" : "border-forest/15",
                            )}
                          />
                        </div>
                        <FieldError id="booking-name-error" message={errors.name} />
                      </div>

                      <div>
                        <Label htmlFor="booking-phone">Phone / WhatsApp</Label>
                        <div className="relative">
                          <Phone
                            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-deep/70"
                            strokeWidth={1.5}
                          />
                          <input
                            id="booking-phone"
                            name="phone"
                            type="tel"
                            inputMode="tel"
                            autoComplete="tel"
                            placeholder="+92 300 1234567"
                            value={values.phone}
                            onChange={update("phone")}
                            aria-invalid={Boolean(errors.phone)}
                            aria-describedby={errors.phone ? "booking-phone-error" : undefined}
                            className={cn(
                              fieldBase,
                              "pl-10",
                              errors.phone ? "border-[#b04545]/60" : "border-forest/15",
                            )}
                          />
                        </div>
                        <FieldError id="booking-phone-error" message={errors.phone} />
                      </div>

                      <div>
                        <Label htmlFor="booking-eventType">Event type</Label>
                        <div className="relative">
                          <select
                            id="booking-eventType"
                            name="eventType"
                            value={values.eventType}
                            onChange={update("eventType")}
                            aria-invalid={Boolean(errors.eventType)}
                            aria-describedby={errors.eventType ? "booking-eventType-error" : undefined}
                            className={cn(
                              fieldBase,
                              "appearance-none pr-10",
                              !values.eventType && "text-muted/70",
                              errors.eventType ? "border-[#b04545]/60" : "border-forest/15",
                            )}
                          >
                            <option value="">Select your occasion</option>
                            {bookingConfig.eventTypes.map((eventType) => (
                              <option key={eventType} value={eventType}>
                                {eventType}
                              </option>
                            ))}
                          </select>
                          <ChevronDown
                            className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-forest/50"
                            strokeWidth={1.5}
                          />
                        </div>
                        <FieldError id="booking-eventType-error" message={errors.eventType} />
                      </div>

                      <div>
                        <Label htmlFor="booking-packageId">Package</Label>
                        <div className="relative">
                          <select
                            id="booking-packageId"
                            name="packageId"
                            value={effectivePackageId}
                            onChange={handlePackageChange}
                            aria-invalid={Boolean(packageError)}
                            aria-describedby={packageError ? "booking-packageId-error" : undefined}
                            className={cn(
                              fieldBase,
                              "appearance-none pr-10",
                              !effectivePackageId && "text-muted/70",
                              packageError ? "border-[#b04545]/60" : "border-forest/15",
                            )}
                          >
                            <option value="">Choose a package</option>
                            {packages.map((pkg) => (
                              <option key={pkg.id} value={pkg.id}>
                                {pkg.name} — {formatPackagePrice(pkg)}
                              </option>
                            ))}
                          </select>
                          <ChevronDown
                            className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-forest/50"
                            strokeWidth={1.5}
                          />
                        </div>
                        <FieldError id="booking-packageId-error" message={packageError} />
                      </div>

                      <div>
                        <Label htmlFor="booking-date">Preferred date</Label>
                        <div className="relative">
                          <CalendarDays
                            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-deep/70"
                            strokeWidth={1.5}
                          />
                          <input
                            id="booking-date"
                            name="date"
                            type="date"
                            min={minDate || undefined}
                            value={values.date}
                            onChange={update("date")}
                            aria-invalid={Boolean(errors.date)}
                            aria-describedby={errors.date ? "booking-date-error" : undefined}
                            className={cn(
                              fieldBase,
                              "pl-10",
                              errors.date ? "border-[#b04545]/60" : "border-forest/15",
                            )}
                          />
                        </div>
                        <FieldError id="booking-date-error" message={errors.date} />
                      </div>

                      <div>
                        <Label htmlFor="booking-time">Preferred time</Label>
                        <div className="relative">
                          <Clock
                            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-deep/70"
                            strokeWidth={1.5}
                          />
                          <select
                            id="booking-time"
                            name="time"
                            value={values.time}
                            onChange={update("time")}
                            aria-invalid={Boolean(errors.time)}
                            aria-describedby={errors.time ? "booking-time-error" : undefined}
                            className={cn(
                              fieldBase,
                              "appearance-none pl-10 pr-10",
                              !values.time && "text-muted/70",
                              errors.time ? "border-[#b04545]/60" : "border-forest/15",
                            )}
                          >
                            <option value="">Select a time</option>
                            {bookingConfig.timeSlots.map((slot) => (
                              <option key={slot} value={slot}>
                                {slot}
                              </option>
                            ))}
                          </select>
                          <ChevronDown
                            className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-forest/50"
                            strokeWidth={1.5}
                          />
                        </div>
                        <FieldError id="booking-time-error" message={errors.time} />
                      </div>

                      <div className="sm:col-span-2">
                        <Label htmlFor="booking-location">Location</Label>
                        <div className="relative">
                          <MapPin
                            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-deep/70"
                            strokeWidth={1.5}
                          />
                          <input
                            id="booking-location"
                            name="location"
                            type="text"
                            autoComplete="street-address"
                            placeholder={`Area, venue or studio preference (e.g. ${siteConfig.area}, home visit)`}
                            value={values.location}
                            onChange={update("location")}
                            aria-invalid={Boolean(errors.location)}
                            aria-describedby={errors.location ? "booking-location-error" : undefined}
                            className={cn(
                              fieldBase,
                              "pl-10",
                              errors.location ? "border-[#b04545]/60" : "border-forest/15",
                            )}
                          />
                        </div>
                        <FieldError id="booking-location-error" message={errors.location} />
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="booking-preferences"
                          className="mb-1.5 flex items-center justify-between text-[9px] font-medium uppercase tracking-[0.22em] text-ink/60"
                        >
                          <span>Design preferences, inspiration or notes</span>
                          <span className="normal-case tracking-normal text-muted/70">
                            {values.preferences.length}/600
                          </span>
                        </label>
                        <textarea
                          id="booking-preferences"
                          name="preferences"
                          rows={4}
                          maxLength={600}
                          placeholder="Mughal style, both hands, subtle stain, inspiration saved on Instagram..."
                          value={values.preferences}
                          onChange={update("preferences")}
                          aria-invalid={Boolean(errors.preferences)}
                          aria-describedby={
                            errors.preferences ? "booking-preferences-error" : undefined
                          }
                          className={cn(
                            fieldBase,
                            "resize-none",
                            errors.preferences ? "border-[#b04545]/60" : "border-forest/15",
                          )}
                        />
                        <FieldError id="booking-preferences-error" message={errors.preferences} />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-6 py-4 text-[10px] font-medium uppercase tracking-[0.24em] text-cream transition-colors hover:bg-forest-deep"
                    >
                      <Send className="h-3.5 w-3.5" strokeWidth={1.6} />
                      Prepare WhatsApp request
                    </button>

                    <p className="mt-3 text-center text-[10px] leading-relaxed text-muted">
                      This only prepares a message. Nothing is booked until the artist confirms on
                      WhatsApp.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
