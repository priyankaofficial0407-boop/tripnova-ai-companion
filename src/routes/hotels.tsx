import { createFileRoute, Link } from "@tanstack/react-router";
import { Star, MapPin, BedDouble } from "lucide-react";
import { hotels } from "../lib/travel-data";
import { PageShell } from "../components/site/PageShell";

export const Route = createFileRoute("/hotels")({
  head: () => ({
    meta: [
      { title: "Hotels — TripNova" },
      { name: "description", content: "Book verified 4 and 5-star hotels across Goa, Manali, Kerala, Maldives, Dubai and more." },
      { property: "og:title", content: "Hotels — TripNova" },
      { property: "og:description", content: "Verified stays in the world's best destinations." },
    ],
  }),
  component: HotelsPage,
});

function HotelsPage() {
  return (
    <PageShell
      title="Handpicked Hotels"
      subtitle="Verified stays in the world's most stunning locations."
      image="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&q=80"
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {hotels.map((h) => (
          <div key={h.id} className="rounded-2xl overflow-hidden bg-card border border-border shadow-card hover-lift zoom-img">
            <div className="aspect-[4/3] overflow-hidden relative">
              <img src={h.image} alt={h.name} className="w-full h-full object-cover" />
              <div className="absolute top-3 right-3 flex items-center gap-0.5 bg-white/95 text-foreground text-xs font-semibold px-2 py-1 rounded-full">
                {[...Array(h.stars)].map((_, i) => <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />)}
              </div>
            </div>
            <div className="p-5">
              <h3 className="font-display font-bold text-lg">{h.name}</h3>
              <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                <MapPin className="w-3 h-3" /> {h.location}
              </div>
              <div className="mt-3 flex items-center gap-2 text-sm">
                <BedDouble className="w-4 h-4 text-primary" /> {h.roomType}
              </div>
              <div className="mt-1 text-xs text-muted-foreground">{h.availableRooms} rooms available</div>
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <div className="text-xs text-muted-foreground">Per night</div>
                  <div className="font-display font-bold text-primary text-lg">₹{h.pricePerNight.toLocaleString()}</div>
                </div>
                <Link to="/booking" className="px-4 py-2 rounded-lg bg-gradient-primary text-primary-foreground text-sm font-semibold hover:opacity-95 transition-smooth">
                  Book Room
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
