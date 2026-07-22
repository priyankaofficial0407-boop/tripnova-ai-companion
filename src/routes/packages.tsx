import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { packages, destinations } from "../lib/travel-data";
import { PageShell } from "../components/site/PageShell";

const categories = ["All", "Family", "Honeymoon", "Adventure", "Solo", "Weekend"] as const;

export const Route = createFileRoute("/packages")({
  head: () => ({
    meta: [
      { title: "Tour Packages — TripNova" },
      { name: "description", content: "Family, honeymoon, adventure, solo and weekend tour packages curated by TripNova." },
      { property: "og:title", content: "Tour Packages — TripNova" },
      { property: "og:description", content: "Curated tour packages for every kind of traveller." },
    ],
  }),
  component: PackagesPage,
});

function PackagesPage() {
  const [cat, setCat] = useState<(typeof categories)[number]>("All");
  const [dest, setDest] = useState("all");

  const filtered = packages.filter(
    (p) => (cat === "All" || p.category === cat) && (dest === "all" || p.destinationId === dest)
  );

  return (
    <PageShell
      title="Tour Packages"
      subtitle="Complete trips with stays, transport and food — handcrafted end-to-end."
      image="https://images.unsplash.com/photo-1530789253388-582c481c54b0?w=1600&q=80"
    >
      <div className="flex flex-wrap items-center gap-3 mb-8">
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition-smooth ${
                cat === c ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border hover:border-primary hover:text-primary"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <select
          value={dest}
          onChange={(e) => setDest(e.target.value)}
          className="ml-auto px-4 py-2 rounded-full bg-card border border-border text-sm"
        >
          <option value="all">All Destinations</option>
          {destinations.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
        </select>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => (
          <div key={p.id} className="rounded-2xl overflow-hidden bg-card border border-border shadow-card hover-lift zoom-img">
            <div className="aspect-video overflow-hidden relative">
              <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
              <span className="absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full bg-primary text-primary-foreground">
                {p.category}
              </span>
            </div>
            <div className="p-5">
              <h3 className="font-display font-bold text-lg">{p.title}</h3>
              <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
                <li>🏨 Hotel: {p.hotel}</li>
                <li>🚗 Transport: {p.transport}</li>
                <li>🍽️ Food: {p.food}</li>
                <li>📅 Duration: {p.days} days</li>
              </ul>
              <div className="mt-4 flex items-center justify-between">
                <div className="font-display text-xl font-bold text-primary">₹{p.price.toLocaleString()}</div>
                <Link to="/booking" className="px-4 py-2 rounded-lg bg-gradient-primary text-primary-foreground text-sm font-semibold hover:opacity-95 transition-smooth">
                  Book Now
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-muted-foreground">No packages match your filter.</div>
      )}
    </PageShell>
  );
}
