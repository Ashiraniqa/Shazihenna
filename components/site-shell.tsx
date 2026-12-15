"use client";

import type { ReactNode } from "react";
import { BookingProvider } from "@/components/booking-context";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { WhatsAppFloat } from "@/components/whatsapp-float";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <BookingProvider>
      <Navbar />
      <main id="main-content">{children}</main>
      <Footer />
      <WhatsAppFloat />
    </BookingProvider>
  );
}
