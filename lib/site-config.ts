export type GalleryCategory =
  | "Bridal"
  | "Arabic"
  | "Traditional"
  | "Party";

export type PackageConfig = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  priceLabel: string;
  duration: string;
  popular?: boolean;
  features: string[];
};

export type BookConfig = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  price: number;
  pages: number;
  image: string;
  alt: string;
};

export type OfferConfig = {
  id: string;
  title: string;
  description: string;
  tag: string;
  code: string;
  icon: "crown" | "users" | "sparkles";
};

export type TestimonialConfig = {
  id: string;
  name: string;
  event: string;
  quote: string;
  rating: number;
};

export type FaqConfig = {
  question: string;
  answer: string;
};

export type GalleryItemConfig = {
  src: string;
  alt: string;
  title: string;
  category: GalleryCategory;
};

// ---------------------------------------------------------------------------
// Business details. Everything here is a placeholder that you can edit.
// Update the WhatsApp number (digits only, with country code), social links,
// address and email before publishing.
// ---------------------------------------------------------------------------
export const siteConfig = {
  name: "Shazi Henna",
  shortName: "Shazi",
  artist: "Shazia Nadeem",
  role: "Henna Artist & Bridal Specialist",
  tagline: "Where tradition meets artistry",
  intro:
    "Hand-drawn mehndi for brides, celebrations and everyday moments — crafted slowly, with intention, in the heart of Karachi.",
  phoneDisplay: "0346 3299403",
  phoneHref: "+923463299403",
  whatsappNumber: "923463299403",
  email: "shazinadeem097@gmail.com",
  address: "Plot #16, Saleem Housing Project, Shah Faisal Colony, Karachi, Pakistan",
  area: "Shah Faisal Colony",
  city: "Karachi",
  country: "Pakistan",
  mapsQuery: "Plot #16, Saleem Housing Project, Shah Faisal Colony, Karachi, Pakistan",
  instagram: "https://www.instagram.com/shazihenna",
  instagramHandle: "@shazihenna",
  facebook: "https://www.facebook.com/shazihenna",
  facebookHandle: "Shazi Henna",
  hours: [
    { days: "Monday — Saturday", time: "11:00 AM — 8:00 PM" },
    { days: "Sunday", time: "By appointment" },
  ],
  serviceAreas: ["Karachi", "Home visits by arrangement", "Destination bridal work"],
  bookingNote:
    "Every booking is a request. Your date is reserved only once the artist replies on WhatsApp and confirms availability.",
  currency: "PKR",
  copyrightYear: 2026,
  heroStats: [
    { value: "8+", label: "Years of artistry" },
    { value: "600+", label: "Happy hands" },
    { value: "100%", label: "Natural henna paste" },
  ],
  marquee: [
    "Bridal Mehndi",
    "Mughal Motifs",
    "Arabic Design",
    "Party Henna",
    "Traditional",
    "Modern Minimal",
  ],
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Pricing", href: "#pricing" },
  { label: "Books", href: "#books" },
  { label: "Offers", href: "#offers" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export const specialties = [
  {
    title: "Bridal Henna",
    description: "Heirloom compositions for the most photographed day of your life.",
    icon: "crown" as const,
  },
  {
    title: "Mughal Designs",
    description: "Architectural florals, jaali work and courtly detail inspired by Mughal art.",
    icon: "flower" as const,
  },
  {
    title: "Party Henna",
    description: "Playful, camera-ready designs for Eid, birthdays and mehndi nights.",
    icon: "party" as const,
  },
  {
    title: "Arabian Designs",
    description: "Bold floral trails, negative space and flowing lines on hands and feet.",
    icon: "sparkles" as const,
  },
  {
    title: "Traditional",
    description: "Classic Pakistani motifs, paisleys and dense fill work, drawn by hand.",
    icon: "leaf" as const,
  },
  {
    title: "Modern Minimal",
    description: "Fine-line vines, delicate cuffs and understated designs for everyday wear.",
    icon: "palette" as const,
  },
];

export const packages: PackageConfig[] = [
  {
    id: "party-glow",
    name: "Party Design",
    tagline: "Celebrations, big and small",
    description: "Party henna is priced at PKR 250 per side.",
    price: 250,
    priceLabel: "PKR 250 / side",
    duration: "20 – 30 minutes",
    features: [
      "Priced at PKR 250 per side",
      "Quick party or minimal style",
      "Fresh, natural henna paste",
      "Aftercare card included",
    ],
  },
  {
    id: "arabic-muse",
    name: "Arabic Design",
    tagline: "Flowing lines and floral trails",
    description:
      "Arabic design is PKR 250 to 300 per hand, depending on the design chosen.",
    price: 250,
    priceLabel: "PKR 250 – 300 / hand",
    duration: "30 – 45 minutes",
    features: [
      "PKR 250 – 300 per hand",
      "Price depends on the chosen design",
      "Arabic or modern floral style",
      "Aftercare card included",
    ],
  },
  {
    id: "mughal-heritage",
    name: "Mughal Design",
    tagline: "Courtly detail, hand drawn",
    description: "Mughal design is PKR 300 to 350 per hand.",
    price: 300,
    priceLabel: "PKR 300 – 350 / hand",
    duration: "45 – 60 minutes",
    features: [
      "PKR 300 – 350 per hand",
      "Mughal, traditional or Indo-Arabic style",
      "Intricate jaali and motif work",
      "Aftercare card included",
    ],
  },
  {
    id: "bridal-arm",
    name: "Bridal Arm Design",
    tagline: "A full forearm statement",
    description: "Bridal arm design is PKR 12,000.",
    price: 12000,
    priceLabel: "PKR 12,000",
    duration: "2 – 3 hours",
    popular: true,
    features: [
      "Bridal arm design — PKR 12,000",
      "Full forearm composition",
      "Personalised design consultation",
      "Complimentary touch-up paste",
    ],
  },
  {
    id: "intricate-hand",
    name: "Intricate Hand",
    tagline: "Detailed bridal artistry",
    description: "Intricate hand design is PKR 8,000.",
    price: 8000,
    priceLabel: "PKR 8,000",
    duration: "90 – 120 minutes",
    features: [
      "Intricate hand design — PKR 8,000",
      "Highly detailed front-of-hand work",
      "Bridal or occasion styling",
      "Complimentary touch-up paste",
    ],
  },
  {
    id: "palm-design",
    name: "Palm Design",
    tagline: "Classic bridal palms",
    description: "Palm design is PKR 6,000.",
    price: 6000,
    priceLabel: "PKR 6,000",
    duration: "60 – 90 minutes",
    features: [
      "Palm design — PKR 6,000",
      "Classic bridal palm composition",
      "Detailed motif and fill work",
      "Complimentary touch-up paste",
    ],
  },
];

export const addOns = [
  "Full feet & ankles — from PKR 6,000",
  "Custom stain aftercare kit — PKR 1,200",
  "Destination or out-of-Karachi travel — quoted on request",
];

export const bookingConfig = {
  eventTypes: [
    "Bridal Mehndi",
    "Nikkah / Walima",
    "Mehndi Night",
    "Eid Celebration",
    "Party / Birthday",
    "Photoshoot",
    "Other",
  ],
  timeSlots: [
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "1:00 PM",
    "2:00 PM",
    "3:00 PM",
    "4:00 PM",
    "5:00 PM",
    "6:00 PM",
    "7:00 PM",
  ],
};

export const books: BookConfig[] = [
  {
    id: "henna-book-volume-1",
    title: "Henna Book Volume 1",
    subtitle: "Hand-drawn henna designs",
    description:
      "A printed collection of hand-drawn motifs, made for practice, inspiration and building your own signature style.",
    price: 1600,
    pages: 52,
    image: "/images/henna-book-volume-1.jpeg",
    alt: "Henna Book Volume 1 cover by Shazi Henna",
  },
  {
    id: "henna-book-volume-2",
    title: "Henna Book Volume 2",
    subtitle: "Hand-drawn henna designs",
    description:
      "A printed collection of hand-drawn motifs, made for practice, inspiration and building your own signature style.",
    price: 1700,
    pages: 40,
    image: "/images/henna-book-volume-2.jpeg",
    alt: "Henna Book Volume 2 cover by Shazi Henna",
  },
];

export const galleryCategories: ("All" | GalleryCategory)[] = [
  "All",
  "Bridal",
  "Arabic",
  "Traditional",
  "Party",
];

export const gallery: GalleryItemConfig[] = [
  {
    src: "/images/gallery-feature-1.jpg",
    alt: "Fresh henna design by Shazi Henna",
    title: "Fresh Ink",
    category: "Arabic",
  },
  {
    src: "/images/gallery-feature-2.jpg",
    alt: "Cozy henna mandala artwork",
    title: "Cozy Mandala",
    category: "Traditional",
  },
  {
    src: "/images/bridal-1.jpg",
    alt: "Bridal henna design by Shazi Henna",
    title: "The Heirloom Bride",
    category: "Bridal",
  },
  {
    src: "/images/bridal-2.jpg",
    alt: "Detailed bridal mehndi by Shazi Henna",
    title: "Palms in Bloom",
    category: "Bridal",
  },
  {
    src: "/images/bridal-3.jpg",
    alt: "Bridal henna artistry by Shazi Henna",
    title: "Lace & Henna",
    category: "Bridal",
  },
  {
    src: "/images/bridal-4.jpg",
    alt: "Traditional bridal mehndi by Shazi Henna",
    title: "The Final Fitting",
    category: "Bridal",
  },
  {
    src: "/images/arabic-1.jpg",
    alt: "Elegant Arabic mehndi on hands with traditional jewellery",
    title: "Arabic Elegance",
    category: "Arabic",
  },
  {
    src: "/images/arabic-2.jpg",
    alt: "Bold henna artwork on hands against a dark backdrop",
    title: "Night Garden",
    category: "Arabic",
  },
  {
    src: "/images/arabic-3.jpg",
    alt: "Flowing floral henna design on hands",
    title: "Flowing Vines",
    category: "Arabic",
  },
  {
    src: "/images/traditional-1.jpg",
    alt: "Close-up of traditional mehendi patterns with bangles",
    title: "Classic Bangle Work",
    category: "Traditional",
  },
  {
    src: "/images/traditional-2.jpg",
    alt: "Intricate henna on an Indian woman's hands",
    title: "The Old Ways",
    category: "Traditional",
  },
  {
    src: "/images/traditional-3.jpg",
    alt: "Detailed henna design with bangles in Howrah, India",
    title: "Jaali & Jasmine",
    category: "Traditional",
  },
  {
    src: "/images/traditional-4.jpg",
    alt: "Mughal-inspired traditional henna design by Shazi Henna",
    title: "Mughal Grace",
    category: "Traditional",
  },
  {
    src: "/images/traditional-5.jpg",
    alt: "Detailed Mughal-style henna artwork by Shazi Henna",
    title: "Royal Motifs",
    category: "Traditional",
  },
  {
    src: "/images/traditional-6.jpg",
    alt: "Traditional Mughal henna pattern by Shazi Henna",
    title: "Heritage Detail",
    category: "Traditional",
  },
  {
    src: "/images/traditional-7.jpg",
    alt: "Hand-drawn Mughal traditional henna design by Shazi Henna",
    title: "Courtly Bloom",
    category: "Traditional",
  },
  {
    src: "/images/party-1.jpg",
    alt: "Children displaying henna tattoos on their hands",
    title: "Little Celebrations",
    category: "Party",
  },
  {
    src: "/images/party-2.jpg",
    alt: "Henna-tattooed hands wrapped in decorative lights",
    title: "Festival Lights",
    category: "Party",
  },
  {
    src: "/images/party-3.jpg",
    alt: "Bride and groom hands with henna and wedding rings",
    title: "Just Married",
    category: "Party",
  },
  {
    src: "/images/party-4.jpg",
    alt: "Party henna design on hands by Shazi Henna",
    title: "Party Glow",
    category: "Party",
  },
  {
    src: "/images/party-5.jpg",
    alt: "Festive party mehndi design by Shazi Henna",
    title: "Festive Hands",
    category: "Party",
  },
  {
    src: "/images/party-6.jpg",
    alt: "Celebration henna design by Shazi Henna",
    title: "Celebration Style",
    category: "Party",
  },
  {
    src: "/images/party-7.jpg",
    alt: "Party occasion henna artwork by Shazi Henna",
    title: "Occasion Ready",
    category: "Party",
  },
  {
    src: "/images/party-8.png",
    alt: "Party henna design by Shazi Henna",
    title: "Party Spark",
    category: "Party",
  },
];

export const offers: OfferConfig[] = [
  {
    id: "bridal-preview",
    title: "The Bridal Preview",
    description:
      "Complimentary design consultation and a small trial swatch with every bridal booking this season.",
    tag: "Bridal season",
    code: "BRIDE2026",
    icon: "crown",
  },
  {
    id: "bring-a-friend",
    title: "Bring a Friend",
    description:
      "Book two party sessions on the same date and enjoy 15% off both. Perfect for Eid mornings and mehndi nights.",
    tag: "Duo offer",
    code: "DUO15",
    icon: "users",
  },
  {
    id: "eid-glow",
    title: "Eid Glow",
    description:
      "A complimentary touch-up paste sachet with every Eid-week booking, so your henna stays rich for the celebrations.",
    tag: "Eid week",
    code: "EIDGLOW",
    icon: "sparkles",
  },
];

export const scratchOffer = {
  eyebrow: "A little surprise",
  title: "Scratch the gold",
  description:
    "Use your mouse or finger to uncover a hidden offer. One scratch, one small gift from the atelier.",
  reward: "PKR 1,000 off",
  rewardDetail: "your first session of PKR 8,000 or more",
  code: "GOLD1000",
  image: "/images/scratch.jpg",
  imageAlt: "Henna designs on hands revealed beneath the scratch card",
};

export const testimonials: TestimonialConfig[] = [
  {
    id: "t1",
    name: "Meher A.",
    event: "Bridal Mehndi · Karachi",
    quote:
      "The detail on my bridal henna was unlike anything I had seen. Every guest asked who did it, and the stain lasted through all three events.",
    rating: 5,
  },
  {
    id: "t2",
    name: "Hira S.",
    event: "Eid Celebration · Karachi",
    quote:
      "Booked a last-minute Eid session and the whole experience felt calm and considered. The paste smelled lovely and the colour came out so deep.",
    rating: 5,
  },
  {
    id: "t3",
    name: "Sana & Zoya",
    event: "Mehndi Night · Islamabad",
    quote:
      "Two sisters, two completely different designs, both exactly what we asked for. The little aftercare kit was such a thoughtful touch.",
    rating: 5,
  },
  {
    id: "t4",
    name: "Amna R.",
    event: "Photoshoot · Karachi",
    quote:
      "I wanted something modern and minimal for a shoot. The fine-line work photographed beautifully and looked elegant in every frame.",
    rating: 5,
  },
  {
    id: "t5",
    name: "Fatima K.",
    event: "Nikkah · Multan",
    quote:
      "She travelled to Multan for our nikkah and was so patient with the whole family. The Mughal-inspired design felt like a piece of art.",
    rating: 5,
  },
];

export const faqs: FaqConfig[] = [
  {
    question: "How far in advance should I book bridal henna?",
    answer:
      "Bridal dates are usually reserved two to four months in advance, especially during wedding season. If your date is sooner, send a message anyway — cancellations do open up.",
  },
  {
    question: "How long does the henna take?",
    answer:
      "Party designs take around 20 to 30 minutes, Arabic 30 to 45 minutes, and Mughal 45 to 60 minutes. Bridal arm, intricate hand and palm designs can take one to three hours depending on coverage.",
  },
  {
    question: "Do you use natural henna?",
    answer:
      "Yes. The paste is mixed with natural henna powder, lemon, sugar and essential oils. No black henna, PPD or chemical dyes are used. A patch test is available on request.",
  },
  {
    question: "Will you travel to my home or venue?",
    answer:
      "Home and venue visits are available across Karachi. Destination and out-of-city bookings are quoted separately and depend on travel and the number of guests.",
  },
  {
    question: "How do I get the darkest stain?",
    answer:
      "Keep the design dry for the first few hours, apply the aftercare balm, and avoid water on the hands for the rest of the evening. A full aftercare card comes with every booking.",
  },
  {
    question: "Is the booking confirmed after I submit the form?",
    answer:
      "No. The form prepares a WhatsApp message so you can share your details. Your date is only confirmed when the artist replies on WhatsApp and accepts the booking.",
  },
];
