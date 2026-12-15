import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost, Pinyon_Script } from "next/font/google";
import { SiteShell } from "@/components/site-shell";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
});

const pinyon = Pinyon_Script({
  variable: "--font-pinyon",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://shazihenna.example"),
  title: {
    default: `${siteConfig.name} | Bridal & Contemporary Henna in ${siteConfig.city}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: `Hand-drawn bridal, Mughal, Arabic and modern henna by ${siteConfig.artist}. Natural henna paste, private studio sessions and home visits across ${siteConfig.city}.`,
  keywords: [
    `henna artist ${siteConfig.city}`,
    "bridal mehndi",
    "Mughal henna",
    "Arabic henna",
    "mehndi designs",
    siteConfig.name,
  ],
  openGraph: {
    title: `${siteConfig.name} | Bridal & Contemporary Henna`,
    description: `Hand-drawn mehndi for brides, celebrations and everyday moments. Natural henna, private studio sessions and home visits across ${siteConfig.city}.`,
    type: "website",
    locale: "en_PK",
    images: [{ url: "/images/hero.jpg", alt: "Henna designs on open hands" }],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#171B19",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${cormorant.variable} ${jost.variable} ${pinyon.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-cream text-ink">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
