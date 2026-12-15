import { About } from "@/components/about";
import { Booking } from "@/components/booking";
import { BookingProvider } from "@/components/booking-context";
import { Books } from "@/components/books";
import { Contact } from "@/components/contact";
import { Faq } from "@/components/faq";
import { Footer } from "@/components/footer";
import { Gallery } from "@/components/gallery";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { Offers } from "@/components/offers";
import { Pricing } from "@/components/pricing";
import { ScratchReveal } from "@/components/scratch-reveal";
import { Testimonials } from "@/components/testimonials";
import { WhatsAppFloat } from "@/components/whatsapp-float";

export default function Home() {
  return (
    <BookingProvider>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Gallery />
        <Pricing />
        <Booking />
        <Books />
        <ScratchReveal />
        <Offers />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </BookingProvider>
  );
}
