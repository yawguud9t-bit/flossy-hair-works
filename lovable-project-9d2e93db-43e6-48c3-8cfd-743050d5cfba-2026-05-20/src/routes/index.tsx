import { createFileRoute } from "@tanstack/react-router";
import { Scissors, Clock, MapPin, Phone, MessageCircle, Sparkles, Baby, Droplet } from "lucide-react";
import heroImg from "@/assets/hero-barbershop.jpg";

export const Route = createFileRoute("/")({
  component: Index,
});

const PHONE = "+233500000000";
const PHONE_DISPLAY = "+233 50 000 0000";
const WA_URL = `https://wa.me/233500000000?text=${encodeURIComponent("Hi Flossy Hair Works, I'd like to book a chair.")}`;
const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=Community+25+Mall+Tema+Devtraco";

const WhatsAppIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.945C.16 5.335 5.495 0 12.05 0a11.82 11.82 0 018.413 3.488 11.82 11.82 0 013.48 8.414c-.003 6.555-5.338 11.89-11.893 11.89a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.51 5.26l-.999 3.648 3.978-1.607zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.71.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z"/>
  </svg>
);

const services = [
  { icon: Scissors, name: "Executive Men's Haircut", desc: "Precision fade, taper or scissor cut with hot towel finish.", price: "₵80" },
  { icon: Sparkles, name: "Beard Grooming & Hot Towel Shave", desc: "Sculpted lines, warm lather and a straight-razor finish.", price: "₵60" },
  { icon: Droplet, name: "Hair Dyeing & Texturizing", desc: "Premium colour treatments, texturizers and full styling.", price: "₵150" },
  { icon: Baby, name: "Kids' Sharp Cut", desc: "Patient, fun and crisp cuts for the young gentlemen.", price: "₵50" },
];

