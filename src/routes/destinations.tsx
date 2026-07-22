import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Star, Clock, MapPin, Search } from "lucide-react";
import { destinations } from "../lib/travel-data";
import { PageShell } from "../components/site/PageShell";

export const Route = createFileRoute("/destinations")({
  head: () => ({
    meta: [
      { title: "Destinations — TripNova" },
      { name: "description", content: "Explore top travel destinations including Goa, Manali, Kerala, Kashmir, Bali, Maldives and Dubai." },
      { property: "og:title", content: "Destinations — TripNova" },
      { property: "og:description", content: "Handpicked destinations for every traveller." },
    ],
  }),
  component: DestinationsPage,
});

function DestinationsPage() {
  const [q, setQ] = useState("");
  const filtered = destinations.filter((d) =>
    (d.name + d.country + d.description).toLowerCase().includes(q.toLowerCase())
  );

  return (
    <PageShell
      title="Explore Destinations"
      subtitle="Handpicked places to spark your wanderlust — from Himalayan retreats to tropical islands."
      image="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1600&q=80"
    >
      <div className="mb-8 max-w-md">
        <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-card border border-border shadow-card">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search destinations..."
            className="bg-transparent outline-none text-sm w-full"
          />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((d) => (
          <div key={d.id} className="rounded-2xl overflow-hidden bg-card border border-border shadow-card hover-lift zoom-img">
            <div className="aspect-[4/3] overflow-hidden">
              <img src={d.image} alt={d.name} className="w-full h-full object-cover" />
            </div>
            <div className="p-5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-display font-bold text-xl">{d.name}</h3>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                    <MapPin className="w-3 h-3" /> {d.country}
                  </div>
                </div>
                <span className="flex items-center gap-1 text-sm font-semibold">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" /> {d.rating}
                </span>
              </div>
              <p className="mt-3 text-sm text-muted-foreground line-clamp-2">{d.description}</p>
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <div className="text-xs text-muted-foreground">From</div>
                  <div className="font-display font-bold text-primary text-lg">₹{d.price.toLocaleString()}</div>
                </div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="w-3 h-3" /> {d.duration}
                </div>
                <Link to="/booking" className="px-4 py-2 rounded-lg bg-gradient-primary text-primary-foreground text-sm font-semibold hover:opacity-95 transition-smooth">
                  Explore
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-muted-foreground">No destinations match your search.</div>
      )}
    </PageShell>
  );
}
