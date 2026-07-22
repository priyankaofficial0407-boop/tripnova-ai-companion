import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Search, MapPin, Calendar, Users, Star, Shield, Headphones, Wallet, Sparkles, ArrowRight, Check } from "lucide-react";
import { destinations, packages, testimonials } from "../lib/travel-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TripNova — Curated Travel Experiences Worldwide" },
      { name: "description", content: "Book handpicked destinations, tour packages and hotels with TripNova. Smooth planning, best prices, unforgettable trips." },
      { property: "og:title", content: "TripNova — Curated Travel Experiences" },
      { property: "og:description", content: "Handpicked destinations and packages. Start your journey today." },
    ],
  }),
  component: Home,
});

function Home() {
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [date, setDate] = useState("");
  const [people, setPeople] = useState(2);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate({ to: "/destinations", search: { q } as never });
  };

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&q=80"
          alt="Turquoise beach"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/70 via-primary/40 to-background/80" />
        <div className="relative mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 pt-24 pb-16">
          <div className="max-w-3xl text-primary-foreground animate-fade-in-up">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur border border-white/20 text-xs font-medium">
              <Sparkles className="w-3.5 h-3.5" /> Trusted by 25,000+ travellers
            </span>
            <h1 className="mt-5 font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05]">
              Where will your <span className="italic text-white/95">next story</span> begin?
            </h1>
            <p className="mt-5 text-lg text-white/90 max-w-xl">
              Handcrafted trips to the world's most breathtaking places — beaches, mountains, cities, and everything in between.
            </p>
          </div>

          {/* Search card */}
          <form
            onSubmit={submitSearch}
            className="mt-10 bg-card/95 backdrop-blur-lg rounded-2xl shadow-elegant border border-border p-4 md:p-3 grid gap-3 md:grid-cols-[1.4fr_1fr_1fr_auto] animate-fade-in-up"
          >
            <label className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-muted">
              <MapPin className="w-4 h-4 text-primary" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Where do you want to go?"
                className="bg-transparent outline-none text-sm w-full"
              />
            </label>
            <label className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-muted">
              <Calendar className="w-4 h-4 text-primary" />
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="bg-transparent outline-none text-sm w-full"
              />
            </label>
            <label className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-muted">
              <Users className="w-4 h-4 text-primary" />
              <input
                type="number"
                min={1}
                value={people}
                onChange={(e) => setPeople(Number(e.target.value))}
                className="bg-transparent outline-none text-sm w-full"
              />
              <span className="text-xs text-muted-foreground">travellers</span>
            </label>
            <button className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-primary text-primary-foreground font-semibold shadow-glow hover:opacity-95 transition-smooth">
              <Search className="w-4 h-4" /> Search
            </button>
          </form>

          <div className="mt-8 flex flex-wrap gap-6 text-white/90 text-sm">
            {[
              { n: "120+", l: "Destinations" },
              { n: "25k+", l: "Happy Travellers" },
              { n: "4.9★", l: "Avg. Rating" },
              { n: "24/7", l: "Support" },
            ].map((s) => (
              <div key={s.l}>
                <div className="text-2xl font-bold font-display">{s.n}</div>
                <div className="text-xs uppercase tracking-wider opacity-80">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* POPULAR DESTINATIONS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <SectionHeader
          eyebrow="Popular Destinations"
          title="Where travellers love to go"
          desc="From tropical shores to snowy peaks — explore the trending picks this season."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.slice(0, 4).map((d) => (
            <Link to="/destinations" key={d.id} className="group rounded-2xl overflow-hidden bg-card border border-border shadow-card hover-lift zoom-img">
              <div className="aspect-[4/5] overflow-hidden relative">
                <img src={d.image} alt={d.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute top-3 right-3 bg-white/95 text-foreground text-xs font-semibold px-2 py-1 rounded-full flex items-center gap-1">
                  <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" /> {d.rating}
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="font-display text-xl font-bold">{d.name}</div>
                  <div className="text-xs opacity-90">{d.country} • from ₹{d.price.toLocaleString()}</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link to="/destinations" className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
            View all destinations <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* FEATURED PACKAGES */}
      <section className="bg-gradient-soft py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Featured Packages" title="Handcrafted tour packages" desc="Curated by our travel experts for every kind of traveller." />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {packages.slice(0, 6).map((p) => (
              <div key={p.id} className="rounded-2xl overflow-hidden bg-card border border-border shadow-card hover-lift zoom-img">
                <div className="aspect-video overflow-hidden relative">
                  <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
                  <span className="absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full bg-primary text-primary-foreground">{p.category}</span>
                </div>
                <div className="p-5">
                  <h3 className="font-display font-bold text-lg">{p.title}</h3>
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                    <span>🏨 {p.hotel}</span><span>🚗 {p.transport}</span><span>🍽️ {p.food}</span>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <div>
                      <div className="text-xs text-muted-foreground">Starting from</div>
                      <div className="font-display text-xl font-bold text-primary">₹{p.price.toLocaleString()}</div>
                      <div className="text-xs text-muted-foreground">{p.days} days</div>
                    </div>
                    <Link to="/booking" className="px-4 py-2 rounded-lg bg-gradient-primary text-primary-foreground text-sm font-semibold hover:opacity-95 transition-smooth">
                      Book Now
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <SectionHeader eyebrow="Why TripNova" title="Travel smarter, not harder" />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            { Icon: Shield, title: "Trusted & Secure", desc: "Verified hotels and vetted operators. Your money is safe." },
            { Icon: Wallet, title: "Best Price Guarantee", desc: "Find it cheaper elsewhere? We'll match it — instantly." },
            { Icon: Headphones, title: "24/7 Support", desc: "Real humans on the line whenever, wherever." },
            { Icon: Sparkles, title: "Handcrafted Trips", desc: "Every itinerary designed by real travel experts." },
          ].map(({ Icon, title, desc }) => (
            <div key={title} className="p-6 rounded-2xl bg-card border border-border hover-lift">
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary grid place-items-center">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="mt-4 font-display font-bold text-lg">{title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-gradient-soft py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Testimonials" title="Loved by travellers everywhere" />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.name} className="p-6 rounded-2xl bg-card border border-border shadow-card">
                <div className="flex gap-0.5 text-yellow-400">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="mt-4 text-sm leading-relaxed">"{t.quote}"</p>
                <div className="mt-5 flex items-center gap-3">
                  <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full" />
                  <div>
                    <div className="font-semibold text-sm">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.trip}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="p-10 md:p-14 rounded-3xl bg-gradient-primary text-primary-foreground shadow-elegant">
          <h2 className="font-display text-3xl md:text-4xl font-bold">Get travel deals in your inbox</h2>
          <p className="mt-3 opacity-90">Exclusive offers, insider guides and inspiration — one email a week, zero spam.</p>
          <form
            onSubmit={(e) => { e.preventDefault(); alert("Subscribed! ✈️"); }}
            className="mt-6 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input required type="email" placeholder="you@example.com" className="flex-1 px-4 py-3 rounded-xl bg-white/95 text-foreground outline-none" />
            <button className="px-5 py-3 rounded-xl bg-white text-primary font-semibold hover:bg-white/90 transition-smooth inline-flex items-center gap-2 justify-center">
              <Check className="w-4 h-4" /> Subscribe
            </button>
          </form>
        </div>
      </section>
    </>
  );
}

function SectionHeader({ eyebrow, title, desc }: { eyebrow: string; title: string; desc?: string }) {
  return (
    <div className="text-center max-w-2xl mx-auto">
      <div className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">{eyebrow}</div>
      <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold">{title}</h2>
      {desc && <p className="mt-3 text-muted-foreground">{desc}</p>}
    </div>
  );
}
