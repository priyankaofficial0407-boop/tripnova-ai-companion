import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "../components/site/PageShell";
import { Sun, Cloud, Utensils, Compass, Sparkles, MapPin } from "lucide-react";

export const Route = createFileRoute("/explore")({
  head: () => ({
    meta: [
      { title: "Explore — Travel Guides & Tips — TripNova" },
      { name: "description", content: "Discover attractions, best times to visit, local foods, weather and traveller tips for your next trip." },
      { property: "og:title", content: "Explore — TripNova" },
      { property: "og:description", content: "Travel guides, tips and inspiration." },
    ],
  }),
  component: ExplorePage,
});

const attractions = [
  { name: "Taj Mahal", place: "Agra, India", image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&q=80" },
  { name: "Eiffel Tower", place: "Paris, France", image: "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=800&q=80" },
  { name: "Santorini", place: "Greece", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&q=80" },
  { name: "Great Wall", place: "China", image: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=800&q=80" },
];

const foods = [
  { name: "Sushi", place: "Japan", emoji: "🍣" },
  { name: "Pasta", place: "Italy", emoji: "🍝" },
  { name: "Biryani", place: "India", emoji: "🍛" },
  { name: "Pho", place: "Vietnam", emoji: "🍜" },
  { name: "Tacos", place: "Mexico", emoji: "🌮" },
  { name: "Croissant", place: "France", emoji: "🥐" },
];

const tips = [
  "Book flights on Tuesdays for the best fares.",
  "Carry a universal adapter and a power bank.",
  "Keep digital + printed copies of your passport.",
  "Learn 5 phrases in the local language — it goes a long way.",
  "Travel insurance is cheap compared to peace of mind.",
];

function ExplorePage() {
  return (
    <PageShell title="Explore & Discover" subtitle="Guides, tips and inspiration to help you plan smarter trips." image="https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=1600&q=80">
      {/* Attractions */}
      <section>
        <Header icon={<Compass className="w-5 h-5" />} title="Famous Tourist Attractions" />
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {attractions.map((a) => (
            <div key={a.name} className="rounded-2xl overflow-hidden bg-card border border-border shadow-card hover-lift zoom-img">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={a.image} alt={a.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-4">
                <div className="font-display font-bold">{a.name}</div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5"><MapPin className="w-3 h-3" /> {a.place}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Best time & weather */}
      <section className="mt-16 grid gap-6 md:grid-cols-2">
        <div className="p-6 rounded-2xl bg-card border border-border shadow-card">
          <Header icon={<Sun className="w-5 h-5" />} title="Best Time to Visit" />
          <ul className="mt-4 space-y-2 text-sm">
            <li>🏖️ <strong>Goa</strong> — Nov to Feb</li>
            <li>❄️ <strong>Manali</strong> — Dec to Feb (snow), Mar to Jun (pleasant)</li>
            <li>🌿 <strong>Kerala</strong> — Sep to Mar</li>
            <li>🏝️ <strong>Maldives</strong> — Nov to Apr</li>
            <li>🏙️ <strong>Dubai</strong> — Nov to Mar</li>
          </ul>
        </div>
        <div className="p-6 rounded-2xl bg-card border border-border shadow-card">
          <Header icon={<Cloud className="w-5 h-5" />} title="Weather Snapshot" />
          <div className="mt-4 grid grid-cols-3 gap-3 text-center text-sm">
            {[
              { c: "Goa", t: "29°C", e: "☀️" },
              { c: "Manali", t: "8°C", e: "❄️" },
              { c: "Bali", t: "27°C", e: "🌴" },
              { c: "Kashmir", t: "12°C", e: "🌤️" },
              { c: "Dubai", t: "34°C", e: "🌵" },
              { c: "Maldives", t: "30°C", e: "🏝️" },
            ].map((w) => (
              <div key={w.c} className="p-3 rounded-xl bg-muted">
                <div className="text-2xl">{w.e}</div>
                <div className="font-semibold mt-1">{w.c}</div>
                <div className="text-xs text-muted-foreground">{w.t}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Foods */}
      <section className="mt-16">
        <Header icon={<Utensils className="w-5 h-5" />} title="Local Foods to Try" />
        <div className="mt-6 grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
          {foods.map((f) => (
            <div key={f.name} className="p-4 rounded-2xl bg-card border border-border text-center hover-lift">
              <div className="text-4xl">{f.emoji}</div>
              <div className="mt-2 font-semibold text-sm">{f.name}</div>
              <div className="text-xs text-muted-foreground">{f.place}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Tips */}
      <section className="mt-16">
        <Header icon={<Sparkles className="w-5 h-5" />} title="Traveller Tips" />
        <ul className="mt-6 grid gap-3 md:grid-cols-2">
          {tips.map((t, i) => (
            <li key={i} className="p-4 rounded-xl bg-card border border-border flex gap-3">
              <span className="w-7 h-7 shrink-0 rounded-full bg-primary/10 text-primary grid place-items-center text-sm font-semibold">{i + 1}</span>
              <span className="text-sm">{t}</span>
            </li>
          ))}
        </ul>
      </section>
    </PageShell>
  );
}

function Header({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="w-10 h-10 rounded-xl bg-primary/10 text-primary grid place-items-center">{icon}</span>
      <h2 className="font-display text-2xl font-bold">{title}</h2>
    </div>
  );
}