function Nav() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-lg">
      <div className="mx-auto max-w-6xl px-5 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2 group">
          <span className="grid place-items-center h-8 w-8 rounded-full border border-gold/60 text-gold">
            <Scissors className="h-4 w-4" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight">
            Flossy <span className="text-gold">Hair Works</span>
          </span>
        </a>
        <a
          href={WA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-4 py-2 text-sm font-semibold text-whatsapp-foreground shadow-sm hover:bg-whatsapp-hover transition-colors"
        >
          <WhatsAppIcon className="h-4 w-4" />
          <span className="hidden sm:inline">Book on WhatsApp</span>
          <span className="sm:hidden">Book</span>
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] flex items-center pt-24 pb-16 overflow-hidden">
      <img
        src={heroImg}
        alt="Interior of Flossy Hair Works premium barber lounge"
        width={1600}
        height={1200}
        className="absolute inset-0 h-full w-full object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/85 to-background" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,oklch(0.80_0.13_85/0.15),transparent_60%)]" />
      <div className="relative mx-auto max-w-6xl px-5 w-full">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/5 px-3 py-1 text-xs uppercase tracking-[0.2em] text-gold">
            <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
            Tema · Community 25
          </span>
          <h1 className="mt-6 font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05]">
            Premium Grooming &{" "}
            <span className="italic text-gold">Sharp Cuts</span>{" "}
            in Tema Community 25
          </h1>
          <p className="mt-6 text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">
            Fresh fades, expert beard grooming, and sharp lines. Walk in today or message us to secure your chair.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-whatsapp px-6 py-4 text-base font-semibold text-whatsapp-foreground shadow-lg shadow-whatsapp/20 hover:bg-whatsapp-hover transition-all hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Message on WhatsApp
            </a>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-card px-6 py-4 text-base font-semibold text-foreground hover:border-gold/60 hover:text-gold transition-colors"
            >
              <MapPin className="h-5 w-5" />
              View Location
            </a>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-gold" /> Master barbers</span>
            <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-gold" /> Open 7 days</span>
            <span className="flex items-center gap-2"><Scissors className="h-4 w-4 text-gold" /> Walk-ins welcome</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-24 relative">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-gold">Services & Pricing</span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold">The chair menu</h2>
          </div>
          <p className="text-muted-foreground max-w-md">
            Honest pricing. Premium tools. Every cut finished with detail work, hot towel, and a clean line-up.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 gap-5">
          {services.map((s) => (
            <article
              key={s.name}
              className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 sm:p-7 transition-all hover:border-gold/60 hover:-translate-y-1"
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gold/5 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="flex items-start justify-between gap-4">
                <div className="grid place-items-center h-12 w-12 rounded-lg border border-gold/40 bg-gold/5 text-gold">
                  <s.icon className="h-6 w-6" />
                </div>
                <span className="font-display text-2xl font-bold text-gold">{s.price}</span>
              </div>
              <h3 className="mt-5 text-xl font-semibold">{s.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              <div className="mt-5 pt-5 border-t border-border/60 flex items-center justify-between text-xs text-muted-foreground">
                <span>Approx. 30–45 min</span>
                <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-foreground hover:text-gold transition-colors">
                  Book →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Booking() {
  return (
    <section id="visit" className="py-24 border-y border-border bg-card/40">
      <div className="mx-auto max-w-6xl px-5 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="text-xs uppercase tracking-[0.25em] text-gold">Appointments & Walk-ins</span>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold">Two easy ways to grab a chair</h2>
          <p className="mt-5 text-muted-foreground leading-relaxed">
            Walk straight into the shop — we keep chairs ready throughout the day. Short on time? Tap WhatsApp and we'll lock in your slot before you arrive.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-whatsapp px-6 py-3.5 font-semibold text-whatsapp-foreground hover:bg-whatsapp-hover transition-colors"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Book Ahead on WhatsApp
            </a>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-border px-6 py-3.5 font-semibold hover:border-gold/60 hover:text-gold transition-colors"
            >
              <MapPin className="h-5 w-5" />
              Get Directions
            </a>
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-background/60 p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <Clock className="h-6 w-6 text-gold" />
            <h3 className="font-display text-2xl font-bold">Opening Hours</h3>
          </div>
          <dl className="divide-y divide-border/60">
            <div className="py-4 flex items-center justify-between">
              <dt className="font-medium">Monday – Saturday</dt>
              <dd className="text-gold font-semibold tabular-nums">8:00 AM – 8:00 PM</dd>
            </div>
            <div className="py-4 flex items-center justify-between">
              <dt className="font-medium">Sunday</dt>
              <dd className="text-gold font-semibold tabular-nums">12:00 PM – 6:00 PM</dd>
            </div>
          </dl>
          <div className="mt-6 rounded-lg bg-gold/5 border border-gold/20 p-4 text-sm text-muted-foreground">
            Public holidays may have adjusted hours — message us on WhatsApp to confirm before you stop by.
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact" className="py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid place-items-center h-9 w-9 rounded-full border border-gold/60 text-gold">
                <Scissors className="h-4 w-4" />
              </span>
              <span className="font-display text-xl font-bold">Flossy <span className="text-gold">Hair Works</span></span>
            </div>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              A premium grooming lounge for the modern gentleman. Sharp cuts, clean lines, every visit.
            </p>
          </div>
          <div>
            <h3 className="text-xs uppercase tracking-[0.25em] text-gold">Visit Us</h3>
            <p className="mt-4 flex items-start gap-3 text-sm">
              <MapPin className="h-5 w-5 text-gold shrink-0 mt-0.5" />
              <span>
                Community 25, Tema<br />
                <span className="text-muted-foreground">Near the Community 25 Mall / Devtraco Road</span>
              </span>
            </p>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-sm font-medium text-gold hover:underline"
            >
              Open in Google Maps →
            </a>
          </div>
          <div>
            <h3 className="text-xs uppercase tracking-[0.25em] text-gold">Call or Message</h3>
            <a href={`tel:${PHONE}`} className="mt-4 flex items-center gap-3 text-sm hover:text-gold transition-colors">
              <Phone className="h-5 w-5 text-gold" />
              {PHONE_DISPLAY}
            </a>
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 rounded-md bg-whatsapp px-4 py-2.5 text-sm font-semibold text-whatsapp-foreground hover:bg-whatsapp-hover transition-colors"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
        <div className="mt-14 pt-6 border-t border-border/60 flex flex-col sm:flex-row gap-3 items-center justify-between text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Flossy Hair Works. All rights reserved.</p>
          <p>Crafted with sharp scissors in Tema.</p>
        </div>
      </div>

      {/* Floating WhatsApp button (mobile) */}
      <a
        href={WA_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-50 grid place-items-center h-14 w-14 rounded-full bg-whatsapp text-whatsapp-foreground shadow-2xl shadow-whatsapp/40 hover:bg-whatsapp-hover transition-all hover:scale-105 md:hidden"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </footer>
  );
}

function Index() {
  return (
    <main className="bg-background text-foreground">
      <Nav />
      <Hero />
      <Services />
      <Booking />
      <Footer />
    </main>
  );
}
