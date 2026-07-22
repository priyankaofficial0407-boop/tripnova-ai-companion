import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "../components/site/PageShell";
import { Target, Eye, Compass, Users } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — TripNova" },
      { name: "description", content: "Learn about TripNova — our mission, vision and the services that make us travellers' favourite." },
      { property: "og:title", content: "About TripNova" },
      { property: "og:description", content: "Our story, mission and vision." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <PageShell title="About TripNova" subtitle="We turn travel dreams into itineraries — with care, craft and a global network of trusted partners." image="https://images.unsplash.com/photo-1519046904884-53103b34b206?w=1600&q=80">
      <section className="grid gap-8 md:grid-cols-2 items-center">
        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">Our Story</div>
          <h2 className="mt-2 font-display text-3xl font-bold">Journeys since 2015</h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            TripNova began with a simple idea — travel should feel effortless from the first search
            to the last souvenir. Today, we design trips for 25,000+ travellers a year across 40+ countries,
            powered by a passionate team and a hand-selected network of on-ground partners.
          </p>
          <p className="mt-3 text-muted-foreground leading-relaxed">
            Every itinerary we build has one goal: turn planning into anticipation, and travel into a story you'll retell for years.
          </p>
        </div>
        <div className="rounded-3xl overflow-hidden shadow-card zoom-img">
          <img src="https://images.unsplash.com/photo-1488085061387-422e29b40080?w=1000&q=80" alt="Team" className="w-full h-full object-cover" />
        </div>
      </section>

      <section className="mt-16 grid gap-6 md:grid-cols-2">
        {[
          { Icon: Target, title: "Our Mission", desc: "Make once-in-a-lifetime travel accessible, transparent and joyful for everyone — from first-timers to globetrotters." },
          { Icon: Eye, title: "Our Vision", desc: "To be the world's most trusted travel companion — famous for craft, care and unforgettable itineraries." },
        ].map(({ Icon, title, desc }) => (
          <div key={title} className="p-6 rounded-2xl bg-card border border-border shadow-card">
            <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary grid place-items-center">
              <Icon className="w-6 h-6" />
            </div>
            <h3 className="mt-4 font-display text-xl font-bold">{title}</h3>
            <p className="mt-2 text-muted-foreground text-sm leading-relaxed">{desc}</p>
          </div>
        ))}
      </section>

      <section className="mt-16">
        <div className="text-xs uppercase tracking-[0.2em] text-primary font-semibold text-center">Our Services</div>
        <h2 className="mt-2 font-display text-3xl font-bold text-center">What we do best</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            { Icon: Compass, title: "Custom Itineraries", desc: "Designed around your interests, pace and budget." },
            { Icon: Users, title: "Group Tours", desc: "Small-group departures with expert local guides." },
            { Icon: Target, title: "Hotel Bookings", desc: "Verified stays at exclusive TripNova rates." },
            { Icon: Eye, title: "Visa Assistance", desc: "End-to-end documentation, done right." },
          ].map(({ Icon, title, desc }) => (
            <div key={title} className="p-6 rounded-2xl bg-card border border-border hover-lift">
              <Icon className="w-6 h-6 text-primary" />
              <h4 className="mt-3 font-semibold">{title}</h4>
              <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
