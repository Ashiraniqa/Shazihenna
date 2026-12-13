import { packages, siteConfig, type PackageConfig } from "@/lib/site-config";

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function formatPKR(amount: number) {
  return `PKR ${amount.toLocaleString("en-PK")}`;
}

export function formatPackagePrice(pkg: PackageConfig) {
  return pkg.priceLabel || formatPKR(pkg.price);
}

export function whatsappUrl(message: string, number = siteConfig.whatsappNumber) {
  const digits = number.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function generalWhatsAppMessage() {
  return `Hello ${siteConfig.name}, I would like to ask about a henna booking. Could you share your availability?`;
}

export function bookOrderMessage(title: string, price: number) {
  return `Hello ${siteConfig.name}, I would like to order the design book "${title}" (${formatPKR(
    price,
  )}). Could you please share availability and delivery details? Thank you.`;
}

export function offerMessage(title: string, code: string) {
  return `Hello ${siteConfig.name}, I would like to claim the "${title}" offer (code ${code}). Could you share the available dates and details? Thank you.`;
}

export type BookingFormValues = {
  name: string;
  phone: string;
  eventType: string;
  packageId: string;
  date: string;
  time: string;
  location: string;
  preferences: string;
};

export type BookingErrors = Partial<Record<keyof BookingFormValues, string>>;

export const emptyBooking: BookingFormValues = {
  name: "",
  phone: "",
  eventType: "",
  packageId: "",
  date: "",
  time: "",
  location: "",
  preferences: "",
};

export function todayInputValue() {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60_000;
  return new Date(now.getTime() - offset).toISOString().slice(0, 10);
}

export function validateBooking(values: BookingFormValues): BookingErrors {
  const errors: BookingErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Please enter your full name.";
  }

  const digits = values.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) {
    errors.phone = "Enter a valid phone number with 10 to 15 digits.";
  }

  if (!values.eventType) {
    errors.eventType = "Please choose your event type.";
  }

  if (!values.packageId || !packages.some((pkg) => pkg.id === values.packageId)) {
    errors.packageId = "Please choose a package.";
  }

  if (!values.date) {
    errors.date = "Please choose a preferred date.";
  } else {
    const chosen = new Date(`${values.date}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (Number.isNaN(chosen.getTime())) {
      errors.date = "Please choose a valid date.";
    } else if (chosen < today) {
      errors.date = "Please choose today or a future date.";
    }
  }

  if (!values.time) {
    errors.time = "Please choose a preferred time.";
  }

  if (values.location.trim().length < 3) {
    errors.location = "Please share your area, venue or studio preference.";
  }

  if (values.preferences.length > 600) {
    errors.preferences = "Please keep preferences under 600 characters.";
  }

  return errors;
}

export function formatBookingDate(value: string) {
  if (!value) return "";
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function buildBookingMessage(values: BookingFormValues) {
  const pkg = packages.find((item) => item.id === values.packageId);
  const lines = [
    `Hello ${siteConfig.name},`,
    "",
    "I would like to request a henna booking.",
    "",
    `Name: ${values.name.trim()}`,
    `Phone: ${values.phone.trim()}`,
    `Event type: ${values.eventType}`,
    `Package: ${pkg ? `${pkg.name} (${formatPackagePrice(pkg)})` : values.packageId}`,
    `Preferred date: ${formatBookingDate(values.date)}`,
    `Preferred time: ${values.time}`,
    `Location: ${values.location.trim()}`,
  ];

  if (values.preferences.trim()) {
    lines.push(`Preferences: ${values.preferences.trim()}`);
  }

  lines.push("", "Please let me know if this date is available. Thank you.");
  return lines.join("\n");
}

export function scrollToId(id: string) {
  if (typeof document === "undefined") return;
  const target = document.getElementById(id);
  if (!target) return;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({
    behavior: reduceMotion ? "auto" : "smooth",
    block: "start",
  });
}

export async function copyText(text: string) {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  document.body.removeChild(textarea);
}
